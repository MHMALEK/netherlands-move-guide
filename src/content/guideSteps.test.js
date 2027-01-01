import assert from 'node:assert/strict'
import test from 'node:test'
import { APP_GROUPS } from './appGuide.js'
import { ARTICLES } from './articles/index.js'
import { DUTCH_TEXTS, dutchPath } from './dutchTexts.js'
import { currentGuideStep, FULL_PLANS, GUIDE_STAGES, GUIDE_STEPS, guideTicks, ONLY_FOR_SOME, stepAfter } from './guideSteps.js'
import { helpLink } from './helpLinks.js'
import { HOME_APPS, HOME_ARTICLES } from './homeHelp.js'
import { HOME_QUESTIONS } from './homeQuestions.js'
import { LISTS } from './lists.js'
import { ARRIVAL_DEADLINES, datesForArrival } from './personalDeadlines.js'
import { sheetFor } from './sheets.js'
import { suggestedTime } from './suggestedTimes.js'
import { TASK_NAMES } from './taskNames.js'

const isPersian = (text) => /[\u0600-\u06ff]/.test(text)
const PAGES = new Set([
  '/what-to-bring', '/letters',
  ...LISTS.map(({ href }) => href),
  ...ARTICLES.map(({ slug }) => `/articles/${slug}`),
  ...APP_GROUPS.map(({ id }) => `/apps/${id}`),
  ...DUTCH_TEXTS.map(({ id }) => dutchPath(id)),
])
const exists = (href) => PAGES.has(href) || Boolean(sheetFor(href))

test('nine short steps, in the order of the stages, in both languages', () => {
  assert.equal(GUIDE_STEPS.length, 9)
  const order = GUIDE_STEPS.map(({ stage }) => GUIDE_STAGES.findIndex(({ id }) => id === stage))
  assert.deepEqual(order, [...order].sort())
  for (const { slug, title, short, why, label, items, action, when, deadline } of GUIDE_STEPS) {
    assert.ok(items.en.length <= 3 && items.en.length === items.fa.length, slug)
    for (const text of [title, why, label, action.title, ...(when ? [when] : [])]) assert.ok(text.en && isPersian(text.fa), slug)
    assert.ok(short.en && short.fa, slug)
    assert.ok(Boolean(when) !== Boolean(deadline), slug)
    if (deadline) assert.ok(ARRIVAL_DEADLINES.some(({ id }) => id === deadline), slug)
  }
})

test('every link and task of the guide exists', () => {
  const tasks = Object.values(TASK_NAMES).map(({ slug }) => slug)
  for (const step of GUIDE_STEPS) {
    for (const slug of step.tasks) assert.ok(tasks.includes(slug), slug)
    if (step.action.to) assert.ok(exists(step.action.to), step.action.to)
    else assert.match(step.action.href, /^https:/)
    if (step.also) assert.ok(exists(step.also.to), step.also.to)
  }
  for (const { to } of [...ONLY_FOR_SOME, ...FULL_PLANS, ...HOME_QUESTIONS]) assert.ok(exists(to), to)
})

test('every page under a step and on Home has a title in both languages', () => {
  for (const { slug, help } of GUIDE_STEPS) assert.ok(help.length && help.length <= 3, slug)
  for (const to of [...GUIDE_STEPS.flatMap(({ help }) => help), ...HOME_APPS, ...HOME_ARTICLES]) {
    for (const language of ['en', 'fa']) assert.ok(helpLink(to, language)?.title, to)
  }
  assert.equal(HOME_APPS.length, 6)
  assert.equal(HOME_ARTICLES.length, 4)
})

test('with an arrival date the steps stand in the order of their dates', () => {
  const due = datesForArrival('2027-03-10', '2027-01-01')
  const dates = GUIDE_STEPS.map((step) => due.find(({ id }) => id === step.deadline)?.dueDate ?? suggestedTime(step, '2027-03-10')?.date).filter(Boolean)
  assert.equal(dates.length, 8)
  assert.deepEqual(dates, [...dates].sort())
})

test('someone who is here starts with the municipality, and keeps what is still open', () => {
  const none = Array(9).fill(false)
  assert.equal(currentGuideStep(none, false), 0)
  assert.equal(currentGuideStep(none, true), 2)
  assert.equal(currentGuideStep(none.map((_, index) => index >= 2), true), 0)
  assert.equal(currentGuideStep(Array(9).fill(true), true), -1)
})

test('after a step comes the next open one', () => {
  const done = [false, true, false, true, false, true, true, true, true]
  assert.equal(stepAfter(2, done), 4)
  assert.equal(stepAfter(4, done), 0)
  assert.equal(stepAfter(0, Array(9).fill(true)), -1)
})

test('a step shares its ticks with the full plan, and works without it', () => {
  const step = GUIDE_STEPS[2]
  assert.deepEqual(guideTicks(step, { municipality: 'a', bsn: 'b' }), ['a', 'b', 'guide-municipality'])
  assert.deepEqual(guideTicks(step, {}), ['guide-municipality'])
})
