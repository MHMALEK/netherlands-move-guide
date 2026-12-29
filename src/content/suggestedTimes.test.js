import assert from 'node:assert/strict'
import test from 'node:test'
import { ARRIVAL_DEADLINES } from './personalDeadlines.js'
import { SUGGESTED, suggestedTime } from './suggestedTimes.js'
import { TASK_NAMES } from './taskNames.js'

test('a suggestion has a text without a date, and a date with one', () => {
  assert.equal(suggestedTime({ title: 'BSN' }, '').text, 'in your first week')
  assert.equal(suggestedTime({ title: 'BSN' }, '').date, '')
  assert.equal(suggestedTime({ title: 'BSN' }, '2027-01-28').date, '2027-02-04')
  assert.equal(suggestedTime({ title: 'DigiD' }, '2027-01-31').date, '2027-02-28')
  assert.equal(suggestedTime({ title: 'Document checklist' }, '2027-01-03').date, '2026-12-27')
  assert.equal(suggestedTime({ title: 'Move into your new home' }, '2027-01-03'), null)
})

test('every suggestion is for a known step in every language, and never replaces an official deadline', () => {
  const official = ARRIVAL_DEADLINES.flatMap((deadline) => deadline.stepTitles)
  for (const title of Object.keys(SUGGESTED)) {
    assert.ok(TASK_NAMES[title], title)
    assert.ok(!official.includes(title), title)
    for (const language of ['en', 'fa', 'fr']) assert.ok(suggestedTime({ title }, '', language).text)
  }
})
