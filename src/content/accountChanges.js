/**
 * Whose data this browser holds, and which changes still have to reach the account. Kept in the browser, so a tick
 * without internet, or just before the page closes, is saved later.
 */
import { changeName, isChange, newestChanges } from './accountData.js'
import { readDeviceJson, writeDevice } from './deviceStore.js'

export const OWNER_KEY = 'hometo.account.v1'

/** `{ userId, pending, clockAhead, savedAt }`, or null when the data here belongs to no account. */
export function readOwner() {
  const owner = readDeviceJson(OWNER_KEY)
  return typeof owner?.userId === 'string' && Array.isArray(owner.pending) ? owner : null
}

export function writeOwner(owner) {
  writeDevice(OWNER_KEY, owner && JSON.stringify(owner))
}

/** Call after every change someone makes. Without an account it does nothing: the change stays in this browser. */
export function noteChanges(changes) {
  const owner = readOwner()
  if (!owner || !changes.length) return
  const last = new Map(owner.pending.map((change) => [changeName(change), change.at]))
  const now = Date.now() + (owner.clockAhead ?? 0)
  const made = changes
    // Always newer than the one it replaces, also within one millisecond.
    .map((change) => ({ ...change, at: Math.max(now, (last.get(changeName(change)) ?? 0) + 1) }))
    .filter(isChange)
  writeOwner({ ...owner, pending: newestChanges([...owner.pending, ...made]) })
}
