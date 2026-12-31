import { noteChanges } from './accountChanges.js'
import { readDevice, writeDevice } from './deviceStore.js'

/**
 * Deadlines that official pages count from the day someone arrives to live in the Netherlands.
 * Only deadlines with a stated period and start belong here. The wording follows the linked page.
 * `checkedOn` is the day a person or agent last compared the entry with that page.
 */
export const ARRIVAL_DEADLINES = [
  {
    id: 'municipality',
    title: 'Register with your municipality',
    period: { days: 5 },
    periodText: 'Within 5 days of arriving',
    when: { en: 'Within 5 days of arriving', fa: 'تا ۵ روز بعد از ورود', fr: 'Dans les 5 jours après l’arrivée' },
    appliesTo: 'If you will live here for longer than 4 months.',
    exception:
      'If you first need a residence permit and are still waiting for it, the 5 days do not apply yet.',
    ifLate: 'Make the appointment now. The waiting time can be long.',
    startBeforeDays: 5,
    startHint: 'Book the appointment before you travel if you can.',
    officialLink: {
      url: 'https://www.netherlandsworldwide.nl/personal-records-database-brp/when-register',
      title: 'When to register',
    },
    exceptionLink: {
      url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/privacy-en-persoonsgegevens/wanneer-in-brp-inschrijven',
      title: 'Exceptions (in Dutch)',
    },
    stepTitles: ['Municipality registration'],
    checkedOn: '2026-12-29',
  },
  {
    id: 'health-insurance',
    title: 'Take out Dutch health insurance',
    period: { months: 4 },
    periodText: 'Within 4 months of arriving',
    when: { en: 'Within 4 months of arriving', fa: 'تا ۴ ماه بعد از ورود', fr: 'Dans les 4 mois après l’arrivée' },
    appliesTo: 'If you come to live or work here, even when you are insured in another country.',
    exception:
      'Different rules can apply to students, asylum seekers, and people whose employer is outside the Netherlands.',
    ifLate:
      'Take it out now. Care you received before the policy starts is not paid back, and you may be fined.',
    startBeforeDays: 30,
    officialLink: {
      url: 'https://www.government.nl/documents/question-and-answer/health-insurance/when-do-i-need-to-take-out-health-insurance-if-i-come-to-live-in-the-netherlands',
      title: 'When to take out health insurance',
    },
    stepTitles: ['Get Dutch health insurance'],
    checkedOn: '2026-12-29',
  },
  {
    id: 'driving-licence',
    title: 'Switch to a Dutch driving licence',
    period: { days: 185 },
    periodText: 'For the first 185 days after you move',
    when: { en: 'Within 185 days of moving here', fa: 'تا ۱۸۵ روز بعد از ورود', fr: 'Dans les 185 jours après l’arrivée' },
    appliesTo: 'Only if your driving licence is from outside the EU and EFTA.',
    exception:
      'Some licences can be exchanged. Otherwise you take the Dutch theory and practical tests.',
    ifLate: 'You need a Dutch licence to drive, even if your exchange is still being processed.',
    startBeforeDays: 60,
    officialLink: {
      url: 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/driving-with-a-foreign-driving-licence',
      title: 'Driving with a foreign licence',
    },
    stepTitles: [],
    checkedOn: '2026-12-29',
  },
  {
    id: 'household-goods',
    title: 'Import your household goods without import duty',
    period: { months: 12 },
    periodText: 'Within 12 months of moving here',
    when: { en: 'Within 12 months of moving here', fa: 'تا ۱۲ ماه بعد از ورود', fr: 'Dans les 12 mois après l’arrivée' },
    appliesTo: 'Only if you move from outside the EU and your things still have to come.',
    exception: 'Customs has more conditions, and your removal company makes the declaration.',
    ifLate: 'Ask Customs or your removal company what still applies before you ship anything.',
    startBeforeDays: 60,
    officialLink: {
      url: 'https://www.douane.nl/en/themes/moving-personal-things-to-and-from-the-netherlands/moving-things-from-a-non-eu-country/moving-to-the-netherlands/',
      title: 'Moving to the Netherlands',
    },
    stepTitles: ['Move your belongings from abroad'],
    checkedOn: '2026-12-29',
  },
]

/** Has a real period, but it is not counted from arrival, so it never gets a date here. */
export const TB_TEST_NOTE = {
  text: {
    en: 'If your residence permit requires a TB test, it is due within 3 months of collecting the permit, not of arriving.',
    fa: 'اگر برای اجازهٔ اقامت شما آزمایش سل (tbc-test) لازم باشد، تا ۳ ماه بعد از تحویل گرفتن کارت وقت دارید، نه بعد از ورود.',
  },
  officialLink: {
    url: 'https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/living-in-the-netherlands',
    title: { en: 'IND: TB test', fa: 'IND: آزمایش سل' },
  },
}

const DAY_MS = 24 * 60 * 60 * 1000

/** Dates are plain `YYYY-MM-DD` strings handled in UTC, so clock changes never move a deadline. */
function toUtc(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}

function toIso(date) {
  return date.toISOString().slice(0, 10)
}

/** A real calendar date in a range someone could mean. Half-typed years are rejected. */
export function isArrivalDate(value) {
  if (typeof value !== 'string' || !/^20\d{2}-\d{2}-\d{2}$/.test(value)) return false
  const date = toUtc(value)
  return !Number.isNaN(date.getTime()) && toIso(date) === value
}

export function addDays(isoDate, days) {
  return toIso(new Date(toUtc(isoDate).getTime() + days * DAY_MS))
}

/** 31 October + 4 months is the last day of February, not a day in March. */
export function addMonths(isoDate, months) {
  const start = toUtc(isoDate)
  const firstOfTarget = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + months, 1))
  const lastDay = new Date(
    Date.UTC(firstOfTarget.getUTCFullYear(), firstOfTarget.getUTCMonth() + 1, 0),
  ).getUTCDate()
  firstOfTarget.setUTCDate(Math.min(start.getUTCDate(), lastDay))
  return toIso(firstOfTarget)
}

export function daysBetween(fromIso, toIsoDate) {
  return Math.round((toUtc(toIsoDate) - toUtc(fromIso)) / DAY_MS)
}

/** Today where the reader is, not in UTC. */
export function localToday(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

/** The stored deadlines with a date for this arrival, soonest first. */
export function datesForArrival(arrival, today) {
  if (!isArrivalDate(arrival)) return []
  return ARRIVAL_DEADLINES.map((deadline) => {
    const { days, months } = deadline.period
    const dueDate = months ? addMonths(arrival, months) : addDays(arrival, days)
    return { ...deadline, dueDate, daysLeft: daysBetween(today, dueDate) }
  }).sort((a, b) => a.dueDate.localeCompare(b.dueDate))
}

function normalizeTitle(title) {
  return String(title ?? '').trim().toLowerCase()
}

/** The guide step a deadline belongs to, when the stored guide has one. */
export function findStepFor(deadline, steps) {
  const titles = deadline.stepTitles.map(normalizeTitle)
  return (steps ?? []).find((step) => titles.includes(normalizeTitle(step.title))) ?? null
}

export function formatDate(isoDate, language = 'en') {
  return new Intl.DateTimeFormat(language === 'en' ? 'en-GB' : language, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
    calendar: 'gregory',
  }).format(toUtc(isoDate))
}

export const ARRIVAL_KEY = 'hometo.arrival.v1'

/** The arrival date is in this browser, and in the account of someone who has one. Never in analytics. */
export function readArrival() {
  const value = readDevice(ARRIVAL_KEY)
  return isArrivalDate(value) ? value : ''
}

export function writeArrival(date) {
  const value = isArrivalDate(date) ? date : ''
  writeDevice(ARRIVAL_KEY, value || null)
  noteChanges([{ kind: 'setting', name: 'arrival', value }])
}
