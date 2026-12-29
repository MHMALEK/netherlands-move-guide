import assert from 'node:assert/strict'
import test from 'node:test'
import { GUIDE_NAV } from './guides.js'
import { PLACES } from './places.js'
import { TIMELINES } from './timelines.js'
import { USEFUL_PAGES } from './usefulPages.js'

test('the menu includes the chooser, every stored timeline and every useful page', () => {
  const hrefs = [...GUIDE_NAV, ...USEFUL_PAGES].map((item) => item.href)
  assert.equal(hrefs[0], '/start')
  for (const timeline of TIMELINES) {
    assert.equal(timeline.stored, true)
    assert.ok(PLACES[timeline.id], `${timeline.id} has a sign`)
    assert.ok(hrefs.includes(timeline.href))
  }
  assert.ok(hrefs.includes('/words'))
  assert.ok(hrefs.includes('/urgent-help'))
  assert.ok(hrefs.includes('/scams'))
  assert.ok(hrefs.includes('/apps'))
  assert.ok(hrefs.includes('/websites'))
  assert.ok(hrefs.includes('/government'))
  assert.ok(hrefs.includes('/articles'))
  assert.equal(hrefs.includes('/guides'), false, 'nothing is stored there')
})
