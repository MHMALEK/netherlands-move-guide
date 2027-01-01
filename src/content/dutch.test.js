import assert from 'node:assert/strict'
import test from 'node:test'
import { ARTICLES } from './articles/index.js'
import { DUTCH_KINDS, DUTCH_STAGES, DUTCH_STEPS, DUTCH_STORAGE_KEY, DUTCH_TITLE } from './dutch.js'
import { isStorageKey } from './tickLists.js'

const PERSIAN = /[\u0600-\u06ff]/
const texts = [
  DUTCH_TITLE,
  ...DUTCH_KINDS.flatMap(({ title, text, link }) => [title, text, link.title]),
  ...DUTCH_STAGES.flatMap(({ title, note }) => [title, note]),
  ...DUTCH_STEPS.flatMap((step) => [step.title, step.summary, step.howTo, step.rule, step.officialLink.title, step.see?.title]),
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
    '/partner', '/stay',
    ...ARTICLES.flatMap(({ slug, sections }) => [`/articles/${slug}`, ...sections.map(({ id }) => `/articles/${slug}#${id}`)]),
  ])
  for (const { officialLink, see } of DUTCH_STEPS) {
    assert.match(officialLink.url, /^https:\/\//)
    if (see) assert.ok(anchors.has(see.href), see.href)
  }
})

test('step ids are unique and ticks can be saved', () => {
  assert.equal(new Set(DUTCH_STEPS.map(({ id }) => id)).size, DUTCH_STEPS.length)
  assert.ok(isStorageKey(DUTCH_STORAGE_KEY))
})
