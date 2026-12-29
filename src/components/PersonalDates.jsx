import { useState } from 'react'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { downloadCalendarFile } from '../content/calendarFile'
import {
  datesForArrival,
  findStepFor,
  formatDate,
  isArrivalDate,
  localToday,
  TB_TEST_NOTE,
} from '../content/personalDeadlines'
import { trackEvent } from '../utils/analytics'
import { scrollToSection } from '../utils/scrollToSection'
import { useTranslations } from '../utils/translations'

const SOON_DAYS = 14

function OfficialLink({ link }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center font-medium text-gray-900 underline underline-offset-2 sm:min-h-0"
    >
      {link.title}
    </a>
  )
}

function timeLeftText(daysLeft, t, language) {
  const days = new Intl.NumberFormat(language).format(Math.abs(daysLeft))
  if (daysLeft === 0) return t('datesToday')
  if (daysLeft === 1) return t('datesTomorrow')
  if (daysLeft === -1) return t('datesYesterday')
  if (daysLeft < 0) return t('datesPassed').replace('{days}', days)
  return t('datesLeft').replace('{days}', days)
}

function timeLeftStyle(daysLeft, done) {
  if (done) return 'text-emerald-800'
  if (daysLeft < 0) return 'text-red-700'
  if (daysLeft <= SOON_DAYS) return 'text-amber-800'
  return 'text-gray-600'
}

function DateRow({ deadline, step, done, today, arrived }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { daysLeft } = deadline
  const late = daysLeft < 0 && !done

  return (
    <li className="grid gap-1 border-t border-gray-200 py-4 sm:grid-cols-[11rem_1fr] sm:gap-5">
      <div>
        <p className={`text-base font-bold ${done ? 'text-gray-500' : 'text-gray-900'}`}>
          <time dateTime={deadline.dueDate}>{formatDate(deadline.dueDate, language)}</time>
        </p>
        <p className={`text-sm font-medium ${timeLeftStyle(daysLeft, done)}`}>
          {done ? t('datesDone') : timeLeftText(daysLeft, t, language)}
        </p>
      </div>
      {/* Stored text is English only, like the steps. */}
      <div dir="ltr" lang="en" className="min-w-0 text-left text-sm leading-relaxed text-gray-700">
        <h3 className="text-base font-semibold leading-snug text-gray-900">{deadline.title}</h3>
        <p className="mt-1">
          {deadline.periodText}. {deadline.appliesTo}
        </p>
        {late ? <p className="mt-1 font-medium text-red-700">{deadline.ifLate}</p> : null}
        {!done && !arrived && deadline.startHint ? <p className="mt-1">{deadline.startHint}</p> : null}
        <p className="mt-1 text-gray-600">{deadline.exception}</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-5 sm:mt-2 sm:gap-y-1">
          <OfficialLink link={deadline.officialLink} />
          {deadline.exceptionLink ? <OfficialLink link={deadline.exceptionLink} /> : null}
          {step ? (
            <button
              type="button"
              onClick={() => scrollToSection(`step-${step.id}`)}
              className="min-h-11 font-medium text-gray-900 underline underline-offset-2 sm:min-h-0"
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
              className="min-h-11 font-medium text-gray-900 underline underline-offset-2 sm:min-h-0"
            >
              {t('datesAddToCalendar')}
            </button>
          ) : null}
        </div>
      </div>
    </li>
  )
}

/** `ph-no-capture` keeps the arrival date, and dates worked out from it, out of PostHog. */
function PersonalDates({ steps, arrival, onArrivalChange }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isDone } = useChecklistProgress()
  const [draft, setDraft] = useState(arrival)
  const today = localToday()
  const dates = datesForArrival(arrival, today)

  const change = (value) => {
    setDraft(value)
    if (value && !isArrivalDate(value)) return
    if (value && !arrival) trackEvent('arrival_date_set')
    onArrivalChange(value)
  }

  return (
    <section
      aria-labelledby="your-dates-title"
      className="ph-no-capture mx-auto mb-10 max-w-3xl rounded-lg border border-gray-200 bg-white p-4 sm:mb-14 sm:p-6"
    >
      <h2 id="your-dates-title" className="text-lg font-bold text-gray-900 sm:text-xl">
        {t('datesTitle')}
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-gray-700">{t('datesIntro')}</p>
      <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
        <div>
          <label htmlFor="arrival-date" className="block text-sm font-medium text-gray-900">
            {t('datesArrivalLabel')}
          </label>
          <input
            id="arrival-date"
            type="date"
            min="2000-01-01"
            max="2099-12-31"
            value={draft}
            onChange={(event) => change(event.target.value)}
            aria-describedby="arrival-date-privacy"
            className="mt-1 h-11 min-w-44 rounded-lg border border-gray-400 bg-white px-3 text-base text-gray-900"
          />
        </div>
        {arrival ? (
          <button
            type="button"
            onClick={() => change('')}
            className="min-h-11 text-sm font-medium text-gray-700 underline underline-offset-2"
          >
            {t('datesRemove')}
          </button>
        ) : null}
      </div>
      <p id="arrival-date-privacy" className="mt-2 text-xs text-gray-600">
        {t('datesPrivacy')}
      </p>

      {dates.length ? (
        <>
          <ul className="mt-5">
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
