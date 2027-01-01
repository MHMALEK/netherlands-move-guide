import { useRef, useState } from 'react'
import { ACCOUNT_TEXT } from '../content/accounts'
import { GUIDE_PATH, GUIDE_TEXT } from '../content/guideSteps'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useKeptIn } from '../hooks/useAccount'
import { formatDate } from '../content/personalDeadlines'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'
import ArrivalForm from './ArrivalForm'
import { CalendarDays } from './icons'
import PageTitle from './PageTitle'
import PathChips from './PathChips'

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
    <PageTitle parent={{ to: GUIDE_PATH, label: inLanguage(GUIDE_TEXT.all, language) }} title={t('planOf').replace('{plan}', name)}>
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
            <ArrivalForm arrival={arrival} onSave={save} onRemove={() => save('')} />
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
