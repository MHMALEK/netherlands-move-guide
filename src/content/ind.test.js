import assert from 'node:assert/strict'
import test from 'node:test'
import { BRING_FAMILY_STORAGE_KEY } from './bringFamily.js'
import { FAMILY_VISIT_STORAGE_KEY } from './familyVisit.js'
import { IND_STEPS, IND_STORAGE_KEY } from './ind.js'
import { readHowTo, readOfficialLink, readWhatToBring } from './stepDetails.js'

const NAMED_SOURCES = [
  'https://ind.nl/en/residence-permits',
  'https://ind.nl/en/provisional-residence-permit-mvv',
  'https://ind.nl/en/mvv-exemptions',
  'https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad',
  'https://ind.nl/en/applied-for-a-residence-permit-what-happens-next',
  'https://ind.nl/en/positive-decision-on-residence-permit-what-should-i-still-do',
]

test('the residence-permit path is five stored steps in order', () => {
  assert.deepEqual(
    IND_STEPS.map((step) => step.id),
    ['ind-permit', 'ind-mvv', 'ind-apply', 'ind-after', 'ind-collect'],
  )
})

test('each step has a how-to, a deadline, and an IND page', () => {
  for (const step of IND_STEPS) {
    assert.ok(readHowTo(step))
    assert.match(step.deadline, /\S/)
    const link = readOfficialLink(step)
    assert.equal(link.url.startsWith('https://ind.nl/'), true)
  }
})

test('the named IND pages are stored', () => {
  const text = JSON.stringify(IND_STEPS)
  for (const url of NAMED_SOURCES) {
    assert.equal(text.includes(url), true, url)
  }
})

test('amounts, nationalities, and document lists stay off the page', () => {
  const text = JSON.stringify(IND_STEPS)
  assert.equal(text.includes('€'), false)
  assert.equal(/\b90\b/.test(text), false)
  assert.equal(/weeks|months/i.test(text), false)
  assert.equal(/Australia|Canada|Japan|passport photo|fingerprints/i.test(text), false)
})

test('what to bring is omitted until there is an appointment or a letter', () => {
  assert.equal(readWhatToBring(IND_STEPS[0]), null)
  assert.equal(readWhatToBring(IND_STEPS[1]), null)
  assert.ok(readWhatToBring(IND_STEPS[2]))
})

test('ticks use a key of their own', () => {
  assert.equal(IND_STORAGE_KEY, 'hometo.checklist.v1.ind')
  assert.notEqual(IND_STORAGE_KEY, FAMILY_VISIT_STORAGE_KEY)
  assert.notEqual(IND_STORAGE_KEY, BRING_FAMILY_STORAGE_KEY)
})
