import assert from 'node:assert/strict'
import test from 'node:test'
import { ARTICLES } from './articles/index.js'
import { PAGE_HEADS } from './pageHead.js'
import {
  COMPARE_PATH,
  COMPARE_ROWS,
  COMPARED,
  findPermit,
  LESS_COMMON,
  OTHER_PERMITS,
  PERMIT_GROUPS,
  PERMIT_ROUTES,
  permitPath,
  PERMITS,
  PERMITS_CHECKED,
} from './permits.js'

const PERSIAN = /[\u0600-\u06ff]/
const pages = new Set([...Object.keys(PAGE_HEADS), COMPARE_PATH, ...PERMITS.map(({ id }) => permitPath(id)), ...ARTICLES.map(({ slug }) => `/articles/${slug}`)])

/** Every `{ en, fa }` in a piece of data. */
const textsIn = (value) => {
  if (!value || typeof value !== 'object') return []
  if ('en' in value && 'fa' in value) return [value]
  return Object.values(value).flatMap(textsIn)
}
const numbers = (text) => (text.match(/\d+(?:[.,]\d+)*/g) ?? []).map((number) => number.replace(/,/g, '')).sort()
const latin = (text) => text.replace(/[۰-۹]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)).replace(/٫/g, '.')

test('every text is there in English and Persian, with the same amounts', () => {
  const texts = textsIn([PERMITS, PERMIT_GROUPS, OTHER_PERMITS, COMPARED, COMPARE_ROWS, PERMIT_ROUTES])
  assert.ok(texts.length > 400)
  for (const { en, fa } of texts) {
    assert.ok(en && !PERSIAN.test(en), en)
    assert.ok(PERSIAN.test(fa), en)
    const amounts = [...en.matchAll(/€([\d.,]*\d)/g)].map(([, amount]) => amount.replace(/,/g, ''))
    if (amounts.includes('30000')) continue
    for (const amount of amounts) assert.ok(numbers(latin(fa)).includes(amount), `${en} / ${fa}`)
  }
})

test('every permit can be found from the first page, once', () => {
  const listed = [...PERMIT_GROUPS.flatMap(({ permits }) => permits), ...LESS_COMMON]
  assert.deepEqual([...listed].sort(), PERMITS.map(({ id }) => id).sort())
  assert.equal(new Set(listed).size, listed.length)
  assert.equal(findPermit('compare'), undefined)
})

test('every permit has the four facts, conditions, an order and its own IND page or embassy page', () => {
  assert.match(PERMITS_CHECKED, /^\d{4}-\d\d-\d\d$/)
  for (const { id, facts, needs, steps, links, see, more } of PERMITS) {
    assert.deepEqual(Object.keys(facts), ['fee', 'decision', 'valid', 'work'], id)
    assert.ok(needs.length >= 2 && steps.length >= 2 && see.length, id)
    assert.match(links[0].url, /^https:\/\/(ind\.nl\/en\/residence-permits|www\.netherlandsworldwide\.nl)\//, id)
    for (const { url } of links) assert.match(url, /^https:\/\//)
    for (const { href } of see) assert.ok(pages.has(href), `${id}: ${href}`)
    assert.equal(new Set(more.map((item) => item.id)).size, more.length, id)
  }
})

test('the comparison has an answer for each of the three', () => {
  for (const { id } of COMPARED) assert.ok(findPermit(id), id)
  for (const { id, cells, same } of COMPARE_ROWS) assert.ok(same ? !cells : cells.length === COMPARED.length, id)
})
