import { useLocale } from '../contexts/LocaleContext'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useTranslations } from '../utils/translations'
import { scrollToSection } from '../utils/scrollToSection'
import { trackEvent } from '../utils/analytics'

const OFFSET = 132

export default function ContinueChecklistBar() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { nextIncompleteStep, totalCount } = useChecklistProgress()

  if (!nextIncompleteStep || totalCount === 0) return null

  const go = () => {
    trackEvent('next_incomplete_jump', {
      step_id: nextIncompleteStep.id,
      source: 'sticky_bar',
    })
    scrollToSection(`step-${nextIncompleteStep.id}`, { offset: OFFSET })
  }

  const title =
    nextIncompleteStep.title.length > 48
      ? `${nextIncompleteStep.title.slice(0, 45)}…`
      : nextIncompleteStep.title

  return (
      <div
        className={`sticky top-14 z-[35] -mx-4 -mt-6 mb-6 border-b border-gray-200 bg-white sm:top-16 sm:-mx-6 sm:-mt-8 ${isRTL ? 'lg:mr-0' : 'lg:ml-0'} sm:mb-8`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center gap-2 px-3 py-2 sm:px-6 sm:py-2.5 ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <span className="min-w-0 flex-1 text-xs sm:text-sm text-gray-700">
            <span className="font-semibold text-gray-900">{t('continueBarLabel')}</span>{' '}
            <span className="text-gray-600">{title}</span>
          </span>
          <button
            type="button"
            onClick={go}
            className="shrink-0 rounded-lg bg-sign px-3 py-1.5 text-xs font-bold text-white transition hover:bg-sign-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
            aria-label={t('continueBarAria')}
          >
            {t('continueBarGo')}
          </button>
        </div>
      </div>
  )
}
