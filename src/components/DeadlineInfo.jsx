import { CalendarPlus, ExternalLink } from 'lucide-react'
import { downloadCalendarFile } from '../content/calendarFile'
import { formatDate, localToday } from '../content/personalDeadlines'
import { useLocale } from '../contexts/LocaleContext'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline'

/** The rule behind a last day: who it is for, the exception, and the official page. */
function DeadlineInfo({ deadline, done = false }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { dueDate, daysLeft, exceptionLink } = deadline

  return (
    <div className="ph-no-capture rounded-xl bg-sign-tint px-4 py-3 text-sm leading-relaxed text-gray-800">
      <p className="font-semibold text-gray-950">
        {dueDate ? t('taskLastDay').replace('{date}', formatDate(dueDate, language)) : deadline.periodText}
      </p>
      <div lang="en" dir="ltr">
        {dueDate ? <p>{deadline.periodText}</p> : null}
        <p>{deadline.appliesTo}</p>
        <p>
          {deadline.exception}{' '}
          {exceptionLink ? (
            <a href={exceptionLink.url} target="_blank" rel="noopener noreferrer" className="font-medium text-sign underline underline-offset-2">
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
        {dueDate && !done && daysLeft >= 0 ? (
          <button
            type="button"
            className={LINK}
            onClick={() => {
              trackEvent('deadline_calendar_downloaded', { deadline_id: deadline.id })
              downloadCalendarFile(deadline, localToday())
            }}
          >
            <CalendarPlus className="size-4" aria-hidden />
            {t('datesAddToCalendar')}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export default DeadlineInfo
