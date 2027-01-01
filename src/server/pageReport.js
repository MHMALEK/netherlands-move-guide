import { checkReport } from '../content/pageReport.js'
import { database } from './accountStore.js'
import { saveReport } from './pageReportStore.js'

/** Saves what a visitor says is wrong on a page. Nothing about who sent it is read, kept or logged. */
export async function handlePageReport({ method, body }, { db = database() } = {}) {
  if (method !== 'POST') return { status: 405, body: { error: 'method' } }
  if (!db) return { status: 503, body: { error: 'failed' } }
  // People do not see the field `leaveEmpty`, robots fill it in.
  if (body?.leaveEmpty || !/^[a-f0-9]{32}$/.test(body?.key ?? '')) return { status: 400, body: { error: 'failed' } }
  const { value, error } = checkReport(body)
  if (!value) return { status: 400, body: { error: error ?? 'failed' } }
  try {
    return (await saveReport(db, body.key, value)) ? { status: 200, body: { ok: true } } : { status: 429, body: { error: 'busy' } }
  } catch (failure) {
    // Never the text itself: someone may have written about their own case.
    console.error('A page report was not saved:', failure.code ?? failure.message)
    return { status: 500, body: { error: 'failed' } }
  }
}
