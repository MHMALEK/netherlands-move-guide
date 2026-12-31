import assert from 'node:assert/strict'
import test from 'node:test'
import { isStorageKey } from './progressSync.js'
import { STAY_CHOICES, STAY_PROPOSALS, STAY_SITUATIONS, STAY_STAGES, STAY_STEPS, STAY_STORAGE_KEY } from './stay.js'

const OFFICIAL =
  /^https:\/\/(ind\.nl|www\.government\.nl|www\.netherlandsworldwide\.nl|www\.rijksfinancien\.nl|zoek\.officielebekendmakingen\.nl|wetgevingskalender\.overheid\.nl)\//
const PERSIAN = /[\u0600-\u06ff]/
const rows = [...STAY_SITUATIONS, ...STAY_PROPOSALS]
const texts = [
  ...STAY_CHOICES.flatMap(({ title, points }) => [title, ...points]),
  ...rows.flatMap(({ title, text, link }) => [title, text, link.title]),
  ...STAY_STAGES.flatMap(({ title, note }) => [title, note]),
  ...STAY_STEPS.flatMap((step) => [step.title, step.summary, step.howTo, step.rule, step.whatToBring, step.officialLink.title]),
].filter(Boolean)
const links = (text) => [...text.matchAll(/https?:\/\/\S+/g)].map(([match]) => match).sort()

test('every text is there in English and Persian, with the same pages', () => {
  for (const text of texts) {
    assert.ok(text.en && !PERSIAN.test(text.en), text.en)
    assert.match(text.fa, PERSIAN, text.en)
    assert.deepEqual(links(text.en), links(text.fa), text.en)
  }
})

test('every claim leads to an official page', () => {
  const urls = [...rows.map(({ link }) => link.url), ...STAY_STEPS.map((step) => step.officialLink.url), ...texts.flatMap(({ en }) => links(en))]
  for (const url of urls) assert.match(url, OFFICIAL)
  for (const step of STAY_STEPS) assert.match(step.checkedOn, /^\d{4}-\d{2}-\d{2}$/)
})

test('step ids are unique, ticks can be saved, and no step gets an invented date', () => {
  assert.equal(new Set(STAY_STEPS.map(({ id }) => id)).size, STAY_STEPS.length)
  assert.ok(isStorageKey(STAY_STORAGE_KEY))
  assert.ok(STAY_STEPS.every((step) => !step.window))
})
