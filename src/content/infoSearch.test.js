import assert from 'node:assert/strict'
import test from 'node:test'
import { firstGroups, plain, repeatsLast, searchInfo, searchWords } from './infoSearch.js'

const entries = [
  { type: 'apps', id: 'a', title: 'Banking apps', text: 'ING, Rabobank' },
  { type: 'tasks', id: 'b', title: 'Open a bank account', text: '' },
  { type: 'words', id: 'c', title: 'DigiD', text: 'The login for government services' },
  { type: 'words', id: 'd', title: 'BSN', text: 'Needed for a DigiD', also: 'burger service nummer' },
]
const types = ['tasks', 'words', 'apps']

test('results come per type, in the given order', () => {
  assert.deepEqual(searchInfo(entries, 'bank', types).map((group) => group.type), ['tasks', 'apps'])
})

test('a match in the title comes before one in the text', () => {
  assert.deepEqual(searchInfo(entries, 'digid', types)[0].items.map((item) => item.id), ['c', 'd'])
})

test('every word must be there, also in the hidden terms', () => {
  assert.equal(searchInfo(entries, 'digid login', types)[0].total, 1)
  assert.equal(searchInfo(entries, 'nummer', types)[0].items[0].id, 'd')
  assert.deepEqual(searchInfo(entries, 'zzz', types), [])
})

test('one letter or nothing gives no results', () => {
  assert.deepEqual(searchInfo(entries, ' ', types), [])
  assert.deepEqual(searchInfo(entries, 'b', types), [])
})

test('finds a Persian word however it is typed', () => {
  assert.equal(plain('كارت‌ملي'), plain('کارتملی'))
  assert.equal(plain('بیمهٔ درمانی'), plain('بیمه درمانی'))
  assert.equal(plain('ادارۀ'), plain('اداره'))
  assert.equal(plain('۱۱۲'), '112')
  assert.equal(plain('آب'), plain('اب'))
})

test('a whole question is about its telling words', () => {
  assert.deepEqual(searchWords('How do I find a doctor?'), ['doctor'])
  assert.deepEqual(searchWords('چطور دکتر پیدا کنم؟'), ['دکتر'])
  assert.deepEqual(searchWords('چطور کار پیدا کنم؟'), ['کار'])
  assert.deepEqual(searchWords('where is it'), ['where', 'is', 'it'])
  assert.equal(searchInfo(entries, 'How do I open a bank account?', types)[0].items[0].id, 'b')
})

test('without an entry that has every word, the closest ones come, and say so', () => {
  const groups = searchInfo(entries, 'digid purple', types)
  assert.deepEqual(groups.map((group) => group.items[0].id), ['c'])
  assert.equal(groups[0].partial, true)
  assert.equal(searchInfo(entries, 'digid', types)[0].partial, false)
})

test('a short word counts only at the start of a word', () => {
  assert.deepEqual(searchInfo([{ type: 'words', id: 'x', title: 'Find a home' }], 'ind', types), [])
})

test('the best groups come first, the others wait, and both keep their order', () => {
  const group = (type, rank) => ({ type, rank })
  const groups = [group('urgent', 1), group('howto', 2), group('plans', undefined), group('words', 9), group('apps', 5)]
  const { first, rest } = firstGroups(groups, 3)
  assert.deepEqual(first.map(({ type }) => type), ['urgent', 'plans', 'words'])
  assert.deepEqual(rest.map(({ type }) => type), ['howto', 'apps'])
  assert.deepEqual(firstGroups(groups, 9).rest, [])
})

test('a guide goes before a place to see that matches as well', () => {
  const groups = [{ type: 'articles', rank: 4, titled: true }, { type: 'explore', rank: 5, titled: true }]
  assert.deepEqual(firstGroups(groups, 1).first.map(({ type }) => type), ['articles'])
})

test('the same step of another plan comes after the other results', () => {
  const items = [{ id: 1, title: 'Visa' }, { id: 2, title: 'Visa' }, { id: 3, title: 'Card' }]
  assert.deepEqual(repeatsLast(items).map(({ id }) => id), [1, 3, 2])
})

test('a word of two letters does not find the words that only begin with it, unless nothing else has it', () => {
  const entries = [
    { type: 'howto', id: 'ill', title: 'مریض شده‌ام', also: 'تب سرفه' },
    { type: 'howto', id: 'licence', title: 'تبدیل گواهینامه' },
  ]
  const found = (query) => searchInfo(entries, query, ['howto']).flatMap(({ items }) => items.map(({ id }) => id))
  assert.deepEqual(found('تب دارم'), ['ill'])
  assert.deepEqual(found('گو'), ['licence'])
})
