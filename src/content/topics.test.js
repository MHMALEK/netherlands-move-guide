import assert from 'node:assert/strict'
import test from 'node:test'
import { isTopic, TOPICS } from './topics.js'

test('every topic on the first page has a page behind it', () => {
  for (const { slug } of TOPICS) assert.ok(isTopic(slug), slug)
  assert.equal(new Set(TOPICS.map(({ slug }) => slug)).size, TOPICS.length)
  assert.equal(isTopic('nothing-here'), false)
})
