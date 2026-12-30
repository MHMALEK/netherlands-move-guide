import { addDays, addMonths } from './personalDeadlines.js'

/**
 * When a step fits best, counted from the arrival day. These are suggestions, not legal deadlines:
 * each follows the timing text stored with that step in Sanity. A step whose timing depends on
 * something else, such as finding a home, is not here. Keyed by Sanity title.
 * A step stored in this repository (paths.js) names its own `window`.
 */
const WINDOWS = {
  // Without a date: it takes months, and how many differs per person.
  early: { days: -90, undated: true, en: 'as early as you can', fa: 'هر چه زودتر', fr: 'dès que possible' },
  beforeTravel: { days: 0, en: 'before you travel', fa: 'قبل از سفر', fr: 'avant le voyage' },
  weekBefore: { days: -7, en: 'a week before you travel', fa: 'یک هفته قبل از سفر', fr: 'une semaine avant le voyage' },
  daysBefore: { days: -2, en: 'a few days before you travel', fa: 'چند روز قبل از سفر', fr: 'quelques jours avant le voyage' },
  firstDays: { days: 3, en: 'in your first days', fa: 'روزهای اول', fr: 'les premiers jours' },
  firstWeek: { days: 7, en: 'in your first week', fa: 'هفتهٔ اول', fr: 'la première semaine' },
  twoWeeks: { days: 14, en: 'in your first two weeks', fa: 'دو هفتهٔ اول', fr: 'les deux premières semaines' },
  firstWeeks: { days: 21, en: 'in your first few weeks', fa: 'چند هفتهٔ اول', fr: 'les premières semaines' },
  firstMonth: { months: 1, en: 'in your first month', fa: 'ماه اول', fr: 'le premier mois' },
  twoMonths: { months: 2, en: 'in your first two months', fa: 'دو ماه اول', fr: 'les deux premiers mois' },
  threeMonths: { months: 3, en: 'in your first three months', fa: 'سه ماه اول', fr: 'les trois premiers mois' },
}

export const SUGGESTED = {
  'Visa / permit status': 'beforeTravel',
  Flight: 'beforeTravel',
  'Temporary accommodation': 'beforeTravel',
  'Employer support checklist': 'beforeTravel',
  'Document checklist': 'weekBefore',
  'What to bring': 'daysBefore',
  'SIM card': 'firstDays',
  'Transport basics': 'firstDays',
  BSN: 'firstWeek',
  'Collect your residence permit (IND)': 'twoWeeks',
  'Bank account': 'twoWeeks',
  'Dutch apps': 'firstWeeks',
  DigiD: 'firstMonth',
  'Find long-term housing': 'firstMonth',
  'Salary and tax basics': 'firstMonth',
  'GP registration': 'firstMonth',
  'Buying essentials': 'firstMonth',
  'Social life': 'twoMonths',
  'Basic Dutch services': 'threeMonths',
  'Expat communities': 'threeMonths',
}

/** A `text` for everyone, and a `date` once the arrival day is known. */
export function suggestedTime(step, arrival, language = 'en') {
  const id = step?.window ?? SUGGESTED[String(step?.title ?? '').trim()]
  const window = WINDOWS[id]
  if (!window) return null
  const { days, months } = window
  const time = { id, days, months, text: window[language] ?? window.en, date: '' }
  if (arrival && !window.undated) time.date = months ? addMonths(arrival, months) : addDays(arrival, days)
  return time
}
