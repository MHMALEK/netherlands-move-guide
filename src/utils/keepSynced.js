import { readOwner } from '../content/accountChanges'
import { clearDevice, syncAccount } from '../content/accountSync'
import { deviceChanged, subscribeDevice } from '../content/deviceStore'

const AFTER_CHANGE_MS = 400
const FIRST_RETRY_MS = 5000
const LAST_RETRY_MS = 5 * 60_000
/** Someone who comes back to the page after this long may have changed something on another device. */
const STALE_MS = 15_000

let failed = false
let leaving = false
let running = null

export const lastSaveFailed = () => failed

async function request(getToken, method, body) {
  const token = await getToken()
  if (!token) throw new Error('not signed in')
  const response = await fetch('/api/account', {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`the account answered ${response.status}`)
  return response.json()
}

/** One at a time, so an older answer never lands on top of a newer one. */
export function saveNow(userId, getToken) {
  running ??= syncAccount(userId, (changes) => request(getToken, 'PUT', { changes })).finally(() => {
    running = null
  })
  return running
}

/** Saves after every change, and reads again when someone comes back to the page. Returns how to stop. */
export function keepSynced(userId, getToken) {
  let timer = 0
  let failures = 0
  let seen = 0
  let stopped = false

  const plan = (delay) => {
    window.clearTimeout(timer)
    if (!stopped && !leaving) timer = window.setTimeout(run, delay)
  }
  const run = async () => {
    try {
      await saveNow(userId, getToken)
      failures = 0
      failed = false
      if (readOwner()?.pending.length) plan(AFTER_CHANGE_MS)
    } catch (error) {
      console.warn('Not saved in the account yet:', error.message)
      failed = true
      plan(Math.min(FIRST_RETRY_MS * 2 ** failures, LAST_RETRY_MS))
      failures += 1
    }
    deviceChanged()
  }

  const stopWatching = subscribeDevice(() => {
    const newest = Math.max(0, ...(readOwner()?.pending ?? []).map(({ at }) => at))
    if (newest <= seen) return
    seen = newest
    plan(AFTER_CHANGE_MS)
  })
  const onVisible = () => {
    const owner = readOwner()
    if (document.visibilityState === 'hidden') {
      if (owner?.pending.length) plan(0)
    } else if (Date.now() - (owner?.savedAt ?? 0) > STALE_MS) plan(0)
  }
  const onOnline = () => plan(0)
  document.addEventListener('visibilitychange', onVisible)
  window.addEventListener('online', onOnline)
  plan(0)

  return () => {
    stopped = true
    window.clearTimeout(timer)
    stopWatching()
    document.removeEventListener('visibilitychange', onVisible)
    window.removeEventListener('online', onOnline)
  }
}

/**
 * Takes the data off this browser and then runs `leave`, which ends the sign-in and loads another page. Until that
 * page is there nothing is saved or read, or the data would come straight back.
 */
async function leaveWith(leave) {
  leaving = true
  try {
    await leave(clearDevice)
  } catch (error) {
    leaving = false
    throw error
  }
}

export const signOutHere = (clerk, redirectUrl) =>
  leaveWith((clear) => clerk.signOut(() => {
    clear()
    window.location.assign(redirectUrl)
  }))

export const deleteAccount = (clerk, getToken, redirectUrl) =>
  leaveWith(async (clear) => {
    await request(getToken, 'DELETE')
    clear()
    // The account is gone, so ending its sign-in may fail. That is fine.
    await clerk.signOut(() => {}).catch(() => {})
    window.location.assign(redirectUrl)
  })
