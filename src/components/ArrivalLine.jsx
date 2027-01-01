import { useRef, useState } from 'react'
import { ACCOUNT_TEXT } from '../content/accounts'
import { GUIDE_TEXT } from '../content/guideSteps'
import { formatDate, writeArrival } from '../content/personalDeadlines'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useKeptIn } from '../hooks/useAccount'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'
import ArrivalForm from './ArrivalForm'
import { CalendarDays } from './icons'

const LINK = 'inline-flex min-h-11 touch-manipulation items-center gap-2 text-start font-semibold text-sign underline-offset-4 hover:underline'

/** One line with the day of arrival, which gives every deadline its date. The form is behind it. The date is kept out of PostHog. */
function ArrivalLine({ arrival }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const keptIn = useKeptIn()
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const save = (value) => {
    if (value && !arrival) trackEvent('arrival_date_set')
    writeArrival(value)
    setOpen(false)
    button.current?.focus({ preventScroll: true })
  }
  return (
    <div className="ph-no-capture no-print">
      <div className="flex flex-wrap items-center gap-x-3">
        {arrival ? <span className="text-gray-700">{t('datesArrived').replace('{date}', formatDate(arrival, language))}</span> : null}
        <button ref={button} type="button" aria-expanded={open} aria-controls="arrival-form" onClick={() => setOpen(!open)} className={LINK}>
          {arrival ? null : <CalendarDays className="size-5 shrink-0" aria-hidden />}
          {open ? t('cardClose') : arrival ? t('datesChange') : inLanguage(GUIDE_TEXT.addDate, language)}
        </button>
      </div>
      <div id="arrival-form" hidden={!open} className="mb-2 mt-2 rounded-xl border border-gray-300 bg-white p-4">
        {open ? <ArrivalForm arrival={arrival} onSave={save} onRemove={() => save('')} /> : null}
        {keptIn === 'paused' ? null : (
          <p className="mt-3 text-sm text-gray-600">{keptIn === 'account' ? inLanguage(ACCOUNT_TEXT.arrivalSaved, language) : t('datesPrivacy')}</p>
        )}
      </div>
    </div>
  )
}

export default ArrivalLine
