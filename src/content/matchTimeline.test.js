import assert from 'node:assert/strict'
import test from 'node:test'
import { matchTimeline, normalizeChoice } from './matchTimeline.js'

test('moving to the Netherlands opens settle in', () => {
  assert.deepEqual(matchTimeline('I am moving to the Netherlands'), {
    type: 'timeline',
    id: 'settle-in',
    questionId: null,
  })
})

test('a short visit opens the visit timeline', () => {
  assert.equal(matchTimeline('my parents are visiting for a week').id, 'family-visit')
})

test('bringing a partner opens that timeline', () => {
  assert.equal(matchTimeline('I want to bring my partner').id, 'bring-family')
})

test('a residence permit opens the IND timeline', () => {
  assert.equal(matchTimeline('what is the residence permit path').id, 'ind')
})

test('family alone asks the stored follow-up', () => {
  assert.deepEqual(matchTimeline('family'), {
    type: 'clarify',
    id: null,
    questionId: 'family-visit-or-live',
  })
})

test('a partner who is visiting is a short visit', () => {
  assert.equal(matchTimeline('my partner is visiting').id, 'family-visit')
})

test('a reason for coming opens the plan for it, in English and Persian', () => {
  const plans = {
    'I have a job offer from a Dutch company': 'work',
    'نیروی متخصص هستم': 'work',
    'I am a student moving to the Netherlands': 'study',
    'دانشجو هستم': 'study',
    'I want to join my husband': 'partner',
    'با همسرم می‌آیم': 'partner',
    'residence permit for asylum': 'asylum',
    'پناهنده هستم': 'asylum',
    'I want to bring my wife, I am a student': 'bring-family',
    'my friend is a student and is visiting': 'family-visit',
  }
  for (const [text, id] of Object.entries(plans)) assert.equal(matchTimeline(text).id, id, text)
})

test('an unrelated question has no stored timeline', () => {
  assert.equal(matchTimeline('where can I buy a bicycle').type, 'none')
})

test('blank text does not choose', () => {
  assert.equal(matchTimeline('   ').type, 'empty')
})

test('a model answer outside the stored choices is dropped', () => {
  assert.equal(normalizeChoice({ choice: 'schools' }), null)
  assert.equal(normalizeChoice({ choice: 'settle-in' }).id, 'settle-in')
  assert.equal(normalizeChoice({ clarify: 'family-visit-or-live' }).questionId, 'family-visit-or-live')
})
test('the same questions in Persian open the same timelines', () => {
  const opens = {
    'می‌خواهم به هلند مهاجرت کنم': 'settle-in',
    'تازه به هلند رسیده‌ام': 'settle-in',
    'پدر و مادرم می‌خواهند به دیدن من بیایند': 'family-visit',
    'می‌خواهم همسرم را بیاورم': 'bring-family',
    'اجازهٔ اقامت چطور بگیرم؟': 'ind',
    'IND': 'ind',
  }
  for (const [question, id] of Object.entries(opens)) assert.equal(matchTimeline(question).id, id, question)
  assert.equal(matchTimeline('خانواده').questionId, 'family-visit-or-live')
  assert.equal(matchTimeline('از کجا دوچرخه بخرم').type, 'none')
})
