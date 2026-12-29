import { datesForArrival, findStepFor } from './personalDeadlines.js'

const SOON_DAYS = 14
const BEFORE_ARRIVAL_PHASE = 'phase-1-general'

/**
 * The few steps to look at now: anything with a last day close by first, then the guide's own order.
 * Once someone has arrived, the steps for before the trip no longer come up.
 */
export function nextSteps(steps, isDone, arrival, today, limit = 3) {
  const open = (steps ?? []).filter((step) => !isDone(step.id))
  const arrived = Boolean(arrival) && arrival <= today
  const due = datesForArrival(arrival, today)
    .filter((deadline) => deadline.daysLeft <= SOON_DAYS)
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .map((deadline) => {
      const step = findStepFor(deadline, open)
      return step ? { step, dueDate: deadline.dueDate } : null
    })
    .filter(Boolean)
  const dueIds = new Set(due.map(({ step }) => step.id))
  const rest = open
    .filter((step) => !dueIds.has(step.id) && !(arrived && step.phase === BEFORE_ARRIVAL_PHASE))
    .map((step) => ({ step, dueDate: '' }))
  return [...due, ...rest].slice(0, limit)
}
