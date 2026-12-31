/**
 * Runs before the build. Brings the database up to date with db/migrations, each file once and in order of name.
 * Without a database there are no accounts, and the build goes on. A file that has run is never edited: add a new one.
 */
import { readdir, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL
if (!connectionString) {
  console.log('No DATABASE_URL: the site is built without accounts.')
  process.exit(0)
}

const folder = new URL('../db/migrations/', import.meta.url)
const files = (await readdir(fileURLToPath(folder))).filter((name) => name.endsWith('.sql')).sort()
const client = new pg.Client({ connectionString, connectionTimeoutMillis: 15_000 })
await client.connect()
try {
  await client.query('begin')
  // Two builds at once: the second one waits here, and then finds the work done.
  await client.query("select pg_advisory_xact_lock(hashtext('hometo-migrations'))")
  await client.query('create table if not exists schema_migrations (name text primary key, ran_at timestamptz not null default now())')
  const { rows } = await client.query('select name from schema_migrations')
  const ran = new Set(rows.map(({ name }) => name))
  for (const name of files.filter((file) => !ran.has(file))) {
    await client.query(await readFile(new URL(name, folder), 'utf8'))
    await client.query('insert into schema_migrations (name) values ($1)', [name])
    console.log(`Database: ran ${name}`)
  }
  await client.query('commit')
} finally {
  await client.end()
}
