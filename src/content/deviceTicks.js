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

/** A step ticked in either place stays ticked. */
export function mergeTicks(accountIds, deviceIds) {
  return [...new Set([...accountIds, ...deviceIds])]
}
