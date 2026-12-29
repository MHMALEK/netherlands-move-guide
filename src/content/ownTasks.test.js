import assert from 'node:assert/strict'
import test from 'node:test'
import { addOwnTask, readOwnTasks, removeOwnTask, toggleOwnTask, writeOwnTasks } from './ownTasks.js'

const stored = new Map()
globalThis.localStorage = {
  getItem: (key) => stored.get(key) ?? null,
  setItem: (key, value) => stored.set(key, value),
}

test('a task can be added, ticked, removed and read back', () => {
  let tasks = addOwnTask([], '  Call the school ', 'a')
  tasks = toggleOwnTask(addOwnTask(tasks, 'Buy a bike', 'b'), 'a')
  assert.deepEqual(tasks, [
    { id: 'a', text: 'Call the school', done: true },
    { id: 'b', text: 'Buy a bike', done: false },
  ])
  writeOwnTasks(tasks)
  assert.deepEqual(readOwnTasks(), tasks)
  assert.deepEqual(removeOwnTask(tasks, 'a').map((task) => task.id), ['b'])
})

test('empty text adds nothing and broken storage reads as no tasks', () => {
  assert.deepEqual(addOwnTask([], '   ', 'a'), [])
  stored.set('hometo.mytasks.v1', '{oops')
  assert.deepEqual(readOwnTasks(), [])
  stored.set('hometo.mytasks.v1', '[{"id":1},{"id":"a","text":"x","done":false}]')
  assert.equal(readOwnTasks().length, 1)
})
