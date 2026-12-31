import assert from 'node:assert/strict'
import test from 'node:test'
import { translations } from '../utils/translations.js'
import { ARTICLES_FA } from './fa/articles.js'
import { DEADLINES_FA } from './fa/deadlines.js'
import { SETTLE_IN_FA } from './fa/settleInSteps.js'
import { STORED_STEPS_FA } from './fa/storedSteps.js'
import { URGENT_HELP_FA } from './fa/urgentHelp.js'
import { STORED_LISTS } from './lists.js'
import { APP_GUIDE, APP_STAGES } from './appGuide.js'
import { APPS_FA, STORED_APPS_FA } from './fa/apps.js'
import { INSTALL_FA } from './fa/install.js'
import { ANY_LETTER_FA, LETTER_HELP_FA, SENDERS_FA } from './fa/letters.js'
import { AFTER_A_SCAM_FA, SCAMS_FA } from './fa/scams.js'
import { TIPS_FA } from './fa/tips.js'
import { WORDS_FA } from './fa/words.js'
import { INSTALL_STEPS } from './installSteps.js'
import { ANY_LETTER, LETTER_HELP, SENDER_GROUPS, SENDERS, URGENCY } from './letters.js'
import {
  afterAScamIn,
  anyLetterIn,
  appGroupsIn,
  appStageIn,
  articleIn,
  deadlineIn,
  installStepsIn,
  letterHelpIn,
  loadPersian,
  scamsIn,
  senderGroupsIn,
  senderIn,
  settleInStepIn,
  storedStepsIn,
  tipGroupsIn,
  tipsIn,
  urgencyIn,
  urgentHelpIn,
  wordGroupsIn,
  wordsIn,
} from './persian.js'
import { ARRIVAL_DEADLINES, TB_TEST_NOTE } from './personalDeadlines.js'
import * as FREE_HELP from './freeHelp.js'
import { AFTER_A_SCAM, SCAMS } from './scams.js'
import { TASK_NAMES } from './taskNames.js'
import { QUESTIONS, START_OPTIONS, TIMELINES } from './timelines.js'
import { TIP_GROUPS, TIPS } from './tips.js'
import { TOPICS } from './topics.js'
import { URGENT_HELP } from './urgentHelp.js'
import { USEFUL_PAGES } from './usefulPages.js'
import { WORD_GROUPS, WORDS } from './words.js'

await loadPersian()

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
  const texts = JSON.stringify([SETTLE_IN_FA, STORED_STEPS_FA, URGENT_HELP_FA, DEADLINES_FA, ARTICLES_FA, WORDS_FA, TIPS_FA, SCAMS_FA, AFTER_A_SCAM_FA, APPS_FA, STORED_APPS_FA, INSTALL_FA, SENDERS_FA, ANY_LETTER_FA, LETTER_HELP_FA])
  const bare = texts.replace(/https?:[^\s"]+/g, '').match(/(?<![\u2066\d-])\+?\d+[- ]\d+/g)
  assert.equal(bare, null)
})

test('words, tips, scams and apps have the same parts in Persian as in English', () => {
  const lists = [
    [WORDS, wordsIn(WORDS, 'fa')],
    [TIPS, tipsIn(TIPS, 'fa')],
    [SCAMS, scamsIn(SCAMS, 'fa')],
    [APP_GUIDE, APP_GUIDE.map((app) => appGroupsIn(null, 'fa').flatMap((group) => group.items).find(({ id }) => id === app.id))],
  ]
  for (const [english, persian] of lists) {
    persian.forEach((item, index) => {
      const source = english[index]
      assert.equal(item.language, 'fa', item.id)
      for (const field of ['say', 'meaning', 'text', 'more', 'todo', 'needs']) {
        if (source[field]) assertPersian(item[field], `${item.id} ${field}`)
        else assert.ok(!item[field], `${item.id} says more than the English: ${field}`)
      }
      for (const field of ['tips', 'signs']) {
        assert.equal(item[field]?.length, source[field]?.length, `${item.id} ${field}`)
        item[field]?.forEach((line) => assertPersian(line, item.id))
      }
      for (const field of ['officialLink', 'source', 'see']) {
        // An app whose source is its own site has no second link.
        if (field === 'source' && source.source?.url === source.href) continue
        if (source[field] && !['IND', 'DigiD', 'NL-Alert'].includes(source[field].title)) {
          assert.notEqual(item[field].title, source[field].title, `${item.id} ${field}`)
        }
      }
    })
  }
})

test('groups, first apps, the steps after a scam and the install steps have a Persian text', () => {
  for (const { id, title } of [...wordGroupsIn(WORD_GROUPS, 'fa'), ...tipGroupsIn(TIP_GROUPS, 'fa')]) assertPersian(title, id)
  for (const { id, title, text, intro } of appGroupsIn(null, 'fa')) {
    for (const line of [title, text, intro]) assertPersian(line, id)
  }
  for (const stage of APP_STAGES.map((item) => appStageIn(item, 'fa'))) {
    assertPersian(stage.title, stage.id)
    if (stage.group) assertPersian(stage.group.text, stage.id)
  }
  for (const { id, text } of afterAScamIn(AFTER_A_SCAM, 'fa')) assertPersian(text, id)
  for (const [kind, guide] of Object.entries(INSTALL_STEPS)) {
    assert.equal(INSTALL_FA[kind].steps.length, guide.steps.length)
    for (const { text } of installStepsIn(kind, guide, 'fa').steps) assertPersian(text, kind)
  }
})

test('a stored app shows its Persian line, and one without it stays English', () => {
  const stored = {
    a: {
      category: { slug: { current: 'banking-payments' } },
      apps: [
        { _id: '1', title: 'Wise', description: 'Transfers', websiteLink: 'https://wise.com' },
        { _id: '2', title: 'Brand new', description: 'Something', websiteLink: 'https://new.example' },
      ],
    },
  }
  const [wise, fresh] = appGroupsIn(stored, 'fa').find(({ id }) => id === 'money').items.slice(-2)
  assertPersian(wise.text, 'Wise')
  assert.ok(wise.also.includes('Transfers'))
  assert.deepEqual([fresh.language, fresh.text], ['en', 'Something'])
})

test('every letter says as much in Persian as in English', () => {
  const sameLinks = (persian, english, id) => {
    for (const field of ['link', 'more']) {
      assert.equal(persian[field]?.url, english[field]?.url, `${id} ${field}`)
      if (english[field]) assertPersian(persian[field].title, `${id} ${field}`)
    }
  }
  const sameLines = (persian, english, id) => {
    assert.equal(persian.length, english.length, id)
    persian.forEach((line) => assertPersian(line, id))
  }
  for (const english of SENDERS) {
    const persian = senderIn(english, 'fa')
    assertPersian(persian.hint, english.id)
    sameLines(persian.real.checks, english.real.checks, english.id)
    sameLinks(persian.real, english.real, english.id)
    assert.equal(Object.keys(SENDERS_FA[english.id].letters).length, english.letters.length, english.id)
    english.letters.forEach((letter, index) => {
      const text = persian.letters[index]
      for (const field of ['name', 'meaning']) assertPersian(text[field], `${letter.id} ${field}`)
      if (letter.deadline) assertPersian(text.deadline, letter.id)
      else assert.ok(!text.deadline, letter.id)
      assert.ok(!/ or |letter/.test(text.dutch), `${letter.id} has an English word in its Dutch name`)
      sameLines(text.steps, letter.steps, letter.id)
      sameLinks(text, letter, letter.id)
    })
  }
  const any = anyLetterIn(ANY_LETTER, 'fa')
  sameLines(ANY_LETTER_FA.look, ANY_LETTER.look, 'any letter')
  sameLines(any.steps, ANY_LETTER.steps, 'any letter')
  sameLinks(any, ANY_LETTER, 'any letter')
  for (const { id, title } of senderGroupsIn(SENDER_GROUPS, 'fa')) assertPersian(title, id)
  for (const { id, text } of letterHelpIn(LETTER_HELP, 'fa')) assertPersian(text, id)
  for (const urgency of Object.keys(URGENCY)) assertPersian(urgencyIn(urgency, 'fa'), urgency)
})

test('free help has Persian for every English text, with phone numbers in order', () => {
  const walk = (value) => {
    if (!value || typeof value !== 'object') return
    if (typeof value.en === 'string') {
      // A name such as VluchtelingenWerk stays the same in both.
      if (value.fa !== value.en) assertPersian(value.fa, value.en)
      assert.equal(value.fa.match(/(?<![\u2066\d-])\+?\d+[- ]\d+/g), null, value.fa)
    }
    Object.values(value).forEach(walk)
  }
  walk({ ...FREE_HELP })
})
