import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { urlFor } from '../services/api'
import { applySettleInOfficial } from '../content/settleInLinks'
import { datesForArrival, findStepFor, formatDate, localToday } from '../content/personalDeadlines'
import { readHowTo, readOfficialLink, readWhatToBring } from '../content/stepDetails'
import { useScrollNextUndone } from '../hooks/useScrollNextUndone'
import { useLocale } from '../contexts/LocaleContext'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import StepDoneCheckbox from './StepDoneCheckbox'
import StepDetails from './StepDetails'
import { useTranslations } from '../utils/translations'
import { CheckCircle2, PartyPopper, PhaseOrEmojiIcon, iconClass } from './icons'

function stepHasMore(step) {
  const shown = applySettleInOfficial(step)
  return Boolean(
    step.mainImage ||
      step.tip ||
      step.warning ||
      readHowTo(shown) ||
      readWhatToBring(shown) ||
      readOfficialLink(shown),
  )
}

function PhaseArticles({ articles }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  if (!articles?.length) return null

  return (
    <div className="relative z-10 mx-auto mt-10 max-w-3xl px-1 sm:mt-12">
      <h3 className="text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
        {t('articles')}
      </h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {articles.map((article) => (
          <li key={article._id}>
            <Link
              to={`/articles/${typeof article.slug === 'string' ? article.slug : article.slug?.current || ''}`}
              className="flex h-full gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-colors hover:border-gray-300"
            >
              {article.mainImage ? (
                <img
                  src={urlFor(article.mainImage).width(160).height(160).fit('crop').url()}
                  alt=""
                  className="size-16 shrink-0 rounded-lg object-cover"
                />
              ) : null}
              <span className="min-w-0 py-0.5">
                <span className="block text-sm font-semibold leading-snug text-gray-900">{article.title}</span>
                {article.excerpt ? (
                  <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-gray-600">{article.excerpt}</span>
                ) : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Timeline({ steps, phases, onToggle, articlesByPhase = {}, arrival = '', linkedStepId = '' }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { toggleStep, isDone, isPhaseComplete, getPhaseProgress } =
    useChecklistProgress()
  // A linked step comes first. Someone with a saved arrival date stays at the dates on top.
  const [ownStart] = useState(() => Boolean(linkedStepId || arrival))
  useScrollNextUndone(ownStart ? [] : steps, 120)
  useEffect(() => {
    if (!linkedStepId) return undefined
    const timer = window.setTimeout(() => {
      document.getElementById(`step-${linkedStepId}`)?.scrollIntoView({ block: 'start' })
    }, 50)
    return () => window.clearTimeout(timer)
  }, [linkedStepId])

  const dueByStepId = {}
  datesForArrival(arrival, localToday()).forEach((deadline) => {
    const step = findStepFor(deadline, steps)
    if (step) dueByStepId[step.id] = deadline.dueDate
  })
  
  // Group steps by phase
  const stepsByPhase = {}
  steps.forEach(step => {
    const phase = step.phase || 'unknown'
    if (!stepsByPhase[phase]) {
      stepsByPhase[phase] = []
    }
    stepsByPhase[phase].push(step)
  })

  const phaseOrder = phases.order || []

  // Simple monochromatic color scheme
  const phaseColors = [
    { bg: 'bg-gray-50', border: 'border-gray-300', marker: 'bg-gray-600', text: 'text-gray-900', hover: 'hover:bg-gray-100' },
    { bg: 'bg-gray-50', border: 'border-gray-300', marker: 'bg-gray-600', text: 'text-gray-900', hover: 'hover:bg-gray-100' },
    { bg: 'bg-gray-50', border: 'border-gray-300', marker: 'bg-gray-600', text: 'text-gray-900', hover: 'hover:bg-gray-100' },
    { bg: 'bg-gray-50', border: 'border-gray-300', marker: 'bg-gray-600', text: 'text-gray-900', hover: 'hover:bg-gray-100' },
    { bg: 'bg-gray-50', border: 'border-gray-300', marker: 'bg-gray-600', text: 'text-gray-900', hover: 'hover:bg-gray-100' },
    { bg: 'bg-gray-50', border: 'border-gray-300', marker: 'bg-gray-600', text: 'text-gray-900', hover: 'hover:bg-gray-100' },
    { bg: 'bg-gray-50', border: 'border-gray-300', marker: 'bg-gray-600', text: 'text-gray-900', hover: 'hover:bg-gray-100' },
  ]

  return (
    <div>
      <div className="relative max-w-6xl mx-auto px-0">
        <div className="relative space-y-12 sm:space-y-16">
          {phaseOrder.map((phaseId, phaseIndex) => {
          const phaseSteps = stepsByPhase[phaseId] || []
          if (phaseSteps.length === 0) return null

          const phaseInfo = phases.byId[phaseId] || { 
            title: phaseId, 
            emoji: ''
          }

            const { done: doneInPhase, total: totalInPhase } =
              getPhaseProgress(phaseId)
            const phaseComplete = isPhaseComplete(phaseId)

            const colorScheme = phaseColors[phaseIndex % phaseColors.length]
            const isLastPhase = phaseIndex === phaseOrder.length - 1

          return (
              <div key={phaseId} className="relative z-[1]">
                {/* Phase Header Section */}
                <div className="relative z-10 mb-8 px-4 text-center sm:mb-10 sm:px-8">
                  <div
                    className={`mx-auto max-w-xl rounded-2xl px-4 py-6 sm:px-6 sm:py-8 ${
                      phaseComplete ? 'border border-emerald-200 bg-emerald-50' : ''
                    }`}
                  >
                    {phaseInfo.emoji && (
                      <div
                        className={`mx-auto mb-4 flex size-12 items-center justify-center rounded-full border-2 p-1.5 shadow-sm sm:size-14 ${
                          phaseComplete
                            ? 'border-emerald-300 bg-emerald-50'
                            : 'border-gray-200 bg-white'
                        }`}
                      >
                        {phaseComplete ? (
                          <CheckCircle2 className="size-6 sm:size-7 md:size-8 text-emerald-600" strokeWidth={2} aria-hidden />
                        ) : (
                          <PhaseOrEmojiIcon value={phaseInfo.emoji} className={iconClass.timelinePhase} strokeWidth={2} />
                        )}
                      </div>
                    )}
                    <div className="flex flex-col items-center gap-2 sm:gap-2.5">
                      <h3 className="text-base sm:text-xl md:text-2xl font-bold text-gray-900 tracking-tight leading-snug px-0.5">
                        {phaseInfo.title}
                      </h3>
                      {phaseComplete ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 text-white px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wide">
                          <CheckCircle2 className="size-3.5 sm:size-4 shrink-0" strokeWidth={2.5} aria-hidden />
                          {t('phaseCompleteBadge')}
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={`mt-2 sm:mt-2.5 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-wider ${
                        phaseComplete ? 'text-emerald-800 normal-case font-medium' : 'text-gray-700'
                      }`}
                    >
                      {phaseComplete
                        ? t('phaseCompleteHint')
                        : t('phaseSectionProgress')
                            .replace('{done}', String(doneInPhase))
                            .replace('{total}', String(totalInPhase))}
                    </p>
                    {totalInPhase > 0 ? (
                      <div
                        className="mt-3 sm:mt-3.5 mx-auto h-1 max-w-[14rem] overflow-hidden rounded-full bg-gray-200/90"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={totalInPhase}
                        aria-valuenow={phaseComplete ? totalInPhase : doneInPhase}
                        aria-label={t('phaseSectionProgress')
                          .replace('{done}', String(doneInPhase))
                          .replace('{total}', String(totalInPhase))}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${phaseComplete ? 'bg-emerald-500' : 'bg-emerald-500/90'}`}
                          style={{
                            width: phaseComplete
                              ? '100%'
                              : `${Math.round((doneInPhase / totalInPhase) * 100)}%`,
                          }}
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
                        
                {/* Steps in this phase - Alternating sides on desktop, centered on mobile */}
                <div className="relative space-y-6 sm:space-y-8 md:space-y-10">
                  <div
                    className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gray-300 sm:block"
                    aria-hidden="true"
                  />
                  {phaseSteps.map((step, stepIndex) => {
                    const isEven = stepIndex % 2 === 0
                    const alignLeft = isRTL ? !isEven : isEven
                    const isLastStep = stepIndex === phaseSteps.length - 1 && isLastPhase
                    const stepDone = isDone(step.id)
                    const collapsed = stepDone && !step.expanded
                    const more = stepHasMore(step)

                  return (
                      <div
                        key={step.id}
                        id={`step-${step.id}`}
                        className="relative group scroll-mt-24 sm:scroll-mt-28"
                      >
                        {/* Step Marker - Centered on timeline line, vertically aligned with box center */}
                        <div className={`hidden sm:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 rounded-full ${stepDone ? 'bg-emerald-600' : colorScheme.marker} border-[3px] border-white z-10 shadow-lg ring-2 ring-white/80 transition-all group-hover:scale-125 ${isLastStep ? 'ring-4 ring-gray-200' : ''}`}></div>
                        
                        {/* Step Content Card - Enhanced styling */}
                        <div className={`flex ${alignLeft ? 'justify-start' : 'justify-end'}`}>
                            <div className={`w-full sm:w-[calc(50%-2rem)] md:w-[calc(50%-2.75rem)] ${alignLeft ? 'sm:pr-3 md:pr-4' : 'sm:pl-3 md:pl-4'} px-0 sm:px-2`}>
                            <div className={`relative z-[1] px-3.5 py-4 sm:p-5 md:p-6 border rounded-lg shadow-sm transition-colors ${stepDone ? 'border-emerald-200 bg-emerald-50' : 'border-gray-200 bg-white'}`}>
                              <StepDoneCheckbox
                                className="absolute top-2 end-2 sm:top-2.5 sm:end-2.5 md:top-3 md:end-3 z-[5]"
                                checked={stepDone}
                                onChange={() => toggleStep(step.id)}
                                ariaLabel={`${t('markStepDone')}: ${step.title}`}
                              />
                              <h4
                                className={`min-w-0 pe-11 sm:pe-12 md:pe-14 mb-2.5 sm:mb-3 md:mb-4 text-sm sm:text-base md:text-lg font-bold leading-tight ${isRTL ? 'text-right' : 'text-left'} ${stepDone ? 'text-gray-500 line-through' : 'text-gray-900'}`}
                              >
                                {step.title}
                              </h4>
                              
                              {/* Deadline */}
                              {!collapsed && step.deadline && (
                                <div className="mb-2.5 sm:mb-3 md:mb-4 inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-amber-50 border border-amber-300 rounded-full text-[10px] sm:text-xs font-semibold text-amber-800">
                                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-3.5 md:h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  <span>{step.deadline}</span>
                                </div>
                              )}
                              
                              {!stepDone && dueByStepId[step.id] ? (
                                <p className={`ph-no-capture mb-2.5 text-sm font-semibold text-gray-900 sm:mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
                                  {t('datesStepDue').replace('{date}', formatDate(dueByStepId[step.id], language))}
                                </p>
                              ) : null}

                              {/* Summary - Enhanced typography */}
                              {!collapsed && step.summary && (
                                <p className={`text-xs sm:text-sm md:text-base text-gray-700 mb-2.5 sm:mb-3 md:mb-4 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                                    {step.summary}
                                  </p>
                              )}

                              {/* Main Image - Enhanced with rounded corners and shadow */}
                              {step.expanded && step.mainImage && (
                                <div className="mb-2.5 sm:mb-3 md:mb-4 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                                  <img
                                    src={urlFor(step.mainImage).width(800).url()}
                                    alt={step.title}
                                    className="w-full h-auto"
                                    loading="lazy"
                                  />
                                </div>
                              )}

                              {step.expanded ? <StepDetails step={step} /> : null}

                              {(more || stepDone) && (
                                <button
                                  type="button"
                                  onClick={() => onToggle(step.id)}
                                  className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-300 rounded-lg sm:rounded-xl hover:bg-gray-100 hover:shadow-sm transition-all duration-200"
                                >
                                  <span>{step.expanded ? t('less') : t('readMore')}</span>
                                  <svg 
                                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 transition-transform duration-300 ${step.expanded ? 'rotate-180' : ''}`}
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                              )}

                              {/* Expanded Content */}
                {step.expanded && (step.tip || step.warning) && (
                                <div className="mt-3 sm:mt-4 md:mt-6 space-y-3 sm:space-y-4 md:space-y-5 pt-3 sm:pt-4 md:pt-6 border-t border-gray-200">
                                  {/* Warning */}
                                {step.warning && (
                                    <div className={`p-3 sm:p-4 bg-red-50 border-l-4 border-red-400 rounded-lg ${isRTL ? 'text-right border-l-0 border-r-4' : 'text-left'}`}>
                                      <div className="flex items-start gap-2 sm:gap-3">
                                        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-100 flex items-center justify-center">
                                          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                          </svg>
                                        </div>
                                        <div className="flex-1">
                                          {step.warningTitle && (
                                            <h4 className="text-xs sm:text-sm font-semibold text-red-900 mb-1">
                                              {step.warningTitle}
                                            </h4>
                                          )}
                                          <p className="text-xs sm:text-sm text-red-800 leading-relaxed">
                                            {step.warning}
                                          </p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                  {/* Tip */}
                                {step.tip && (
                                    <div className={`p-3 sm:p-4 bg-gray-50 border-l-4 border-gray-400 rounded-lg ${isRTL ? 'text-right border-l-0 border-r-4' : 'text-left'}`}>
                                      <div className="flex items-start gap-2 sm:gap-3">
                                        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-200 flex items-center justify-center">
                                          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                          </svg>
                                        </div>
                                        <div className="flex-1">
                                          <strong className="block text-xs sm:text-sm font-semibold text-gray-900 mb-1">{t('tipForImmigrants')}</strong>
                                          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{step.tip}</p>
                                    </div>
                                    </div>
                                  </div>
                                )}
                  </div>
                )}
                              </div>
            </div>
          </div>
                    </div>
                  )
                })}
              </div>
              <PhaseArticles articles={articlesByPhase[phaseId] || []} />
            </div>
          )
        })}
        
        {/* Timeline Completion Indicator - Enhanced */}
        {phaseOrder.length > 0 && (
          <div className="relative pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10">
            {/* Horizontal Dashed Line */}
            <div className="absolute left-0 right-0 top-0 border-t-2 border-dashed border-gray-300"></div>
            
            {/* Completion Marker */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-4 sm:-top-5 md:-top-6 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-green-600 border-3 sm:border-4 border-white flex items-center justify-center z-10 shadow-md">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            {/* Completion Message - Enhanced styling */}
            <div className="text-center pt-8 sm:pt-10 md:pt-12">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center justify-center gap-2 sm:gap-3 md:gap-4">
                <PartyPopper className="size-8 sm:size-10 md:size-12 text-amber-500 shrink-0 animate-bounce" strokeWidth={2} aria-hidden />
                <span>Timeline Complete!</span>
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 font-medium">
                You've reached the end of your immigration journey timeline
              </p>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}

export default Timeline
