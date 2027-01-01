import assert from 'node:assert/strict'
import test from 'node:test'
import { AFTER_MOVING, stageNow } from './afterMoving.js'
import { HOWTO } from './howTo.js'
import { ARRIVAL_DEADLINES } from './personalDeadlines.js'
import { isTopic } from './topics.js'

const items = AFTER_MOVING.flatMap((stage) => stage.items)
const PERSIAN = /[\u0600-\u06ff]/

test('every moment has a time, both languages and an official page', () => {
  assert.equal(new Set(items.map(({ id }) => id)).size, items.length)
  for (const item of items) {
    const deadline = ARRIVAL_DEADLINES.find(({ id }) => id === item.deadline)
    // The words of a stored deadline live in one place.
    assert.ok(item.deadline ? deadline && !item.when : item.when, item.id)
    assert.ok(item.link.url.startsWith('https://'), item.id)
    for (const text of [item.when, item.title, item.text, item.who, item.see?.title, item.link.title].filter(Boolean)) {
      assert.match(text.fa, PERSIAN, `${item.id}: ${text.en}`)
      assert.ok(text.en && !PERSIAN.test(text.en), item.id)
    }
  }
  for (const { title } of AFTER_MOVING) assert.match(title.fa, PERSIAN)
})

test('every deadline that counts from arrival is on the timeline', () => {
  assert.deepEqual(items.map(({ deadline }) => deadline).filter(Boolean).sort(), ARRIVAL_DEADLINES.map(({ id }) => id).sort())
})

test('a link to another page of the site leads to something that exists', () => {
  for (const { see } of items.filter((item) => item.see)) {
    const [path, id] = see.href.split('#')
    if (path === '/how') assert.ok(HOWTO.some((item) => item.id === id), see.href)
    else if (path.startsWith('/topic/')) assert.ok(isTopic(path.slice(7)), see.href)
    else assert.ok(['/help', '/stay', '/dutch'].includes(see.href), see.href)
  }
})

test('the stage that starts open follows the arrival date', () => {
  assert.equal(stageNow('', '2027-01-01'), 'weeks')
  assert.equal(stageNow('2027-03-01', '2027-01-01'), 'weeks')
  assert.equal(stageNow('2026-10-01', '2027-01-01'), 'months')
  assert.equal(stageNow('2024-01-01', '2027-01-01'), 'yearly')
})
