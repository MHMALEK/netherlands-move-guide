import { PortableText } from '@portabletext/react'
import { urlFor } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function Timeline({ steps, phases, onToggle }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  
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

  // Color scheme for phases
  const phaseColors = [
    { bg: 'bg-blue-50', border: 'border-blue-300', marker: 'bg-blue-600', text: 'text-blue-900' },
    { bg: 'bg-green-50', border: 'border-green-300', marker: 'bg-green-600', text: 'text-green-900' },
    { bg: 'bg-purple-50', border: 'border-purple-300', marker: 'bg-purple-600', text: 'text-purple-900' },
    { bg: 'bg-orange-50', border: 'border-orange-300', marker: 'bg-orange-600', text: 'text-orange-900' },
    { bg: 'bg-pink-50', border: 'border-pink-300', marker: 'bg-pink-600', text: 'text-pink-900' },
    { bg: 'bg-indigo-50', border: 'border-indigo-300', marker: 'bg-indigo-600', text: 'text-indigo-900' },
    { bg: 'bg-teal-50', border: 'border-teal-300', marker: 'bg-teal-600', text: 'text-teal-900' },
  ]

  return (
    <div>
      {/* Timeline Container - Centered line */}
      <div className="relative max-w-6xl mx-auto">
        <div className="space-y-12 sm:space-y-16 relative">
          {/* Vertical Timeline Line - Centered, only covers the phases, stops before completion */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 sm:w-1 bg-gradient-to-b from-gray-200 via-gray-300 to-gray-200" style={{ height: 'calc(100% - 15rem)' }}></div>
          {phaseOrder.map((phaseId, phaseIndex) => {
          const phaseSteps = stepsByPhase[phaseId] || []
          if (phaseSteps.length === 0) return null

          const phaseInfo = phases.byId[phaseId] || { 
            title: phaseId, 
            emoji: ''
          }

            const colorScheme = phaseColors[phaseIndex % phaseColors.length]
            const isLastPhase = phaseIndex === phaseOrder.length - 1

          return (
              <div key={phaseId} className="relative">
                {/* Phase Marker - Centered on line */}
                <div className={`absolute left-1/2 -translate-x-1/2 top-0 w-8 h-8 sm:w-12 sm:h-12 rounded-full ${colorScheme.marker} border-2 sm:border-4 border-white flex items-center justify-center z-10 shadow-lg`}>
                  {phaseInfo.emoji ? (
                    <span className="text-base sm:text-xl">{phaseInfo.emoji}</span>
                  ) : (
                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white"></div>
                  )}
                </div>

                {/* Phase Header Section - Centered */}
                <div className="text-center mb-6 sm:mb-8 pt-12 sm:pt-16">
                  <div className={`inline-block p-4 sm:p-6 rounded-lg sm:rounded-xl ${colorScheme.bg} border-2 ${colorScheme.border} shadow-sm max-w-2xl mx-4`}>
                    <h3 className={`text-lg sm:text-2xl font-bold ${colorScheme.text} mb-1.5 sm:mb-2`}>
                              {phaseInfo.title}
                            </h3>
                    <p className="text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wide">
                              {phaseSteps.length} {t('tasksToDo')}
                            </p>
                          </div>
                        </div>
                        
                {/* Steps in this phase - Alternating sides on desktop, centered on mobile */}
                <div className="space-y-4 sm:space-y-6">
                  {phaseSteps.map((step, stepIndex) => {
                    const isEven = stepIndex % 2 === 0
                    const alignLeft = isRTL ? !isEven : isEven
                    const isLastStep = stepIndex === phaseSteps.length - 1 && isLastPhase

                  return (
                      <div key={step.id} id={`step-${step.id}`} className="relative">
                        {/* Step Marker - On timeline */}
                        <div className={`absolute left-1/2 -translate-x-1/2 top-2 sm:top-3 w-3 h-3 sm:w-4 sm:h-4 rounded-full ${colorScheme.marker} border-2 border-white z-10 shadow-md ${isLastStep ? 'ring-2 ring-gray-300' : ''}`}></div>
                        
                        {/* Step Content Card - Alternating sides on desktop, centered on mobile */}
                        <div className={`flex ${alignLeft ? 'justify-start' : 'justify-end'}`}>
                          <div className={`w-full sm:w-[calc(50%-2rem)] ${alignLeft ? 'sm:pr-8' : 'sm:pl-8'} px-4 sm:px-0`}>
                            <div className="bg-white border-2 border-gray-200 rounded-lg p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
                              {/* Title */}
                              <h4 className={`text-base sm:text-lg font-semibold text-gray-900 mb-1.5 sm:mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                                {step.title}
                              </h4>
                              
                              {/* Deadline */}
                              {step.deadline && (
                                <div className="mb-2 sm:mb-3 inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 bg-amber-50 border border-amber-200 rounded-full text-[10px] sm:text-xs font-medium text-amber-700">
                                  <svg className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  <span>{step.deadline}</span>
                                </div>
                              )}
                              
                              {/* Summary */}
                              {step.summary && (
                                <p className={`text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                                    {step.summary}
                                  </p>
                              )}

                              {/* Main Image */}
                              {step.mainImage && (
                                <div className="mb-3 sm:mb-4 rounded overflow-hidden shadow-sm">
                                  <img
                                    src={urlFor(step.mainImage).width(800).url()}
                                    alt={step.title}
                                    className="w-full h-auto"
                                  />
                                </div>
                              )}
                              
                              {/* Expand/Collapse Button */}
                              {(step.description || step.tip || step.warning || step.moreInfoLink) && (
                                <button
                                  onClick={() => onToggle(step.id)}
                                  className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium ${colorScheme.text} ${colorScheme.bg} border ${colorScheme.border} rounded-md sm:rounded-lg hover:shadow-sm transition-all ${isRTL ? 'flex-row-reverse' : ''}`}
                                >
                                  <span>{step.expanded ? t('less') : t('moreInfo')}</span>
                                  <svg 
                                    className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform ${step.expanded ? 'rotate-180' : ''}`}
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                              )}

                              {/* Expanded Content */}
                {step.expanded && (
                                <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6 pt-4 sm:pt-6 border-t border-gray-200">
                                  {/* Description */}
                                {step.description && (
                                    <div className={`prose prose-sm max-w-none text-gray-700 ${isRTL ? 'prose-rtl' : 'prose-ltr'}`}>
                        <PortableText
                                      value={step.description}
                          components={{
                            block: {
                                            h1: ({children}) => <h1 className="text-lg font-semibold mt-4 mb-2 text-gray-900">{children}</h1>,
                                            h2: ({children}) => <h2 className="text-base font-semibold mt-3 mb-2 text-gray-900">{children}</h2>,
                                            h3: ({children}) => <h3 className="text-sm font-semibold mt-3 mb-1 text-gray-900">{children}</h3>,
                                            normal: ({children}) => <p className="mb-2 leading-relaxed text-sm text-gray-700">{children}</p>,
                              blockquote: ({children}) => (
                                              <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-600 bg-gray-50 py-2 rounded-r">
                                  {children}
                                </blockquote>
                              ),
                            },
                            marks: {
                                            strong: ({children}) => <strong className="font-semibold text-gray-900">{children}</strong>,
                              em: ({children}) => <em className="italic">{children}</em>,
                              link: ({value, children}) => (
                                <a
                                  href={value?.href}
                                  target={value?.blank ? '_blank' : '_self'}
                                  rel={value?.blank ? 'noopener noreferrer' : undefined}
                                                className="text-blue-600 hover:text-blue-800 underline"
                                >
                                  {children}
                                </a>
                              ),
                            },
                            list: {
                              bullet: ({children}) => <ul className={`list-disc mb-3 space-y-1 text-gray-700 ${isRTL ? 'list-inside' : 'list-inside'}`}>{children}</ul>,
                              number: ({children}) => <ol className={`list-decimal mb-3 space-y-1 text-gray-700 ${isRTL ? 'list-inside' : 'list-inside'}`}>{children}</ol>,
                            },
                            types: {
                              image: ({value}) => {
                                if (!value?.asset) return null
                                return (
                                  <figure className="my-4">
                                    <img
                                      src={value.asset.url}
                                      alt={value.alt || ''}
                                                    className="w-full rounded-lg shadow-sm"
                                    />
                                    {value.caption && (
                                      <figcaption className="text-sm text-gray-500 mt-2 text-center">
                                        {value.caption}
                                      </figcaption>
                                    )}
                                  </figure>
                                )
                              },
                            },
                          }}
                        />
                      </div>
                    )}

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
                                    <div className={`p-3 sm:p-4 bg-blue-50 border-l-4 border-blue-400 rounded-lg ${isRTL ? 'text-right border-l-0 border-r-4' : 'text-left'}`}>
                                      <div className="flex items-start gap-2 sm:gap-3">
                                        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-100 flex items-center justify-center">
                                          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                          </svg>
                                        </div>
                                        <div className="flex-1">
                                          <strong className="block text-xs sm:text-sm font-semibold text-blue-900 mb-1">{t('tipForImmigrants')}</strong>
                                          <p className="text-xs sm:text-sm text-blue-800 leading-relaxed">{step.tip}</p>
                                    </div>
                                    </div>
                                  </div>
                                )}

                                {/* More Info Link */}
                                {step.moreInfoLink && step.moreInfoLink.url && (
                                    <div className="pt-3 sm:pt-4 border-t border-gray-200">
                                    <a
                                      href={step.moreInfoLink.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                        className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white ${colorScheme.marker} rounded-md sm:rounded-lg hover:opacity-90 transition-all shadow-sm hover:shadow-md ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}
                                    >
                                      <span>{step.moreInfoLink.title || t('moreInfo')}</span>
                                      <svg 
                                          className="w-4 h-4" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        viewBox="0 0 24 24"
                                      >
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
                )}
                              </div>
            </div>
          </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
        
        {/* Timeline Completion Indicator */}
        {phaseOrder.length > 0 && (
          <div className="relative pt-12 sm:pt-16 pb-8">
            {/* Horizontal Dashed Line - Full width at the top */}
            <div className="absolute left-0 right-0 top-0 border-t-2 border-dashed border-gray-300"></div>
            
            {/* Completion Marker - Green circle with checkmark, centered on dashed line */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-5 sm:-top-7 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 border-4 border-white flex items-center justify-center z-10 shadow-lg">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            {/* Completion Message - Below the dashed line, no vertical line */}
            <div className="text-center pt-8 sm:pt-12">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2 sm:gap-3">
                <span className="text-2xl sm:text-3xl">🎉</span>
                <span>Timeline Complete!</span>
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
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
