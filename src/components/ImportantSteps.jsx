import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { Star } from './icons'

const MAX_STEPS = 12
const DEFAULT_FALLBACK_COUNT = 8

function stepHasWarning(step) {
  if (!step.warning) return false
  if (typeof step.warning === 'string') return step.warning.trim().length > 0
  if (Array.isArray(step.warning)) return step.warning.length > 0
  return true
}

function pickImportantSteps(steps) {
  if (!steps?.length) return { list: [], mode: 'empty' }

  const flagged = steps.filter((s) => s.important)
  if (flagged.length) {
    const sorted = [...flagged].sort((a, b) => {
      const ra = a.importanceRank != null ? a.importanceRank : 999
      const rb = b.importanceRank != null ? b.importanceRank : 999
      if (ra !== rb) return ra - rb
      return steps.indexOf(a) - steps.indexOf(b)
    })
    return { list: sorted.slice(0, MAX_STEPS), mode: 'important' }
  }

  const warned = steps.filter(stepHasWarning)
  if (warned.length) {
    return { list: warned.slice(0, MAX_STEPS), mode: 'warning' }
  }

  return {
    list: steps.slice(0, Math.min(DEFAULT_FALLBACK_COUNT, steps.length)),
    mode: 'default',
  }
}

function ImportantSteps({ steps, phases }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const [open, setOpen] = useState(false)

  const { list, mode } = useMemo(() => pickImportantSteps(steps), [steps])

  if (!list.length || mode === 'empty') return null

  const hintKey =
    mode === 'important'
      ? 'importantStepsHintImportant'
      : mode === 'warning'
        ? 'importantStepsHintWarning'
        : 'importantStepsHintDefault'

  const panelId = 'important-steps-panel'

  return (
    <section
      id="important-steps"
      className={`scroll-mt-20 sm:scroll-mt-24 ${isRTL ? 'text-right' : 'text-left'}`}
      aria-labelledby="important-steps-heading"
    >
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <h2 id="important-steps-heading" className="m-0">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
            className={`flex w-full items-start gap-2.5 sm:gap-3 text-start touch-manipulation bg-white px-3 sm:px-6 md:px-8 py-3 sm:py-4 transition-colors hover:bg-gray-50/60 ${open ? 'border-b border-gray-100' : ''} ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 bg-amber-50 border border-amber-200 rounded-lg flex items-center justify-center p-1.5 sm:p-2 mt-0.5">
              <Star className="size-5 sm:size-6 text-amber-700 shrink-0" strokeWidth={2} aria-hidden />
            </div>
            <div className={`min-w-0 flex-1 flex flex-col gap-1.5 ${isRTL ? 'items-end text-end' : 'items-start text-start'}`}>
              <div className={`flex w-full items-start gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className="min-w-0 flex-1 text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                  {t('importantStepsTitle')}
                </span>
                <ChevronDown
                  className={`size-5 shrink-0 text-gray-600 mt-1 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </div>
              <p className="text-xs sm:text-sm text-gray-600 leading-snug max-w-3xl font-normal m-0">
                {t('importantStepsShort')}
              </p>
            </div>
          </button>
        </h2>

        {open ? (
          <div id={panelId} role="region" aria-labelledby="important-steps-heading">
            <p className={`text-xs text-gray-500 px-3 sm:px-6 md:px-8 pt-3 sm:pt-4 leading-snug max-w-3xl ${isRTL ? 'mr-0' : ''}`}>
              {t(hintKey)}
            </p>

            <ol className={`list-none m-0 p-3 sm:p-6 md:p-8 pt-2 sm:pt-3 space-y-0 ${isRTL ? 'text-right' : 'text-left'}`}>
              {list.map((step, index) => {
                const phaseTitle = phases?.byId?.[step.phase]?.title
                return (
                  <li
                    key={step.id}
                    className={`flex gap-3 sm:gap-4 py-3 sm:py-3.5 border-b border-gray-100 last:border-0 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <span
                      className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs sm:text-sm font-bold text-white tabular-nums"
                      aria-hidden
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <a
                        href={`#step-${step.id}`}
                        className="text-sm sm:text-base font-semibold text-gray-900 hover:text-amber-900 hover:underline underline-offset-2"
                      >
                        {step.title}
                      </a>
                      {phaseTitle ? (
                        <p className="text-xs text-gray-500 mt-1">{phaseTitle}</p>
                      ) : null}
                      {step.deadline ? (
                        <p className="text-xs text-amber-800/90 mt-1 font-medium">{step.deadline}</p>
                      ) : null}
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="px-3 sm:px-6 md:px-8 pb-4 sm:pb-5 -mt-2">
              <a
                href="#immigration-timeline"
                className="text-xs sm:text-sm font-semibold text-gray-700 hover:text-gray-900"
              >
                {t('importantStepsSeeTimeline')} →
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default ImportantSteps
