/** Brings the data in this browser and the data in the account together. */
import { noteChanges, OWNER_KEY, readOwner, writeOwner } from './accountChanges.js'
import { changeName, MAX_CHANGES, withChanges } from './accountData.js'
import { deviceKeys, readDevice, writeDevice } from './deviceStore.js'
import { readDeviceTicks } from './deviceTicks.js'
import { LAST_LIST_KEY, readStage, STAGE_KEY } from './lists.js'
import { OWN_TASKS_KEY, readOwnTasks } from './ownTasks.js'
import { ARRIVAL_KEY, readArrival } from './personalDeadlines.js'
import { isStorageKey } from './tickLists.js'

const SETTING_KEYS = { arrival: ARRIVAL_KEY, 'last-list': LAST_LIST_KEY, stage: STAGE_KEY }
const tickLists = () => deviceKeys().filter(isStorageKey)

export function clearDevice() {
  for (const key of [...tickLists(), ...Object.values(SETTING_KEYS), OWN_TASKS_KEY, OWNER_KEY]) writeDevice(key, null)
}

function showAccount({ ticks, tasks, settings }) {
  for (const key of new Set([...tickLists(), ...Object.keys(ticks)])) {
    if (isStorageKey(key)) writeDevice(key, ticks[key]?.length ? JSON.stringify(ticks[key]) : null)
  }
  writeDevice(OWN_TASKS_KEY, tasks.length ? JSON.stringify(tasks) : null)
  for (const [name, key] of Object.entries(SETTING_KEYS)) writeDevice(key, settings[name] || null)
}

/**
 * The first time on this browser: what someone did here without an account goes along. Ticks and tasks are added. Of
 * the date and the last plan there is only one, and there the account goes first.
 */
export function startAccount(userId) {
  const owner = readOwner()
  if (owner?.userId === userId) return
  // Someone else used this browser. Theirs is in their own account.
  if (owner) clearDevice()
  const settings = { arrival: readArrival(), 'last-list': readDevice(LAST_LIST_KEY) ?? '', stage: readStage() }
  const fromDevice = [
    ...tickLists().flatMap((list) => readDeviceTicks(list).map((step) => ({ kind: 'tick', list, step, done: true }))),
    ...readOwnTasks().map(({ id, text, done }) => ({ kind: 'task', id, text, done, removed: false })),
  ]
  const fillIn = Object.entries(settings)
    .filter(([, value]) => value)
    .map(([name, value]) => ({ kind: 'setting', name, value, at: 0 }))
  writeOwner({ userId, pending: fillIn })
  noteChanges(fromDevice)
}

/** `send(changes)` gives `{ data, now }` or throws, and then every change is still here for the next time. */
export async function syncAccount(userId, send) {
  startAccount(userId)
  const sent = readOwner().pending.slice(0, MAX_CHANGES)
  const { data, now } = await send(sent)
  const owner = readOwner()
  // Signed out while the answer was on its way.
  if (owner?.userId !== userId) return
  const arrived = new Map(sent.map((change) => [changeName(change), change.at]))
  // Changes made in the meantime are not in the answer yet.
  const pending = owner.pending.filter((change) => arrived.get(changeName(change)) !== change.at)
  showAccount(withChanges(data, pending))
  writeOwner({ userId, pending, clockAhead: now - Date.now(), savedAt: Date.now() })
}
