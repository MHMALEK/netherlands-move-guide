import assert from 'node:assert/strict'
import test from 'node:test'
import { canReport, checkReport, PAGE_REPORT, REPORT_KINDS } from './pageReport.js'

const good = { kind: 'facts', language: 'fa', page: '/asylum', details: '  مبلغ عوض شده  ' }

test('a report keeps the page and the text, and nothing else that was sent along', () => {
  assert.deepEqual(checkReport({ ...good, email: 'a@b.nl' }), { value: { ...good, details: 'مبلغ عوض شده' } })
  assert.ok(checkReport({ ...good, details: undefined }).value)
})

test('what a person can put right gets a reason', () => {
  assert.equal(checkReport({ ...good, kind: '' }).error, 'kind')
  assert.equal(checkReport({ ...good, kind: 'other', details: ' ' }).error, 'details')
  assert.equal(checkReport({ ...good, details: 'x'.repeat(1001) }).error, 'long')
  assert.equal(checkReport({ ...good, details: 'my BSN is 111222333' }).error, 'bsn')
})

test('an address that is not a page of ours is refused', () => {
  for (const page of [undefined, 'https://x.nl', '/a?b=1', '/a#b', '/a b', `/${'x'.repeat(200)}`]) assert.deepEqual(checkReport({ ...good, page }), {})
  assert.deepEqual(checkReport(null), { error: 'kind' })
})

test('only pages with information of their own have it', () => {
  assert.ok(canReport('/letters/cjib') && canReport('/asylum') && canReport('/accounting'))
  assert.ok(!canReport('/account') && !canReport('/start') && !canReport('/letters') && !canReport('/shared/new'))
})

test('every text is there in both languages', () => {
  const texts = Object.values(PAGE_REPORT).flatMap((text) => (text.en ? [text] : Object.values(text)))
  for (const text of texts) assert.ok(text.en && text.fa)
  assert.deepEqual(Object.keys(PAGE_REPORT.kinds), REPORT_KINDS)
})
