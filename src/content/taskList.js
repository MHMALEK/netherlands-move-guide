import { datesForArrival, findStepFor } from './personalDeadlines.js'

const SOON_DAYS = 14
const BEFORE_ARRIVAL_PHASE = 'phase-1-general'

/** A date the reader gave wins over what they chose on the first page. */
export function hasArrived({ arrival, stage, today }) {
  if (arrival) return arrival <= today
  return stage === 'arrived'
}

/**
 * The few steps to look at now: anything with a last day close by first, then the guide's own order.
 * Once someone has arrived, the steps for before the trip no longer come up.
 */
export function nextSteps(steps, isDone, { arrival = '', stage = '', today }, limit = 3) {
  const open = (steps ?? []).filter((step) => !isDone(step.id))
  const arrived = hasArrived({ arrival, stage, today })
  const due = datesForArrival(arrival, today)
    .filter((deadline) => deadline.daysLeft <= SOON_DAYS)
    .map((deadline) => findStepFor(deadline, open))
    .filter(Boolean)
  const rest = open.filter(
    (step) => !due.includes(step) && !(arrived && step.phase === BEFORE_ARRIVAL_PHASE),
  )
  return [...due, ...rest].slice(0, limit)
}

/** The steps in their sections, in the guide's order. */
export function groupSteps(steps, phases) {
  const groups = new Map()
  for (const step of steps ?? []) {
    if (!groups.has(step.phase)) {
      groups.set(step.phase, { id: step.phase, title: phases?.byId?.[step.phase]?.title ?? '', steps: [] })
    }
    groups.get(step.phase).steps.push(step)
  }
  return [...groups.values()]
}

/** The section that is open at first: the one someone is in now. */
export function currentGroupId(groups, isDone, when) {
  const [next] = nextSteps(groups.flatMap((group) => group.steps), isDone, when, 1)
  return groups.find((group) => group.steps.includes(next))?.id ?? groups[0]?.id ?? ''
}
