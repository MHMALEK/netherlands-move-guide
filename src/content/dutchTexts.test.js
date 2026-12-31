import assert from 'node:assert/strict'
import test from 'node:test'
import { emailText, fill, mailAddress, missingFields, needsLatin, piecesOf, placesIn, soundOf, valuesFor } from './dutchFill.js'
import { CALL_BASICS, CALL_OPENING, DUTCH_FIELDS, DUTCH_GROUPS, DUTCH_LABELS, DUTCH_TEXTS, dutchForQuestion, findDutchText } from './dutchTexts.js'
import { NATIONAL_HELP } from './freeHelp.js'
import { HOWTO } from './howTo.js'
import { searchInfo } from './infoSearch.js'
import { SCAMS } from './scams.js'

const PERSIAN = /[\u0600-\u06ff]/
const ids = (items) => items.map(({ id }) => id)
const bare = (text) => text.replace(/\{\w+\}/g, '')
const letters = (text) => /\p{L}/u.test(bare(text))

function checkLine(line, fields, where) {
  for (const language of ['nl', 'en', 'fa']) {
    assert.ok(line[language], `${where} ${language}`)
    assert.deepEqual(placesIn(line[language]).sort(), placesIn(line.nl).sort(), `${where}: ${line[language]}`)
  }
  if (letters(line.nl)) {
    assert.match(line.fa, PERSIAN, where)
    assert.doesNotMatch(line.nl + line.en, PERSIAN, where)
  }
  for (const field of placesIn(line.nl)) assert.ok(fields.includes(field), `${where} uses ${field}, which nobody can fill in`)
}

function checkSentence(sentence, fields, where) {
  checkLine(sentence, fields, where)
  assert.deepEqual(placesIn(sentence.say.en), placesIn(sentence.nl), where)
  assert.deepEqual(placesIn(sentence.say.fa), placesIn(sentence.nl), where)
  if (letters(sentence.nl)) {
    assert.match(sentence.say.fa, PERSIAN, where)
    assert.doesNotMatch(bare(sentence.say.fa), /[a-z]/i, where)
    assert.doesNotMatch(sentence.say.en, PERSIAN, where)
  }
  for (const field of placesIn(sentence.nl)) {
    for (const option of DUTCH_FIELDS[field].options ?? []) assert.ok(option.say, `${field}: ${option.nl} has no sound`)
  }
}

test('every situation is complete in Dutch, English and Persian', () => {
  assert.equal(new Set(ids(DUTCH_TEXTS)).size, DUTCH_TEXTS.length)
  for (const item of DUTCH_TEXTS) {
    assert.ok(ids(DUTCH_GROUPS).includes(item.group), item.id)
    assert.ok(item.fields.includes('name'), item.id)
    for (const text of [item.title, item.summary, item.note, item.link?.title, item.see?.title].filter(Boolean)) {
      assert.ok(text.en && !PERSIAN.test(text.en), item.id)
      assert.match(text.fa, PERSIAN, item.id)
    }
    for (const line of [item.subject, ...item.email]) checkLine(line, item.fields, item.id)
    for (const sentence of [...item.call, ...item.hear]) checkSentence(sentence, item.fields, item.id)
    assert.ok(item.email.at(-1).nl.endsWith('{name}'), item.id)
    if (item.link) assert.ok(item.link.url.startsWith('https://'), item.id)
    // A field that changes nothing should not be asked for.
    const used = JSON.stringify([item.subject, item.email, item.call])
    for (const field of item.fields) assert.ok(used.includes(`{${field}}`), `${item.id} asks for ${field} without using it`)
  }
  for (const sentence of [CALL_OPENING, ...CALL_BASICS]) checkSentence(sentence, ['name'], sentence.nl)
  for (const group of DUTCH_GROUPS) assert.ok(DUTCH_TEXTS.some((item) => item.group === group.id), group.id)
})

test('fields and labels have a text in both languages', () => {
  for (const [id, field] of Object.entries(DUTCH_FIELDS)) {
    assert.match(field.label.fa, PERSIAN, id)
    for (const line of [field.gap, ...(field.options ?? [])]) checkLine(line, [], id)
    assert.ok(DUTCH_TEXTS.some((item) => item.fields.includes(id)), `${id} is not used`)
  }
  for (const [id, label] of Object.entries(DUTCH_LABELS)) {
    assert.match(label.fa, PERSIAN, id)
    assert.deepEqual(placesIn(label.fa).sort(), placesIn(label.en).sort(), id)
  }
})

test('nobody is asked for a BSN or an amount from us', () => {
  const texts = JSON.stringify(DUTCH_TEXTS.map((item) => [item.subject, item.email]))
  assert.doesNotMatch(texts, /BSN|paspoort|€/)
})

test('an email is filled in, in Dutch and in the language of the reader', () => {
  const item = findDutchText('repair')
  const values = valuesFor(item, { name: 'Sara Ahmadi', address: 'Dorpsstraat 1', 'repair.problem': '0', 'repair.noticed': '2026-12-03', phone: '۰۶۱۲۳۴' })
  const text = emailText(item, values)
  assert.match(text, /in de woning: een lekkage\. Ik merkte dit voor het eerst op 3 december 2026/)
  assert.match(text, /bellen op 061234\./)
  assert.match(text, /Met vriendelijke groet,\nSara Ahmadi$/)
  assert.doesNotMatch(text, /[[\]{}]/)
  assert.deepEqual(missingFields(item, values), [])
  assert.match(fill(item.email[2].fa, values, 'fa'), /نشتی آب/)
  assert.match(fill(item.email[2].en, values, 'en'), /3 December 2026/)
})

test('what is not filled in stands between brackets, and an empty extra is left out', () => {
  const item = findDutchText('cancel-contract')
  const values = valuesFor(item, {})
  const text = emailText(item, values)
  assert.match(text, /\[uw naam\]/)
  assert.doesNotMatch(text, /klantnummer/i)
  assert.deepEqual(missingFields(item, values), ['name', 'contract', 'address'])
  assert.match(emailText(item, valuesFor(item, { 'cancel-contract.customer': '77' })), /Mijn klantnummer is 77\./)
  assert.ok(piecesOf('{name}', {}, 'nl')[0].gap)
})

test('details of one situation do not show up in another, except the shared ones', () => {
  const details = { name: 'Sara', 'end-rent.lastDay': '2027-01-31' }
  assert.equal(valuesFor(findDutchText('deposit'), details).lastDay, '')
  assert.equal(valuesFor(findDutchText('deposit'), details).name, 'Sara')
})

test('a sentence sounds like the choice that was made', () => {
  const sentence = findDutchText('repair').call[1]
  assert.equal(soundOf(sentence, {}, 'fa'), '')
  assert.match(soundOf(sentence, { problem: '3' }, 'fa'), /سخیمِل/)
  assert.match(soundOf(sentence, { problem: '3' }, 'en'), /SKHIM-mul/)
})

test('Persian letters are noticed, Persian digits are not a problem', () => {
  assert.equal(needsLatin('سارا'), true)
  assert.equal(needsLatin('۰۶۱۲'), false)
  assert.equal(needsLatin('Sara'), false)
})

test('the mail app gets the subject and the lines', () => {
  assert.equal(mailAddress('Borg & huur', 'a\nb'), 'mailto:?subject=Borg%20%26%20huur&body=a%0D%0Ab')
})

test('links to and from other pages exist', () => {
  const targets = { '/how': ids(HOWTO), '/help': ids(NATIONAL_HELP), '/scams': ids(SCAMS) }
  for (const { see, how, id } of DUTCH_TEXTS) {
    for (const question of how) assert.ok(ids(HOWTO).includes(question), `${id}: ${question}`)
    const [path, entry] = (see?.href ?? '').split('#')
    if (entry) assert.ok(targets[path].includes(entry), see.href)
  }
  const linked = DUTCH_TEXTS.flatMap(({ how }) => how)
  assert.equal(new Set(linked).size, linked.length)
  assert.equal(dutchForQuestion('home-defects', 'fa').href, '/say/repair')
  assert.equal(dutchForQuestion('bsn'), null)
})

test('usual words lead to the right situation', () => {
  const asked = { 'landlord leak': 'repair', 'cancel gym': 'cancel-contract', 'قسط قبض': 'payment-plan', 'مرخصی مدرسه': 'school-leave', 'وقت دکتر': 'gp-appointment' }
  for (const [query, id] of Object.entries(asked)) {
    const language = PERSIAN.test(query) ? 'fa' : 'en'
    const entries = DUTCH_TEXTS.map((item) => ({ type: 'say', id: item.id, title: item.title[language], text: item.summary[language], also: item.also }))
    assert.equal(searchInfo(entries, query, ['say'])[0]?.items[0].id, id, query)
  }
})
