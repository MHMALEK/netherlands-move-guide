import assert from 'node:assert/strict'
import test from 'node:test'
import { AFTER_MOVING } from './afterMoving.js'
import { sheetFor } from './sheets.js'

test('a question and a topic open as a sheet, whichever way they are linked', () => {
  assert.deepEqual(sheetFor('/how#find-gp'), { kind: 'how', id: 'find-gp', page: '/how/find-gp' })
  assert.deepEqual(sheetFor('/how/find-gp'), { kind: 'how', id: 'find-gp', page: '/how/find-gp' })
  assert.deepEqual(sheetFor('/topic/digid'), { kind: 'topic', id: 'digid', page: '/topic/digid' })
})

test('everything else stays a page', () => {
  for (const href of ['/how', '/how#no-such-question', '/topic/no-such-topic', '/stay', '/help#x', 'https://ind.nl/how/x', undefined]) {
    assert.equal(sheetFor(href), null)
  }
})

test('most answers of the timeline open in place', () => {
  const links = AFTER_MOVING.flatMap(({ items }) => items).flatMap(({ see }) => (see ? [see.href] : []))
  assert.ok(links.filter(sheetFor).length >= links.length - 3)
})
