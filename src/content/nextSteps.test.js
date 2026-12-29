import assert from 'node:assert/strict'
import test from 'node:test'
import { nextSteps } from './nextSteps.js'

const steps = [
  { id: 'visa', title: 'Visa / permit status', phase: 'phase-1-general' },
  { id: 'flight', title: 'Flight', phase: 'phase-1-general' },
  { id: 'town', title: 'Municipality registration', phase: 'phase-2-general' },
  { id: 'bsn', title: 'BSN', phase: 'phase-2-general' },
  { id: 'insurance', title: 'Get Dutch health insurance', phase: 'phase-4-general' },
]
const ids = (list) => list.map(({ step }) => step.id)
const none = () => false

test('without a date the first open steps come up', () => {
  assert.deepEqual(ids(nextSteps(steps, (id) => id === 'visa', '', '2027-01-01')), ['flight', 'town', 'bsn'])
})

test('a last day close by comes first', () => {
  const list = nextSteps(steps, none, '2027-01-05', '2027-01-01')
  assert.deepEqual(ids(list), ['town', 'visa', 'flight'])
  assert.equal(list[0].dueDate, '2027-01-10')
})

test('after arrival the steps for before the trip are gone', () => {
  assert.deepEqual(ids(nextSteps(steps, none, '2027-01-01', '2027-01-03')), ['town', 'bsn', 'insurance'])
})

test('a finished step does not come back', () => {
  assert.deepEqual(ids(nextSteps(steps, (id) => id === 'town', '2027-01-01', '2027-01-03')), ['bsn', 'insurance'])
})
