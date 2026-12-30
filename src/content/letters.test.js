import assert from 'node:assert/strict'
import test from 'node:test'
import { ANY_LETTER, findSender, LETTER_HELP, SENDER_GROUPS, SENDERS, URGENCY } from './letters.js'
import { SCAMS } from './scams.js'
import { WORDS } from './words.js'

const letters = SENDERS.flatMap((sender) => sender.letters)

test('every sender is in a group and says how to check that a letter is real', () => {
  const groups = SENDER_GROUPS.map((group) => group.id)
  for (const sender of SENDERS) {
    assert.ok(groups.includes(sender.group), sender.id)
    assert.ok(sender.letters.length > 0, sender.id)
    assert.ok(sender.real.checks.length > 0, sender.id)
    assert.ok(sender.real.link, sender.id)
  }
  assert.equal(new Set(SENDERS.map((sender) => sender.id)).size, SENDERS.length)
  assert.equal(findSender('nobody'), null)
  // `/letters/other` is the page for any other letter.
  assert.equal(findSender('other'), null)
})

test('every letter says what it is, how urgent it is, what to do and where that is written', () => {
  assert.equal(new Set(letters.map((letter) => letter.id)).size, letters.length)
  for (const letter of letters) {
    assert.ok(letter.dutch && letter.name && letter.meaning, letter.id)
    assert.ok(URGENCY[letter.urgency], letter.id)
    assert.ok(letter.steps.length > 0, letter.id)
    assert.ok(letter.link, letter.id)
    if (letter.urgency !== 'calm') assert.ok(letter.deadline, `${letter.id} has a deadline`)
  }
})

test('links are https and no amount of money is stored', () => {
  const text = JSON.stringify({ SENDERS, ANY_LETTER, LETTER_HELP })
  assert.equal(text.includes('€'), false)
  assert.equal(text.includes('http://'), false)
})

test('the words and scams pages have the entries the letters lead to', () => {
  for (const sender of SENDERS.filter((item) => item.word)) {
    assert.ok(WORDS.some((word) => word.id === sender.word), sender.id)
  }
  assert.ok(SCAMS.some((scam) => scam.id === 'fake-government'))
})
