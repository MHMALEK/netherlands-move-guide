import { PortableText } from '@portabletext/react'
import { urlFor } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { PhaseOrEmojiIcon } from './icons'

function TimelineHorizontal({ steps, phases, onToggle }) {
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
    { bg: 'bg-blue-50', border: 'border-blue-300', marker: 'bg-blue-600', text: 'text-blue-900', hover: 'hover:bg-blue-100' },
    { bg: 'bg-green-50', border: 'border-green-300', marker: 'bg-green-600', text: 'text-green-900', hover: 'hover:bg-green-100' },
    { bg: 'bg-purple-50', border: 'border-purple-300', marker: 'bg-purple-600', text: 'text-purple-900', hover: 'hover:bg-purple-100' },
    { bg: 'bg-orange-50', border: 'border-orange-300', marker: 'bg-orange-600', text: 'text-orange-900', hover: 'hover:bg-orange-100' },
    { bg: 'bg-pink-50', border: 'border-pink-300', marker: 'bg-pink-600', text: 'text-pink-900', hover: 'hover:bg-pink-100' },
    { bg: 'bg-indigo-50', border: 'border-indigo-300', marker: 'bg-indigo-600', text: 'text-indigo-900', hover: 'hover:bg-indigo-100' },
    { bg: 'bg-teal-50', border: 'border-teal-300', marker: 'bg-teal-600', text: 'text-teal-900', hover: 'hover:bg-teal-100' },
  ]

  return (
    <div>
      {/* Horizontal Timeline Container */}
      <div className="overflow-x-auto pb-8 -mx-4 px-4 sm:-mx-6 sm:px-6">
        <div className="relative min-w-max py-6 sm:py-8">
          {/* Horizontal Timeline Line */}
          <div className="absolute top-16 sm:top-20 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200"></div>

          {/* Phases and Steps */}
          <div className="relative flex items-start gap-4 sm:gap-8">
            {phaseOrder.map((phaseId, phaseIndex) => {
              const phaseSteps = stepsByPhase[phaseId] || []
              if (phaseSteps.length === 0) return null

              const phaseInfo = phases.byId[phaseId] || { 
                title: phaseId, 
                emoji: ''
              }

              const colorScheme = phaseColors[phaseIndex % phaseColors.length]

              return (
                <div key={phaseId} className="flex-shrink-0 w-72 sm:w-80">
                  {/* Phase Section */}
                  <div className="relative">
                    {/* Phase Header */}
                    <div className={`mb-4 sm:mb-6 text-center ${colorScheme.bg} border-2 ${colorScheme.border} rounded-lg sm:rounded-xl p-3 sm:p-5 shadow-sm relative pb-6 sm:pb-8`}>
                      <h3 className={`text-sm sm:text-lg font-bold ${colorScheme.text} mb-1 sm:mb-1.5`}>
                        {phaseInfo.title}
                      </h3>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 sm:mb-3">
                        {phaseSteps.length} {t('tasksToDo')}
                      </p>
                      
                      {/* Phase Marker on Timeline - Positioned at bottom of header, overlapping timeline */}
                      <div className={`absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full ${colorScheme.marker} border-2 sm:border-4 border-white flex items-center justify-center z-10 shadow-lg`}>
                        {phaseInfo.emoji ? (
                          <PhaseOrEmojiIcon
                            value={phaseInfo.emoji}
                            className="size-3.5 sm:size-[1.15rem] text-white"
                            strokeWidth={2.5}
                          />
                        ) : (
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white"></div>
                        )}
                      </div>
                    </div>

                    {/* Steps in this phase */}
                    <div className="space-y-3 sm:space-y-4 mt-6 sm:mt-8">
                      {phaseSteps.map((step) => {
                        return (
                          <div key={step.id} id={`step-${step.id}`}>
                            {/* Step Content Card */}
                            <div>
                              <div className="bg-white border-2 border-gray-200 rounded-lg p-3 sm:p-4 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
                                {/* Title */}
                                <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-1.5 sm:mb-2 leading-tight">
                                  {step.title}
                                </h4>
                                
                                {/* Deadline */}
                                {step.deadline && (
                                  <div className="mb-2 inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-amber-50 border border-amber-200 rounded-full text-[10px] sm:text-xs font-medium text-amber-700">
                                    <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{step.deadline}</span>
                                  </div>
                                )}
                                
                                {/* Summary */}
                                {step.summary && (
                                  <p className="text-[11px] sm:text-xs text-gray-600 mb-2 sm:mb-3 leading-relaxed line-clamp-2">
                                    {step.summary}
                                  </p>
                                )}

                                {/* Main Image */}
                                {step.mainImage && (
                                  <div className="mb-2 rounded overflow-hidden shadow-sm">
                                    <img
                                      src={urlFor(step.mainImage).width(400).url()}
                                      alt={step.title}
                                      className="w-full h-auto"
                                    />
                                  </div>
                                )}
                                
                                {/* Expand/Collapse Button */}
                                {(step.description || step.tip || step.warning || step.moreInfoLink) && (
                                  <button
                                    onClick={() => onToggle(step.id)}
                                    className="w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium text-gray-700 bg-gray-50 border border-gray-300 rounded-md sm:rounded-lg hover:bg-gray-100 transition-all shadow-sm hover:shadow-md"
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
                                  <div className="mt-2 sm:mt-3 space-y-2 sm:space-y-3 pt-2 sm:pt-3 border-t border-gray-200">
                                    {/* Description */}
                                    {step.description && (
                                      <div className="prose prose-xs max-w-none text-gray-700">
                                        <PortableText
                                          value={step.description}
                                          components={{
                                            block: {
                                              h1: ({children}) => <h1 className="text-sm font-semibold mt-2 mb-1 text-gray-900">{children}</h1>,
                                              h2: ({children}) => <h2 className="text-xs font-semibold mt-2 mb-1 text-gray-900">{children}</h2>,
                                              h3: ({children}) => <h3 className="text-xs font-semibold mt-1 mb-1 text-gray-900">{children}</h3>,
                                              normal: ({children}) => <p className="mb-1 leading-relaxed text-xs text-gray-700">{children}</p>,
                                              blockquote: ({children}) => (
                                                <blockquote className="border-l-2 border-gray-300 pl-2 my-2 italic text-xs text-gray-600 bg-gray-50 py-1 rounded-r">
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
                                              bullet: ({children}) => <ul className={`list-disc mb-2 space-y-0.5 text-xs text-gray-700 ${isRTL ? 'list-inside' : 'list-inside'}`}>{children}</ul>,
                                              number: ({children}) => <ol className={`list-decimal mb-2 space-y-0.5 text-xs text-gray-700 ${isRTL ? 'list-inside' : 'list-inside'}`}>{children}</ol>,
                                            },
                                            types: {
                                              image: ({value}) => {
                                                if (!value?.asset) return null
                                                return (
                                                  <figure className="my-2">
                                                    <img
                                                      src={value.asset.url}
                                                      alt={value.alt || ''}
                                                      className="w-full rounded"
                                                    />
                                                    {value.caption && (
                                                      <figcaption className="text-xs text-gray-500 mt-1 text-center">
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
                                      <div className={`p-3 bg-red-50 border-l-4 border-red-400 rounded-lg text-xs ${isRTL ? 'text-right border-l-0 border-r-4' : 'text-left'}`}>
                                        <div className="flex items-start gap-2">
                                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                                            <svg className="w-3 h-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                          </div>
                                          <div className="flex-1">
                                            {step.warningTitle && (
                                              <h4 className="text-xs font-semibold text-red-900 mb-1">
                                                {step.warningTitle}
                                              </h4>
                                            )}
                                            <p className="text-xs text-red-800 leading-relaxed">
                                              {step.warning}
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    )}

                                    {/* Tip */}
                                    {step.tip && (
                                      <div className={`p-3 bg-blue-50 border-l-4 border-blue-400 rounded-lg text-xs ${isRTL ? 'text-right border-l-0 border-r-4' : 'text-left'}`}>
                                        <div className="flex items-start gap-2">
                                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                                            <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                            </svg>
                                          </div>
                                          <div className="flex-1">
                                            <strong className="block text-xs font-semibold text-blue-900 mb-1">{t('tipForImmigrants')}</strong>
                                            <p className="text-xs text-blue-800 leading-relaxed">{step.tip}</p>
                                          </div>
                                        </div>
                                      </div>
                                    )}

                                    {/* More Info Link */}
                                    {step.moreInfoLink && step.moreInfoLink.url && (
                                      <div className="pt-3 border-t border-gray-200">
                                        <a
                                          href={step.moreInfoLink.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-all shadow-sm hover:shadow-md"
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
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TimelineHorizontal
