import assert from 'node:assert/strict'
import test from 'node:test'
import { HELP_CHECKED, HELP_CITIES, HELP_NEEDS, helpByNeed, NATIONAL_HELP } from './freeHelp.js'

const places = HELP_CITIES.flatMap((city) => city.places)
const all = [...NATIONAL_HELP, ...places]

test('every entry says what it does, for whom and what it costs, in English and Persian', () => {
  for (const item of all) {
    for (const field of ['what', 'who', 'cost']) {
      assert.ok(item[field].en, `${item.id} ${field} en`)
      assert.match(item[field].fa, /[\u0600-\u06ff]/, `${item.id} ${field} fa`)
    }
    assert.ok(item.dutchName, item.id)
    for (const link of [item.link, item.more].filter(Boolean)) {
      assert.ok(link.text.en && link.text.fa, `${item.id} link text`)
    }
  }
  for (const item of [...NATIONAL_HELP, ...HELP_CITIES, ...HELP_NEEDS]) assert.ok(item.name.en && item.name.fa, item.id)
})

test('every entry has an https official page and states no amounts', () => {
  assert.equal(JSON.stringify(all).includes('€'), false)
  for (const link of all.flatMap((item) => [item.link, item.more].filter(Boolean))) {
    assert.equal(link.url.startsWith('https://'), true, link.url)
  }
})

test('ids are unique, because search opens an entry by its id', () => {
  const ids = [...all, ...HELP_CITIES.map(({ id }) => ({ id: `city-${id}` }))].map(({ id }) => id)
  assert.equal(new Set(ids).size, ids.length)
})

test('without a chosen need every service is shown exactly once', () => {
  const shown = helpByNeed('').flatMap((need) => need.items.map(({ id }) => id))
  assert.deepEqual([...shown].sort(), NATIONAL_HELP.map(({ id }) => id).sort())
})

test('every need has help, and also shows services listed under another need', () => {
  for (const { id } of HELP_NEEDS) assert.ok(helpByNeed(id)[0].items.length > 0, id)
  assert.ok(helpByNeed('work')[0].items.some(({ id }) => id === 'legal-desk'))
})

test('the day of the last check is a date', () => {
  assert.match(HELP_CHECKED, /^\d{4}-\d{2}-\d{2}$/)
})
