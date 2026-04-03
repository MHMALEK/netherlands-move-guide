import { useLocale } from '../contexts/LocaleContext'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useTranslations } from '../utils/translations'
import { scrollToSection } from '../utils/scrollToSection'
import { trackEvent } from '../utils/analytics'
import { ListChecks } from './icons'

const OFFSET = 100

export default function TimelineHeaderNext() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { nextIncompleteStep, totalCount, completedCount } = useChecklistProgress()

  if (!nextIncompleteStep || totalCount === 0) {
    if (totalCount > 0 && completedCount >= totalCount) {
      return (
        <div
          className={`flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 sm:text-sm ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <ListChecks className="size-4 shrink-0 text-emerald-700" strokeWidth={2} aria-hidden />
          {t('allChecklistDoneHint')}
        </div>
      )
    }
    return null
  }

  const title =
    nextIncompleteStep.title.length > 40
      ? `${nextIncompleteStep.title.slice(0, 37)}…`
      : nextIncompleteStep.title

  const go = () => {
    trackEvent('next_incomplete_jump', {
      step_id: nextIncompleteStep.id,
      source: 'timeline_header',
    })
    scrollToSection(`step-${nextIncompleteStep.id}`, { offset: OFFSET })
  }

  return (
    <button
      type="button"
      onClick={go}
      className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 ${isRTL ? 'flex-row-reverse text-right' : ''}`}
      aria-label={t('continueBarAria')}
    >
      <ListChecks className="size-4 shrink-0 text-slate-600" strokeWidth={2} aria-hidden />
      <span className="min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-500">
          {t('continueBarLabel')}
        </span>
        <span className="block truncate text-slate-900">{title}</span>
      </span>
    </button>
  )
}
