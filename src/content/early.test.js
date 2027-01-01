import assert from 'node:assert/strict'
import test from 'node:test'
import { ARTICLES } from './articles/index.js'
import { EARLY, EARLY_GROUPS } from './early.js'
import { HOWTO } from './howTo.js'
import { TIPS } from './tips.js'
import { USEFUL_PAGES } from './usefulPages.js'

const PERSIAN = /[\u0600-\u06ff]/

test('there are ten, as the title of the page says, in the order of their groups', () => {
  assert.equal(EARLY.length, 10)
  const groups = EARLY_GROUPS.map(({ id }) => id)
  const order = EARLY.map(({ group }) => groups.indexOf(group))
  assert.deepEqual(order, [...order].sort())
  assert.deepEqual([...new Set(order)], [0, 1])
})

test('their ids are not used by the tips on the same page', () => {
  const ids = [...EARLY, ...TIPS].map(({ id }) => id)
  assert.equal(new Set(ids).size, ids.length)
})

test('each one has both languages, an official page, and no amounts', () => {
  assert.ok(!JSON.stringify(EARLY).includes('€'))
  for (const item of EARLY) {
    assert.ok(item.links.length, item.id)
    for (const { url } of item.links) assert.ok(url.startsWith('https://'), item.id)
    for (const text of [item.title, item.text, item.more, item.todo, item.who, item.see.title, ...item.links.map(({ title }) => title)].filter(Boolean)) {
      assert.match(text.fa, PERSIAN, item.id)
      assert.ok(text.en && !PERSIAN.test(text.en), item.id)
    }
  }
})

test('what shows at first stays a one-minute read', () => {
  const words = EARLY.flatMap(({ title, text }) => [title, text]).map(({ en }) => en.split(/\s+/).length)
  const total = words.reduce((sum, count) => sum + count, 0)
  assert.ok(total <= 240, `${total} words`)
})

test('a link to another page of the site leads to something that exists', () => {
  for (const { see } of EARLY) {
    const [path, id] = see.href.split('#')
    if (path.startsWith('/articles/')) assert.ok(ARTICLES.some(({ slug }) => path.endsWith(`/${slug}`)), see.href)
    else assert.ok(USEFUL_PAGES.some(({ href }) => href === path), see.href)
    if (id) assert.ok(HOWTO.some((item) => item.id === id), see.href)
  }
})
