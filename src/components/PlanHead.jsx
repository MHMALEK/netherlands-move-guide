import { useRef, useState } from 'react'
import { ACCOUNT_TEXT } from '../content/accounts'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useKeptIn } from '../hooks/useAccount'
import { arrivalMonths, daysInMonth } from '../content/arrivalMonths'
import { formatDate, localToday } from '../content/personalDeadlines'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'
import { CalendarDays } from './icons'
import PageTitle from './PageTitle'
import PathChips from './PathChips'

const SELECT =
  'mt-1 block h-12 w-full rounded-lg border border-gray-400 bg-white px-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900'

function monthLabel(month, language) {
  return new Intl.DateTimeFormat(language === 'en' ? 'en-GB' : language, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
    calendar: 'gregory',
  }).format(new Date(`${month}-01T00:00:00Z`))
}

/**
 * Two lists instead of the browser's own date field, which is an empty box on iPhone.
 * Month and year are one list, so nobody saves January of the wrong year.
 */
function DateForm({ arrival, onSave, onRemove }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const today = localToday()
  const [month, setMonth] = useState((arrival || today).slice(0, 7))
  const [day, setDay] = useState(arrival.slice(8))

  const chooseMonth = (value) => {
    setMonth(value)
    if (Number(day) > daysInMonth(value)) setDay('')
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (day) onSave(`${month}-${day}`)
      }}
    >
      <fieldset>
        <legend className="text-sm font-semibold text-gray-900">{t('datesArrivalLabel')}</legend>
        <div className="mt-2 flex max-w-md gap-3">
          <label className="w-24 shrink-0 text-sm text-gray-700">
            {t('datesDay')}
            <select id="arrival-day" value={day} onChange={(event) => setDay(event.target.value)} className={SELECT}>
              <option value="" disabled>
                –
              </option>
              {Array.from({ length: daysInMonth(month) }, (_, index) => {
                const value = String(index + 1).padStart(2, '0')
                return (
                  <option key={value} value={value}>
                    {(index + 1).toLocaleString(language)}
                  </option>
                )
              })}
            </select>
          </label>
          <label className="min-w-0 flex-1 text-sm text-gray-700">
            {t('datesMonth')}
            <select id="arrival-month" value={month} onChange={(event) => chooseMonth(event.target.value)} className={SELECT}>
              {arrivalMonths(today, arrival).map((value) => (
                <option key={value} value={value}>
                  {monthLabel(value, language)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
        <button
          type="submit"
          disabled={!day}
          className="min-h-12 rounded-xl bg-sign px-5 text-sm font-semibold text-white disabled:bg-gray-200 disabled:text-gray-600"
        >
          {t('datesSave')}
        </button>
        {arrival ? (
          <button type="button" onClick={onRemove} className="min-h-11 text-sm font-medium text-gray-700 underline underline-offset-2">
            {t('datesRemove')}
          </button>
        ) : null}
      </div>
    </form>
  )
}

/**
 * The top of someone's own plan: which plan it is, how far it is, and one line with the day of arrival. Everything that can be
 * changed about the plan is behind that one line, so the tasks come first. The date is kept out of PostHog.
 * Without `onArrivalChange` the plan has no dates of its own, such as the one for asylum.
 */
function PlanHead({ title, current, arrival = '', onArrivalChange = null, children }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const keptIn = useKeptIn()
  const [changing, setChanging] = useState(false)
  const button = useRef(null)
  const name = inLanguage(title, language)

  const save = (value) => {
    if (value && !arrival) trackEvent('arrival_date_set')
    onArrivalChange(value)
    setChanging(false)
    button.current?.focus({ preventScroll: true })
  }

  return (
    <PageTitle title={t('planOf').replace('{plan}', name)}>
      {children}
      <div className="no-print mt-2 flex items-center gap-2 text-[0.9375rem]">
        <p className="ph-no-capture flex min-w-0 flex-1 items-center gap-2 text-gray-700">
          {onArrivalChange ? (
            <>
              <CalendarDays className="size-5 shrink-0 text-gray-500" aria-hidden />
              {t('datesArrived').replace('{date}', arrival ? formatDate(arrival, language) : t('datesNone'))}
            </>
          ) : null}
        </p>
        <button
          ref={button}
          type="button"
          aria-expanded={changing}
          aria-controls="plan-change"
          onClick={() => setChanging(!changing)}
          className="min-h-11 shrink-0 touch-manipulation font-semibold text-sign underline-offset-4 hover:underline"
        >
          {t(changing ? 'cardClose' : onArrivalChange ? 'datesChange' : 'planChange')}
        </button>
      </div>
      <div id="plan-change" hidden={!changing} className="mt-2 rounded-2xl border border-gray-300 p-4">
        <PathChips current={current} />
        {['settle-in', 'asylum'].includes(current) ? null : (
          <p className="mt-3 text-sm leading-relaxed text-gray-600">{t('pathShorter')}</p>
        )}
        {changing && onArrivalChange ? (
          <div className="ph-no-capture mt-5 border-t border-gray-200 pt-4">
            <p className="mb-3 text-sm leading-relaxed text-gray-600">{t('planIntro')}</p>
            <DateForm arrival={arrival} onSave={save} onRemove={() => save('')} />
            {keptIn === 'paused' ? null : (
              <p className="mt-3 text-sm text-gray-600">{keptIn === 'account' ? inLanguage(ACCOUNT_TEXT.arrivalSaved, language) : t('datesPrivacy')}</p>
            )}
          </div>
        ) : null}
      </div>
    </PageTitle>
  )
}

export default PlanHead
