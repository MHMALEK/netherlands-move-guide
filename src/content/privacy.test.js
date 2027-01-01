import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { posthogProviderOptions } from '../utils/analyticsOptions.js'
import { CONTACT, PRIVACY, privacySections, SERVICES, SERVICES_TEXT } from './privacy.js'

const all = () => privacySections({ ai: true, sharing: true, reports: true })

test('everything on the privacy page is there in both languages', () => {
  for (const { title, text, points } of all()) {
    for (const words of [title, text, points].filter(Boolean)) assert.ok(words.en.length && words.fa.length)
    assert.equal(points.en.length, points.fa.length, title.en)
  }
  for (const words of [...Object.values(PRIVACY), ...Object.values(SERVICES_TEXT), CONTACT.title, CONTACT.text, ...SERVICES.map((service) => service.text)]) {
    assert.ok(words.en && words.fa)
  }
})

test('AI, sharing and reporting are only named while they are on', () => {
  const ids = privacySections({ ai: false, sharing: false, reports: false }).map((section) => section.id)
  assert.ok(!ids.includes('ai') && !ids.includes('sharing') && !ids.includes('reports'))
})

test('the page says that screens are not recorded, so they are not', () => {
  assert.equal(posthogProviderOptions('https://example.com').disable_session_recording, true)
})

test('nothing about the asylum page goes to the statistics', () => {
  const { before_send: filters } = posthogProviderOptions('https://example.com')
  const sent = (event) => filters.reduce((left, filter) => (left ? filter(left) : null), event)
  assert.equal(sent({ event: '$pageview', properties: { $current_url: 'https://www.hometo.nl/fa/asylum' } }), null)
  assert.ok(sent({ event: '$pageview', properties: { $current_url: 'https://www.hometo.nl/work' } }))
  assert.equal(sent({ event: '$autocapture', properties: { $current_url: 'https://www.hometo.nl/say/doctor' } }), null)
  for (const address of ['https://www.hometo.nl/allowances', 'https://www.hometo.nl/fa/allowances', 'https://www.hometo.nl/what-to-bring', 'https://www.hometo.nl/fa/what-to-bring']) {
    assert.equal(sent({ event: '$autocapture', properties: { $current_url: address } }), null)
    assert.ok(sent({ event: '$pageview', properties: { $current_url: address } }))
  }
})

test('a new table in the database also needs a line on the privacy page', () => {
  const folder = new URL('../../db/migrations/', import.meta.url)
  const sql = readdirSync(folder).map((file) => readFileSync(new URL(file, folder), 'utf8')).join('\n')
  const tables = [...sql.matchAll(/create table (?:if not exists )?(\w+)/gi)].map((match) => match[1]).sort()
  assert.deepEqual(tables, ['page_reports', 'saved_settings', 'saved_tasks', 'saved_ticks'])
})
