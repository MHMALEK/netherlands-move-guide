import assert from 'node:assert/strict'
import test from 'node:test'
import { currentStage, nextCard, planStages } from './datePlan.js'
import { TASK_NAMES } from './taskNames.js'

const steps = Object.keys(TASK_NAMES).map((title) => ({ id: title, title }))
const none = () => false

test('every step has one card, with or without a date', () => {
  for (const arrival of ['', '2027-01-28']) {
    const stages = planStages(steps, { arrival, today: '2026-12-29' })
    assert.deepEqual(stages.map((stage) => stage.id), ['before', 'week', 'month', 'later', 'anytime'])
    const ids = stages.flatMap((stage) => stage.cards).filter((card) => card.step).map((card) => card.id)
    assert.equal(ids.length, steps.length)
    assert.equal(new Set(ids).size, steps.length)
  }
})

test('cards run from first to last and fall inside the dates of their stage', () => {
  for (const arrival of ['2026-12-01', '2027-01-31', '2027-02-28', '2028-02-29', '2027-08-31']) {
    const stages = planStages(steps, { arrival, today: '2026-12-29' }).filter((stage) => stage.id !== 'anytime')
    const dateOf = (card) => card.deadline?.dueDate ?? card.suggested.date
    const dates = stages.flatMap((stage) => stage.cards).map(dateOf)
    assert.deepEqual(dates, [...dates].sort())
    for (const { cards, until, after } of stages) {
      for (const card of cards) assert.ok(until ? dateOf(card) <= until : dateOf(card) > after, `${arrival} ${card.id}`)
    }
  }
})

test('a deadline is never also a suggestion, and the one without a step keeps its card', () => {
  const cards = planStages(steps, { arrival: '2027-01-28', today: '2026-12-29' }).flatMap((stage) => stage.cards)
  const deadlines = cards.filter((card) => card.deadline)
  assert.deepEqual(deadlines.map((card) => card.deadline.id), ['municipality', 'health-insurance', 'driving-licence', 'household-goods'])
  assert.equal(deadlines[2].step, null)
  assert.ok(deadlines.every((card) => card.suggested === null))
})

test('the stage follows the date, and the first choice when there is no date', () => {
  const at = (arrival, stage = '') => currentStage({ arrival, stage, today: '2026-12-29' })
  assert.equal(at('2027-01-28', 'arrived'), 'before')
  assert.equal(at('2026-12-29'), 'week')
  assert.equal(at('2026-12-22'), 'week')
  assert.equal(at('2026-12-21'), 'month')
  assert.equal(at('2026-11-28'), 'later')
  assert.equal(at('', 'arrived'), 'week')
  assert.equal(at('', 'before'), 'before')
  assert.equal(at(''), '')
})

test('the next task is a close deadline, else the first open task from the current stage', () => {
  const plan = (arrival) => planStages(steps, { arrival, today: '2026-12-29' })
  assert.equal(nextCard(plan('2026-12-27'), none, 'week').id, 'Municipality registration')
  assert.equal(nextCard(plan('2026-12-27'), (id) => id === 'Municipality registration', 'week').id, 'SIM card')
  assert.equal(nextCard(plan('2027-06-01'), none, 'before').id, 'Document checklist')
  assert.equal(nextCard(plan(''), none, 'week').id, 'Municipality registration')
  assert.equal(nextCard(plan(''), () => true, ''), null)
  // Four months on, an open insurance deadline comes first, also when it has passed.
  assert.equal(nextCard(plan('2026-08-01'), (id) => id === 'Municipality registration', 'later').id, 'Get Dutch health insurance')
})
