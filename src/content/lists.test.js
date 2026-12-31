import assert from 'node:assert/strict'
import test from 'node:test'
import { isListPath, LISTS, readLastList, STORED_LISTS, writeLastList } from './lists.js'
import { PATH_IDS } from './paths.js'
import { TIMELINES } from './timelines.js'

const stored = new Map()
globalThis.localStorage = {
  getItem: (key) => stored.get(key) ?? null,
  setItem: (key, value) => stored.set(key, value),
}

test('every list in the menu is a list the chooser knows', () => {
  assert.deepEqual(LISTS.map((list) => list.href).sort(), TIMELINES.map((item) => item.href).sort())
  for (const list of LISTS.filter((item) => !['settle-in', 'asylum', 'stay', ...PATH_IDS].includes(item.id))) assert.ok(STORED_LISTS[list.id].steps.length)
})

test('"My tasks" goes back to the last list, and someone new gets none', () => {
  assert.equal(readLastList(), '')
  writeLastList('/ind')
  assert.equal(readLastList(), '/ind')
  writeLastList('/words')
  assert.equal(readLastList(), '/ind')
  assert.equal(isListPath('https://example.com'), false)
})

test('someone whose last list was the old Persian address gets the same plan', () => {
  stored.set('hometo.last-list.v1', '/ir')
  assert.equal(readLastList(), '/global')
})

test('a choice saved by the earlier version still counts', () => {
  stored.clear()
  stored.set('hometo.choice.v1', JSON.stringify({ type: 'timeline', id: 'ind', questionId: null }))
  assert.equal(readLastList(), '/ind')
})
