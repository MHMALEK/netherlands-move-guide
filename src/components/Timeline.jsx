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

  // Enhanced color scheme for phases with gradients
  const phaseColors = [
    { bg: 'bg-gradient-to-br from-blue-50 to-blue-100/50', border: 'border-blue-400', marker: 'bg-gradient-to-br from-blue-500 to-blue-600', text: 'text-blue-900', hover: 'hover:from-blue-100 hover:to-blue-200/50' },
    { bg: 'bg-gradient-to-br from-green-50 to-green-100/50', border: 'border-green-400', marker: 'bg-gradient-to-br from-green-500 to-green-600', text: 'text-green-900', hover: 'hover:from-green-100 hover:to-green-200/50' },
    { bg: 'bg-gradient-to-br from-purple-50 to-purple-100/50', border: 'border-purple-400', marker: 'bg-gradient-to-br from-purple-500 to-purple-600', text: 'text-purple-900', hover: 'hover:from-purple-100 hover:to-purple-200/50' },
    { bg: 'bg-gradient-to-br from-orange-50 to-orange-100/50', border: 'border-orange-400', marker: 'bg-gradient-to-br from-orange-500 to-orange-600', text: 'text-orange-900', hover: 'hover:from-orange-100 hover:to-orange-200/50' },
    { bg: 'bg-gradient-to-br from-pink-50 to-pink-100/50', border: 'border-pink-400', marker: 'bg-gradient-to-br from-pink-500 to-pink-600', text: 'text-pink-900', hover: 'hover:from-pink-100 hover:to-pink-200/50' },
    { bg: 'bg-gradient-to-br from-indigo-50 to-indigo-100/50', border: 'border-indigo-400', marker: 'bg-gradient-to-br from-indigo-500 to-indigo-600', text: 'text-indigo-900', hover: 'hover:from-indigo-100 hover:to-indigo-200/50' },
    { bg: 'bg-gradient-to-br from-teal-50 to-teal-100/50', border: 'border-teal-400', marker: 'bg-gradient-to-br from-teal-500 to-teal-600', text: 'text-teal-900', hover: 'hover:from-teal-100 hover:to-teal-200/50' },
  ]

  return (
    <div>
      {/* Timeline Container - Centered line */}
      <div className="relative max-w-6xl mx-auto px-3 sm:px-4 md:px-6">
        <div className="space-y-8 sm:space-y-10 md:space-y-12 relative">
          {/* Vertical Timeline Line - Enhanced with shadow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 sm:w-1 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-300 shadow-sm" style={{ height: 'calc(100% - 8rem)' }}></div>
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
                {/* Phase Marker - Enhanced with ring and better shadow */}
                <div className={`absolute left-1/2 -translate-x-1/2 top-0 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full ${colorScheme.marker} border-2 sm:border-3 md:border-4 border-white flex items-center justify-center z-10 shadow-xl ring-2 sm:ring-4 ring-white/50`}>
                  {phaseInfo.emoji ? (
                    <span className="text-lg sm:text-xl md:text-2xl drop-shadow-sm">{phaseInfo.emoji}</span>
                  ) : (
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 rounded-full bg-white shadow-inner"></div>
                  )}
                </div>

                {/* Phase Header Section - Enhanced with better styling */}
                <div className="text-center mb-5 sm:mb-6 md:mb-8 pt-10 sm:pt-12 md:pt-16">
                  <div className={`inline-block p-4 sm:p-5 md:p-7 rounded-xl sm:rounded-2xl ${colorScheme.bg} border-2 ${colorScheme.border} shadow-md hover:shadow-lg transition-all duration-300 max-w-2xl mx-2 sm:mx-4 backdrop-blur-sm`}>
                    <h3 className={`text-lg sm:text-xl md:text-2xl font-bold ${colorScheme.text} mb-1.5 sm:mb-2 md:mb-3 tracking-tight`}>
                              {phaseInfo.title}
                            </h3>
                    <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-gray-700 uppercase tracking-wider">
                              {phaseSteps.length} {t('tasksToDo')}
                            </p>
                          </div>
                        </div>
                        
                {/* Steps in this phase - Alternating sides on desktop, centered on mobile */}
                <div className="space-y-4 sm:space-y-5 md:space-y-6">
                  {phaseSteps.map((step, stepIndex) => {
                    const isEven = stepIndex % 2 === 0
                    const alignLeft = isRTL ? !isEven : isEven
                    const isLastStep = stepIndex === phaseSteps.length - 1 && isLastPhase

                  return (
                      <div key={step.id} id={`step-${step.id}`} className="relative group">
                        {/* Step Marker - Hidden on mobile, visible on tablet+ */}
                        <div className={`hidden sm:block absolute left-1/2 -translate-x-1/2 top-2.5 md:top-3 w-4 h-4 md:w-5 md:h-5 rounded-full ${colorScheme.marker} border-[3px] border-white z-10 shadow-lg ring-2 ring-white/80 transition-all group-hover:scale-125 ${isLastStep ? 'ring-4 ring-gray-200' : ''}`}></div>
                        
                        {/* Step Content Card - Enhanced styling */}
                        <div className={`flex ${alignLeft ? 'justify-start' : 'justify-end'}`}>
                          <div className={`w-full sm:w-[calc(50%-2rem)] md:w-[calc(50%-2.5rem)] ${alignLeft ? 'sm:pr-8 md:pr-10' : 'sm:pl-8 md:pl-10'} px-3 sm:px-4 md:px-0`}>
                            <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-5 md:p-6 shadow-md hover:shadow-xl hover:border-gray-400 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm">
                              {/* Title */}
                              <h4 className={`text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-2.5 sm:mb-3 md:mb-4 leading-tight ${isRTL ? 'text-right' : 'text-left'}`}>
                                {step.title}
                              </h4>
                              
                              {/* Deadline - Enhanced styling */}
                              {step.deadline && (
                                <div className="mb-2.5 sm:mb-3 md:mb-4 inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-gradient-to-r from-amber-50 to-amber-100/50 border border-amber-300 rounded-full text-[10px] sm:text-xs font-semibold text-amber-800 shadow-sm">
                                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-3.5 md:h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  <span>{step.deadline}</span>
                                </div>
                              )}
                              
                              {/* Summary - Enhanced typography */}
                              {step.summary && (
                                <p className={`text-xs sm:text-sm md:text-base text-gray-700 mb-2.5 sm:mb-3 md:mb-4 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                                    {step.summary}
                                  </p>
                              )}

                              {/* Main Image - Enhanced with rounded corners and shadow */}
                              {step.mainImage && (
                                <div className="mb-2.5 sm:mb-3 md:mb-4 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                                  <img
                                    src={urlFor(step.mainImage).width(800).url()}
                                    alt={step.title}
                                    className="w-full h-auto"
                                    loading="lazy"
                                  />
                                </div>
                              )}
                              
                              {/* Expand/Collapse Button - Enhanced styling */}
                              {(step.description || step.tip || step.warning || step.moreInfoLink) && (
                                <button
                                  onClick={() => onToggle(step.id)}
                                  className={`inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm font-semibold ${colorScheme.text} ${colorScheme.bg} border-2 ${colorScheme.border} rounded-lg sm:rounded-xl hover:shadow-md hover:scale-105 transition-all duration-200 ${isRTL ? 'flex-row-reverse' : ''}`}
                                >
                                  <span>{step.expanded ? t('less') : t('moreInfo')}</span>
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
                {step.expanded && (
                                <div className="mt-3 sm:mt-4 md:mt-6 space-y-3 sm:space-y-4 md:space-y-5 pt-3 sm:pt-4 md:pt-6 border-t border-gray-200">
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
        
        {/* Timeline Completion Indicator - Enhanced */}
        {phaseOrder.length > 0 && (
          <div className="relative pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10">
            {/* Horizontal Dashed Line - Enhanced */}
            <div className="absolute left-0 right-0 top-0 border-t-2 border-dashed border-gray-400 shadow-sm"></div>
            
            {/* Completion Marker - Enhanced with ring */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-4 sm:-top-5 md:-top-6 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 border-3 sm:border-4 border-white flex items-center justify-center z-10 shadow-xl ring-2 sm:ring-4 ring-green-100">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            {/* Completion Message - Enhanced styling */}
            <div className="text-center pt-8 sm:pt-10 md:pt-12">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center justify-center gap-2 sm:gap-3 md:gap-4">
                <span className="text-2xl sm:text-3xl md:text-4xl animate-bounce">🎉</span>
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
