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

/** An official deadline stands out. One that does not count from arrival has only `when`, and no date. A suggested time stays quiet and is never late. */
function DueLine({ deadline, suggested }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  if (!deadline) {
    if (!suggested) return null
    const time = suggested.date ? t('dueBy').replace('{date}', formatDate(suggested.date, language)) : suggested.text
    return <p className="ph-no-capture mt-0.5 text-sm text-gray-600">{t('dueSuggested').replace('{time}', time)}</p>
  }
  const late = deadline.daysLeft < 0
  return (
    <p
      className={`ph-no-capture mt-1.5 flex w-fit items-start gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold ${late ? 'bg-red-50 text-red-700' : 'bg-due-tint text-due-dark'}`}
    >
      <CalendarDays className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>
        {t('dueDeadline').replace(
          '{date}',
          deadline.dueDate ? formatDate(deadline.dueDate, language) : (deadline.when[language] ?? deadline.when.en),
        )}
        {deadline.dueDate ? ` (${timeLeftText(deadline.daysLeft, t, language)})` : ''}
      </span>
    </p>
  )
}

/** One task on the plan. The explanation opens inside the card, so the plan around it stays where it is. */
function Card({ id, title, done = false, isNext = false, due = null, leading, open, onToggle, children }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <li id={id} className={`panel scroll-mt-20 !px-0 ${isNext ? '!border-2 !border-sign' : ''} ${done ? '!shadow-none' : ''}`}>
      {isNext ? (
        <p className="rounded-t-[0.8rem] bg-sign px-4 py-1.5 text-sm font-semibold text-white">{t('planNextTask')}</p>
      ) : null}
      <div className="flex items-start">
        {leading}
        <div className="min-w-0 flex-1 pe-4 pt-3">
          <h3 className={`font-semibold leading-6 ${done ? 'text-gray-600' : 'text-gray-950'}`}>
            <span className="strike" data-done={done}>
              {title}
            </span>
          </h3>
          {done ? null : due}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-details`}
            aria-label={`${open ? t('cardClose') : t('cardOpen')}: ${title}`}
            onClick={onToggle}
            className="flex min-h-11 touch-manipulation items-center gap-1 text-sm font-semibold text-sign underline-offset-4 hover:underline"
          >
            {open ? t('cardClose') : t('cardOpen')}
            <ChevronDown className={`turn size-4 ${open ? 'rotate-180' : ''}`} aria-hidden />
          </button>
        </div>
      </div>
      <Reveal id={`${id}-details`} open={open}>
        <div className="border-t border-gray-200 px-4 pb-5 pt-4">{children}</div>
      </Reveal>
    </li>
  )
}

/** A deadline that belongs to no task, so there is nothing to tick. */
export function DeadlineCard({ deadline, open, onToggle }) {
  const { language } = useLocale()
  return (
    <Card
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
    </Card>
  )
}

function TaskRow({ step, deadline = null, suggested = null, isNext = false, open, onToggle }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isDone, toggleStep } = useChecklistProgress()
  const done = isDone(step.id)
  const name = taskName(step, language)

  return (
    <Card
      id={`step-${taskSlug(step)}`}
      title={name}
      done={done}
      isNext={isNext}
      due={<DueLine deadline={deadline ?? (step.rule ? { when: step.rule } : null)} suggested={suggested} />}
      leading={<TaskCheckbox checked={done} onChange={() => toggleStep(step.id)} label={t('markDone').replace('{task}', name)} />}
      open={open}
      onToggle={() => onToggle(step.id)}
    >
      <StepDetails step={step} deadline={deadline ? <DeadlineInfo deadline={deadline} done={done} /> : null} />
    </Card>
  )
}

export default TaskRow
