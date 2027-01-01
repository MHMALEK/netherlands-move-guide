import assert from 'node:assert/strict'
import test from 'node:test'
import { CATALOGUE, findAnswer, readAnswer, serviceFor, SYSTEM } from './findAnswer.js'

const env = { OPENAI_API_KEY: 'test' }
const answering = (content) => async () => ({ ok: true, json: async () => ({ choices: [{ message: { content } }] }) })

test('the catalogue has every page once', () => {
  assert.equal(new Set(CATALOGUE.map(({ id }) => id)).size, CATALOGUE.length)
  assert.ok(CATALOGUE.every(({ href, about }) => href.startsWith('/') && about && !about.includes('undefined')))
})

test('only pages that exist come back, at most three', () => {
  assert.deepEqual(readAnswer('{"ids":["how#dentist","how#made-up","https://bad.example"]}'), ['/how#dentist'])
  assert.equal(readAnswer('{"ids":["how#dentist","how#school","how#bsn","how#digid"]}').length, 3)
  assert.deepEqual(readAnswer('```json\n{"ids":[]}\n```'), [])
  assert.throws(() => readAnswer('Go to the dentist'))
})

test('a question gives pages, and the question is cut at 300 characters', async () => {
  let sent
  const fetcher = async (url, init) => {
    sent = { url, body: JSON.parse(init.body) }
    return answering('{"ids":["how#find-gp"]}')()
  }
  assert.deepEqual(await findAnswer('x'.repeat(999), { env, fetcher }), { status: 200, body: { hrefs: ['/how#find-gp'] } })
  assert.equal(sent.body.messages[1].content.length, 300)
  assert.equal(sent.url, 'https://api.openai.com/v1/chat/completions')
})

test('without a service, a question or a usable answer it says so', async () => {
  const quiet = console.error
  console.error = () => {}
  assert.equal((await findAnswer('doctor', { env: {} })).status, 503)
  assert.equal((await findAnswer('', { env })).status, 400)
  assert.equal((await findAnswer({ a: 1 }, { env })).status, 400)
  assert.equal((await findAnswer('doctor', { env, fetcher: async () => ({ ok: false, status: 429 }) })).status, 502)
  assert.equal((await findAnswer('doctor', { env, fetcher: answering('no json') })).status, 502)
  console.error = quiet
})

test('on Vercel the deployment signs in to the gateway by itself', () => {
  assert.equal(serviceFor({}, 'token').key, 'token')
  assert.match(serviceFor({}, 'token').base, /ai-gateway\.vercel\.sh/)
  assert.equal(serviceFor({}), null)
})

test('only the gateway is told about a second model', async () => {
  const sent = []
  const fetcher = async (url, init) => {
    sent.push(JSON.parse(init.body))
    return answering('{"ids":[]}')()
  }
  await findAnswer('doctor', { env: {}, deploymentToken: 'token', fetcher })
  await findAnswer('doctor', { env, fetcher })
  assert.equal(sent[0].providerOptions.gateway.models.length, 1)
  assert.equal(sent[1].providerOptions, undefined)
})

test('the newer tools and permits can be found too', () => {
  const hrefs = CATALOGUE.map(({ href }) => href)
  for (const href of ['/allowances', '/what-to-bring', '/permits', '/permits/partner']) assert.ok(hrefs.includes(href), href)
})

test('the pages that the instructions name exist', () => {
  const named = [...SYSTEM.split('\n\n')[0].matchAll(/"([a-z-]+#[a-z-]+)"/g)].map(([, id]) => id)
  assert.equal(named.length, 3)
  for (const id of named) assert.equal(readAnswer(JSON.stringify({ ids: [id] })).length, 1, id)
})
