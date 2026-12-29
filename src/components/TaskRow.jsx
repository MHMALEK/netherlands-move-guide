import { ChevronDown } from 'lucide-react'
import { formatDate } from '../content/personalDeadlines'
import { taskName, taskSlug } from '../content/taskNames'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { timeLeftText } from '../utils/deadlineLabels'
import { useTranslations } from '../utils/translations'
import DeadlineInfo from './DeadlineInfo'
import StepDetails from './StepDetails'
import TaskCheckbox from './TaskCheckbox'

/** Red is only for a day that has passed. */
export function DueLine({ deadline, done }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  if (!deadline || done) return null
  const late = deadline.daysLeft < 0
  return (
    <span className={`ph-no-capture mt-0.5 block text-sm ${late ? 'font-semibold text-red-700' : 'text-gray-600'}`}>
      {deadline.dueDate ? (
        <>
          {formatDate(deadline.dueDate, language)} ({timeLeftText(deadline.daysLeft, t, language)})
        </>
      ) : (
        <bdi>{deadline.periodText}</bdi>
      )}
    </span>
  )
}

/** A row that opens in place, so the list around it stays where it is. */
export function OpenRow({ id, open, onToggle, title, note, leading = null, muted = false, children }) {
  return (
    <li
      id={id}
      className={`scroll-mt-4 transition-colors ${
        open ? 'my-2 rounded-2xl border border-gray-200 bg-white shadow-[0_6px_20px_rgba(11,33,71,0.08)]' : 'border-b border-gray-200'
      }`}
    >
      <div className="flex items-start">
        {leading}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-details`}
          onClick={onToggle}
          className={`flex min-h-12 min-w-0 flex-1 touch-manipulation items-start gap-3 py-3 pe-3 text-start ${leading ? '' : 'ps-3'}`}
        >
          <span className="min-w-0 flex-1">
            <span
              className={`block leading-6 ${open ? 'font-semibold' : 'font-medium'} ${muted ? 'text-gray-500 line-through' : 'text-gray-950'}`}
            >
              {title}
            </span>
            {note}
          </span>
          <ChevronDown className={`mt-0.5 size-5 shrink-0 text-gray-500 ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </div>
      <div id={`${id}-details`} hidden={!open} className={`pb-4 pe-4 ${leading ? 'ps-4 sm:ps-12' : 'ps-3'}`}>
        {open ? children : null}
      </div>
    </li>
  )
}

function TaskRow({ step, deadline = null, open, onToggle }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isDone, toggleStep } = useChecklistProgress()
  const done = isDone(step.id)
  const name = taskName(step, language)

  return (
    <OpenRow
      id={`step-${taskSlug(step)}`}
      open={open}
      onToggle={() => onToggle(step.id)}
      title={name}
      muted={done}
      note={<DueLine deadline={deadline} done={done} />}
      leading={
        <TaskCheckbox checked={done} onChange={() => toggleStep(step.id)} label={t('markDone').replace('{task}', name)} />
      }
    >
      <StepDetails step={step} deadline={deadline ? <DeadlineInfo deadline={deadline} done={done} /> : null} />
    </OpenRow>
  )
}

export default TaskRow
