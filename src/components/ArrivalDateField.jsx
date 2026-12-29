import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { arrivalMonths, daysInMonth } from '../content/arrivalMonths'
import { formatDate, localToday } from '../content/personalDeadlines'
import { trackEvent } from '../utils/analytics'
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
          className="min-h-12 rounded-xl bg-gray-900 px-5 text-sm font-semibold text-white disabled:bg-gray-200 disabled:text-gray-600"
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

/** Put this inside an element with `ph-no-capture`, so the date stays out of PostHog. */
function ArrivalDateField({ arrival, onArrivalChange }) {
  const { language } = useLocale()
  const t = useTranslations(language)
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
      <DateForm arrival={arrival} onSave={save} onRemove={() => save('')} onCancel={() => setEditing(false)} />
    )
  }

  if (arrival) {
    const label = arrival > localToday() ? t('datesArriving') : t('datesArrived')
    return (
      <div className="flex flex-wrap items-center gap-x-4 text-sm text-gray-900">
        <p className="font-medium">{label.replace('{date}', formatDate(arrival, language))}</p>
        <button
          ref={openRef}
          type="button"
          onClick={() => setEditing(true)}
          className="min-h-11 font-medium text-gray-700 underline underline-offset-2"
        >
          {t('datesChange')}
        </button>
      </div>
    )
  }

  return (
    <div>
      <button
        ref={openRef}
        type="button"
        onClick={() => setEditing(true)}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-gray-900 bg-white px-5 text-sm font-semibold text-gray-900 hover:bg-gray-50 sm:w-auto"
      >
        <CalendarDays className="size-5 shrink-0" aria-hidden />
        {t('datesAdd')}
      </button>
      <p className="mt-2 text-xs leading-relaxed text-gray-600">{t('datesPrivacy')}</p>
    </div>
  )
}

export default ArrivalDateField
