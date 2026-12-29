import assert from 'node:assert/strict'
import test from 'node:test'
import { arrivalMonths, daysInMonth } from './arrivalMonths.js'

test('the months run two years each way, across the year', () => {
  const months = arrivalMonths('2026-12-29')
  assert.equal(months.length, 49)
  assert.equal(months[0], '2024-12')
  assert.equal(months[24], '2026-12')
  assert.equal(months[25], '2027-01')
  assert.equal(months.at(-1), '2028-12')
})

test('an older saved date can still be shown', () => {
  assert.equal(arrivalMonths('2026-12-29', '2020-03-05')[0], '2020-03')
  assert.equal(arrivalMonths('2026-12-29', '2027-01-10').length, 49)
})

test('each month has its own number of days', () => {
  assert.equal(daysInMonth('2027-02'), 28)
  assert.equal(daysInMonth('2028-02'), 29)
  assert.equal(daysInMonth('2026-12'), 31)
})
