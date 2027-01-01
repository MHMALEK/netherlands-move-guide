import assert from 'node:assert/strict'
import test from 'node:test'
import { ARTICLES } from './articles/index.js'
import { HOWTO } from './howTo.js'
import { JOB_KINDS, JOB_STAGES, JOB_STEPS, JOB_STORAGE_KEY, JOB_TITLE } from './job.js'
import { isStorageKey } from './tickLists.js'

const PERSIAN = /[\u0600-\u06ff]/
const texts = [
  JOB_TITLE,
  ...JOB_KINDS.flatMap(({ title, text, link }) => [title, text, link.title]),
  ...JOB_STAGES.flatMap(({ title, note }) => [title, note]),
  ...JOB_STEPS.flatMap((step) => [step.title, step.summary, step.howTo, step.rule, step.officialLink.title, step.see?.title]),
].filter(Boolean)

test('every text is there in English and Persian, without amounts of money', () => {
  for (const { en, fa } of texts) {
    assert.ok(en && !PERSIAN.test(en), en)
    assert.match(fa, PERSIAN, en)
    assert.ok(!/€|یورو|euro/i.test(en + fa), en)
    assert.equal(en.split('\n\n').length, fa.split('\n\n').length, en)
  }
})

test('every step has a page to act on, and its article exists', () => {
  const anchors = new Set([
    ...HOWTO.map(({ id }) => `/how#${id}`),
    ...ARTICLES.flatMap(({ slug, sections }) => [`/articles/${slug}`, ...sections.map(({ id }) => `/articles/${slug}#${id}`)]),
  ])
  for (const { officialLink, see } of JOB_STEPS) {
    assert.match(officialLink.url, /^https:\/\//)
    if (see) assert.ok(anchors.has(see.href), see.href)
  }
})

test('step ids are unique and ticks can be saved', () => {
  assert.equal(new Set(JOB_STEPS.map(({ id }) => id)).size, JOB_STEPS.length)
  assert.ok(isStorageKey(JOB_STORAGE_KEY))
})
