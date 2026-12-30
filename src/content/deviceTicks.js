import { isStorageKey, normalizeIds } from './progressSync.js'

/** Ticks kept in this browser: from before accounts, or while the account cannot be reached. */
export function readDeviceTicks(storageKey) {
  if (!isStorageKey(storageKey)) return []
  try {
    return normalizeIds(JSON.parse(localStorage.getItem(storageKey))) ?? []
  } catch {
    return []
  }
}

export function writeDeviceTicks(storageKey, ids) {
  if (!isStorageKey(storageKey)) return
  try {
    localStorage.setItem(storageKey, JSON.stringify([...ids]))
  } catch {
    /* quota / private mode */
  }
}

/** Call only once the account has stored these ticks. */
export function clearDeviceTicks(storageKey) {
  if (!isStorageKey(storageKey)) return
  try {
    localStorage.removeItem(storageKey)
  } catch {
    /* private mode */
  }
}

/** The Persian plan was at /ir with ticks of its own. It is the same list, so they move along once. */
export function moveOldPersianTicks() {
  const oldKey = 'hometo.checklist.v1.ir'
  const old = readDeviceTicks(oldKey)
  if (!old.length) return
  const key = 'hometo.checklist.v1.global'
  writeDeviceTicks(key, mergeTicks(readDeviceTicks(key), old))
  clearDeviceTicks(oldKey)
}

/** A step ticked in either place stays ticked. */
export function mergeTicks(accountIds, deviceIds) {
  return [...new Set([...accountIds, ...deviceIds])]
}
