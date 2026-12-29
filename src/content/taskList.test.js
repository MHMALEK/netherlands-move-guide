import assert from 'node:assert/strict'
import test from 'node:test'
import { currentGroupId, groupSteps, hasArrived, nextSteps } from './taskList.js'

const steps = [
  { id: 'visa', title: 'Visa / permit status', phase: 'phase-1-general' },
  { id: 'flight', title: 'Flight', phase: 'phase-1-general' },
  { id: 'town', title: 'Municipality registration', phase: 'phase-2-general' },
  { id: 'bsn', title: 'BSN', phase: 'phase-2-general' },
  { id: 'insurance', title: 'Get Dutch health insurance', phase: 'phase-4-general' },
]
const ids = (list) => list.map((step) => step.id)
const none = () => false

test('without a date the first open steps come up', () => {
  assert.deepEqual(ids(nextSteps(steps, (id) => id === 'visa', { today: '2027-01-01' })), ['flight', 'town', 'bsn'])
})

test('a last day close by comes first', () => {
  const when = { arrival: '2027-01-05', today: '2027-01-01' }
  assert.deepEqual(ids(nextSteps(steps, none, when)), ['town', 'visa', 'flight'])
})

test('after arrival the steps for before the trip are gone', () => {
  const after = ['town', 'bsn', 'insurance']
  assert.deepEqual(ids(nextSteps(steps, none, { arrival: '2027-01-01', today: '2027-01-03' })), after)
  assert.deepEqual(ids(nextSteps(steps, none, { stage: 'arrived', today: '2027-01-03' })), after)
})

test('a finished step does not come back', () => {
  const when = { arrival: '2027-01-01', today: '2027-01-03' }
  assert.deepEqual(ids(nextSteps(steps, (id) => id === 'town', when)), ['bsn', 'insurance'])
})

test('a date in the future wins over "I just arrived"', () => {
  assert.equal(hasArrived({ arrival: '2027-02-01', stage: 'arrived', today: '2027-01-01' }), false)
})

test('sections keep the order of the guide and the current one opens', () => {
  const groups = groupSteps(steps, { byId: { 'phase-1-general': { title: 'Before arrival' } } })
  assert.deepEqual(ids(groups), ['phase-1-general', 'phase-2-general', 'phase-4-general'])
  assert.equal(groups[0].title, 'Before arrival')
  assert.equal(currentGroupId(groups, none, { today: '2027-01-01' }), 'phase-1-general')
  assert.equal(currentGroupId(groups, none, { stage: 'arrived', today: '2027-01-01' }), 'phase-2-general')
  assert.equal(currentGroupId(groups, () => true, { today: '2027-01-01' }), 'phase-1-general')
  assert.equal(currentGroupId([], none, { today: '2027-01-01' }), '')
})
