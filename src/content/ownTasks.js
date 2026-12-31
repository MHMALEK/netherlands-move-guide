import { noteChanges } from './accountChanges.js'
import { MAX_TASK_LENGTH } from './accountData.js'
import { readDeviceJson, writeDevice } from './deviceStore.js'

/** Tasks someone adds themselves. In this browser, and in the account of someone who has one. Never in analytics. */
export const OWN_TASKS_KEY = 'hometo.mytasks.v1'

function isTask(item) {
  return typeof item?.id === 'string' && typeof item.text === 'string' && typeof item.done === 'boolean'
}

export function readOwnTasks() {
  const stored = readDeviceJson(OWN_TASKS_KEY)
  return Array.isArray(stored) ? stored.filter(isTask) : []
}

export function writeOwnTasks(tasks) {
  const before = new Map(readOwnTasks().map((task) => [task.id, task]))
  writeDevice(OWN_TASKS_KEY, JSON.stringify(tasks))
  const changed = tasks.filter(({ id, text, done }) => before.get(id)?.text !== text || before.get(id)?.done !== done)
  const kept = new Set(tasks.map(({ id }) => id))
  noteChanges([
    ...changed.map(({ id, text, done }) => ({ kind: 'task', id, text, done, removed: false })),
    ...[...before.keys()].filter((id) => !kept.has(id)).map((id) => ({ kind: 'task', id, text: '', done: false, removed: true })),
  ])
}

export function addOwnTask(tasks, text, id) {
  const clean = text.trim().slice(0, MAX_TASK_LENGTH)
  return clean ? [...tasks, { id, text: clean, done: false }] : tasks
}

export function toggleOwnTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
}

export function removeOwnTask(tasks, id) {
  return tasks.filter((task) => task.id !== id)
}

/** Starts with the time, so tasks from two devices stay in the order they were written. */
export const newTaskId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
