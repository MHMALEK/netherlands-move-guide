import { CalendarDays, ChevronDown } from 'lucide-react'
import { formatDate } from '../content/personalDeadlines'
import { deadlineName, taskName, taskSlug } from '../content/taskNames'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { timeLeftText } from '../utils/deadlineLabels'
import { useTranslations } from '../utils/translations'
import DeadlineInfo from './DeadlineInfo'
import Reveal from './Reveal'
import StepDetails from './StepDetails'
import TaskCheckbox from './TaskCheckbox'

/** When something is due, under its name. An official time limit is orange, a late one red, advice is grey. */
export function When({ official = false, late = false, children }) {
  const colour = late ? 'text-red-700' : 'text-due-dark'
  if (!official) return <span className="ph-no-capture mt-0.5 block text-sm font-normal text-gray-600">{children}</span>
  return (
    <span className={`ph-no-capture mt-0.5 flex items-start gap-1.5 text-sm font-semibold ${colour}`}>
      <CalendarDays className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </span>
  )
}

/** An official deadline that does not count from arrival has only `when`, and no date. A suggested time is never late. */
function DueLine({ deadline, suggested }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  if (!deadline) {
    if (!suggested) return null
    const time = suggested.date ? t('dueBy').replace('{date}', formatDate(suggested.date, language)) : suggested.text
    return <When>{t('dueSuggested').replace('{time}', time)}</When>
  }
  return (
    <When official late={deadline.daysLeft < 0}>
      {t('dueDeadline').replace('{date}', deadline.dueDate ? formatDate(deadline.dueDate, language) : (deadline.when[language] ?? deadline.when.en))}
      {deadline.dueDate ? ` (${timeLeftText(deadline.daysLeft, t, language)})` : ''}
    </When>
  )
}

/**
 * One row of a stage: its name and when. The explanation opens under it, so the plan around it stays where it is.
 * `leading` is what stands before the name, such as the box to tick.
 */
export function Row({ id, title, done = false, isNext = false, due = null, leading = null, open, onToggle, children }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <li id={id} className={`scroll-mt-20 border-b border-gray-200 first:rounded-t-2xl last:rounded-b-2xl last:border-b-0 ${isNext ? 'bg-sign-tint' : ''}`}>
      <div className="flex items-start">
        {leading}
        <h3 className="min-w-0 flex-1">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-details`}
            onClick={onToggle}
            className={`group flex min-h-14 w-full touch-manipulation items-start gap-3 py-3 pe-4 text-start ${leading ? '' : 'ps-4'}`}
          >
            <span className="min-w-0 flex-1">
              {isNext ? <span className="block text-xs font-semibold text-sign">{t('planNextTask')}</span> : null}
              <span className={`block font-semibold leading-6 group-hover:text-sign ${done ? 'text-gray-600' : 'text-gray-950'}`}>
                <span className="strike" data-done={done}>
                  {title}
                </span>
              </span>
              {done ? null : due}
            </span>
            <ChevronDown className={`turn mt-1 size-5 shrink-0 text-gray-500 ${open ? 'rotate-180' : ''}`} aria-hidden />
          </button>
        </h3>
      </div>
      <Reveal id={`${id}-details`} open={open}>
        <div className="px-4 pb-5 pt-1">{children}</div>
      </Reveal>
    </li>
  )
}

/** A deadline that belongs to no task, so there is nothing to tick. */
export function DeadlineCard({ deadline, open, onToggle }) {
  const { language } = useLocale()
  return (
    <Row
      id={`deadline-${deadline.id}`}
      title={deadlineName(deadline, language)}
      due={<DueLine deadline={deadline} />}
      leading={
        <span className="flex size-12 shrink-0 items-center justify-center text-due-dark" aria-hidden>
          <CalendarDays className="size-5" />
        </span>
      }
      open={open}
      onToggle={() => onToggle(deadline.id)}
    >
      <DeadlineInfo deadline={deadline} />
    </Row>
  )
}

/** `place` starts the id of the row: a task can be in the list of what comes next and in its stage. */
function TaskRow({ step, deadline = null, suggested = null, isNext = false, place = 'step', open, onToggle, onTick }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isDone, toggleStep } = useChecklistProgress()
  const done = isDone(step.id)
  const name = taskName(step, language)

  return (
    <Row
      id={`${place}-${taskSlug(step)}`}
      title={name}
      done={done}
      isNext={isNext}
      due={<DueLine deadline={deadline ?? (step.rule ? { when: step.rule } : null)} suggested={suggested} />}
      leading={
        <TaskCheckbox
          checked={done}
          onChange={() => {
            toggleStep(step.id)
            onTick?.(step.id)
          }}
          label={t('markDone').replace('{task}', name)}
        />
      }
      open={open}
      onToggle={() => onToggle(step.id)}
    >
      <StepDetails step={step} deadline={deadline ? <DeadlineInfo deadline={deadline} done={done} /> : null} />
    </Row>
  )
}

export default TaskRow
