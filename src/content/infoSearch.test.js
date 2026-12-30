import assert from 'node:assert/strict'
import test from 'node:test'
import { plain, searchInfo } from './infoSearch.js'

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
