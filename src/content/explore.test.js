import assert from 'node:assert/strict'
import test from 'node:test'
import { EXPLORE, EXPLORE_GROUPS, exploreGroupsIn, exploreIn } from './explore.js'
import { HOWTO, howToEntry } from './howTo.js'
import { searchInfo } from './infoSearch.js'
import { PICTOGRAMS, SUBJECT_PICTURES } from './pictograms.js'

const PERSIAN = /[\u0600-\u06ff]/

test('every place is in a group, once, and every group has a picture and entries', () => {
  assert.equal(new Set(EXPLORE.map(({ id }) => id)).size, EXPLORE.length)
  assert.equal(exploreGroupsIn('en').flatMap(({ items }) => items).length, EXPLORE.length)
  for (const group of EXPLORE_GROUPS) {
    assert.ok(EXPLORE.some((item) => item.group === group.id), group.id)
    assert.ok(PICTOGRAMS[SUBJECT_PICTURES[group.id]], group.id)
  }
})

test('every text is there in English and Persian, with a page to check and no prices', () => {
  for (const item of EXPLORE) {
    for (const text of [item.title, item.text]) {
      assert.match(text.fa, PERSIAN, item.id)
      assert.doesNotMatch(text.en, PERSIAN, item.id)
    }
    assert.ok(item.href.startsWith('https://'), item.id)
    // One line each. The page behind the link tells the rest.
    assert.ok(item.text.en.length <= 130, item.id)
  }
  assert.doesNotMatch(JSON.stringify(EXPLORE), /€|euro|یورو/)
})

test('people find places in both languages, and practical questions still come first', () => {
  const find = (query, types) => {
    const language = PERSIAN.test(query) ? 'fa' : 'en'
    const entries = [
      ...HOWTO.map((item) => ({ type: 'howto', ...howToEntry(item, language) })),
      ...EXPLORE.map((item) => ({ type: 'explore', ...exploreIn(item, language) })),
    ]
    return searchInfo(entries, query, types)
  }
  const first = (query) => find(query, ['explore'])[0]?.items[0].id
  assert.equal(first('tulips'), 'tulips')
  assert.equal(first('museum card'), 'museum-pass')
  assert.equal(first('لاله'), 'tulips')
  assert.equal(first('شهربازی'), 'efteling')
  assert.equal(find('driving license exchange', ['howto', 'explore'])[0].type, 'howto')
})
