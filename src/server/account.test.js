/** The database part runs only with TEST_DATABASE_URL: an empty Postgres database that may be thrown away. */
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import test from 'node:test'
import pg from 'pg'
import { handleAccount } from './account.js'

const PLAN = 'hometo.checklist.v1.global'
const url = process.env.TEST_DATABASE_URL
const tick = (step, done, at) => ({ kind: 'tick', list: PLAN, step, done, at })

test('nobody gets in without a valid token', async () => {
  const deps = { db: {}, userIdOf: async () => null }
  assert.equal((await handleAccount({ method: 'GET' }, deps)).status, 401)
  assert.equal((await handleAccount({ method: 'GET', authorization: 'Bearer forged' }, deps)).status, 401)
  assert.equal((await handleAccount({ method: 'GET', authorization: 'Bearer x' }, { db: null })).status, 503)
})

test('accounts in the database', { skip: !url }, async (t) => {
  const db = new pg.Pool({ connectionString: url })
  t.after(() => db.end())
  const { rows } = await db.query("select count(*)::int as count from pg_tables where schemaname = 'public'")
  assert.equal(rows[0].count, 0, 'TEST_DATABASE_URL must be an empty database')
  const folder = new URL('../../db/migrations/', import.meta.url)
  for (const name of (await readdir(folder)).sort()) await db.query(await readFile(new URL(name, folder), 'utf8'))

  const deleted = []
  const deps = { db, userIdOf: async (token) => token, deleteUser: async (id) => deleted.push(id) }
  const as = (user, method, changes) => handleAccount({ method, authorization: `Bearer ${user}`, body: { changes } }, deps)
  const now = Date.now()

  await t.test('saves and reads back, for that person only', async () => {
    const { status, body } = await as('ann', 'PUT', [
      tick('visa', true, now - 5000),
      { kind: 'task', id: '1', text: 'دوچرخه بخر', done: false, removed: false, at: now - 5000 },
      { kind: 'setting', name: 'arrival', value: '2027-01-10', at: 0 },
    ])
    assert.equal(status, 200)
    assert.deepEqual(body.data, {
      ticks: { [PLAN]: ['visa'] },
      tasks: [{ id: '1', text: 'دوچرخه بخر', done: false }],
      settings: { arrival: '2027-01-10' },
    })
    assert.deepEqual((await as('ann', 'GET')).body.data, body.data)
    assert.deepEqual((await as('bob', 'GET')).body.data, { ticks: {}, tasks: [], settings: {} })
  })

  await t.test('the newest change wins, in whatever order they come', async () => {
    await as('ann', 'PUT', [tick('visa', false, now - 1000)])
    const { body } = await as('ann', 'PUT', [tick('visa', true, now - 3000), { kind: 'setting', name: 'arrival', value: '2030-01-01', at: 0 }])
    assert.deepEqual(body.data.ticks, {})
    assert.equal(body.data.settings.arrival, '2027-01-10')
  })

  await t.test('a clock that is ahead does not block later changes', async () => {
    await as('ann', 'PUT', [tick('bsn', true, now + 1e12)])
    const { body } = await as('ann', 'PUT', [tick('bsn', false, Date.now() + 1000)])
    assert.deepEqual(body.data.ticks, {})
  })

  await t.test('the text of a removed task is gone', async () => {
    await as('ann', 'PUT', [{ kind: 'task', id: '1', text: 'x', done: false, removed: true, at: now }])
    assert.deepEqual((await as('ann', 'GET')).body.data.tasks, [])
    assert.equal((await db.query("select text from saved_tasks where user_id = 'ann'")).rows[0].text, '')
  })

  await t.test('bad changes are left out, too many are refused', async () => {
    assert.equal((await as('ann', 'PUT', 'x')).status, 400)
    assert.equal((await as('ann', 'PUT', Array(501).fill(tick('a', true, 1)))).status, 400)
    const { status, body } = await as('ann', 'PUT', [{ kind: 'tick', list: 'x', step: 'a', done: true, at: 1 }, tick('digid', true, now)])
    assert.equal(status, 200)
    assert.deepEqual(body.data.ticks, { [PLAN]: ['digid'] })
  })

  await t.test('an account has a limit, and going over it saves nothing', async () => {
    for (let part = 0; part < 6; part += 1) {
      assert.equal((await as('eve', 'PUT', Array.from({ length: 500 }, (_, i) => tick(`${part}-${i}`, true, now)))).status, 200)
    }
    assert.equal((await as('eve', 'PUT', [tick('one-more', true, now)])).status, 413)
    assert.equal((await as('eve', 'GET')).body.data.ticks[PLAN].length, 3000)
  })

  await t.test('deleting removes that account and no other', async () => {
    await as('bob', 'PUT', [tick('visa', true, now)])
    assert.equal((await as('ann', 'DELETE')).status, 200)
    assert.deepEqual(deleted, ['ann'])
    for (const table of ['saved_ticks', 'saved_tasks', 'saved_settings']) {
      assert.equal((await db.query(`select count(*)::int as count from ${table} where user_id = 'ann'`)).rows[0].count, 0)
    }
    assert.deepEqual((await as('bob', 'GET')).body.data.ticks, { [PLAN]: ['visa'] })
  })
})
