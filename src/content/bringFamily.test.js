import assert from 'node:assert/strict'
import test from 'node:test'
import { BRING_FAMILY_STEPS, BRING_FAMILY_STORAGE_KEY } from './bringFamily.js'
import { FAMILY_VISIT_STORAGE_KEY } from './familyVisit.js'
import { readHowTo, readOfficialLink, readWhatToBring } from './stepDetails.js'

const NAMED_SOURCES = [
  'https://ind.nl/en/residence-permits/family-and-partner',
  'https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner',
  'https://ind.nl/en/independent-sustainable-and-sufficient-income',
  'https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad',
]

test('bring family is five stored steps in order', () => {
  assert.deepEqual(
    BRING_FAMILY_STEPS.map((step) => step.id),
    [
      'bring-family-route',
      'bring-family-sponsor',
      'bring-family-documents',
      'bring-family-apply',
      'bring-family-decision',
    ],
  )
})

test('each step has a how-to, a deadline, and an IND page', () => {
  for (const step of BRING_FAMILY_STEPS) {
    assert.ok(readHowTo(step))
    assert.match(step.deadline, /\S/)
    const link = readOfficialLink(step)
    assert.equal(link.url.startsWith('https://ind.nl/'), true)
  }
})

test('the four named IND pages are stored', () => {
  const text = JSON.stringify(BRING_FAMILY_STEPS)
  for (const url of NAMED_SOURCES) {
    assert.equal(text.includes(url), true, url)
  }
})

test('amounts, ages, and document lists stay off the page', () => {
  const text = JSON.stringify(BRING_FAMILY_STEPS)
  assert.equal(text.includes('€'), false)
  assert.equal(text.includes('254'), false)
  assert.equal(/\b21\b/.test(text), false)
  assert.equal(/antecedents/i.test(text), false)
})

test('what to bring is omitted on the route step', () => {
  assert.equal(readWhatToBring(BRING_FAMILY_STEPS[0]), null)
  assert.ok(readWhatToBring(BRING_FAMILY_STEPS[2]))
})

test('ticks use a key of their own', () => {
  assert.equal(BRING_FAMILY_STORAGE_KEY, 'hometo.checklist.v1.bring-family')
  assert.notEqual(BRING_FAMILY_STORAGE_KEY, FAMILY_VISIT_STORAGE_KEY)
})
