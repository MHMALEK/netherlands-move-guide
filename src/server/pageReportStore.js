/** More than this in an hour, or waiting to be read, is not a busy day but a robot. */
export const MAX_PER_HOUR = 40
export const MAX_WAITING = 1000

/** The privacy page says "after a year". */
const REMOVE_OLD = "delete from page_reports where sent_at < now() - interval '1 year'"

const SAVE = `
  insert into page_reports (id, page, language, kind, details)
  select $1, $2, $3, $4, $5
  where (select count(*) from page_reports where sent_at > now() - interval '1 hour') < ${MAX_PER_HOUR}
    and (select count(*) from page_reports where handled_at is null) < ${MAX_WAITING}
  on conflict (id) do nothing`

/** False when too many came in. Sending the same report again is fine, and keeps the first one. */
export async function saveReport(db, id, { page, language, kind, details }) {
  await db.query(REMOVE_OLD)
  const { rowCount } = await db.query(SAVE, [id, page, language, kind, details])
  if (rowCount) return true
  return (await db.query('select 1 from page_reports where id = $1', [id])).rowCount > 0
}
