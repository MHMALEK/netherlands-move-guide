import assert from 'node:assert/strict'
import test from 'node:test'
import { readHowTo, readOfficialLink, readWhatToBring } from './stepDetails.js'

test('a plain how-to is kept', () => {
  assert.deepEqual(readHowTo({ description: '  Book the appointment.  ' }), {
    kind: 'text',
    text: 'Book the appointment.',
  })
})

test('stored portable text is kept', () => {
  const blocks = [{ _type: 'block', children: [{ text: 'Register at the municipality.' }] }]
  assert.deepEqual(readHowTo({ description: blocks }), { kind: 'blocks', value: blocks })
})

test('a blank how-to stays empty', () => {
  assert.equal(readHowTo({ description: '   ' }), null)
  assert.equal(readHowTo({}), null)
  assert.equal(readHowTo({ description: [] }), null)
})

test('an official link object is kept', () => {
  assert.deepEqual(
    readOfficialLink({
      moreInfoLink: { title: 'DigiD Registration', url: 'https://www.digid.nl' },
    }),
    { url: 'https://www.digid.nl', title: 'DigiD Registration' },
  )
})

test('a plain official url is kept', () => {
  assert.deepEqual(readOfficialLink({ officialLink: 'https://ind.nl/en/short-stay' }), {
    url: 'https://ind.nl/en/short-stay',
    title: '',
  })
})

test('a missing official link stays empty', () => {
  assert.equal(readOfficialLink({}), null)
  assert.equal(readOfficialLink({ moreInfoLink: { title: 'Nowhere' } }), null)
  assert.equal(readOfficialLink({ officialLink: 'not a url' }), null)
})

test('what to bring is shown only when stored', () => {
  assert.equal(readWhatToBring({ whatToBring: ' Passport and rental contract. ' }), 'Passport and rental contract.')
  assert.equal(readWhatToBring({ whatToBring: ['Passport', ' ', 'Contract'] }), 'Passport\nContract')
  assert.equal(readWhatToBring({}), null)
  assert.equal(readWhatToBring({ whatToBring: '  ' }), null)
  assert.equal(readWhatToBring({ whatToBring: [] }), null)
})
