import assert from 'node:assert/strict'
import test from 'node:test'
import { readSavedChoice } from './returnVisit.js'

test('a saved timeline choice is kept for the chooser', () => {
  const store = new Map()
  globalThis.localStorage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
  }
  localStorage.setItem(
    'hometo.choice.v1',
    JSON.stringify({ type: 'timeline', id: 'family-visit', questionId: null }),
  )
  assert.deepEqual(readSavedChoice(), {
    type: 'timeline',
    id: 'family-visit',
    questionId: null,
  })
  delete globalThis.localStorage
})
