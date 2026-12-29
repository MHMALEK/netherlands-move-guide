import assert from 'node:assert/strict'
import test from 'node:test'
import { PLACES } from './places.js'
import { SCAMS } from './scams.js'
import { URGENT_HELP } from './urgentHelp.js'
import { inLanguage, pageForStep, USEFUL_PAGES } from './usefulPages.js'

test('every useful page has a title and a summary in each language', () => {
  for (const page of USEFUL_PAGES) {
    assert.ok(PLACES[page.id], `${page.id} has a sign`)
    for (const language of ['en', 'fa', 'fr']) {
      assert.ok(page.short[language], `${page.id} short ${language}`)
      assert.ok(page.title[language], `${page.id} title ${language}`)
      assert.ok(page.summary[language], `${page.id} summary ${language}`)
    }
  }
  assert.equal(inLanguage(USEFUL_PAGES[0].title, 'nl'), 'Urgent help')
})

test('links from a step open an entry that exists', () => {
  const entry = (title) => pageForStep(title).href.split('#')[1]
  assert.ok(SCAMS.some((item) => item.id === entry('Find long-term housing')))
  assert.ok(URGENT_HELP.some((item) => item.id === entry('GP registration')))
  assert.equal(pageForStep('Dutch apps').href, '/apps')
  assert.equal(pageForStep('Flight'), null)
  assert.equal(pageForStep(undefined), null)
})
