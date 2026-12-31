/**
 * What an account holds, and the changes that go to it. Used in the browser and on the server.
 *
 * A change is one of
 *   { kind: 'tick', list, step, done, at }
 *   { kind: 'task', id, text, done, removed, at }
 *   { kind: 'setting', name, value, at }
 * `at` is when it was made, in milliseconds. Of two changes to the same thing the newest wins. A change with `at: 0`
 * only fills in what the account does not have yet.
 */
import { isStorageKey } from './tickLists.js'

export const MAX_CHANGES = 500
export const MAX_TASK_LENGTH = 200

const isText = (value, longest, shortest = 0) =>
  // Postgres cannot store a NUL character.
  typeof value === 'string' && value.length >= shortest && value.length <= longest && !value.includes('\0')

const SETTINGS = {
  arrival: (value) => value === '' || (/^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))),
  'last-list': (value) => /^\/[a-z-]{1,40}$/.test(value),
  stage: (value) => /^[a-z-]{1,20}$/.test(value),
}

const CHECKS = {
  tick: ({ list, step, done }) => isStorageKey(list) && isText(step, 80, 1) && typeof done === 'boolean',
  task: ({ id, text, done, removed }) =>
    isText(id, 40, 1) && isText(text, MAX_TASK_LENGTH) && typeof done === 'boolean' && typeof removed === 'boolean',
  setting: ({ name, value }) => Object.hasOwn(SETTINGS, name) && typeof value === 'string' && SETTINGS[name](value),
}

export function isChange(change) {
  return Boolean(change) && Object.hasOwn(CHECKS, change.kind) && Number.isFinite(change.at) && change.at >= 0 && CHECKS[change.kind](change)
}

/** What a change is about. Two changes with the same name are about the same thing. */
export function changeName(change) {
  if (change.kind === 'tick') return `tick ${change.list} ${change.step}`
  return `${change.kind} ${change.kind === 'task' ? change.id : change.name}`
}

/** One change per thing: the newest, and of two equally new ones the last. */
export function newestChanges(changes) {
  const newest = new Map()
  for (const change of changes) {
    const name = changeName(change)
    if (!newest.has(name) || newest.get(name).at <= change.at) newest.set(name, change)
  }
  return [...newest.values()]
}

/** `{ ticks: { [list]: [step] }, tasks: [{ id, text, done }], settings: { [name]: value } }` with the changes made to it. */
export function withChanges(data, changes) {
  const ticks = new Map(Object.entries(data.ticks).map(([list, steps]) => [list, new Set(steps)]))
  const tasks = new Map(data.tasks.map((task) => [task.id, task]))
  const settings = { ...data.settings }
  for (const change of changes) {
    if (change.kind === 'tick') {
      if (!ticks.has(change.list)) ticks.set(change.list, new Set())
      if (change.done) ticks.get(change.list).add(change.step)
      else ticks.get(change.list).delete(change.step)
    } else if (change.kind === 'task') {
      if (change.removed) tasks.delete(change.id)
      else tasks.set(change.id, { id: change.id, text: change.text, done: change.done })
    } else if (change.at > 0 || !settings[change.name]) {
      settings[change.name] = change.value
    }
  }
  return {
    ticks: Object.fromEntries([...ticks].map(([list, steps]) => [list, [...steps]])),
    tasks: [...tasks.values()],
    settings,
  }
}
