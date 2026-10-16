import assert from 'node:assert/strict'
import test from 'node:test'
import { applySettleInOfficial, SETTLE_IN_OFFICIAL } from './settleInLinks.js'
import { readOfficialLink, readWhatToBring } from './stepDetails.js'

test('a step with no link gets the stored official page', () => {
  const step = applySettleInOfficial({ title: 'Municipality registration' })
  assert.equal(
    readOfficialLink(step).url,
    'https://www.government.nl/faq/when-should-i-register-with-the-personal-records-database-as-a-resident',
  )
  assert.equal(readWhatToBring(step), 'Bring the documents your municipality asks for.')
})

test('an existing official link stays', () => {
  const step = applySettleInOfficial({
    title: 'DigiD',
    moreInfoLink: { title: 'DigiD Registration', url: 'https://www.digid.nl' },
  })
  assert.equal(readOfficialLink(step).url, 'https://www.digid.nl')
  assert.equal(readOfficialLink(step).title, 'DigiD Registration')
})

test('a stored what-to-bring is not replaced', () => {
  const step = applySettleInOfficial({
    title: 'Collect your residence permit (IND)',
    moreInfoLink: {
      title: 'IND Appointments',
      url: 'https://ind.nl/en/service-contact/make-an-appointment-with-the-ind',
    },
    whatToBring: 'Already stored.',
  })
  assert.equal(
    readOfficialLink(step).url,
    'https://ind.nl/en/service-contact/make-an-appointment-with-the-ind',
  )
  assert.equal(readWhatToBring(step), 'Already stored.')
})

test('the collect step keeps its link and gains what to bring from the how-to', () => {
  const step = applySettleInOfficial({
    title: 'Collect your residence permit (IND)',
    moreInfoLink: {
      title: 'IND Appointments',
      url: 'https://ind.nl/en/service-contact/make-an-appointment-with-the-ind',
    },
  })
  assert.equal(readOfficialLink(step).title, 'IND Appointments')
  assert.match(readWhatToBring(step), /passport/i)
})

test('a title with no official page stays empty', () => {
  const step = applySettleInOfficial({ title: 'Dutch apps' })
  assert.equal(readOfficialLink(step), null)
  assert.equal(readWhatToBring(step), null)
  assert.equal(SETTLE_IN_OFFICIAL['Dutch apps'], undefined)
  assert.equal(SETTLE_IN_OFFICIAL['Social life'], undefined)
})

test('every stored url is https and the map does not state amounts', () => {
  const text = JSON.stringify(SETTLE_IN_OFFICIAL)
  assert.equal(text.includes('€'), false)
  assert.equal(/\b10000\b|\b10,000\b/.test(text), false)
  for (const entry of Object.values(SETTLE_IN_OFFICIAL)) {
    if (!entry.officialLink) continue
    assert.equal(entry.officialLink.url.startsWith('https://'), true)
  }
})
