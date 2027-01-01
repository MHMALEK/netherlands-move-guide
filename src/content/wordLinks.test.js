import assert from 'node:assert/strict'
import test from 'node:test'
import { HOWTO } from './howTo.js'
import { loadPersian } from './persian.js'
import { doublePhrases, linkWords, QUESTION_PHRASES, WORD_PHRASES } from './wordLinks.js'
import { WORDS } from './words.js'

await loadPersian()

const found = (text, language) =>
  linkWords([text], language)[0]
    .filter((part) => part.entry)
    .map((part) => [part.text, part.entry.href])

test('every phrase leads to a word or question that exists, and to one only', () => {
  const words = WORDS.map(({ id }) => id)
  const questions = HOWTO.map(({ id }) => id)
  for (const [id, { ask }] of Object.entries(WORD_PHRASES)) {
    assert.ok(words.includes(id), id)
    if (ask) assert.ok(questions.includes(ask), ask)
  }
  for (const id of Object.keys(QUESTION_PHRASES)) assert.ok(questions.includes(id), id)
  for (const language of ['en', 'fa']) assert.deepEqual(doublePhrases(language), [])
})

test('every Dutch word on the words page links by itself', () => {
  for (const { id, term } of WORDS) {
    for (const name of term.split(' / ')) assert.deepEqual(found(`Read the ${name}, please.`, 'en'), [[name, `/words#${id}`]], name)
  }
})

test('the text itself never changes', () => {
  const texts = ['Ask your GP for a referral.', 'در شهرداری (gemeente) ثبت‌نام کنید و BSN بگیرید.', '', 'Nothing here']
  for (const language of ['en', 'fa']) {
    assert.deepEqual(linkWords(texts, language).map((parts) => parts.map(({ text }) => text).join('')), texts)
  }
})

test('only the first mention links, also across texts', () => {
  const parts = linkWords(['Go to the municipality. The gemeente helps.', 'Your municipality again, and your BSN.'])
  assert.deepEqual(parts.map((list) => list.filter(({ entry }) => entry).map(({ text }) => text)), [['municipality'], ['BSN']])
})

test('one paragraph has two links at most, and a word left out links later', () => {
  const parts = linkWords(['You need a BSN, DigiD and a bank account.', 'Open a bank account.'])
  assert.deepEqual(parts.map((list) => list.filter(({ entry }) => entry).map(({ text }) => text)), [['BSN', 'DigiD'], ['bank account']])
})

test('the longest phrase wins, and endings belong to the word', () => {
  assert.deepEqual(found('Pay the security deposit.'), [['security deposit', '/words#borg']])
  assert.deepEqual(found('GPs and dentists'), [['GPs', '/words#huisarts'], ['dentists', '/how/dentist']])
  assert.deepEqual(found('شهرداری‌ها و پزشک خانواده‌تان', 'fa'), [['شهرداری‌ها', '/words#gemeente'], ['پزشک خانواده‌تان', '/words#huisarts']])
})

test('Persian is found with and without vowel marks and half spaces', () => {
  for (const text of ['بیمهٔ درمانی', 'بیمه درمانی']) assert.deepEqual(found(text, 'fa'), [[text, '/how/health-insurance']])
  for (const text of ['دندان‌پزشک', 'دندانپزشک', 'دندان پزشک']) assert.deepEqual(found(text, 'fa'), [[text, '/how/dentist']])
})

test('no links inside other words or addresses', () => {
  for (const text of ['Find a kind friend', 'www.ind.nl', 'digid.nl', 'info@digid.nl', 'the cyborg', 'depositary']) assert.deepEqual(found(text), [], text)
})

test('a word offers its question, in the language of the page', () => {
  const [{ entry }] = linkWords(['BSN'], 'fa')[0]
  assert.equal(entry.ask.href, '/how/bsn')
  assert.match(entry.ask.title, /[\u0600-\u06ff]/)
  assert.match(entry.text, /[\u0600-\u06ff]/)
})
