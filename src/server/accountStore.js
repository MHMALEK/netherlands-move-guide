import pg from 'pg'
import { newestChanges } from '../content/accountData.js'

/** Far more than the plans have. Keeps one account from filling the database. */
const MAX_TICKS = 3000
const MAX_TASKS = 500

let pool
export function database() {
  if (!pool && process.env.DATABASE_URL) {
    pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3, idleTimeoutMillis: 5000, connectionTimeoutMillis: 8000 })
    // A connection that drops while nobody uses it is replaced by the next request.
    pool.on('error', (error) => console.warn('Database connection closed:', error.message))
  }
  return pool ?? null
}

// `at` comes from a phone, and its clock can be ahead: nothing is newer than now.
const AT = "least(to_timestamp(change.at / 1000.0), now())"

const SAVE_TICKS = `
  insert into saved_ticks as saved (user_id, list_key, step_id, done, changed_at)
  select $1, change.list, change.step, change.done, ${AT}
  from jsonb_to_recordset($2::jsonb) as change (list text, step text, done boolean, at double precision)
  on conflict (user_id, list_key, step_id) do update
  set done = excluded.done, changed_at = excluded.changed_at
  where saved.changed_at < excluded.changed_at`

const SAVE_TASKS = `
  insert into saved_tasks as saved (user_id, id, text, done, removed, changed_at)
  select $1, change.id, case when change.removed then '' else change.text end, change.done, change.removed, ${AT}
  from jsonb_to_recordset($2::jsonb) as change (id text, text text, done boolean, removed boolean, at double precision)
  on conflict (user_id, id) do update
  set text = excluded.text, done = excluded.done, removed = excluded.removed, changed_at = excluded.changed_at
  where saved.changed_at < excluded.changed_at`

const SAVE_SETTINGS = `
  insert into saved_settings as saved (user_id, name, value, changed_at)
  select $1, change.name, change.value, ${AT}
  from jsonb_to_recordset($2::jsonb) as change (name text, value text, at double precision)
  on conflict (user_id, name) do update
  set value = excluded.value, changed_at = excluded.changed_at
  where saved.changed_at < excluded.changed_at`

const COUNT = `select
  (select count(*) from saved_ticks where user_id = $1)::int as ticks,
  (select count(*) from saved_tasks where user_id = $1)::int as tasks`

const READ = `select
  (select coalesce(jsonb_agg(jsonb_build_array(list_key, step_id) order by list_key, step_id), '[]')
     from saved_ticks where user_id = $1 and done) as ticks,
  (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'text', text, 'done', done) order by id collate "C"), '[]')
     from saved_tasks where user_id = $1 and not removed) as tasks,
  (select coalesce(jsonb_object_agg(name, value), '{}') from saved_settings where user_id = $1) as settings`

async function inTransaction(db, work) {
  const client = await db.connect()
  let broken
  try {
    await client.query('begin')
    const result = await work(client)
    await client.query('commit')
    return result
  } catch (error) {
    await client.query('rollback').catch((rollbackError) => {
      broken = rollbackError
    })
    throw error
  } finally {
    client.release(broken)
  }
}

export class AccountFull extends Error {}

export async function readAccount(db, userId) {
  const { rows } = await db.query(READ, [userId])
  const ticks = {}
  for (const [list, step] of rows[0].ticks) (ticks[list] ??= []).push(step)
  return { ticks, tasks: rows[0].tasks, settings: rows[0].settings }
}

/** Saves the changes, all or none, and answers with everything the account has after them. */
export function saveChanges(db, userId, changes) {
  const ofKind = (kind) => JSON.stringify(newestChanges(changes).filter((change) => change.kind === kind))
  return inTransaction(db, async (client) => {
    await client.query(SAVE_TICKS, [userId, ofKind('tick')])
    await client.query(SAVE_TASKS, [userId, ofKind('task')])
    await client.query(SAVE_SETTINGS, [userId, ofKind('setting')])
    const { rows } = await client.query(COUNT, [userId])
    if (rows[0].ticks > MAX_TICKS || rows[0].tasks > MAX_TASKS) throw new AccountFull()
    return readAccount(client, userId)
  })
}

export function deleteAccountData(db, userId) {
  return inTransaction(db, async (client) => {
    for (const table of ['saved_ticks', 'saved_tasks', 'saved_settings']) {
      await client.query(`delete from ${table} where user_id = $1`, [userId])
    }
  })
}
