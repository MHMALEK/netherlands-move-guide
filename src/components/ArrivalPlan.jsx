import { useEffect, useRef, useState } from 'react'
import { ACCOUNT_TEXT } from '../content/accounts'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useKeptIn } from '../hooks/useAccount'
import { arrivalMonths, daysInMonth } from '../content/arrivalMonths'
import { formatDate, localToday } from '../content/personalDeadlines'
import { deadlineName } from '../content/taskNames'
import { trackEvent } from '../utils/analytics'
import { timeLeftText } from '../utils/deadlineLabels'
import { useTranslations } from '../utils/translations'
import { CalendarDays } from './icons'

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
function DateForm({ arrival, onSave, onRemove, onCancel }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const today = localToday()
  const [month, setMonth] = useState((arrival || today).slice(0, 7))
  const [day, setDay] = useState(arrival.slice(8))
  const dayRef = useRef(null)

  useEffect(() => {
    dayRef.current?.focus({ preventScroll: true })
  }, [])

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
            <select ref={dayRef} id="arrival-day" value={day} onChange={(event) => setDay(event.target.value)} className={SELECT}>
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
        <button type="button" onClick={onCancel} className="min-h-11 text-sm font-medium text-gray-700 underline underline-offset-2">
          {t('datesCancel')}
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

/** The arrival day at the top of the list: it dates every task below it. Kept out of PostHog. */
function ArrivalPlan({ arrival, next, onArrivalChange }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const keptIn = useKeptIn()
  const [editing, setEditing] = useState(false)
  const openRef = useRef(null)
  const wasEditing = useRef(false)

  // Keep the keyboard and screen reader in place when the form closes.
  useEffect(() => {
    if (wasEditing.current && !editing) openRef.current?.focus({ preventScroll: true })
    wasEditing.current = editing
  }, [editing])

  const save = (value) => {
    if (value && !arrival) trackEvent('arrival_date_set')
    onArrivalChange(value)
    setEditing(false)
  }

  if (editing) {
    return (
      <div className="ph-no-capture rounded-2xl border border-gray-300 bg-white p-4 sm:p-5">
        <DateForm arrival={arrival} onSave={save} onRemove={() => save('')} onCancel={() => setEditing(false)} />
      </div>
    )
  }

  if (arrival) {
    const label = arrival > localToday() ? t('datesArriving') : t('datesArrived')
    return (
      <div className="ph-no-capture rounded-2xl bg-head px-4 py-3 text-white sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-2.5 font-semibold">
            <CalendarDays className="size-5 shrink-0 text-due" aria-hidden />
            {label.replace('{date}', formatDate(arrival, language))}
          </p>
          <button
            ref={openRef}
            type="button"
            onClick={() => setEditing(true)}
            className="min-h-11 shrink-0 text-sm font-semibold underline underline-offset-4 focus-visible:outline-white"
          >
            {t('datesChange')}
          </button>
        </div>
        {next ? (
          <div className="mt-1 border-t border-white/20 pb-1 pt-3">
            <p className="text-sm text-white/80">{t('planNext')}</p>
            <p className="mt-0.5 font-semibold">{deadlineName(next, language)}</p>
            <p className={`mt-0.5 font-semibold ${next.daysLeft < 0 ? 'text-red-200' : 'text-due'}`}>
              {formatDate(next.dueDate, language)} ({timeLeftText(next.daysLeft, t, language)})
            </p>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div className="ph-no-capture rounded-2xl bg-head p-4 text-white sm:p-5">
      <h2 className="text-lg font-bold">{t('planTitle')}</h2>
      <p className="mt-1 leading-relaxed text-white/90">{t('planIntro')}</p>
      <button
        ref={openRef}
        type="button"
        onClick={() => setEditing(true)}
        className="mt-4 flex min-h-12 items-center gap-2 rounded-xl bg-due px-5 font-semibold text-head hover:brightness-110 focus-visible:outline-white"
      >
        <CalendarDays className="size-5 shrink-0" aria-hidden />
        {t('datesAdd')}
      </button>
      {keptIn === 'paused' ? null : (
        <p className="mt-3 text-sm text-white/80">{keptIn === 'account' ? inLanguage(ACCOUNT_TEXT.arrivalSaved, language) : t('datesPrivacy')}</p>
      )}
    </div>
  )
}

export default ArrivalPlan
