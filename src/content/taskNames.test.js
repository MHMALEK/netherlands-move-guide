import assert from 'node:assert/strict'
import test from 'node:test'
import { ARRIVAL_DEADLINES } from './personalDeadlines.js'
import { SCAMS } from './scams.js'
import { stepFromHash, TASK_NAMES, taskLink, taskName, taskSlug } from './taskNames.js'
import { URGENT_HELP } from './urgentHelp.js'
import { WORDS } from './words.js'

test('every task has its own address and a name in each language', () => {
  const entries = Object.values(TASK_NAMES)
  assert.equal(new Set(entries.map((entry) => entry.slug)).size, entries.length)
  for (const entry of entries) for (const language of ['en', 'fa', 'fr']) assert.ok(entry[language], `${entry.slug} ${language}`)
})

test('a step that is not in the list keeps its own title', () => {
  assert.equal(taskName({ title: 'Flight' }), 'Book your flight')
  assert.equal(taskName({ title: 'Flight' }, 'nl'), 'Book your flight')
  assert.equal(taskName({ title: 'Something new' }, 'fa'), 'Something new')
  assert.equal(taskSlug({ id: 'x1', title: 'Something new' }), 'x1')
})

test('new and old step addresses both open the step', () => {
  const steps = [{ id: 'sanity-id', title: 'DigiD' }]
  assert.equal(stepFromHash('#step-digid', steps), steps[0])
  assert.equal(stepFromHash('#step-sanity-id', steps), steps[0])
  assert.equal(stepFromHash('#rental-fraud', steps), null)
})

test('deadlines and information entries point at tasks that exist', () => {
  for (const title of ARRIVAL_DEADLINES.flatMap((deadline) => deadline.stepTitles)) assert.ok(TASK_NAMES[title], title)
  for (const item of [...WORDS, ...SCAMS, ...URGENT_HELP]) if (item.task) assert.ok(taskLink(item.task), item.id)
})
