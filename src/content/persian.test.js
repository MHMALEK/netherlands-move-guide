import assert from 'node:assert/strict'
import test from 'node:test'
import { translations } from '../utils/translations.js'
import { ARTICLES_FA } from './fa/articles.js'
import { DEADLINES_FA } from './fa/deadlines.js'
import { SETTLE_IN_FA } from './fa/settleInSteps.js'
import { STORED_STEPS_FA } from './fa/storedSteps.js'
import { URGENT_HELP_FA } from './fa/urgentHelp.js'
import { STORED_LISTS } from './lists.js'
import { articleIn, deadlineIn, settleInStepIn, storedStepsIn, urgentHelpIn } from './persian.js'
import { ARRIVAL_DEADLINES, TB_TEST_NOTE } from './personalDeadlines.js'
import { TASK_NAMES } from './taskNames.js'
import { QUESTIONS, START_OPTIONS, TIMELINES } from './timelines.js'
import { TOPICS } from './topics.js'
import { URGENT_HELP } from './urgentHelp.js'
import { USEFUL_PAGES } from './usefulPages.js'

const isPersian = (text) => /[\u0600-\u06ff]/.test(text ?? '')
const assertPersian = (text, where) => assert.ok(isPersian(text), `${where} has no Persian text: ${text}`)

test('every settle-in step has a Persian text', () => {
  const titles = Object.keys(TASK_NAMES)
  assert.ok(titles.length > 20)
  for (const title of titles) {
    assertPersian(SETTLE_IN_FA[title]?.summary, title)
    assert.ok(SETTLE_IN_FA[title].toDo.length, `${title} says what to do`)
  }
  assert.deepEqual(
    Object.keys(SETTLE_IN_FA).filter((title) => !TASK_NAMES[title]),
    [],
  )
})

test('every step stored in the app has a Persian text', () => {
  const steps = Object.values(STORED_LISTS).flatMap((list) => list.steps)
  assert.ok(steps.length)
  for (const step of storedStepsIn(steps, 'fa')) {
    assert.equal(step.language, 'fa', step.id)
    assertPersian(step.title, step.id)
    assertPersian(step.summary, step.id)
  }
  for (const { title, intro } of Object.values(STORED_LISTS)) {
    assertPersian(title.fa, title.en)
    assertPersian(intro.fa, title.en)
  }
})

test('deadlines, urgent help, topics and questions have a Persian text', () => {
  for (const deadline of ARRIVAL_DEADLINES) {
    assertPersian(deadlineIn(deadline, 'fa').appliesTo, deadline.id)
    if (deadline.ifLate) assertPersian(deadlineIn(deadline, 'fa').ifLate, deadline.id)
  }
  for (const item of urgentHelpIn(URGENT_HELP, 'fa')) assertPersian(item.meaning, item.id)
  assertPersian(TB_TEST_NOTE.text.fa, 'TB test note')
  for (const { label } of TOPICS) assertPersian(label.fa, label.en)
  for (const { title, summary } of TIMELINES) {
    assertPersian(title.fa, title.en)
    assertPersian(summary.fa, title.en)
  }
  for (const { option } of START_OPTIONS) assertPersian(option.fa, option.en)
  for (const { prompt, options } of Object.values(QUESTIONS)) {
    assertPersian(prompt.fa, prompt.en)
    for (const { label } of options) assertPersian(label.fa, label.en)
  }
  for (const { title } of USEFUL_PAGES) assertPersian(title.fa, title.en)
})

test('every label has a Persian text with the same places to fill in', () => {
  const places = (text) => (text.match(/\{\w+\}/g) ?? []).sort()
  for (const [key, text] of Object.entries(translations.en)) {
    if (!text) continue
    if (/[a-z]/i.test(text.replace(/\{\w+\}/g, ''))) assertPersian(translations.fa[key], key)
    assert.deepEqual(places(translations.fa[key]), places(text), key)
  }
})

test('the English pages keep the English text', () => {
  const step = { title: 'Visa / permit status', summary: 'English' }
  assert.equal(settleInStepIn(step, 'en'), step)
  const article = { slug: { current: Object.keys(ARTICLES_FA)[0] }, title: 'English' }
  assert.equal(articleIn(article, 'en'), article)
})

test('a step without a Persian text stays, in English', () => {
  const step = { title: 'A new step', summary: 'English', language: 'en' }
  assert.equal(settleInStepIn(step, 'fa'), step)
})

test('a phone number in Persian text keeps its order', () => {
  // Between Persian words a browser shows 0900-8844 as 8844-0900, unless \u2066 and \u2069 stand around it.
  const texts = JSON.stringify([SETTLE_IN_FA, STORED_STEPS_FA, URGENT_HELP_FA, DEADLINES_FA, ARTICLES_FA])
  const bare = texts.replace(/https?:[^\s"]+/g, '').match(/(?<![\u2066\d-])\+?\d+[- ]\d+/g)
  assert.equal(bare, null)
})
