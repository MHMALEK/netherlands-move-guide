import assert from 'node:assert/strict'
import test from 'node:test'
import { SCAMS } from './scams.js'
import { URGENT_HELP } from './urgentHelp.js'
import { WORDS } from './words.js'

function links(items) {
  return items.map((item) => item.officialLink.url)
}

test('words include the terms that show up on letters', () => {
  assert.deepEqual(
    WORDS.map((item) => item.term),
    ['BSN', 'DigiD', 'Gemeente', 'Huisarts', 'Eigen risico', 'BRP', 'IND', 'MVV', 'Belastingdienst', 'Toeslagen'],
  )
})

test('urgent help is the police numbers, the after-hours doctor, and a lost passport', () => {
  assert.deepEqual(
    URGENT_HELP.map((item) => item.id),
    ['police', 'after-hours-doctor', 'lost-passport'],
  )
  const text = JSON.stringify(URGENT_HELP)
  assert.equal(text.includes('112'), true)
  assert.equal(text.includes('0900-8844'), true)
  assert.equal(text.includes('politie.nl'), true)
})

test('scams are only the three with an official page', () => {
  assert.deepEqual(
    SCAMS.map((item) => item.id),
    ['rental-fraud', 'fake-government', 'door-to-door'],
  )
})

test('every item has an https official page and states no amounts', () => {
  const text = JSON.stringify({ WORDS, URGENT_HELP, SCAMS })
  assert.equal(text.includes('€'), false)
  assert.equal(text.includes('385'), false)
  for (const url of [...links(WORDS), ...links(URGENT_HELP), ...links(SCAMS)]) {
    assert.equal(url.startsWith('https://'), true, url)
  }
})
