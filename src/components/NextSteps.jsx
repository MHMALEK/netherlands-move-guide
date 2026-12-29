import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { nextSteps } from '../content/nextSteps'
import { formatDate, localToday } from '../content/personalDeadlines'
import { useTranslations } from '../utils/translations'
import { CheckCircle2, ChevronRight } from './icons'

/** `ph-no-capture`: the dates here are worked out from the arrival date. */
function NextSteps({ steps, arrival, onOpenStep }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { isDone, completedCount, totalCount } = useChecklistProgress()
  const next = nextSteps(steps, isDone, arrival, localToday())

  if (next.length === 0) {
    if (completedCount < totalCount) return null
    return (
      <p className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 font-semibold text-emerald-900">
        <CheckCircle2 className="size-5 shrink-0" aria-hidden />
        {t('allChecklistDoneHint')}
      </p>
    )
  }

  return (
    <section
      aria-labelledby="next-steps-title"
      className="ph-no-capture mt-5 mb-5 rounded-xl border-2 border-[#FFC917] bg-[#FFF6D6] p-4 pb-1 sm:p-6 sm:pb-3"
    >
      <h2 id="next-steps-title" className="text-lg font-bold text-gray-900 sm:text-xl">
        {t('nextTitle')}
      </h2>
      <ol className="mt-2 divide-y divide-[#EBD68E]">
        {next.map(({ step, dueDate }) => (
          <li key={step.id}>
            <button
              type="button"
              onClick={() => onOpenStep(step.id)}
              className="flex min-h-14 w-full items-center gap-3 py-2.5 text-start"
            >
              <span className="min-w-0 flex-1">
                <span dir="auto" className="block font-semibold leading-snug text-gray-900">
                  {step.title}
                </span>
                {dueDate ? (
                  <span className="mt-0.5 block text-sm font-medium text-amber-800">
                    {t('datesStepDue').replace('{date}', formatDate(dueDate, language))}
                  </span>
                ) : step.deadline ? (
                  <span dir="auto" className="mt-0.5 block text-sm leading-snug text-gray-700">
                    {step.deadline}
                  </span>
                ) : null}
              </span>
              <ChevronRight className={`size-5 shrink-0 text-gray-700 ${isRTL ? 'rotate-180' : ''}`} aria-hidden />
            </button>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default NextSteps
