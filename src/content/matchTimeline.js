import { QUESTIONS, TIMELINE_IDS } from './timelines.js'

const VISIT = ['visit', 'visiting', 'short stay', 'holiday', 'vacation', 'tourist', 'for a week', 'for two weeks', 'few days']
const BRING = ['bring my', 'bring a', 'live here', 'live with', 'to live', 'coming to live', 'reunif', 'move my']
const IND = ['ind', 'residence permit', 'mvv']
const SETTLE = ['settle', 'moving to', 'move to', 'bsn', 'digid', 'first weeks', 'municipality', 'after i arrive']

const ASYLUM = ['asylum', 'refugee', 'ter apel', 'پناهند', 'پناهجو']
const PARTNER = ['join my', 'with my partner', 'with my husband', 'with my wife', 'my partner lives', 'my husband lives', 'my wife lives', 'با همسر', 'همراه همسر', 'پیش همسر', 'پیش خانواده']
const STUDY = ['study', 'student', 'university', 'دانشجو', 'تحصیل', 'دانشگاه']
const WORK = ['highly skilled', 'job offer', 'work permit', 'work visa', 'for work', 'for a job', 'kennismigrant', 'نیروی متخصص', 'برای کار', 'ویزای کار', 'ویزای کاری']

function hits(text, phrases) {
  return phrases.some((phrase) => text.includes(phrase))
}

/**
 * Phrase list used when the model cannot be reached.
 * Same answers the model is allowed to give: a timeline, a stored question, or none.
 */
export function matchTimeline(raw) {
  const text = String(raw || '').trim().toLowerCase().replace(/\s+/g, ' ')
  if (!text) return { type: 'empty', id: null, questionId: null }

  const visit = hits(text, VISIT)
  const bring = hits(text, BRING)
  const ind = hits(text, IND)
  const settle = hits(text, SETTLE)
  const familyWord = /\b(family|parents|mother|father|partner|wife|husband|kids|children|friend|friends)\b/.test(text)

  if (hits(text, ASYLUM)) return chosen('asylum')
  if (!visit && !/\bbring\b/.test(text)) {
    if (hits(text, PARTNER)) return chosen('partner')
    if (hits(text, STUDY)) return chosen('study')
    if (hits(text, WORK)) return chosen('work')
  }
  if (visit && bring) return clarify('family-visit-or-live')
  if (visit) return chosen('family-visit')
  if (bring) return chosen('bring-family')
  if (familyWord && !ind && !settle) return clarify('family-visit-or-live')
  if (ind && settle) return clarify('settle-or-ind')
  if (familyWord && ind) return chosen('bring-family')
  if (ind) return chosen('ind')
  if (settle) return chosen('settle-in')
  if (/\bmov(e|ing)\b/.test(text) && /netherlands|dutch|holland/.test(text)) {
    return chosen('settle-in')
  }

  return { type: 'none', id: null, questionId: null }
}

function chosen(id) {
  return { type: 'timeline', id, questionId: null }
}

function clarify(questionId) {
  return { type: 'clarify', id: null, questionId }
}

/** Keep a model answer inside the stored choices. Invalid answers become none. */
export function normalizeChoice(parsed) {
  if (!parsed || typeof parsed !== 'object') return null
  const questionId = typeof parsed.clarify === 'string' ? parsed.clarify : null
  if (questionId && QUESTIONS[questionId]) {
    return { type: 'clarify', id: null, questionId }
  }
  const choice = typeof parsed.choice === 'string' ? parsed.choice : ''
  if (TIMELINE_IDS.includes(choice)) {
    return { type: 'timeline', id: choice, questionId: null }
  }
  if (choice === 'none') {
    return { type: 'none', id: null, questionId: null }
  }
  return null
}
