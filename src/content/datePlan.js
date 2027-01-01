import { addDays, addMonths, ARRIVAL_DEADLINES, datesForArrival, daysBetween, findStepFor } from './personalDeadlines.js'
import { suggestedTime } from './suggestedTimes.js'

/** Days from arrival. Only used to put the tasks in order, also when there is no arrival date yet. */
const roughDay = ({ days, months }) => days ?? months * 30.4

/** The parts of the move. `until` is the last day that belongs to a part, counted from arrival. */
const STAGES = [
  { id: 'before', until: 0 },
  { id: 'week', until: 7 },
  { id: 'month', until: 31 },
  { id: 'later', until: Infinity },
  { id: 'anytime', until: null },
]

/** The first day after a part, or the last day in it: `{ until }` or `{ after }`. */
function stageDates(id, arrival) {
  if (!arrival) return {}
  if (id === 'before') return { until: arrival }
  if (id === 'week') return { until: addDays(arrival, 7) }
  if (id === 'month') return { until: addMonths(arrival, 1) }
  if (id === 'later') return { after: addMonths(arrival, 1) }
  return {}
}

/** Where someone is now: by their date if they gave one, else by what they chose on the first page. */
export function currentStage({ arrival = '', stage = '', today }) {
  if (!arrival) return { arrived: 'week', before: 'before' }[stage] ?? ''
  const day = daysBetween(arrival, today)
  if (day < 0) return 'before'
  return day <= 7 ? 'week' : today <= addMonths(arrival, 1) ? 'month' : 'later'
}

/**
 * The settle-in steps along the move, in stages. Each card is one task: `{ id, step, deadline, suggested }`.
 * An official deadline without a step of its own is a card too, with `step: null`.
 * `hideDeadlines` leaves out the ones that count differently for this reader.
 * `anytime` holds what depends on something else, such as finding a home.
 */
export function planStages(steps, { arrival = '', today, language = 'en', hideDeadlines = [] }) {
  const deadlines = (arrival ? datesForArrival(arrival, today) : ARRIVAL_DEADLINES).filter(({ id }) => !hideDeadlines.includes(id))
  const cards = steps.map((step) => {
    const deadline = deadlines.find((item) => findStepFor(item, [step])) ?? null
    const suggested = deadline ? null : suggestedTime(step, arrival, language)
    const order = deadline ? roughDay(deadline.period) : suggested ? roughDay(suggested) : null
    return { id: step.id, step, deadline, suggested, order }
  })
  for (const deadline of deadlines) {
    if (cards.some((card) => card.deadline === deadline)) continue
    cards.push({ id: deadline.id, step: null, deadline, suggested: null, order: roughDay(deadline.period) })
  }
  const stageOf = ({ order }) => (order === null ? 'anytime' : STAGES.find(({ until }) => order <= until).id)
  return STAGES.map(({ id }) => ({
    id,
    ...stageDates(id, arrival),
    cards: cards.filter((card) => stageOf(card) === id).sort((a, b) => a.order - b.order),
  })).filter((stage) => stage.cards.length > 0)
}

const SOON_DAYS = 14

/** The one task to do next: an official deadline that is close or past, else the first open task
 * from here on. In one stage, a deadline goes before a suggestion. */
export function nextCard(stages, isDone, current) {
  const isOpen = ({ step }) => step && !isDone(step.id)
  const open = (list) => list.flatMap((stage) => stage.cards).filter(isOpen)
  const from = Math.max(0, stages.findIndex((stage) => stage.id === current))
  const [due] = open(stages)
    .filter(({ deadline }) => deadline?.daysLeft <= SOON_DAYS)
    .sort((a, b) => a.deadline.daysLeft - b.deadline.daysLeft)
  const here = [...stages.slice(from), ...stages.slice(0, from)].find((stage) => stage.cards.some(isOpen))?.cards.filter(isOpen) ?? []
  return due ?? here.find(({ deadline }) => deadline) ?? here[0] ?? null
}

/** The next few tasks, in the order someone would do them. */
export function nextCards(stages, isDone, current, count) {
  const found = []
  while (found.length < count) {
    const card = nextCard(stages, (id) => isDone(id) || found.some(({ step }) => step.id === id), current)
    if (!card) break
    found.push(card)
  }
  return found
}
