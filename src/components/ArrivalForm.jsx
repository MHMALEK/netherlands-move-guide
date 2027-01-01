import { useState } from 'react'
import { arrivalMonths, daysInMonth } from '../content/arrivalMonths'
import { localToday } from '../content/personalDeadlines'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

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
function ArrivalForm({ arrival, onSave, onRemove }) {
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

export default ArrivalForm
