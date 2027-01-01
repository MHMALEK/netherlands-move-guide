/** The database part runs only with TEST_DATABASE_URL: a Postgres database that may be thrown away. */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import pg from 'pg'
import { handlePageReport } from './pageReport.js'
import { MAX_PER_HOUR } from './pageReportStore.js'

const url = process.env.TEST_DATABASE_URL
const key = (number) => number.toString(16).padStart(32, '0')
const report = (number, more) => ({ key: key(number), kind: 'facts', language: 'en', page: '/stay', details: 'x', ...more })

test('only our own form gets in', async () => {
  const db = { query: () => assert.fail('nothing may be saved') }
  const status = async (body, method = 'POST') => (await handlePageReport({ method, body }, { db })).status
  assert.equal(await status(report(1), 'GET'), 405)
  assert.equal(await status(report(1, { leaveEmpty: 'buy this' })), 400)
  assert.equal(await status(report(1, { key: 'x' })), 400)
  assert.equal(await status(undefined), 400)
  assert.equal((await handlePageReport({ method: 'POST', body: report(1) }, { db: null })).status, 503)
})

test('reports in the database', { skip: !url }, async (t) => {
  // A schema of its own, so that this can run next to the account test.
  const admin = new pg.Client({ connectionString: url })
  await admin.connect()
  await admin.query('drop schema if exists report_test cascade; create schema report_test')
  const db = new pg.Pool({ connectionString: url, options: '-c search_path=report_test' })
  t.after(async () => {
    await db.end()
    await admin.query('drop schema report_test cascade')
    await admin.end()
  })
  await db.query(await readFile(new URL('../../db/migrations/002_page_reports.sql', import.meta.url), 'utf8'))
  const send = (body) => handlePageReport({ method: 'POST', body }, { db })
  const count = async () => (await db.query('select count(*)::int as count from page_reports')).rows[0].count

  await db.query("insert into page_reports (id, page, language, kind, details, sent_at) values ($1, '/x', 'en', 'link', '', now() - interval '13 months')", [key(999)])
  assert.equal((await send(report(1))).status, 200)
  assert.equal(await count(), 1, 'the one of 13 months ago is gone')
  assert.equal((await send(report(1, { details: 'changed' }))).status, 200)
  assert.deepEqual((await db.query('select page, language, kind, details, handled_at from page_reports')).rows, [
    { page: '/stay', language: 'en', kind: 'facts', details: 'x', handled_at: null },
  ])
  for (let number = 2; number <= MAX_PER_HOUR; number += 1) assert.equal((await send(report(number))).status, 200)
  assert.deepEqual(await send(report(500)), { status: 429, body: { error: 'busy' } })
  assert.equal((await send(report(2))).status, 200, 'a second try of one that is in is fine')
  assert.equal(await count(), MAX_PER_HOUR)
})
