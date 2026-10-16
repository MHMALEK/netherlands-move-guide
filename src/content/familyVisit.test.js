import assert from 'node:assert/strict'
import test from 'node:test'
import { FAMILY_VISIT_STEPS, FAMILY_VISIT_STORAGE_KEY } from './familyVisit.js'
import { readHowTo, readOfficialLink, readWhatToBring } from './stepDetails.js'

const NAMED_SOURCES = [
  'https://www.netherlandsworldwide.nl/visa-the-netherlands/invite-to-netherlands',
  'https://www.netherlandsworldwide.nl/visa-the-netherlands/checklist-schengen-visa-family-friends',
  'https://ind.nl/en/short-stay',
]

test('family visit is four stored steps in order', () => {
  assert.deepEqual(
    FAMILY_VISIT_STEPS.map((step) => step.id),
    [
      'family-visit-visa-check',
      'family-visit-money-stay',
      'family-visit-apply',
      'family-visit-border',
    ],
  )
})

test('each step has a how-to, a deadline, and an official page', () => {
  for (const step of FAMILY_VISIT_STEPS) {
    assert.ok(readHowTo(step))
    assert.match(step.deadline, /\S/)
    const link = readOfficialLink(step)
    assert.equal(link.url.startsWith('https://'), true)
  }
})

test('the three named official pages are stored', () => {
  const text = JSON.stringify(FAMILY_VISIT_STEPS)
  for (const url of NAMED_SOURCES) {
    assert.equal(text.includes(url), true, url)
  }
})

test('amounts and document rules stay off the page', () => {
  const text = JSON.stringify(FAMILY_VISIT_STEPS)
  assert.equal(text.includes('€'), false)
  assert.equal(text.includes('55'), false)
  assert.equal(text.includes('30,000'), false)
  assert.equal(/empty visa pages/i.test(text), false)
})

test('what to bring is omitted when the step has nothing to take', () => {
  assert.equal(readWhatToBring(FAMILY_VISIT_STEPS[0]), null)
  assert.ok(readWhatToBring(FAMILY_VISIT_STEPS[2]))
})

test('ticks for this timeline use their own key', () => {
  assert.equal(FAMILY_VISIT_STORAGE_KEY, 'hometo.checklist.v1.family-visit')
  assert.equal(FAMILY_VISIT_STORAGE_KEY.includes('.global'), false)
})
