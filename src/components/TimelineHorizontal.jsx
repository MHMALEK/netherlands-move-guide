import { useState } from 'react'
import { PortableText } from '@portabletext/react'
import { urlFor } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import StepDoneCheckbox from './StepDoneCheckbox'
import { useTranslations } from '../utils/translations'
import { trackEvent } from '../utils/analytics'
import { CheckCircle2, PartyPopper, PhaseOrEmojiIcon, iconClass } from './icons'

function portableTextComponents() {
  return {
    block: {
      h1: ({ children }) => <h1 className="text-lg font-semibold mt-4 mb-2 text-gray-900">{children}</h1>,
      h2: ({ children }) => <h2 className="text-base font-semibold mt-3 mb-2 text-gray-900">{children}</h2>,
      h3: ({ children }) => <h3 className="text-sm font-semibold mt-3 mb-1 text-gray-900">{children}</h3>,
      normal: ({ children }) => <p className="mb-2 leading-relaxed text-sm text-gray-700">{children}</p>,
      blockquote: ({ children }) => (
        <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-600 bg-gray-50 py-2 rounded-r">
          {children}
        </blockquote>
      ),
    },
    marks: {
      strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
      em: ({ children }) => <em className="italic">{children}</em>,
      link: ({ value, children }) => (
        <a
          href={value?.href}
          target={value?.blank ? '_blank' : '_self'}
          rel={value?.blank ? 'noopener noreferrer' : undefined}
          className="text-gray-700 hover:text-gray-900 underline"
        >
          {children}
        </a>
      ),
    },
    list: {
      bullet: ({ children }) => <ul className="list-disc mb-3 space-y-1 text-gray-700 list-inside">{children}</ul>,
      number: ({ children }) => <ol className="list-decimal mb-3 space-y-1 text-gray-700 list-inside">{children}</ol>,
    },
    types: {
      image: ({ value }) => {
        if (!value?.asset) return null
        return (
          <figure className="my-4">
            <img src={value.asset.url} alt={value.alt || ''} className="w-full rounded-lg shadow-sm" />
            {value.caption && (
              <figcaption className="text-sm text-gray-500 mt-2 text-center">{value.caption}</figcaption>
            )}
          </figure>
        )
      },
    },
  }
}

function StepExpandedContent({ step, t, isRTL }) {
  const pt = portableTextComponents()
  return (
    <div className="mt-3 sm:mt-4 space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-gray-200">
      {step.description && (
        <div className={`prose prose-sm max-w-none text-gray-700 ${isRTL ? 'prose-rtl' : 'prose-ltr'}`}>
          <PortableText value={step.description} components={pt} />
        </div>
      )}
      {step.warning && (
        <div
          className={`p-3 sm:p-4 bg-red-50 border-l-4 border-red-400 rounded-lg ${isRTL ? 'text-right border-l-0 border-r-4' : 'text-left'}`}
        >
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-100 flex items-center justify-center">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div className="flex-1">
              {step.warningTitle && (
                <h4 className="text-xs sm:text-sm font-semibold text-red-900 mb-1">{step.warningTitle}</h4>
              )}
              <p className="text-xs sm:text-sm text-red-800 leading-relaxed">{step.warning}</p>
            </div>
          </div>
        </div>
      )}
      {step.tip && (
        <div
          className={`p-3 sm:p-4 bg-gray-50 border-l-4 border-gray-400 rounded-lg ${isRTL ? 'text-right border-l-0 border-r-4' : 'text-left'}`}
        >
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-200 flex items-center justify-center">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <strong className="block text-xs sm:text-sm font-semibold text-gray-900 mb-1">{t('tipForImmigrants')}</strong>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{step.tip}</p>
            </div>
          </div>
        </div>
      )}
      {step.moreInfoLink && step.moreInfoLink.url && (
        <div className="pt-3 sm:pt-4 border-t border-gray-200">
          <a
            href={step.moreInfoLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md sm:rounded-lg hover:bg-gray-200 transition-all shadow-sm hover:shadow-md"
          >
            <span>{step.moreInfoLink.title || t('moreInfo')}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      )}
    </div>
  )
}

/**
 * One continuous horizontal line for the whole journey (all phases, all steps in order).
 * Full step content is stacked below; tap a node on the line to jump.
 */
function TimelineHorizontal({ steps, phases, onToggle }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { toggleStep, isDone, isPhaseComplete, getPhaseProgress } =
    useChecklistProgress()

  const stepsByPhase = {}
  steps.forEach((step) => {
    const phase = step.phase || 'unknown'
    if (!stepsByPhase[phase]) stepsByPhase[phase] = []
    stepsByPhase[phase].push(step)
  })

  const phaseOrder = phases.order || []

  const phaseAccents = [
    { rail: 'from-slate-200 to-slate-300', badge: 'bg-slate-700', ring: 'ring-slate-200/80', panel: 'border-slate-200' },
    { rail: 'from-zinc-200 to-zinc-300', badge: 'bg-zinc-700', ring: 'ring-zinc-200/80', panel: 'border-zinc-200' },
    { rail: 'from-neutral-200 to-neutral-300', badge: 'bg-neutral-700', ring: 'ring-neutral-200/80', panel: 'border-neutral-200' },
    { rail: 'from-stone-200 to-stone-300', badge: 'bg-stone-700', ring: 'ring-stone-200/80', panel: 'border-stone-200' },
  ]

  const stream = []
  const flatSteps = []
  let globalStepIndex = 0

  phaseOrder.forEach((phaseId, phaseIndex) => {
    const phaseSteps = stepsByPhase[phaseId] || []
    if (phaseSteps.length === 0) return
    stream.push({ type: 'phase', phaseId, phaseIndex })
    phaseSteps.forEach((step) => {
      globalStepIndex += 1
      stream.push({ type: 'step', step, phaseId, phaseIndex, globalStepIndex })
      flatSteps.push({ step, phaseId, phaseIndex, globalStepIndex })
    })
  })

  const accentFor = (phaseIndex) => phaseAccents[phaseIndex % phaseAccents.length]

  const globalIndexByStepId = new Map()
  let gi = 0
  for (const pid of phaseOrder) {
    for (const s of stepsByPhase[pid] || []) {
      gi += 1
      globalIndexByStepId.set(s.id, gi)
    }
  }

  /** Phases whose steps are visible below the line (all start collapsed). Opening one shows every step in that phase. */
  const [expandedPhases, setExpandedPhases] = useState(() => new Set())

  const togglePhaseExpanded = (phaseId) => {
    setExpandedPhases((prev) => {
      const next = new Set(prev)
      const wasOpen = next.has(phaseId)
      if (wasOpen) next.delete(phaseId)
      else next.add(phaseId)
      const expanded = next.has(phaseId)
      queueMicrotask(() =>
        trackEvent('timeline_phase_toggle', {
          phase_id: phaseId,
          expanded,
        }),
      )
      return next
    })
  }

  const openPhaseAndScroll = (phaseId) => {
    setExpandedPhases((prev) => new Set(prev).add(phaseId))
    requestAnimationFrame(() => {
      document.getElementById(`phase-section-${phaseId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const revealStepFromLine = (step) => {
    setExpandedPhases((prev) => new Set(prev).add(step.phase))
    requestAnimationFrame(() => {
      document.getElementById(`step-${step.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      <div>
        <div className="pb-3 sm:pb-4 mb-3 border-b border-gray-100">
          <p className="text-[11px] sm:text-sm text-gray-500 leading-relaxed max-w-3xl">{t('timelineHorizontalHint')}</p>
        </div>

        {/* Single horizontal journey line — all phases + steps */}
        <div
          className="border-b border-gray-100 bg-white -mx-3 px-3 sm:-mx-6 sm:px-6 md:-mx-8 md:px-8"
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          <div
            className="overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pb-3 pt-2 [-webkit-overflow-scrolling:touch]"
            style={{ scrollbarGutter: 'stable' }}
          >
            <div
              className="flex flex-row items-center min-w-min px-3 sm:px-5 py-6 sm:py-8 gap-0"
              role="list"
              aria-label={t('timeline')}
            >
              {stream.map((item, i) => {
                const showConnector = i > 0
                return (
                  <div key={item.type === 'phase' ? `p-${item.phaseId}` : `s-${item.step.id}`} className="flex items-center shrink-0">
                    {showConnector && (
                      <div
                        className="w-4 sm:w-8 md:w-10 h-1 rounded-full bg-gradient-to-r from-gray-300 to-gray-200 shrink-0"
                        aria-hidden
                      />
                    )}
                    {item.type === 'phase' ? (
                      (() => {
                        const info = phases.byId[item.phaseId] || { title: item.phaseId, emoji: '' }
                        const accent = accentFor(item.phaseIndex)
                        const { done: phaseDone, total: phaseTotal } =
                          getPhaseProgress(item.phaseId)
                        const phaseAllDone =
                          phaseTotal > 0 && phaseDone === phaseTotal
                        const ratioLabel = t('phaseProgressRatio')
                          .replace('{done}', String(phaseDone))
                          .replace('{total}', String(phaseTotal))
                        return (
                          <button
                            type="button"
                            role="listitem"
                            onClick={() => openPhaseAndScroll(item.phaseId)}
                            aria-label={`${info.title}. ${t('phaseSectionProgress').replace('{done}', String(phaseDone)).replace('{total}', String(phaseTotal))}`}
                            className={`snap-center flex flex-col items-center justify-center w-[6.5rem] sm:w-[8rem] min-h-[5.5rem] sm:min-h-[6rem] px-2 py-2 rounded-xl bg-white border-2 border-dashed ${accent.panel} shadow-sm hover:bg-gray-50/90 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2`}
                          >
                            {info.emoji && (
                              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center mb-1.5">
                                <PhaseOrEmojiIcon value={info.emoji} className={iconClass.timelinePhase} strokeWidth={2} />
                              </div>
                            )}
                            <span className="text-[10px] sm:text-xs font-bold text-gray-800 text-center leading-tight line-clamp-3">
                              {info.title}
                            </span>
                            {phaseTotal > 0 ? (
                              <span
                                className={`mt-1 text-[9px] sm:text-[10px] font-bold tabular-nums leading-none ${phaseAllDone ? 'text-emerald-700' : 'text-gray-500'}`}
                              >
                                {ratioLabel}
                              </span>
                            ) : null}
                          </button>
                        )
                      })()
                    ) : (
                      (() => {
                        const accent = accentFor(item.phaseIndex)
                        const { step, globalStepIndex: n } = item
                        return (
                          <button
                            type="button"
                            role="listitem"
                            onClick={() => revealStepFromLine(step)}
                            className="snap-center flex flex-col items-center w-[9.5rem] sm:w-[11rem] shrink-0 group px-1 text-left cursor-pointer rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2"
                          >
                            <div
                              className={`flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full ${accent.badge} text-white text-sm sm:text-base font-bold shadow-md ring-4 ${accent.ring} group-hover:scale-105 transition-transform`}
                            >
                              {n}
                            </div>
                            <span className="mt-2.5 text-[10px] sm:text-xs font-semibold text-gray-800 text-center leading-snug line-clamp-3 px-0.5">
                              {step.title}
                            </span>
                          </button>
                        )
                      })()
                    )}
                  </div>
                )
              })}
              {stream.length > 0 && (
                <div className="flex items-center shrink-0">
                  <div className="w-4 sm:w-8 md:w-10 h-1 rounded-full bg-gradient-to-r from-gray-300 to-emerald-200 shrink-0" aria-hidden />
                  <div className="snap-center flex flex-col items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-green-600 text-white shadow-md ring-4 ring-green-100 shrink-0">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Collapsible phase headers only — when open, every step in that phase is shown in full */}
        <div className="pt-4 sm:pt-5 space-y-3 sm:space-y-4" role="list">
          {phaseOrder.map((phaseId, phaseIndex) => {
            const phaseSteps = stepsByPhase[phaseId] || []
            if (phaseSteps.length === 0) return null

            const accent = accentFor(phaseIndex)
            const phaseInfo = phases.byId[phaseId] || { title: phaseId, emoji: '' }
            const phaseOpen = expandedPhases.has(phaseId)
            const { done: doneInPhase, total: totalInPhase } =
              getPhaseProgress(phaseId)
            const phaseComplete = isPhaseComplete(phaseId)

            return (
              <section
                key={phaseId}
                id={`phase-section-${phaseId}`}
                className={`rounded-xl border overflow-hidden scroll-mt-24 shadow-sm transition-colors ${
                  phaseComplete
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-gray-200 bg-white/80'
                }`}
                aria-labelledby={`phase-acc-${phaseId}`}
              >
                <button
                  type="button"
                  id={`phase-acc-${phaseId}`}
                  onClick={() => togglePhaseExpanded(phaseId)}
                  aria-expanded={phaseOpen}
                  className={`flex w-full items-center gap-3 px-3 sm:px-4 py-3 sm:py-3.5 text-left transition-colors ${
                    phaseComplete ? 'hover:bg-emerald-50/80' : 'hover:bg-gray-50/90'
                  } ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                >
                  {phaseInfo.emoji && (
                    <span
                      className={`shrink-0 w-10 h-10 rounded-lg border flex items-center justify-center ${
                        phaseComplete
                          ? 'bg-emerald-100 border-emerald-200'
                          : 'bg-gray-100 border-gray-200'
                      }`}
                    >
                      {phaseComplete ? (
                        <CheckCircle2 className="size-5 text-emerald-700" strokeWidth={2} aria-hidden />
                      ) : (
                        <PhaseOrEmojiIcon value={phaseInfo.emoji} className={iconClass.timelinePhase} strokeWidth={2} />
                      )}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="block text-sm sm:text-base font-bold text-gray-900">
                        {phaseInfo.title}
                      </span>
                      {phaseComplete ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-600 text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                          <CheckCircle2 className="size-3" strokeWidth={2.5} aria-hidden />
                          {t('phaseCompleteBadge')}
                        </span>
                      ) : null}
                    </span>
                    <span
                      className={`block text-xs mt-0.5 ${phaseComplete ? 'text-emerald-800 font-medium' : 'text-gray-500'}`}
                    >
                      {phaseComplete
                        ? t('phaseCompleteHint')
                        : t('phaseSectionProgress')
                            .replace('{done}', String(doneInPhase))
                            .replace('{total}', String(totalInPhase))}
                      {!phaseComplete && !phaseOpen && ` · ${t('timelineHorizontalTapToExpand')}`}
                    </span>
                    {totalInPhase > 0 ? (
                      <span className="mt-2 block h-1 w-full max-w-[12rem] overflow-hidden rounded-full bg-gray-200/90 sm:max-w-[14rem]">
                        <span
                          className={`block h-full rounded-full transition-all duration-300 ${phaseComplete ? 'bg-emerald-500' : 'bg-emerald-500/90'}`}
                          style={{
                            width: phaseComplete
                              ? '100%'
                              : `${Math.round((doneInPhase / totalInPhase) * 100)}%`,
                          }}
                        />
                      </span>
                    ) : null}
                  </span>
                  <svg
                    className={`w-5 h-5 shrink-0 text-gray-500 transition-transform ${phaseOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {phaseOpen && (
                  <div className="border-t border-gray-100 px-2 sm:px-3 pb-3 pt-3 space-y-4 sm:space-y-5" role="list">
                    {phaseSteps.map((step, stepIndex) => {
                      const globalStepIndex = globalIndexByStepId.get(step.id)
                      const stepDone = isDone(step.id)

                      return (
                        <article
                          key={step.id}
                          id={`step-${step.id}`}
                          role="listitem"
                          className={`scroll-mt-24 rounded-lg border overflow-hidden shadow-sm ${stepIndex > 0 ? 'pt-1' : ''} ${stepDone ? 'border-emerald-200 bg-emerald-50/30' : 'border-gray-200 bg-white'}`}
                        >
                          <div className={`flex flex-col sm:flex-row sm:items-stretch gap-3 sm:gap-4 p-3 sm:p-4 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                            <div className="flex items-center gap-3 shrink-0">
                              <div
                                className={`flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl ${stepDone ? 'bg-emerald-600' : accent.badge} text-white text-sm sm:text-base font-bold shadow-sm ring-2 ring-gray-100`}
                              >
                                {globalStepIndex}
                              </div>
                            </div>
                            <div className={`relative flex-1 min-w-0 pt-0.5 ${isRTL ? 'text-right' : 'text-left'}`}>
                              <StepDoneCheckbox
                                className="absolute -top-0.5 end-0 sm:top-0 z-[5]"
                                checked={stepDone}
                                onChange={() => toggleStep(step.id)}
                                ariaLabel={`${t('markStepDone')}: ${step.title}`}
                              />
                              <h4
                                className={`min-w-0 pe-11 sm:pe-12 mb-2 text-base sm:text-lg font-bold leading-snug ${stepDone ? 'text-gray-500 line-through' : 'text-gray-900'}`}
                              >
                                {step.title}
                              </h4>
                              {step.deadline && (
                                <div className="mb-2 sm:mb-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-50 border border-amber-200 rounded-full text-[10px] sm:text-xs font-semibold text-amber-900 w-fit max-w-full">
                                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  <span className="truncate">{step.deadline}</span>
                                </div>
                              )}
                              {step.summary && (
                                <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">{step.summary}</p>
                              )}
                              {step.mainImage && (
                                <div className="mb-3 sm:mb-4 rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                                  <img
                                    src={urlFor(step.mainImage).width(800).url()}
                                    alt={step.title}
                                    className="w-full h-auto max-h-56 sm:max-h-64 object-cover"
                                    loading="lazy"
                                  />
                                </div>
                              )}
                              {(step.description || step.tip || step.warning || step.moreInfoLink) && (
                                <button
                                  type="button"
                                  onClick={() => onToggle(step.id)}
                                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                  <span>{step.expanded ? t('less') : t('moreInfo')}</span>
                                  <svg
                                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform ${step.expanded ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                              )}
                              {step.expanded && <StepExpandedContent step={step} t={t} isRTL={isRTL} />}
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </div>

      {phaseOrder.length > 0 && flatSteps.length > 0 && (
        <div className="relative rounded-xl border border-gray-100 bg-gray-50/50 px-4 py-10 sm:py-12 text-center">
          <div className="absolute left-1/2 -translate-x-1/2 -top-5 w-12 h-12 rounded-full bg-green-600 border-4 border-white flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 flex flex-wrap items-center justify-center gap-2">
            <PartyPopper className="size-9 sm:size-10 text-amber-500 shrink-0" strokeWidth={2} aria-hidden />
            <span>Timeline Complete!</span>
          </h3>
          <p className="text-sm sm:text-base text-gray-600 font-medium max-w-lg mx-auto">
            You&apos;ve reached the end of your immigration journey timeline
          </p>
        </div>
      )}
    </div>
  )
}

export default TimelineHorizontal
