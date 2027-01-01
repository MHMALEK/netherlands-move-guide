import { useMemo } from 'react'
import { readDeviceTicks, writeDeviceTicks } from '../content/deviceTicks'
import { currentGuideStep, GUIDE_STEPS, GUIDE_TEXT, guideTicks } from '../content/guideSteps'
import { readLastList, readStage } from '../content/lists'
import { PATHS } from '../content/paths'
import { ARRIVAL_DEADLINES, datesForArrival, formatDate, localToday, readArrival } from '../content/personalDeadlines'
import { suggestedTime } from '../content/suggestedTimes'
import { taskSlug } from '../content/taskNames'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { trackEvent } from '../utils/analytics'
import { timeLeftText } from '../utils/deadlineLabels'
import { useTranslations } from '../utils/translations'
import { useDevice } from './useDevice'
import { useSettleInSteps } from './useSettleInSteps'

/** The plan for everyone. The guide is its short version, so they share their ticks. */
const TICKS = 'hometo.checklist.v1.global'

/**
 * The nine steps as they are for this reader: `{ steps, current, isNew, arrival, setDone }`.
 * Each step also has `done`, `deadline` (with a date, once the arrival date is known) and `due`, the words for when.
 */
export function useGuide() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { steps: tasks } = useSettleInSteps(language)
  const arrival = useDevice(readArrival)
  const stage = useDevice(readStage)
  const ticks = useDevice(() => readDeviceTicks(TICKS).join('\n')).split('\n')
  const hidden = PATHS[useDevice(readLastList).slice(1)]?.hideDeadlines ?? []
  const taskIds = useMemo(() => Object.fromEntries(tasks.map((task) => [taskSlug(task), task.id])), [tasks])
  const today = localToday()
  const dates = arrival ? datesForArrival(arrival, today) : ARRIVAL_DEADLINES

  const arrived = arrival ? arrival <= today : stage === 'arrived'

  /** A date we suggest is never late: once it has passed, it says to do the step now. */
  const suggestedText = (step, done) => {
    const date = done ? '' : suggestedTime(step, arrival, language)?.date
    if (!date) return inLanguage(step.when, language)
    if (date < today) return inLanguage(step.stage === 'before' && !arrived ? step.when : GUIDE_TEXT.doNow, language)
    return inLanguage(GUIDE_TEXT.suggested, language).replace('{date}', formatDate(date, language))
  }

  const steps = GUIDE_STEPS.map((step) => {
    const done = ticks.includes(guideTicks(step, taskIds)[0])
    if (!step.deadline) return { ...step, done, due: suggestedText(step, done) }
    if (hidden.includes(step.deadline)) return { ...step, done, due: inLanguage(GUIDE_TEXT.student, language) }
    const deadline = dates.find(({ id }) => id === step.deadline)
    const { dueDate, daysLeft, when } = deadline
    const late = !done && daysLeft < 0
    const date = dueDate ? inLanguage(GUIDE_TEXT.until, language).replace('{date}', formatDate(dueDate, language)) : inLanguage(when, language)
    return { ...step, done, deadline, late, due: dueDate && !done ? `${date} (${timeLeftText(daysLeft, t, language)})` : date }
  })

  const setDone = (step, done) => {
    const ids = guideTicks(step, taskIds)
    const before = readDeviceTicks(TICKS)
    writeDeviceTicks(TICKS, done ? [...before, ...ids] : before.filter((id) => !ids.includes(id)))
    trackEvent(done ? 'checklist_step_completed' : 'checklist_step_uncompleted', { step_id: ids[0] })
  }

  return {
    steps,
    current: currentGuideStep(steps.map(({ done }) => done), arrived),
    isNew: !arrival && !stage && !steps.some(({ done }) => done),
    arrival,
    setDone,
  }
}
