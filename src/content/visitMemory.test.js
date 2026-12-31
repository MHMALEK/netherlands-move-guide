import assert from 'node:assert/strict'
import test from 'node:test'
import { keepSearchOnLoad, openingPlace, readVisit, startVisit, writeVisit } from './visitMemory.js'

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

test('a refresh starts without the old search, a real Back and a language switch keep it', () => {
  const store = new Map()
  globalThis.sessionStorage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: (key) => store.delete(key),
  }
  const search = () => {
    writeVisit('/start', 'query', 'passport')
    writeVisit('/start', 'top', 300)
  }
  search()
  startVisit('/start', 'back_forward')
  assert.equal(readVisit('/start', 'query', ''), 'passport')

  startVisit('/how', 'reload')
  assert.equal(readVisit('/start', 'query', ''), 'passport', 'a refresh of a result keeps the search to go back to')

  keepSearchOnLoad()
  startVisit('/start', 'navigate')
  assert.equal(readVisit('/start', 'query', ''), 'passport')

  startVisit('/start', 'reload')
  assert.equal(readVisit('/start', 'query', ''), '')
  assert.equal(readVisit('/start', 'top'), 0)

  writeVisit('/words', 'filter', { search: 'gemeente', groupId: '' })
  startVisit('/words', 'navigate')
  assert.equal(readVisit('/words', 'filter', null), null)

  writeVisit('/start', 'top', 900)
  startVisit('/start', 'reload')
  assert.equal(readVisit('/start', 'top'), 900, 'without a search the place on the page stays')
  delete globalThis.sessionStorage
})
