import { plain } from './infoSearch.js'
import { QUESTIONS } from './timelines.js'

const VISIT = ['visit', 'visiting', 'short stay', 'holiday', 'vacation', 'tourist', 'for a week', 'for two weeks', 'few days']
const BRING = ['bring my', 'bring a', 'live here', 'live with', 'to live', 'coming to live', 'reunif', 'move my']
const IND = ['residence permit', 'mvv']
const SETTLE = ['settle', 'moving to', 'move to', 'bsn', 'digid', 'first weeks', 'municipality', 'after i arrive']

const ASYLUM = ['asylum', 'refugee', 'ter apel', 'پناهند', 'پناهجو']
const PARTNER = ['join my', 'with my partner', 'with my husband', 'with my wife', 'my partner lives', 'my husband lives', 'my wife lives', 'با همسر', 'همراه همسر', 'پیش همسر', 'پیش خانواده']
const STUDY = ['study', 'student', 'university', 'دانشجو', 'تحصیل', 'دانشگاه']
const WORK = ['highly skilled', 'job offer', 'work permit', 'work visa', 'for work', 'for a job', 'kennismigrant', 'نیروی متخصص', 'برای کار', 'ویزای کار', 'ویزای کاری']
const STAY = ['permanent residen', 'permanent permit', 'long term resident', 'citizenship', 'become a dutch citizen', 'naturali', 'dutch passport', 'dutch nationality', 'become dutch', 'اقامت دائم', 'اقامت دایم', 'پاسپورت هلند', 'تابعیت', 'شهروند هلند', 'نچرال']
/** Persian, spelled as `plain` leaves it: no half spaces, no vowel marks. */
const FA = {
  visit: ['دیدن', 'دیدار', 'سر بزن', 'مهمان', 'توریست', 'سفر کوتاه', 'تعطیلات', 'ویزای کوتاه', 'چند روز', 'یک هفته', 'دو هفته', 'دعوت'],
  bring: ['بیاورم', 'بیارم', 'میاورم', 'میارم', 'بیاوریم', 'اوردن', 'زندگی کند', 'زندگی کنند', 'زندگی کنه', 'زندگی کنن', 'پیش من بیا', 'الحاق', 'پیوستن'],
  ind: ['اقامت', 'اداره مهاجرت', 'کارت اقامت'],
  settle: ['مهاجرت', 'به هلند بیا', 'به هلند می', 'به هلند نقل', 'به هلند برو', 'هلند بیام', 'رسیده ام', 'رسیدهام', 'رسیدم', 'شهرداری', 'ثبت نام', 'ثبتنام', 'جا افتادن', 'شروع زندگی'],
  family: ['خانواده', 'پدر', 'مادر', 'مامان', 'بابا', 'همسر', 'شوهر', 'زنم', 'خانمم', 'پارتنر', 'نامزد', 'بچه', 'فرزند', 'پسرم', 'دخترم', 'خواهر', 'برادر', 'دوست'],
}
/** Someone in the family is ill or unsafe: that is not about a visit or a permit. */
const HURT = /\b(ill|sick|fever|pain|cough|vomit\w*|diarrh\w*|headache|hurts?|hits?|hitting|beats?|beating|threat\w*|violen\w*|abus\w*|afraid)\b|(^|\s)(تب|درد)(\s|$)|مریض|بیمار(?!ستان)|سرفه|سردرد|اسهال|استفراغ|کتک|خشونت|تهدید/

function hits(text, phrases) {
  return phrases.some((phrase) => text.includes(phrase))
}

/** Which plan a sentence is about: a plan, two plans to choose from, or none. */
export function matchTimeline(raw) {
  const text = plain(raw).trim().replace(/\s+/g, ' ')
  if (!text) return { type: 'empty', id: null, questionId: null }

  const visit = hits(text, [...VISIT, ...FA.visit])
  const bring = hits(text, [...BRING, ...FA.bring])
  // As a word of its own: "find a doctor" is not a question for the IND.
  const ind = /\bind\b/.test(text) || hits(text, [...IND, ...FA.ind.map(plain)])
  const settle = hits(text, [...SETTLE, ...FA.settle])
  const familyWord = /\b(family|parents|mother|father|partner|wife|husband|kids|children|friend|friends)\b/.test(text) || hits(text, FA.family)

  if (hits(text, ASYLUM.map(plain))) return chosen('asylum')
  if (!visit && !/\bbring\b/.test(text) && !hits(text, FA.bring)) {
    if (hits(text, STAY.map(plain))) return chosen('stay')
    if (hits(text, PARTNER.map(plain))) return chosen('partner')
    if (hits(text, STUDY.map(plain))) return chosen('study')
    if (hits(text, WORK.map(plain))) return chosen('work')
  }
  if (visit && bring) return clarify('family-visit-or-live')
  if (visit) return chosen('family-visit')
  if (bring) return chosen('bring-family')
  if (familyWord && !ind && !settle && !HURT.test(text)) return clarify('family-visit-or-live')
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

/** The plans to show for a sentence. One word, such as "BSN", is a search and not a situation. */
export function plansFor(raw) {
  if (plain(raw).trim().split(/\s+/).length < 3) return []
  const { type, id, questionId } = matchTimeline(raw)
  if (type === 'timeline') return [id]
  return type === 'clarify' ? QUESTIONS[questionId].options.map((option) => option.id) : []
}
