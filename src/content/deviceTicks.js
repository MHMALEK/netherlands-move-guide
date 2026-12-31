import { noteChanges } from './accountChanges.js'
import { readDeviceJson, writeDevice } from './deviceStore.js'
import { isStorageKey, normalizeIds } from './tickLists.js'

/** The ticks of one plan in this browser. With an account these are a copy of what the account has. */
export function readDeviceTicks(storageKey) {
  return isStorageKey(storageKey) ? (normalizeIds(readDeviceJson(storageKey)) ?? []) : []
}

export function writeDeviceTicks(storageKey, ids) {
  if (!isStorageKey(storageKey)) return
  const before = new Set(readDeviceTicks(storageKey))
  const after = new Set(ids)
  writeDevice(storageKey, JSON.stringify([...after]))
  noteChanges([
    ...[...after].filter((id) => !before.has(id)).map((step) => ({ kind: 'tick', list: storageKey, step, done: true })),
    ...[...before].filter((id) => !after.has(id)).map((step) => ({ kind: 'tick', list: storageKey, step, done: false })),
  ])
}

/** The Persian plan was at /ir with ticks of its own. It is the same list, so they move along once. */
export function moveOldPersianTicks() {
  const oldKey = 'hometo.checklist.v1.ir'
  const old = readDeviceTicks(oldKey)
  if (!old.length) return
  const key = 'hometo.checklist.v1.global'
  writeDeviceTicks(key, [...readDeviceTicks(key), ...old])
  writeDevice(oldKey, null)
}
