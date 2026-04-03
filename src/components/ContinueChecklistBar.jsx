import { useLocale } from '../contexts/LocaleContext'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useTranslations } from '../utils/translations'
import { scrollToSection } from '../utils/scrollToSection'
import { trackEvent } from '../utils/analytics'

const OFFSET = 100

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
    <>
      <div className="h-11 sm:h-12 shrink-0" aria-hidden />
      <div
        className={`fixed z-[55] top-14 sm:top-16 border-b border-gray-200/90 bg-white/95 backdrop-blur-sm shadow-sm ${isRTL ? 'left-0 right-0 lg:right-72 lg:left-0' : 'left-0 right-0 lg:left-72 lg:right-0'}`}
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
            className="shrink-0 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
            aria-label={t('continueBarAria')}
          >
            {t('continueBarGo')}
          </button>
        </div>
      </div>
    </>
  )
}
