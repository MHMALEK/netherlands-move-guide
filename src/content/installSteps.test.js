import assert from 'node:assert/strict'
import test from 'node:test'
import { INSTALL_STEPS, phoneKind } from './installSteps.js'

test('knows an iPhone, an iPad that says it is a Mac, and an Android phone', () => {
  assert.equal(phoneKind({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X)', maxTouchPoints: 5 }), 'iphone')
  assert.equal(phoneKind({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', maxTouchPoints: 5 }), 'iphone')
  assert.equal(phoneKind({ userAgent: 'Mozilla/5.0 (Linux; Android 16; K)', maxTouchPoints: 5 }), 'android')
})

test('a computer is not a phone', () => {
  assert.equal(phoneKind({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', maxTouchPoints: 0 }), null)
  assert.equal(phoneKind({}), null)
})

test('every phone kind has steps', () => {
  for (const { title, steps } of Object.values(INSTALL_STEPS)) {
    assert.ok(title)
    assert.ok(steps.length >= 3)
  }
})
