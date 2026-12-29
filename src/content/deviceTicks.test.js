import assert from 'node:assert/strict'
import test from 'node:test'
import { clearDeviceTicks, mergeTicks, readDeviceTicks, writeDeviceTicks } from './deviceTicks.js'

const KEY = 'hometo.checklist.v1.global'

function withStorage(entries, run) {
  const store = new Map(entries)
  globalThis.localStorage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: (key) => store.delete(key),
  }
  try {
    run(store)
  } finally {
    delete globalThis.localStorage
  }
}

test('ticks saved before accounts are still read', () => {
  withStorage([[KEY, '["visa","bsn"]']], () => {
    assert.deepEqual(readDeviceTicks(KEY), ['visa', 'bsn'])
  })
})

test('missing or broken device ticks read as none', () => {
  withStorage([[KEY, '{oops']], () => {
    assert.deepEqual(readDeviceTicks(KEY), [])
    assert.deepEqual(readDeviceTicks('hometo.checklist.v1.ind'), [])
  })
  assert.deepEqual(readDeviceTicks(KEY), [])
})

test('clearing one guide keeps the others', () => {
  withStorage([], (store) => {
    writeDeviceTicks(KEY, new Set(['visa']))
    writeDeviceTicks('hometo.checklist.v1.ind', ['ind-permit'])
    clearDeviceTicks(KEY)
    assert.deepEqual([...store], [['hometo.checklist.v1.ind', '["ind-permit"]']])
  })
})

test('a step ticked in either place stays ticked', () => {
  assert.deepEqual(mergeTicks(['visa', 'bsn'], ['bsn', 'digid']), ['visa', 'bsn', 'digid'])
})
