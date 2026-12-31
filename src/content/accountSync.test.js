import assert from 'node:assert/strict'
import test, { beforeEach } from 'node:test'
import { readOwner } from './accountChanges.js'
import { isChange, newestChanges, withChanges } from './accountData.js'
import { clearDevice, syncAccount } from './accountSync.js'
import { readDeviceTicks, writeDeviceTicks } from './deviceTicks.js'
import { readLastList, writeLastList } from './lists.js'
import { addOwnTask, readOwnTasks, removeOwnTask, writeOwnTasks } from './ownTasks.js'
import { readArrival, writeArrival } from './personalDeadlines.js'

const PLAN = 'hometo.checklist.v1.global'
const store = new Map()
globalThis.localStorage = {
  get length() {
    return store.size
  },
  key: (index) => [...store.keys()][index],
  getItem: (key) => store.get(key) ?? null,
  setItem: (key, value) => store.set(key, value),
  removeItem: (key) => store.delete(key),
}
beforeEach(() => store.clear())

/** An account in memory. `at` counts as it does in the database. */
function account() {
  let kept = []
  return {
    offline: false,
    async send(changes) {
      if (this.offline) throw new Error('offline')
      const known = new Set(kept.map((change) => JSON.stringify([change.kind, change.list, change.step, change.id, change.name])))
      kept = newestChanges([
        ...kept,
        ...changes.filter((change) => change.at > 0 || !known.has(JSON.stringify([change.kind, change.list, change.step, change.id, change.name]))),
      ])
      return { data: withChanges({ ticks: {}, tasks: [], settings: {} }, kept), now: Date.now() }
    },
  }
}

test('without an account nothing waits to be sent', () => {
  writeDeviceTicks(PLAN, ['visa'])
  assert.equal(readOwner(), null)
})

test('what someone did before signing in goes to the account, and shows on a second device', async () => {
  const mine = account()
  writeDeviceTicks(PLAN, ['visa'])
  writeArrival('2027-01-10')
  writeOwnTasks(addOwnTask([], 'Buy a bike', 'a'))
  writeLastList('/work')
  await syncAccount('me', (changes) => mine.send(changes))
  assert.deepEqual(readOwner().pending, [])

  store.clear()
  await syncAccount('me', (changes) => mine.send(changes))
  assert.deepEqual(readDeviceTicks(PLAN), ['visa'])
  assert.equal(readArrival(), '2027-01-10')
  assert.deepEqual(readOwnTasks(), [{ id: 'a', text: 'Buy a bike', done: false }])
  assert.equal(readLastList(), '/work')
})

test('the date in the account goes before one that was filled in without signing in', async () => {
  const mine = account()
  writeArrival('2027-01-10')
  await syncAccount('me', (changes) => mine.send(changes))
  store.clear()
  writeArrival('2030-05-05')
  await syncAccount('me', (changes) => mine.send(changes))
  assert.equal(readArrival(), '2027-01-10')
})

test('unticking and removing also reach the account', async () => {
  const mine = account()
  writeDeviceTicks(PLAN, ['visa', 'bsn'])
  writeOwnTasks(addOwnTask([], 'Buy a bike', 'a'))
  await syncAccount('me', (changes) => mine.send(changes))
  writeDeviceTicks(PLAN, ['bsn'])
  writeOwnTasks(removeOwnTask(readOwnTasks(), 'a'))
  writeArrival('')
  await syncAccount('me', (changes) => mine.send(changes))
  store.clear()
  await syncAccount('me', (changes) => mine.send(changes))
  assert.deepEqual(readDeviceTicks(PLAN), ['bsn'])
  assert.deepEqual(readOwnTasks(), [])
})

test('changes made without internet wait, and one made during saving is not lost', async () => {
  const mine = account()
  await syncAccount('me', (changes) => mine.send(changes))
  mine.offline = true
  writeDeviceTicks(PLAN, ['visa'])
  await assert.rejects(syncAccount('me', (changes) => mine.send(changes)))
  assert.equal(readOwner().pending.length, 1)
  mine.offline = false
  await syncAccount('me', async (changes) => {
    const answer = await mine.send(changes)
    writeDeviceTicks(PLAN, [])
    return answer
  })
  assert.deepEqual(readDeviceTicks(PLAN), [])
  assert.deepEqual(readOwner().pending.map(({ step, done }) => [step, done]), [['visa', false]])
})

test('the next person on this browser does not get what the last one had', async () => {
  const mine = account()
  const theirs = account()
  writeDeviceTicks(PLAN, ['visa'])
  await syncAccount('me', (changes) => mine.send(changes))
  await syncAccount('them', (changes) => theirs.send(changes))
  assert.deepEqual(readDeviceTicks(PLAN), [])
})

test('signing out while saving leaves nothing behind', async () => {
  const mine = account()
  writeDeviceTicks(PLAN, ['visa'])
  await syncAccount('me', async (changes) => {
    const answer = await mine.send(changes)
    clearDevice()
    return answer
  })
  assert.equal(store.size, 0)
})

test('only known changes are accepted', () => {
  const at = 1
  assert.ok(isChange({ kind: 'tick', list: PLAN, step: 'visa', done: true, at }))
  assert.ok(isChange({ kind: 'setting', name: 'arrival', value: '', at }))
  for (const change of [
    null,
    { kind: 'constructor', at },
    { kind: 'tick', list: 'hometo.choice.v1', step: 'visa', done: true, at },
    { kind: 'tick', list: PLAN, step: 'a\0b', done: true, at },
    { kind: 'task', id: 'a', text: 'x'.repeat(201), done: false, removed: false, at },
    { kind: 'setting', name: 'arrival', value: '2027-13-45', at },
    { kind: 'setting', name: 'toString', value: 'x', at },
    { kind: 'setting', name: 'stage', value: 'arrived' },
  ]) assert.ok(!isChange(change), JSON.stringify(change))
})
