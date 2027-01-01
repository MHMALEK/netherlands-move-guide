import { CalendarPlus, ExternalLink } from 'lucide-react'
import { downloadCalendarFile } from '../content/calendarFile'
import { ARRIVAL_DEADLINES, formatDate, localToday, TB_TEST_NOTE } from '../content/personalDeadlines'
import { deadlineIn } from '../content/persian'
import { deadlineName } from '../content/taskNames'
import { englishProps, inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline'

/** Puts a last day in the calendar of the phone, with a reminder to start in time. Only for a deadline with a date. */
export function CalendarButton({ deadline: stored }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const deadline = deadlineIn(stored, language)
  return (
    <button
      type="button"
      className={LINK}
      onClick={() => {
        trackEvent('deadline_calendar_downloaded', { deadline_id: deadline.id })
        downloadCalendarFile({ ...deadline, title: deadlineName(stored, language) }, localToday(), {
          start: t('calendarStart'),
          due: t('calendarDue'),
          check: t('calendarCheck'),
        })
      }}
    >
      <CalendarPlus className="size-4" aria-hidden />
      {t('datesAddToCalendar')}
    </button>
  )
}

/** The rule behind a last day: who it is for, the exception, and the official page. */
function DeadlineInfo({ deadline: stored, done = false, calendar = true }) {
  const { language } = useLocale()
  const deadline = deadlineIn(stored, language)
  const t = useTranslations(language)
  const { dueDate, daysLeft, exceptionLink } = deadline

  return (
    <div className="ph-no-capture rounded-xl bg-due-tint px-4 py-3 text-sm leading-relaxed text-gray-800">
      <p className="font-semibold text-gray-950">
        {dueDate ? t('dueDeadline').replace('{date}', formatDate(dueDate, language)) : deadline.periodText}
      </p>
      <div lang={deadline.language} {...englishProps(deadline.language === 'en', language)}>
        {dueDate ? <p>{deadline.periodText}</p> : null}
        <p>{deadline.appliesTo}</p>
        <p>
          {deadline.exception}{' '}
          {exceptionLink ? (
            <a
              href={exceptionLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sign underline underline-offset-2"
            >
              {exceptionLink.title}
            </a>
          ) : null}
        </p>
        {!done && daysLeft < 0 ? <p className="font-semibold text-red-700">{deadline.ifLate}</p> : null}
        {!done && !(daysLeft < 0) && deadline.startHint ? <p>{deadline.startHint}</p> : null}
      </div>
      <div className="flex flex-wrap gap-x-5">
        <a href={deadline.officialLink.url} target="_blank" rel="noopener noreferrer" className={LINK}>
          {deadline.officialLink.title}
          <ExternalLink className="size-4" aria-hidden />
        </a>
        {calendar && dueDate && !done && daysLeft >= 0 ? (
          <CalendarButton deadline={stored} />
        ) : null}
      </div>
    </div>
  )
}

/** What the dates are based on, and the one deadline that does not count from arrival. */
export function DeadlineNotes() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <div className="mt-10 space-y-2 text-sm leading-relaxed text-gray-700">
      <p>{t('planExplain')}</p>
      <p>
        {inLanguage(TB_TEST_NOTE.text, language)}{' '}
        <a
          href={TB_TEST_NOTE.officialLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-sign underline underline-offset-2"
        >
          {inLanguage(TB_TEST_NOTE.officialLink.title, language)}
        </a>
      </p>
      <p>{t('datesChecked').replace('{date}', formatDate(ARRIVAL_DEADLINES[0].checkedOn, language))}</p>
    </div>
  )
}

export default DeadlineInfo
