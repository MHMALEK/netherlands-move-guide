import assert from 'node:assert/strict'
import test from 'node:test'
import { ARRIVAL_DEADLINES, findStepFor } from './personalDeadlines.js'
import { findStartStep, START_STEPS } from './startSteps.js'

test('a landing row finds its stored step', () => {
  const steps = [{ id: 'x', title: 'BSN ' }]
  assert.equal(findStartStep({ title: 'BSN' }, steps).id, 'x')
  assert.equal(findStartStep({ title: 'DigiD' }, steps), null)
  assert.equal(findStartStep({ title: 'DigiD' }, undefined), null)
})

test('the deadlines that apply to most people are on the landing page', () => {
  const shown = ARRIVAL_DEADLINES.filter((deadline) => findStepFor(deadline, START_STEPS))
  assert.deepEqual(shown.map((deadline) => deadline.id), ['municipality', 'health-insurance'])
})
