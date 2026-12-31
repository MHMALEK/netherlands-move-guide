import assert from 'node:assert/strict'
import test from 'node:test'
import { moveOldPersianTicks, readDeviceTicks, writeDeviceTicks } from './deviceTicks.js'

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

test('ticks of the old Persian plan move to the plan for everyone, once', () => {
  withStorage([['hometo.checklist.v1.ir', '["visa","bsn"]'], [KEY, '["bsn"]']], (store) => {
    moveOldPersianTicks()
    assert.deepEqual([...store], [[KEY, '["bsn","visa"]']])
  })
})

test('a browser that refuses to store still keeps the ticks while the page is open', () => {
  globalThis.localStorage = {
    getItem: () => null,
    setItem: () => {
      throw new Error('no space')
    },
  }
  writeDeviceTicks('hometo.checklist.v1.ind', ['ind-permit'])
  assert.deepEqual(readDeviceTicks('hometo.checklist.v1.ind'), ['ind-permit'])
  delete globalThis.localStorage
})
