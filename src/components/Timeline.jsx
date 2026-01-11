import { PortableText } from '@portabletext/react'
import { urlFor } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function Timeline({ steps, phases, onToggle }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  
  // Color mappings
  const colorClasses = {
    blue: 'border-blue-400 bg-blue-50/30',
    green: 'border-green-400 bg-green-50/30',
    yellow: 'border-yellow-400 bg-yellow-50/30',
    orange: 'border-orange-400 bg-orange-50/30',
    red: 'border-red-400 bg-red-50/30',
    purple: 'border-purple-400 bg-purple-50/30',
    pink: 'border-pink-400 bg-pink-50/30',
    indigo: 'border-indigo-400 bg-indigo-50/30',
  }
  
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

  let globalIndex = 0

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">{t('timeline')}</h2>
        <p className="text-gray-600 text-sm font-medium">{t('timelineSubtitle')}</p>
      </div>

      <div className="space-y-8">
        {phaseOrder.map(phaseId => {
          const phaseSteps = stepsByPhase[phaseId] || []
          if (phaseSteps.length === 0) return null

          const phaseInfo = phases.byId[phaseId] || { 
            title: phaseId, 
            bgColor: 'bg-gradient-to-r from-gray-50 to-gray-100', 
            borderColor: 'border-gray-300',
            emoji: ''
          }


          return (
            <div key={phaseId} className="space-y-5 mb-10">
              {/* Enhanced Phase Header */}
              <div className={`relative overflow-hidden rounded-2xl py-6 px-4 ${phaseInfo.bgColor} border-2 ${phaseInfo.borderColor} shadow-lg hover:shadow-xl transition-all duration-300`}>
                {/* Phase Image and Content */}
                {phaseInfo.mainImage ? (
                  <div className="relative">
                    {/* Background Image with Overlay */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={urlFor(phaseInfo.mainImage).width(1200).url()}
                        alt={phaseInfo.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                      
                      {/* Content Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold mb-1">
                              {phaseInfo.title}
                            </h3>
                            <p className="text-sm text-white/80">
                              {phaseSteps.length} {t('tasksToDo')}
                            </p>
                          </div>
                          <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl flex-shrink-0">
                            {phaseInfo.emoji}
                          </div>
                        </div>
                        
                        {/* Main Text */}
                        {phaseInfo.mainText && (
                          <p className="text-white/90 text-xl leading-relaxed mt-3">
                            {phaseInfo.mainText}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Enhanced Phase Header without Image */
                  <div className="p-4">
                    <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {phaseInfo.title}
                        </h3>
                        <p className="text-sm text-gray-600 font-medium">
                          {phaseSteps.length} {t('tasksToDo')}
                        </p>
                      </div>
                      <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-2xl border border-gray-200/50 flex-shrink-0">
                        {phaseInfo.emoji}
                      </div>
                    </div>
                    
                    {/* Main Text */}
                    {phaseInfo.mainText && (
                      <p className="text-gray-700 text-xs leading-relaxed mt-2">
                        {phaseInfo.mainText}
                      </p>
                    )}
                  </div>
                )}
                
                {/* Phase Description - Always visible, no expand/collapse */}
                {phaseInfo.description && Array.isArray(phaseInfo.description) && phaseInfo.description.length > 0 && (
                  <div className={`${phaseInfo.mainImage ? 'bg-white/10 backdrop-blur-sm mx-4 mb-4' : ''} rounded-xl`}>
                    <div className={`prose prose-sm max-w-none ${phaseInfo.mainImage ? 'text-white/90' : 'text-gray-700'}`}>
                      <PortableText
                        value={phaseInfo.description}
                        components={{
                          block: {
                            h1: ({children}) => <h1 className={`text-lg font-bold mt-3 mb-2 ${phaseInfo.mainImage ? 'text-white' : 'text-gray-900'}`}>{children}</h1>,
                            h2: ({children}) => <h2 className={`text-base font-bold mt-2 mb-1 ${phaseInfo.mainImage ? 'text-white' : 'text-gray-900'}`}>{children}</h2>,
                            normal: ({children}) => <p className={`mb-2 leading-relaxed text-sm ${phaseInfo.mainImage ? 'text-white/90' : 'text-gray-700'}`}>{children}</p>,
                          },
                          marks: {
                            strong: ({children}) => <strong className={`font-bold ${phaseInfo.mainImage ? 'text-white' : 'text-gray-900'}`}>{children}</strong>,
                            em: ({children}) => <em className="italic">{children}</em>,
                            link: ({value, children}) => (
                              <a
                                href={value?.href}
                                target={value?.blank ? '_blank' : '_self'}
                                rel={value?.blank ? 'noopener noreferrer' : undefined}
                                className={phaseInfo.mainImage ? 'text-white underline' : 'text-blue-600 hover:text-blue-800 underline'}
                              >
                                {children}
                              </a>
                            ),
                          },
                        }}
                      />
                    </div>
                  </div>
                )}
                
                {/* More Info Link for Phase */}
                {phaseInfo.moreInfoLink && phaseInfo.moreInfoLink.url && (
                  <div className={`mt-4 pt-3 ${phaseInfo.mainImage ? 'border-t border-white/20 mx-4' : 'border-t border-gray-200/50 mx-4'}`}>
                    <a
                      href={phaseInfo.moreInfoLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 ${phaseInfo.mainImage ? 'bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm' : 'bg-white/80 hover:bg-white text-gray-700'} font-medium rounded-xl transition-all duration-200 shadow-sm hover:shadow-md ${phaseInfo.mainImage ? '' : 'border border-gray-200'} group ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                      <span>{phaseInfo.moreInfoLink.title || t('moreInfo')}</span>
                      <svg 
                        className={`w-4 h-4 transition-transform ${isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} 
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
                {!phaseInfo.mainImage && (
                  <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-gradient-to-br from-white to-transparent pointer-events-none"></div>
                )}
              </div>

              {/* Steps in this phase */}
              <div className="space-y-4 mt-5">
                {phaseSteps.map((step, phaseIndex) => {
                  const currentIndex = globalIndex++
                  const isLastInPhase = phaseIndex === phaseSteps.length - 1

                  return (
                    <div key={step.id} className="relative">
                      {/* Timeline line */}
                      {!isLastInPhase && (
                        <div className={`absolute top-14 bottom-0 w-0.5 bg-gradient-to-b from-gray-300 to-gray-200 ${isRTL ? 'right-6' : 'left-6'}`}></div>
                      )}
                      
                      <div className="relative flex items-start gap-5">
                        {/* Enhanced Timeline dot - on right for RTL, left for LTR */}
                        <div className={`flex-shrink-0 relative z-10 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                          step.completed 
                            ? 'bg-gradient-to-br from-emerald-500 to-green-600 text-white border-2 border-emerald-400' 
                            : 'bg-white text-gray-700 border-2 border-gray-300 shadow-md'
                        } ${isRTL ? 'order-2' : 'order-1'}`}>
                          {step.completed ? (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <span className="font-bold text-base leading-none flex items-center justify-center">{currentIndex + 1}</span>
                          )}
                        </div>

                        {/* Content Card */}
                        <div className={`flex-1 min-w-0 ${isRTL ? 'order-1' : 'order-2'}`}>
                          {(() => {
                            const stepColor = step.color || 'blue'
                            const colorClass = colorClasses[stepColor] || colorClasses.blue
                            
                            return (
                              <div className={`bg-white rounded-xl border-2 transition-all duration-300 hover:shadow-lg overflow-hidden ${
                                step.expanded 
                                  ? `${colorClass} shadow-md` 
                                  : 'border-gray-200/60 hover:border-gray-300'
                              }`}>
                            {/* Main Image */}
                            {step.mainImage && (
                              <div className="relative h-52 overflow-hidden">
                                <img
                                  src={urlFor(step.mainImage).width(800).url()}
                                  alt={step.title}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                              </div>
                            )}
                            
                            <div className="p-5">
                              {/* Title */}
                              <h3 className={`text-lg font-bold mb-2 ${
                                step.completed ? 'text-gray-400 line-through' : 'text-gray-900'
                              } ${isRTL ? 'text-right' : 'text-left'}`}>
                                {step.title}
                              </h3>
                              
                              {/* Deadline Badge - Below Title */}
                              {step.deadline && (
                                <div className={`mb-3 inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium border border-amber-200 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  <span>{step.deadline}</span>
                                </div>
                              )}
                              
                              {/* Summary */}
                              {step.summary && (
                                <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                                    {step.summary}
                                  </p>
                                </div>
                              )}
                              
                              {/* More Info Button - Only show if there's expandable content */}
                              {(step.description || step.tip || step.warning || step.image || step.moreInfoLink) && (
                                <button
                                  onClick={() => onToggle(step.id)}
                                  className={`mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 shadow-sm ${
                                    step.expanded
                                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                                      : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 hover:border-blue-300'
                                  } ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}
                                >
                                  <svg 
                                    className={`w-4 h-4 transition-transform duration-300 ${
                                      step.expanded ? (isRTL ? '-rotate-180' : 'rotate-180') : ''
                                    }`} 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isRTL ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                                  </svg>
                                  <span>{step.expanded ? t('less') : t('moreInfo')}</span>
                                </button>
                              )}
                            </div>

                {step.expanded && (
                              <div className="px-5 pb-5 space-y-4 animate-fadeIn border-t border-gray-100">
                    {/* Image */}
                    {step.image && (
                                  <div className="rounded-xl overflow-hidden shadow-md">
                        <img 
                          src={step.image} 
                          alt={step.title}
                          className="w-full h-64 object-cover"
                        />
                      </div>
                    )}

                                {/* Step Description (WYSIWYG) */}
                                {step.description && (
                                  <div className="prose max-w-none text-gray-700 prose-headings:text-gray-900 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline">
                        <PortableText
                                      value={step.description}
                          components={{
                            block: {
                                          h1: ({children}) => <h1 className="text-2xl font-bold mt-6 mb-3 text-gray-900">{children}</h1>,
                                          h2: ({children}) => <h2 className="text-xl font-bold mt-5 mb-2 text-gray-900">{children}</h2>,
                                          h3: ({children}) => <h3 className="text-lg font-bold mt-4 mb-2 text-gray-900">{children}</h3>,
                                          normal: ({children}) => <p className="mb-3 leading-relaxed text-gray-700">{children}</p>,
                              blockquote: ({children}) => (
                                            <blockquote className="border-r-4 border-blue-400 pr-4 my-3 italic text-gray-600 bg-blue-50 py-2 rounded">
                                  {children}
                                </blockquote>
                              ),
                            },
                            marks: {
                                          strong: ({children}) => <strong className="font-bold text-gray-900">{children}</strong>,
                              em: ({children}) => <em className="italic">{children}</em>,
                              link: ({value, children}) => (
                                <a
                                  href={value?.href}
                                  target={value?.blank ? '_blank' : '_self'}
                                  rel={value?.blank ? 'noopener noreferrer' : undefined}
                                              className="text-blue-600 hover:text-blue-800 font-medium"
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
                                                  className="w-full rounded-lg shadow-md"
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

                                {/* What Happens If I Don't Do This? - Prominent Warning */}
                                {step.warning && (
                                  <div className="relative overflow-hidden bg-gradient-to-br from-red-500 to-orange-500 rounded-lg border border-red-400 shadow-md">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                                    <div className="relative p-3 text-white">
                                      <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                                          <span className="text-2xl">⚠️</span>
                                        </div>
                                        <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                                          {step.warningTitle && (
                                            <h4 className="text-base font-bold mb-1.5">
                                              {step.warningTitle}
                                            </h4>
                                          )}
                                          <p className={`text-white/95 text-sm leading-relaxed ${step.warningTitle ? '' : 'mt-0'}`}>
                                            {step.warning}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Tip Card */}
                                {step.tip && (
                                  <div className={`flex items-start gap-2.5 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg ${isRTL ? 'border-l-4 border-blue-400' : 'border-r-4 border-blue-400'} ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
                                      <span className="text-base">🧠</span>
                                    </div>
                                    <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                                      <strong className="block text-blue-900 font-semibold mb-1 text-xs">{t('tipForImmigrants')}</strong>
                                      <p className="text-blue-800 text-xs leading-relaxed">{step.tip}</p>
                                    </div>
                                  </div>
                                )}

                                {/* More Info Link */}
                                {step.moreInfoLink && step.moreInfoLink.url && (
                                  <div className="border-t border-gray-200 pt-4">
                                    <a
                                      href={step.moreInfoLink.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={`inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 text-blue-700 font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow-md border border-blue-200 group ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}
                                    >
                                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                      </svg>
                                      <span>{step.moreInfoLink.title || t('moreInfo')}</span>
                                      <svg 
                                        className={`w-4 h-4 transition-transform ${isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} 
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
                            )
                          })()}
            </div>
          </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Timeline
