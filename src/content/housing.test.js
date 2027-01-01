import assert from 'node:assert/strict'
import test from 'node:test'
import { ARTICLES } from './articles/index.js'
import { NATIONAL_HELP } from './freeHelp.js'
import { GUIDE_PLANS } from './guidePlans.js'
import { HOUSING_FIGURES, HOUSING_MORE, HOUSING_ROUTES, HOUSING_SITES, HOUSING_STEPS, housingRoute, housingStages } from './housing.js'
import { LISTS } from './lists.js'
import { PICTOGRAMS, PLAN_PICTURES } from './pictograms.js'
import { isStorageKey } from './tickLists.js'

const PERSIAN = /[\u0600-\u06ff]/
const sites = Object.values(HOUSING_SITES).flat()
const figures = Object.values(HOUSING_FIGURES).flat()
const more = Object.values(HOUSING_MORE).flat()
const stages = HOUSING_ROUTES.flatMap((route) => route.stages)
const texts = [
  ...[...HOUSING_ROUTES, ...more].flatMap(({ title, text }) => [title, text]),
  ...stages.flatMap(({ title, note }) => [title, note]),
  ...HOUSING_STEPS.flatMap((step) => [step.title, step.summary, step.howTo, step.rule, step.whatToBring, step.officialLink.title]),
  ...sites.flatMap((group) => [group.title, ...group.sites.map(({ text }) => text)]),
  ...figures.flatMap(({ name, value }) => [name, value]),
  ...GUIDE_PLANS.flatMap(({ title, summary }) => [title, summary]),
].filter(Boolean)

test('every text is there in English and Persian', () => {
  for (const text of texts) {
    assert.ok(text.en && !PERSIAN.test(text.en), text.en)
    assert.match(text.fa, PERSIAN, text.en)
  }
})

test('every step, site and amount leads to a page, and amounts are in one place', () => {
  const urls = [...HOUSING_STEPS.map((step) => step.officialLink.url), ...sites.flatMap((group) => group.sites.map(({ url }) => url)), ...figures.map(({ url }) => url)]
  for (const url of urls) assert.match(url, /^https:\/\//)
  assert.equal(JSON.stringify(HOUSING_ROUTES).includes('€'), false)
})

test('step ids are unique, belong to their plan, and open it', () => {
  assert.equal(new Set(HOUSING_STEPS.map(({ id }) => id)).size, HOUSING_STEPS.length)
  for (const route of HOUSING_ROUTES) {
    for (const stage of housingStages(route.id, 'fa')) {
      assert.equal(housingRoute(`#${stage.id}`), route.id)
      for (const step of stage.steps) assert.equal(housingRoute(`#step-${step.id}`), route.id)
    }
  }
  assert.equal(housingRoute(''), 'rent')
})

test('the pages to read next exist', () => {
  for (const { href, picture } of more) {
    const [page, anchor] = href.split('#')
    if (anchor) assert.ok(page === '/help' && NATIONAL_HELP.some(({ id }) => id === anchor), href)
    else assert.ok(ARTICLES.some(({ slug }) => `/articles/${slug}` === page), href)
    assert.ok(PICTOGRAMS[picture], picture)
  }
})

test('a plan of one subject can be saved, has a picture, and stays out of the menu', () => {
  for (const { id, href, storageKey } of GUIDE_PLANS) {
    assert.ok(isStorageKey(storageKey))
    assert.ok(PICTOGRAMS[PLAN_PICTURES[id]], id)
    assert.ok(!LISTS.some((list) => list.href === href), href)
  }
})
