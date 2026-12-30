import assert from 'node:assert/strict'
import test from 'node:test'
import { ASYLUM_HELP, ASYLUM_STAGES, ASYLUM_STEPS, ASYLUM_STORAGE_KEY } from './asylum.js'
import { planStages } from './datePlan.js'
import { PATH_IDS, PATHS, pathSteps, stepIn } from './paths.js'
import { ARRIVAL_DEADLINES } from './personalDeadlines.js'
import { isStorageKey } from './progressSync.js'
import { suggestedTime } from './suggestedTimes.js'
import { TASK_NAMES } from './taskNames.js'

const ALL = [...PATH_IDS.flatMap((id) => PATHS[id].steps), ...ASYLUM_STEPS]
const OFFICIAL = /^https:\/\/(ind\.nl|www\.(belastingdienst|studyinnl|inburgeren|rijksoverheid|mycoa|refugeehelp|vluchtelingenwerk)\.(nl|org))\//
const settleIn = Object.keys(TASK_NAMES).map((title, index) => ({ id: `s${index}`, title, language: 'en' }))

test('every step has English and Persian text, a trusted source, and the day it was checked', () => {
  for (const step of ALL) {
    for (const field of ['title', 'summary', 'howTo', 'deadline', 'rule', 'whatToBring']) {
      if (!step[field] && !['title', 'summary', 'howTo'].includes(field)) continue
      assert.match(step[field].en, /[a-z]/i, `${step.id} ${field}`)
      assert.match(step[field].fa, /[\u0600-\u06ff]/, `${step.id} ${field}`)
    }
    assert.match(step.officialLink.url, OFFICIAL, step.id)
    assert.match(step.officialLink.title.fa, /\S/, step.id)
    assert.match(step.checkedOn, /^\d{4}-\d{2}-\d{2}$/, step.id)
    if (step.window) assert.ok(suggestedTime(stepIn(step, 'en'), ''), step.id)
  }
})

test('both languages name the same pages and phone numbers', () => {
  const found = (text) => [...text.matchAll(/https?:\/\/\S+|0800-\d+/g)].map(([match]) => match).sort()
  for (const step of ALL) assert.deepEqual(found(step.howTo.en), found(step.howTo.fa), step.id)
})

test('step ids are unique within a plan, and hidden steps exist', () => {
  for (const id of PATH_IDS) {
    const ids = PATHS[id].steps.map((step) => step.id)
    assert.equal(new Set(ids).size, ids.length)
    for (const title of PATHS[id].hide) assert.ok(TASK_NAMES[title], title)
    for (const deadline of PATHS[id].hideDeadlines) assert.ok(ARRIVAL_DEADLINES.some((item) => item.id === deadline))
  }
  assert.equal(new Set(ASYLUM_STEPS.map((step) => step.id)).size, ASYLUM_STEPS.length)
  assert.ok(isStorageKey(ASYLUM_STORAGE_KEY))
})

test('a plan leaves out only what it says, and everyone keeps every step', () => {
  assert.equal(pathSteps(null, settleIn, 'en'), settleIn)
  for (const id of PATH_IDS) {
    const steps = pathSteps(id, settleIn, 'fa')
    assert.equal(steps.length, PATHS[id].steps.length + settleIn.length - PATHS[id].hide.length)
    assert.equal(typeof steps[0].title, 'string')
  }
})

const cardsOf = (id, options = {}) =>
  planStages(pathSteps(id, settleIn, 'en'), { today: '2027-01-01', hideDeadlines: PATHS[id].hideDeadlines, ...options }).flatMap(
    (stage) => stage.cards.map((card) => ({ ...card, stage: stage.id })),
  )

test('a student never gets the 4 months for Dutch insurance, others do', () => {
  assert.ok(!cardsOf('study').some(({ deadline }) => deadline?.id === 'health-insurance'))
  for (const id of ['work', 'partner']) assert.ok(cardsOf(id).some(({ deadline }) => deadline?.id === 'health-insurance'))
})

test('the permit comes first, and never gets an invented date', () => {
  for (const id of PATH_IDS) {
    const [first] = cardsOf(id, { arrival: '2027-06-01' })
    assert.equal(first.step.id, PATHS[id].steps[0].id)
    assert.equal(first.suggested.date, '')
  }
})

test('asylum: the short time limits are on the cards, and legal help is on the page', () => {
  const step = (id) => ASYLUM_STEPS.find((item) => item.id === id)
  assert.match(step('asylum-family').rule.en, /3 months/)
  assert.match(step('asylum-appeal').rule.en, /1 or 2 weeks/)
  assert.equal(ASYLUM_STAGES.find(({ id }) => id === 'permit').steps[0].id, 'asylum-family')
  assert.ok(ASYLUM_HELP.some(({ id }) => id === 'lawyer'))
  assert.ok(ASYLUM_STEPS.every((item) => !item.window))
})
