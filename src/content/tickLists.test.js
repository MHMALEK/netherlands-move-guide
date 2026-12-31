import assert from 'node:assert/strict'
import test from 'node:test'
import { isStorageKey, normalizeIds } from './tickLists.js'

test('a checklist key and a list of step ids are accepted', () => {
  assert.equal(isStorageKey('hometo.checklist.v1.global'), true)
  assert.equal(isStorageKey('hometo.checklist.v1.family-visit'), true)
  assert.equal(isStorageKey('hometo.choice.v1'), false)
  assert.deepEqual(normalizeIds(['visa', 'visa']), ['visa'])
})

test('a bad id list is rejected', () => {
  assert.equal(normalizeIds(['ok', 1]), null)
})
