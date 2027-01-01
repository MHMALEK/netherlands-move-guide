import assert from 'node:assert/strict'
import test from 'node:test'
import { APP_GROUPS, APP_GUIDE, APP_STAGES, buildAppGroups } from './appGuide.js'
import { scamEntry, wordEntry } from './entries.js'
import { AFTER_A_SCAM, SCAMS } from './scams.js'
import { taskLink } from './taskNames.js'
import { TIP_GROUPS, TIPS } from './tips.js'
import { URGENT_HELP } from './urgentHelp.js'
import { WORD_GROUPS, WORDS } from './words.js'

const ids = (items) => items.map((item) => item.id)
const COLLECTIONS = { WORDS, URGENT_HELP, SCAMS, TIPS }

test('the word ids that other pages link to stay', () => {
  for (const id of [
    'bsn', 'digid', 'gemeente', 'huisarts', 'eigen-risico', 'brp', 'ind', 'mvv', 'belastingdienst', 'toeslagen',
    'aanslag', 'bezwaar', 'aanmaning', 'dagtekening', 'loonstrook',
  ]) {
    assert.ok(ids(WORDS).includes(id), id)
  }
})

test('every word says how it sounds, what it means and what to do', () => {
  for (const word of WORDS) {
    assert.ok(word.say && word.meaning && word.todo, word.id)
    assert.ok(wordEntry(word).also.includes(word.todo), word.id)
  }
})

test('every scam says how to notice it and what to do', () => {
  for (const id of ['rental-fraud', 'fake-government', 'door-to-door']) assert.ok(ids(SCAMS).includes(id), id)
  for (const scam of SCAMS) {
    assert.ok(scam.signs.length > 1 && scam.todo, scam.id)
    assert.equal(scamEntry(scam).parts.length, 2)
  }
  assert.deepEqual(ids(AFTER_A_SCAM), ['bank', 'helpdesk', 'police'])
})

test('urgent help is the police numbers, the after-hours doctor, 113, and a lost passport', () => {
  assert.deepEqual(ids(URGENT_HELP), ['police', 'after-hours-doctor', 'suicide-prevention', 'lost-passport'])
  const text = JSON.stringify(URGENT_HELP)
  assert.equal(text.includes('112'), true)
  assert.equal(text.includes('0900-8844'), true)
  assert.equal(text.includes('politie.nl'), true)
})

test('every item has an https official page and states no amounts', () => {
  const text = JSON.stringify({ ...COLLECTIONS, APP_GUIDE, APP_GROUPS, AFTER_A_SCAM })
  assert.equal(text.includes('€'), false)
  assert.equal(text.includes('385'), false)
  for (const item of Object.values(COLLECTIONS).flat()) {
    assert.equal(item.officialLink.url.startsWith('https://'), true, item.id)
  }
  for (const app of APP_GUIDE) {
    assert.equal(app.href.startsWith('https://'), true, app.id)
    if (app.source) assert.equal(app.source.url.startsWith('https://'), true, app.id)
  }
})

test('ids are unique, and every group and task exists', () => {
  const lists = [
    [WORDS, WORD_GROUPS],
    [TIPS, TIP_GROUPS],
    [APP_GUIDE, APP_GROUPS],
    [SCAMS, null],
  ]
  for (const [items, groups] of lists) {
    assert.equal(new Set(ids(items)).size, items.length)
    for (const item of items) {
      if (groups) assert.ok(ids(groups).includes(item.group), item.id)
      if (item.task) assert.ok(taskLink(item.task), item.id)
    }
    for (const group of groups ?? []) {
      if (groups !== APP_GROUPS) assert.ok(items.some((item) => item.group === group.id), group.id)
    }
  }
})

test('a tip that leads to another entry leads to one that exists', () => {
  for (const { see } of TIPS.filter((tip) => tip.see)) {
    const [path, id] = see.href.split('#')
    const found = path === '/words' ? ids(WORDS).includes(id) : APP_GUIDE.some((app) => app.id === id && path === `/apps/${app.group}`)
    assert.ok(found, see.href)
  }
})

test('an app that is explained here is shown once, and the other stored apps keep their place', () => {
  const stored = {
    a: {
      category: { slug: { current: 'banking-payments' } },
      apps: [
        { _id: '1', title: 'Tikkie', description: 'old text', websiteLink: 'https://www.tikkie.me' },
        { _id: '2', title: 'Wise', description: 'Transfers', websiteLink: 'https://wise.com' },
      ],
    },
    b: { category: { slug: { current: 'brand-new' } }, apps: [{ _id: '3', title: 'New', websiteLink: 'https://new.example' }] },
  }
  const groups = buildAppGroups(stored)
  const money = groups.find((group) => group.id === 'money').items
  assert.equal(money.filter((app) => app.title === 'Tikkie').length, 1)
  assert.equal(money.at(-1).title, 'Wise')
  assert.equal(groups.at(-1).items[0].title, 'New')
})

test('the first apps are there without the stored ones', () => {
  const shown = buildAppGroups(null).flatMap((group) => ids(group.items))
  for (const stage of APP_STAGES) {
    for (const id of stage.apps) assert.ok(shown.includes(id), id)
  }
})
