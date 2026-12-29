import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { downloadCalendarFile } from '../content/calendarFile'
import {
  datesForArrival,
  findStepFor,
  formatDate,
  localToday,
  TB_TEST_NOTE,
} from '../content/personalDeadlines'
import { trackEvent } from '../utils/analytics'
import { timeLeftStyle, timeLeftText } from '../utils/deadlineLabels'
import { useTranslations } from '../utils/translations'
import ArrivalDateField from './ArrivalDateField'
import { CalendarDays, ChevronDown } from './icons'

function OfficialLink({ link }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center font-medium text-sign underline underline-offset-2 sm:min-h-0"
    >
      {link.title}
    </a>
  )
}

function DateRow({ deadline, step, done, today, arrived, onOpenStep }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { daysLeft } = deadline
  const late = daysLeft < 0 && !done

  return (
    <li className="border-t border-gray-200">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start gap-3 py-4 [&::-webkit-details-marker]:hidden">
          <span className="grid min-w-0 flex-1 gap-0.5 sm:grid-cols-[11rem_1fr] sm:gap-x-5">
            <span className="flex flex-wrap items-baseline gap-x-2 sm:row-span-2 sm:block">
              <time
                dateTime={deadline.dueDate}
                className={`text-base font-bold sm:block ${done ? 'text-gray-500' : 'text-gray-900'}`}
              >
                {formatDate(deadline.dueDate, language)}
              </time>
              <span className={`text-sm font-medium ${timeLeftStyle(daysLeft, done)}`}>
                {done ? t('datesDone') : timeLeftText(daysLeft, t, language)}
              </span>
            </span>
            {/* Stored text is English only, like the steps. */}
            <span dir="ltr" lang="en" className="block text-left text-base font-semibold leading-snug text-gray-900">
              {deadline.title}
            </span>
            <span dir="ltr" lang="en" className="block text-left text-sm leading-relaxed text-gray-600">
              {deadline.appliesTo}
            </span>
          </span>
          <ChevronDown
            className="mt-1 size-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180"
            aria-hidden
          />
        </summary>
        <div dir="ltr" lang="en" className="pb-4 text-left text-sm leading-relaxed text-gray-700 sm:pl-[12.25rem]">
          <p>{deadline.periodText}.</p>
          {late ? <p className="mt-1 font-medium text-red-700">{deadline.ifLate}</p> : null}
          {!done && !arrived && deadline.startHint ? <p className="mt-1">{deadline.startHint}</p> : null}
          <p className="mt-1">{deadline.exception}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-5 sm:mt-2 sm:gap-y-1">
            <OfficialLink link={deadline.officialLink} />
            {deadline.exceptionLink ? <OfficialLink link={deadline.exceptionLink} /> : null}
            {step ? (
              <button
                type="button"
                onClick={() => onOpenStep(step.id)}
                className="min-h-11 font-medium text-sign underline underline-offset-2 sm:min-h-0"
              >
                {t('datesOpenStep')}
              </button>
            ) : null}
            {!done && daysLeft >= 0 ? (
              <button
                type="button"
                onClick={() => {
                  downloadCalendarFile(deadline, today)
                  trackEvent('deadline_calendar_downloaded', { deadline_id: deadline.id })
                }}
                className="min-h-11 font-medium text-sign underline underline-offset-2 sm:min-h-0"
              >
                {t('datesAddToCalendar')}
              </button>
            ) : null}
          </div>
        </div>
      </details>
    </li>
  )
}

/** `ph-no-capture` keeps the arrival date, and dates worked out from it, out of PostHog. */
function PersonalDates({ steps, arrival, onArrivalChange, onOpenStep }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isDone } = useChecklistProgress()
  const today = localToday()
  const dates = datesForArrival(arrival, today)

  return (
    <section
      aria-labelledby="your-dates-title"
      className="ph-no-capture mx-auto mb-10 max-w-3xl rounded-xl border border-gray-300 bg-white p-4 sm:mb-14 sm:p-6"
    >
      <h2 id="your-dates-title" className="flex items-center gap-2 text-lg font-bold text-gray-900 sm:text-xl">
        <CalendarDays className="size-6 shrink-0 text-sign" aria-hidden />
        {t('datesTitle')}
      </h2>
      {arrival ? null : (
        <p className="mt-1 text-sm leading-relaxed text-gray-700">{t('datesIntro')}</p>
      )}
      <div className="mt-3">
        <ArrivalDateField arrival={arrival} onArrivalChange={onArrivalChange} />
      </div>

      {dates.length ? (
        <>
          <ul className="mt-3">
            {dates.map((deadline) => {
              const step = findStepFor(deadline, steps)
              return (
                <DateRow
                  key={deadline.id}
                  deadline={deadline}
                  step={step}
                  done={Boolean(step && isDone(step.id))}
                  today={today}
                  arrived={arrival <= today}
                  onOpenStep={onOpenStep}
                />
              )
            })}
          </ul>
          <div dir="ltr" lang="en" className="border-t border-gray-200 pt-4 text-left text-sm leading-relaxed text-gray-700">
            <p>
              {TB_TEST_NOTE.text} <OfficialLink link={TB_TEST_NOTE.officialLink} />
            </p>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-gray-600">
            {t('datesChecked').replace(
              '{date}',
              formatDate(dates.map((deadline) => deadline.checkedOn).sort()[0], language),
            )}
          </p>
        </>
      ) : null}
    </section>
  )
}

export default PersonalDates
