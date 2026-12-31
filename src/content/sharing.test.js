import assert from 'node:assert/strict'
import test from 'node:test'
import { handleShare } from '../server/share.js'
import { checkShared, contactLink, hasBsn, inReadingOrder, SHARING, textLanguage } from './sharing.js'

const KEY = 'a'.repeat(32)
const experience = {
  kind: 'experience',
  title: 'How I found a house',
  body: 'I wrote to forty landlords and the forty-first one said yes to me.',
}
const service = { ...experience, kind: 'service', contact: 'me@example.com' }

function fakeSanity({ waiting = 0, fails = false } = {}) {
  const saved = []
  return {
    saved,
    fetch: async () => waiting,
    createIfNotExists: async (doc) => {
      if (fails) throw new Error('down')
      if (!saved.some(({ _id }) => _id === doc._id)) saved.push(doc)
    },
  }
}
const post = (body, client) => handleShare({ method: 'POST', body: { key: KEY, ...body }, client })

test('every text is in English and Persian', () => {
  const walk = (node, path) => {
    if (typeof node.en === 'string') {
      assert.match(node.fa ?? '', /[\u0600-\u06ff]/, path)
      return
    }
    for (const [key, child] of Object.entries(node)) walk(child, `${path}.${key}`)
  }
  walk(SHARING, 'SHARING')
})

test('an experience needs a title and a text, a service also a contact', () => {
  assert.deepEqual(checkShared(experience), { value: experience })
  assert.deepEqual(checkShared({ kind: 'experience' }).errors, { title: 'missing', body: 'missing' })
  assert.deepEqual(checkShared({ ...service, contact: ' ' }).errors, { contact: 'missing' })
  assert.deepEqual(checkShared({ ...experience, body: 'Nice.' }).errors, { body: 'short' })
  assert.deepEqual(checkShared({ ...experience, title: 'x'.repeat(101) }).errors, { title: 'long' })
  assert.ok(checkShared({ kind: 'admin' }).errors)
  assert.ok(checkShared(null).errors)
})

test('only the fields of the kind are kept', () => {
  assert.equal(checkShared({ ...service, kind: 'experience', _type: 'article', extra: 1 }).value.contact, undefined)
  assert.deepEqual(Object.keys(checkShared({ ...experience, _id: 'x', _type: 'article' }).value), ['kind', 'title', 'body'])
})

test('a BSN is refused, a phone number is not', () => {
  assert.equal(hasBsn('my number is 111222333'), true)
  assert.equal(hasBsn('1112.22.333 and ۱۱۱۲۲۲۳۳۳'), true)
  assert.equal(hasBsn('call 0612345678 or +31612345678'), false)
  assert.equal(hasBsn('order 123456789'), false)
  assert.deepEqual(checkShared({ ...experience, body: `${experience.body} 111222333` }).errors, { body: 'bsn' })
})

test('a contact leads only to a website, an email address or a phone', () => {
  assert.equal(contactLink('me@example.com').href, 'mailto:me@example.com')
  assert.equal(contactLink('06 1234 5678').href, 'tel:0612345678')
  assert.equal(contactLink('example.com/help').href, 'https://example.com/help')
  assert.equal(contactLink('https://example.com').href, 'https://example.com')
  for (const text of ['javascript:alert(1)', 'data:text/html,x.yz', 'https://bank.nl@evil.com', 'ask for Sara', 'a@b.nl?bcc=x@y.nl']) {
    assert.equal(contactLink(text).href, undefined, text)
  }
})

test('texts in the reader\'s language come first', () => {
  const posts = [{ body: 'English text' }, { body: 'یک نوشتهٔ فارسی با BSN' }]
  assert.equal(textLanguage(posts[1].body), 'fa')
  assert.equal(inReadingOrder(posts, 'fa')[0], posts[1])
  assert.equal(inReadingOrder(posts, 'en')[0], posts[0])
})

test('a text is kept as a draft, once, under an id that does not give the key away', async () => {
  const client = fakeSanity()
  assert.equal((await post(experience, client)).status, 200)
  assert.equal((await post(experience, client)).status, 200)
  assert.equal(client.saved.length, 1)
  assert.match(client.saved[0]._id, /^drafts\.shared-[a-f0-9]{32}$/)
  assert.equal(client.saved[0]._id.includes(KEY), false)
  assert.equal(client.saved[0]._type, 'sharedPost')
})

test('what cannot be saved is not answered with a thank you', async () => {
  const silent = console.error
  console.error = () => {}
  assert.equal((await post(experience, null)).status, 503)
  assert.equal((await post(experience, fakeSanity({ fails: true }))).status, 502)
  assert.equal((await post(experience, fakeSanity({ waiting: 200 }))).status, 429)
  console.error = silent
  const client = fakeSanity()
  assert.equal((await post({ ...experience, leaveEmpty: 'x' }, client)).status, 400)
  assert.equal((await post({ ...experience, key: 'short' }, client)).status, 400)
  assert.equal((await post({ kind: 'service' }, client)).body.error, 'check')
  assert.equal((await handleShare({ method: 'GET', client })).status, 405)
  assert.equal(client.saved.length, 0)
})
