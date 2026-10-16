import assert from 'node:assert/strict'
import test from 'node:test'
import { isStorageKey, nextTickMap, normalizeIds } from './progressSync.js'

test('a checklist key and a list of step ids are accepted', () => {
  assert.equal(isStorageKey('hometo.checklist.v1.global'), true)
  assert.equal(isStorageKey('hometo.checklist.v1.family-visit'), true)
  assert.equal(isStorageKey('hometo.choice.v1'), false)
  assert.deepEqual(normalizeIds(['visa', 'visa']), ['visa'])
})

test('a progress update replaces one timeline and keeps the others', () => {
  const next = nextTickMap(
    { hometoTicks: { 'hometo.checklist.v1.ind': ['ind-permit'] } },
    'hometo.checklist.v1.global',
    ['visa'],
  )
  assert.deepEqual(next, {
    'hometo.checklist.v1.ind': ['ind-permit'],
    'hometo.checklist.v1.global': ['visa'],
  })
})

test('a bad id list is rejected', () => {
  assert.equal(normalizeIds(['ok', 1]), null)
  assert.equal(nextTickMap({}, 'hometo.choice.v1', ['visa']), null)
})
