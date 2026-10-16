import assert from 'node:assert/strict'
import test from 'node:test'
import { pathForChoice } from './returnVisit.js'

test('a return visit opens the stored timeline', () => {
  assert.equal(pathForChoice({ type: 'timeline', id: 'settle-in' }), '/global')
  assert.equal(pathForChoice({ type: 'timeline', id: 'family-visit' }), '/family-visit')
  assert.equal(pathForChoice({ type: 'timeline', id: 'bring-family' }), '/bring-family')
  assert.equal(pathForChoice({ type: 'timeline', id: 'ind' }), '/ind')
})

test('no stored timeline opens the chooser', () => {
  assert.equal(pathForChoice(null), '/start')
  assert.equal(pathForChoice({ type: 'clarify', questionId: 'settle-or-ind' }), '/start')
  assert.equal(pathForChoice({ type: 'none' }), '/start')
  assert.equal(pathForChoice({ type: 'timeline', id: 'missing' }), '/start')
})
