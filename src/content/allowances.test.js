import assert from 'node:assert/strict'
import test from 'node:test'
import { ALLOWANCE_LIMITS, ALLOWANCE_QUESTIONS, ALLOWANCES_TEXT, ALLOWANCES_TITLE, checkAllowances, nextQuestion, questionsFor, withAnswer } from './allowances.js'
import article from './articles/which-allowances.js'
import payBack from './articles/allowance-pay-back.js'

const WORKER = { status: 'permit', partner: 'none', insurance: 'yes', home: 'rent', children: 'no', income: 'low', savings: 'low' }
const FAMILY = { ...WORKER, partner: 'here', children: 'yes', childcare: 'yes', busy: 'yes' }
const verdicts = (answers) => Object.fromEntries(checkAllowances(answers).results.map(({ id, verdict }) => [id, verdict]))

/** Every way through the questions. */
function everyPath(answers = {}) {
  const question = nextQuestion(answers)
  if (!question) return [answers]
  return question.options.flatMap(({ id }) => everyPath(withAnswer(answers, question.id, id)))
}
const PATHS = everyPath()

test('every path ends in an answer, in at most 10 questions', () => {
  assert.ok(PATHS.length > 1000)
  for (const answers of PATHS) {
    assert.ok(questionsFor(answers).length <= 10)
    const { results, lines, notes } = checkAllowances(answers)
    assert.ok(results.length || lines.en.length === lines.fa.length)
    for (const { title, verdict, reason } of results) {
      assert.ok(['likely', 'maybe', 'no'].includes(verdict))
      for (const text of [title, reason]) assert.ok(text.en && /[\u0600-\u06ff]/.test(text.fa), text.en)
      assert.ok(!/\{|undefined|NaN/.test(reason.en + reason.fa), reason.en)
    }
    for (const note of notes) assert.ok(note.en && note.fa)
  }
})

test('everything is there in both languages', () => {
  for (const text of [ALLOWANCES_TITLE, ...Object.values(ALLOWANCES_TEXT)]) assert.ok(text.en && text.fa)
  for (const { short, title, hint, options, by } of ALLOWANCE_QUESTIONS) {
    const wordings = by ? Object.values(by) : [{ title, options }]
    const texts = [short, hint, ...wordings.flatMap((wording) => [wording.title, ...(wording.options ?? options).flatMap((option) => [option.title, option.text])])]
    for (const text of texts.filter(Boolean)) assert.ok(text.en && text.fa)
  }
})

test('the limits are the ones of the article, and of the same year', () => {
  assert.equal(ALLOWANCE_LIMITS.year, article.figures)
  const text = JSON.stringify(article)
  const { income, savings, rentSavings } = ALLOWANCE_LIMITS
  for (const amount of [income.alone, income.together, savings.alone, savings.together, rentSavings.alone]) {
    assert.ok(text.includes(`€${amount.toLocaleString('en')}`), String(amount))
  }
  assert.equal(rentSavings.together, rentSavings.alone * 2)
  for (const text of [ALLOWANCES_TEXT.estimate, ...ALLOWANCE_QUESTIONS.filter(({ id }) => id === 'income').map(({ hint }) => hint)]) {
    assert.ok(text.en.includes(String(ALLOWANCE_LIMITS.year)))
  }
})

test('the links go to parts of the articles that exist', () => {
  const ids = article.sections.map(({ id }) => id)
  for (const { href } of checkAllowances(FAMILY).results) assert.ok(ids.includes(href.split('#')[1]), href)
  assert.ok(ids.includes('apply'))
  assert.ok(payBack.sections.some(({ id }) => id === 'prevent'))
})

test('someone who works and rents, and a family with a low income', () => {
  assert.deepEqual(verdicts(WORKER), { health: 'likely', rent: 'maybe' })
  assert.deepEqual(verdicts(FAMILY), { health: 'likely', benefit: 'likely', budget: 'likely', childcare: 'likely', rent: 'maybe' })
})

test('a high income stops the health allowance, not child benefit or childcare', () => {
  assert.deepEqual(verdicts({ ...FAMILY, income: 'high' }), { benefit: 'likely', childcare: 'likely', rent: 'maybe', budget: 'maybe', health: 'no' })
})

test('savings: the limit for rent is lower than for the others', () => {
  assert.equal(verdicts({ ...FAMILY, savings: 'middle' }).rent, 'no')
  assert.equal(verdicts({ ...FAMILY, savings: 'middle' }).health, 'likely')
  assert.deepEqual(verdicts({ ...FAMILY, savings: 'high' }), { benefit: 'likely', childcare: 'likely', health: 'no', rent: 'no', budget: 'no' })
  // Of a partner abroad only their income and savings for rent are left out, so a shared amount says nothing there.
  assert.equal(verdicts({ ...FAMILY, partner: 'abroad', savings: 'high' }).rent, 'maybe')
})

test('a room gives no rent allowance, and no Dutch insurance no health allowance', () => {
  assert.deepEqual(verdicts({ ...WORKER, home: 'room', insurance: 'no' }), { health: 'no', rent: 'no' })
})

test('money is not asked when it cannot change the answer', () => {
  const ids = questionsFor({ ...WORKER, home: 'room', insurance: 'no' }).map(({ id }) => id)
  assert.ok(!ids.includes('income') && !ids.includes('savings'))
})

test('a study or temporary protection gives child benefit only with a job', () => {
  for (const status of ['study', 'ukraine']) {
    const without = verdicts({ ...FAMILY, status, job: 'no' })
    assert.equal(without.benefit, 'no')
    assert.equal(without.budget, 'no')
    assert.notEqual(verdicts({ ...FAMILY, status, job: 'yes' }).benefit, 'no')
  }
  assert.equal(verdicts({ ...FAMILY, status: 'ukraine', job: 'no' }).health, 'no')
  assert.equal(verdicts({ ...FAMILY, status: 'ukraine', job: 'no' }).rent, 'maybe')
})

test('a partner without a right to stay stops everything except the money for children', () => {
  assert.deepEqual(verdicts({ ...FAMILY, partner: 'norights' }), { benefit: 'likely', budget: 'maybe', health: 'no', rent: 'no', childcare: 'no' })
})

test('waiting for a first permit ends after one question', () => {
  for (const status of ['waiting', 'other']) {
    assert.equal(nextQuestion({ status }), null)
    assert.ok(checkAllowances({ status }).lines.en.length)
  }
})

test('another partner answer asks income and savings again, because the limits change', () => {
  const next = withAnswer(WORKER, 'partner', 'here')
  assert.equal(next.income, undefined)
  assert.equal(next.savings, undefined)
  assert.equal(withAnswer(FAMILY, 'partner', 'abroad').income, 'low')
})
