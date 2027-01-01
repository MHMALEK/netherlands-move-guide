import assert from 'node:assert/strict'
import test from 'node:test'
import { ARTICLES } from './articles/index.js'
import { DUTCH_TEXTS } from './dutchTexts.js'
import { HOWTO } from './howTo.js'
import { searchInfo } from './infoSearch.js'
import { BRING_ALSO, BRING_QUESTIONS, BRING_TEXT, BRING_TITLE, documentsFor, nextQuestion, questionsFor } from './whatToBring.js'

/** Every way through the questions. */
function everyPath(answers = {}) {
  const question = nextQuestion(answers)
  if (!question) return [answers]
  return question.options.flatMap(({ id }) => everyPath({ ...answers, [question.id]: id }))
}
const PATHS = everyPath()
const bring = (answers) => documentsFor(answers).bring.map(({ id }) => id)
const inBoth = (text) => assert.ok(text.en && /[\u0600-\u06ff]/.test(text.fa), JSON.stringify(text))

const REGISTER = { place: 'gemeente', gemeente: 'register', nationality: 'other', marriage: 'yes', children: 'yes', home: 'contract' }

test('every path ends in a short list, in at most 6 questions', () => {
  assert.ok(PATHS.length > 100)
  for (const answers of PATHS) {
    const name = JSON.stringify(answers)
    assert.ok(questionsFor(answers).length <= 6, name)
    for (const { title, options } of questionsFor(answers)) assert.ok(title && options.length > 1, name)
    const { alert, bring: items, handy, along, notes, link } = documentsFor(answers)
    assert.ok(items.length || alert, name)
    assert.ok(items.length <= 7 && handy.length <= 3 && notes.length <= 4, name)
    const all = [...items, ...handy]
    assert.equal(new Set(all.map(({ id }) => id)).size, all.length, name)
    for (const text of [alert, along, link?.title, ...notes, ...all.flatMap((one) => [one.title, one.text])].filter(Boolean)) inBoth(text)
    if (answers.place !== 'other') assert.match(link.url, /^https:\/\//)
  }
})

test('everything is there in both languages', () => {
  for (const text of [BRING_TITLE, ...Object.values(BRING_TEXT)]) inBoth(text)
  for (const { short, title, hint, options, by } of BRING_QUESTIONS) {
    const titles = by ? Object.values(by).map((wording) => wording.title) : [title]
    for (const text of [short, hint, ...titles, ...options.flatMap((option) => [option.title, option.text])].filter(Boolean)) assert.ok(text.en && text.fa)
  }
})

test('links inside the site go to something that exists', () => {
  const pages = ['/how', '/help', '/job', '/apps/money']
  const known = [
    ...pages,
    ...HOWTO.map(({ id }) => `/how#${id}`),
    ...DUTCH_TEXTS.map(({ id }) => `/say/${id}`),
    ...ARTICLES.map(({ slug }) => `/articles/${slug}`),
  ]
  for (const { href } of PATHS.flatMap((answers) => documentsFor(answers).see)) assert.ok(known.includes(href), href)
})

test('registering: the papers follow the answers', () => {
  assert.deepEqual(bring(REGISTER), ['passport', 'stay', 'contract', 'birth', 'marriage'])
  assert.deepEqual(bring({ ...REGISTER, nationality: 'eu', marriage: 'no', home: 'guest' }), ['passport', 'permission', 'birth'])
  assert.ok(bring({ ...REGISTER, marriage: 'ended' }).includes('ended'))
  const none = documentsFor({ ...REGISTER, home: 'none' })
  assert.ok(none.see.some(({ href }) => href === '/how#no-address'))
})

test('a short stay from outside the EU goes to Breda or Venlo', () => {
  const answers = { place: 'gemeente', gemeente: 'short', children: 'no' }
  assert.match(documentsFor({ ...answers, nationality: 'other' }).alert.en, /Breda or Venlo/)
  assert.equal(documentsFor({ ...answers, nationality: 'eu' }).alert, null)
})

test('a licence that cannot be exchanged gives no list, but the way to a Dutch one', () => {
  const { alert, bring: items, see } = documentsFor({ place: 'gemeente', gemeente: 'licence', licence: 'no' })
  assert.ok(alert && !items.length)
  assert.equal(see[0].href, '/articles/get-dutch-driving-licence')
})

test('a lost residence card needs the police report, and a first one nothing old', () => {
  const answers = { place: 'ind', ind: 'photo', who: 'me' }
  assert.deepEqual(bring({ ...answers, card: 'lost' }), ['passport', 'code', 'police'])
  assert.deepEqual(bring({ ...answers, card: 'no' }), ['passport', 'code'])
})

test('without a BSN nobody is asked to bring one', () => {
  for (const answers of PATHS.filter(({ bsn, childBsn }) => bsn === 'no' || childBsn === 'no')) assert.ok(!bring(answers).includes('bsn'))
})

test('the search finds it the way people ask, also among the questions and articles', () => {
  for (const language of ['en', 'fa']) {
    const entries = [
      ...HOWTO.map((item) => ({ type: 'howto', id: item.id, title: item.question?.[language] ?? item.title[language], text: '', also: item.also })),
      { type: 'plans', id: 'bring', title: BRING_TITLE[language], text: '', also: `${BRING_TITLE.en} ${BRING_ALSO}` },
    ]
    const asked = {
      en: ['what documents do I bring', 'which papers should I take', 'documents needed for gemeente', 'what to bring to IND appointment', 'paperwork for bsn', 'required documents embassy'],
      fa: ['چه مدارکی ببرم', 'چه مدرکی باید ببرم', 'چی باید ببرم', 'چی با خودم ببرم', 'چه مدارکی لازمه', 'چه مدارکی لازم است', 'مدارک لازم برای شهرداری', 'برای ثبت نام چه مدارکی می‌خواهند', 'مدارک مورد نیاز سفارت', 'برای بانک چی ببرم', 'چه مدارکی با خودم بیارم'],
    }
    for (const query of asked[language]) {
      const group = searchInfo(entries, query, ['howto', 'plans']).find(({ type }) => type === 'plans')
      assert.ok(group && !group.partial, query)
    }
  }
})
