import { useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { isArrivalDate } from '../content/personalDeadlines'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'

/** Put this inside an element with `ph-no-capture`, so the date stays out of PostHog. */
function ArrivalDateField({ arrival, onArrivalChange }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [draft, setDraft] = useState(arrival)

  const change = (value) => {
    setDraft(value)
    if (value && !isArrivalDate(value)) return
    if (value && !arrival) trackEvent('arrival_date_set')
    onArrivalChange(value)
  }

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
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
    </div>
  )
}

export default ArrivalDateField
