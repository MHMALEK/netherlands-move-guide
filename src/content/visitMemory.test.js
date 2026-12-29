import assert from 'node:assert/strict'
import test from 'node:test'
import { openingPlace, readVisit, writeVisit } from './visitMemory.js'

test('a new page opens at the top, and Back opens where it was left', () => {
  assert.deepEqual(openingPlace({ isReturn: false, savedTop: 900, hash: '' }), { top: 0 })
  assert.deepEqual(openingPlace({ isReturn: true, savedTop: 900, hash: '' }), { top: 900 })
  assert.deepEqual(openingPlace({ isReturn: true, savedTop: 0, hash: '#step-x' }), { top: 0 })
  assert.deepEqual(openingPlace({ isReturn: true, savedTop: undefined, hash: '' }), { top: 0 })
})

test('a link to one entry opens at that entry', () => {
  assert.deepEqual(openingPlace({ isReturn: false, savedTop: 900, hash: '#rental-fraud' }), { id: 'rental-fraud' })
  assert.deepEqual(openingPlace({ isReturn: true, savedTop: undefined, hash: '#step-x' }), { id: 'step-x' })
})

test('each history entry keeps its own state', () => {
  const store = new Map()
  globalThis.sessionStorage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
  }
  writeVisit('a', 'open', ['bsn'])
  assert.deepEqual(readVisit('a', 'open', []), ['bsn'])
  assert.deepEqual(readVisit('b', 'open', []), [])
  delete globalThis.sessionStorage
  assert.deepEqual(readVisit('a', 'open', ['fallback']), ['fallback'])
  assert.doesNotThrow(() => writeVisit('a', 'open', []))
})
