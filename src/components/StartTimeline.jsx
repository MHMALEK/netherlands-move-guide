import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChecklistProgressProvider, useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import {
  datesForArrival,
  findStepFor,
  formatDate,
  localToday,
  readArrival,
  writeArrival,
} from '../content/personalDeadlines'
import { START_STEPS, findStartStep } from '../content/startSteps'
import { fetchChecklistItems } from '../services/api'
import { timeLeftStyle, timeLeftText } from '../utils/deadlineLabels'
import { useTranslations } from '../utils/translations'
import ArrivalDateField from './ArrivalDateField'
import StepDoneCheckbox from './StepDoneCheckbox'

function Rows({ steps, arrival }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isDone, toggleStep, completedCount, totalCount } = useChecklistProgress()
  const deadlines = datesForArrival(arrival, localToday())

  const rows = START_STEPS.map((row) => {
    const step = findStartStep(row, steps)
    return {
      ...row,
      step,
      done: Boolean(step && isDone(step.id)),
      deadline: deadlines.find((deadline) => findStepFor(deadline, [row])),
    }
  })
  const nextTitle = rows.find((row) => !row.done)?.title

  return (
    <>
      <ol className="mt-4">
        {rows.map(({ title, detail, step, done, deadline }, index) => (
          <li key={title} className="flex gap-1">
            <div className="flex w-11 shrink-0 flex-col items-center">
              {step ? (
                <StepDoneCheckbox
                  checked={done}
                  onChange={() => toggleStep(step.id)}
                  ariaLabel={`${t('markStepDone')}: ${title}`}
                />
              ) : (
                <span className="flex size-11 items-center justify-center" aria-hidden>
                  <span className="size-2.5 rounded-full bg-stone-300" />
                </span>
              )}
              {index < rows.length - 1 ? <span className="w-px flex-1 bg-stone-200" aria-hidden /> : null}
            </div>
            <div className="min-w-0 pb-4 pt-2.5">
              <p className={`text-base font-semibold leading-snug ${done ? 'text-stone-500' : ''}`}>
                {step ? (
                  <Link
                    to={`/global#step-${step.id}`}
                    className="underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900"
                  >
                    {title}
                  </Link>
                ) : (
                  title
                )}
                {title === nextTitle ? (
                  <span className="ms-2 text-sm font-medium text-stone-600">Next</span>
                ) : null}
              </p>
              {deadline && !done ? (
                <p className="mt-0.5 flex flex-wrap text-sm">
                  <span className="font-semibold text-stone-950">
                    {t('datesBy').replace('{date}', formatDate(deadline.dueDate, language))}
                  </span>
                  <span className={`ms-2 font-medium ${timeLeftStyle(deadline.daysLeft)}`}>
                    {timeLeftText(deadline.daysLeft, t, language)}
                  </span>
                </p>
              ) : null}
              <p className="mt-0.5 text-sm leading-snug text-stone-600">{detail}</p>
              {deadline && !done ? (
                <a
                  href={deadline.officialLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block py-1 text-sm font-medium text-stone-900 underline underline-offset-2"
                >
                  {deadline.officialLink.title}
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      {arrival ? (
        <p className="text-sm leading-relaxed text-stone-600">
          Exceptions, more dates, and calendar reminders are in the full guide.
        </p>
      ) : null}
      {totalCount > 0 && completedCount > 0 ? (
        <p className="mt-1 text-sm font-medium text-stone-700">
          {completedCount} of {totalCount} steps done
        </p>
      ) : null}
    </>
  )
}

/** The settle-in steps to start with. Ticks and the arrival date are the ones the full guide uses. */
function StartTimeline() {
  const { language, country } = useLocale()
  const [steps, setSteps] = useState([])
  const [arrival, setArrival] = useState(readArrival)

  useEffect(() => {
    let cancel = false
    fetchChecklistItems(language, country, null, null)
      .then((byPhase) => {
        if (cancel) return
        setSteps(Object.values(byPhase).flat().map((item) => ({ id: item._id, title: item.title })))
      })
      .catch(() => {
        /* without the stored steps the rows and dates still show, only not the ticks */
      })
    return () => {
      cancel = true
    }
  }, [language, country])

  const changeArrival = (value) => {
    writeArrival(value)
    setArrival(value)
  }

  return (
    <ChecklistProgressProvider steps={steps}>
      <div className="ph-no-capture">
        {arrival ? null : (
          <p className="mb-3 text-sm leading-relaxed text-stone-700">
            Optional: with your arrival date, you see your last day for registration and insurance.
          </p>
        )}
        <ArrivalDateField arrival={arrival} onArrivalChange={changeArrival} />
        <Rows steps={steps} arrival={arrival} />
      </div>
    </ChecklistProgressProvider>
  )
}

export default StartTimeline
