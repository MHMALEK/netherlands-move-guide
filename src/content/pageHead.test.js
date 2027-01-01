import assert from 'node:assert/strict'
import test from 'node:test'
import { GUIDE_PLANS } from './guidePlans.js'
import { LISTS } from './lists.js'
import { headFor, isIndexed, PAGE_HEADS, pageAddresses, shorten, topicHead } from './pageHead.js'
import { USEFUL_PAGES } from './usefulPages.js'

test('every plan and useful page has its own title and description in both languages', () => {
  for (const { href } of [...LISTS, ...GUIDE_PLANS, ...USEFUL_PAGES]) {
    assert.ok(PAGE_HEADS[href], href)
    for (const language of ['en', 'fa']) {
      assert.ok(PAGE_HEADS[href].title[language], `${href} title ${language}`)
      assert.ok(PAGE_HEADS[href].description[language], `${href} description ${language}`)
    }
  }
})

test('no two pages share a title', () => {
  for (const language of ['en', 'fa']) {
    const titles = Object.values(PAGE_HEADS).map((head) => head.title[language])
    assert.equal(new Set(titles).size, titles.length)
  }
})

test('the site name is there once, and a page without words of its own uses what it shows', () => {
  assert.equal(headFor({ pathname: '/x', language: 'en', title: 'Bikes', description: 'About bikes' }).title, 'Bikes | hometo.nl')
  assert.equal(headFor({ pathname: '/x', language: 'en', title: 'Bikes', description: 'About bikes' }).description, 'About bikes')
})

test('a Persian page is its own canonical, and names the English one', () => {
  assert.deepEqual(pageAddresses('/how', 'fa'), {
    en: 'https://www.hometo.nl/how',
    fa: 'https://www.hometo.nl/fa/how',
    canonical: 'https://www.hometo.nl/fa/how',
  })
})

test('a long description ends at a sentence or a word', () => {
  assert.equal(shorten('One two three. Four five six.', 20), 'One two three.')
  assert.equal(shorten('One two three four five', 12), 'One two…')
})

test('a topic says which country it is about', () => {
  assert.equal(topicHead('doctor', '', '', 'en').title, 'Find a doctor (GP) in the Netherlands')
  assert.equal(topicHead('flight', 'Book your flight', '', 'en').title, 'Book your flight: moving to the Netherlands')
  assert.equal(topicHead('bsn', '', '', 'fa').title, 'گرفتن BSN در هلند')
})

test('old and unknown addresses stay out of search engines', () => {
  for (const path of ['/how', '/topic/bsn', '/articles/x', '/letters/cjib']) assert.ok(isIndexed(path), path)
  for (const path of ['/fr', '/nope', '/shared/new', '/global/post/x']) assert.ok(!isIndexed(path), path)
})
