import assert from 'node:assert/strict'
import test from 'node:test'
import { cardPlace } from './cardPlace.js'

const view = { width: 390, height: 800 }
const card = { width: 320, height: 200 }

test('the card is under the word, and above it near the end of the window', () => {
  assert.deepEqual(cardPlace({ left: 150, right: 250, top: 100, bottom: 120 }, card, view), { left: 40, top: 128 })
  assert.deepEqual(cardPlace({ left: 150, right: 250, top: 700, bottom: 720 }, card, view), { left: 40, top: 492 })
})

test('the card stays inside the window', () => {
  assert.equal(cardPlace({ left: 0, right: 40, top: 100, bottom: 120 }, card, view).left, 16)
  assert.equal(cardPlace({ left: 350, right: 390, top: 100, bottom: 120 }, card, view).left, 54)
  const low = cardPlace({ left: 150, right: 250, top: 140, bottom: 160 }, card, { width: 800, height: 300 })
  assert.ok(low.top >= 16 && low.top + card.height <= 284)
})
