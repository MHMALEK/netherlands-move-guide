import { useState } from 'react'
import { PortableText } from '@portabletext/react'
import { urlFor } from '../services/api'

function Timeline({ steps, phases, onToggle }) {
  const [expandedPhases, setExpandedPhases] = useState({})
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
    <div className="bg-white rounded-3xl shadow-lg border border-gray-200/50 p-8">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">خط زمانی</h2>
        <p className="text-gray-600 text-base">پیشرفت خود را در مسیر مهاجرت دنبال کنید</p>
      </div>

      <div className="space-y-12">
        {phaseOrder.map(phaseId => {
          const phaseSteps = stepsByPhase[phaseId] || []
          if (phaseSteps.length === 0) return null

          const phaseInfo = phases.byId[phaseId] || { 
            title: phaseId, 
            bgColor: 'bg-gradient-to-r from-gray-50 to-gray-100', 
            borderColor: 'border-gray-300',
            emoji: ''
          }

          // Calculate phase stats for mission briefing
          const blockingTasks = phaseSteps.filter(step => step.severity === 'blocking' && !step.completed)
          const criticalTasks = phaseSteps.filter(step => step.severity === 'blocking')

          return (
            <div key={phaseId} className="space-y-8 mb-12">
              {/* Mission Briefing Style Phase Header */}
              <div className={`relative overflow-hidden rounded-3xl ${phaseInfo.bgColor} border-2 ${phaseInfo.borderColor} shadow-2xl transition-all duration-300 hover:shadow-3xl`}>
                {/* Phase Image and Content */}
                {phaseInfo.mainImage ? (
                  <div className="relative">
                    {/* Background Image with Overlay */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={urlFor(phaseInfo.mainImage).width(1200).url()}
                        alt={phaseInfo.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
                      
                      {/* Mission Briefing Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                        {/* Phase Title */}
                        <div className="flex items-start gap-4 mb-5 flex-row-reverse">
                          <div className="flex-1">
                            <h3 className="text-3xl font-bold mb-2 leading-tight">
                              {phaseInfo.title}
                            </h3>
                            <div className="flex items-center gap-3 flex-wrap">
                              <p className="text-base text-white/90 font-medium">
                                {phaseSteps.length} کار برای انجام
                              </p>
                              {criticalTasks.length > 0 && (
                                <span className="px-3 py-1 bg-red-500/30 backdrop-blur-sm rounded-full text-sm font-semibold border border-red-400/50">
                                  {criticalTasks.length} کار بحرانی
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-xl border-2 border-white/30 flex-shrink-0">
                            {phaseInfo.emoji}
                          </div>
                        </div>
                        
                        {/* Mission Briefing: 3 Zones */}
                        <div className="space-y-3">
                          {/* Risk Zone */}
                          {blockingTasks.length > 0 && (
                            <div className="bg-red-500/25 backdrop-blur-md border-2 border-red-400/60 rounded-xl p-4 shadow-lg">
                              <div className="flex items-start gap-3 flex-row-reverse">
                                <span className="text-2xl flex-shrink-0">⚠️</span>
                                <p className="text-white text-base leading-relaxed font-semibold">
                                  اگر این کارها را انجام ندهید، <strong className="font-bold">همه‌چیز قفل می‌شود</strong> و حدود ۱۰-۱۴ روز عقب می‌افتید.
                                </p>
                              </div>
                            </div>
                          )}
                          
                          {/* Control Zone */}
                          {phaseInfo.mainText && (
                            <div className="bg-white/15 backdrop-blur-md border border-white/30 rounded-xl p-4">
                              <p className="text-white text-base leading-relaxed font-medium">
                                {phaseInfo.mainText}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Phase Header without Image - Mission Briefing Style */
                  <div className="p-8">
                    {/* Phase Title */}
                    <div className="flex items-start gap-4 mb-5 flex-row-reverse">
                      <div className="flex-1">
                        <h3 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                          {phaseInfo.title}
                        </h3>
                        <div className="flex items-center gap-3 flex-wrap">
                          <p className="text-base text-gray-700 font-medium">
                            {phaseSteps.length} کار برای انجام
                          </p>
                          {criticalTasks.length > 0 && (
                            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold border-2 border-red-300">
                              {criticalTasks.length} کار بحرانی
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-4xl border-2 border-gray-300 flex-shrink-0">
                        {phaseInfo.emoji}
                      </div>
                    </div>

                    {/* Mission Briefing: 3 Zones */}
                    <div className="space-y-3">
                      {/* Risk Zone */}
                      {blockingTasks.length > 0 && (
                        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 shadow-md">
                          <div className="flex items-start gap-3 flex-row-reverse">
                            <span className="text-2xl flex-shrink-0">⚠️</span>
                            <p className="text-red-900 text-base leading-relaxed font-semibold">
                              اگر این کارها را انجام ندهید، <strong className="font-bold">همه‌چیز قفل می‌شود</strong> و حدود ۱۰-۱۴ روز عقب می‌افتید.
                            </p>
                          </div>
                        </div>
                      )}
                      
                      {/* Control Zone */}
                      {phaseInfo.mainText && (
                        <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4">
                          <p className="text-gray-800 text-base leading-relaxed font-medium">
                            {phaseInfo.mainText}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                {/* Phase Description - Inside box with expand/collapse */}
                {phaseInfo.description && (
                  <div className={`${phaseInfo.mainImage ? 'bg-white/10 backdrop-blur-sm mx-6 mb-6' : 'bg-white/60 mt-4 mx-6 mb-6'} rounded-xl p-4`}>
                    {!expandedPhases[phaseId] ? (
                      <>
                        <div className={`prose prose-sm max-w-none ${phaseInfo.mainImage ? 'text-white/90' : 'text-gray-700'} line-clamp-2 overflow-hidden`}>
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
                <button
                          onClick={() => setExpandedPhases(prev => ({ ...prev, [phaseId]: true }))}
                          className={`mt-2 ${phaseInfo.mainImage ? 'text-white/90 hover:text-white' : 'text-gray-700 hover:text-gray-900'} text-sm font-medium flex items-center gap-1`}
                        >
                          بیشتر
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                        </button>
                      </>
                    ) : (
                      <>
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
                        <button
                          onClick={() => setExpandedPhases(prev => ({ ...prev, [phaseId]: false }))}
                          className={`mt-2 ${phaseInfo.mainImage ? 'text-white/90 hover:text-white' : 'text-gray-700 hover:text-gray-900'} text-sm font-medium flex items-center gap-1`}
                        >
                          کمتر
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                        </button>
                      </>
                    )}
                    
                    {/* More Info Link for Phase */}
                    {phaseInfo.moreInfoLink && phaseInfo.moreInfoLink.url && (
                      <div className={`mt-4 pt-4 ${phaseInfo.mainImage ? 'border-t border-white/20' : 'border-t border-gray-200/50'}`}>
                        <a
                          href={phaseInfo.moreInfoLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2 ${phaseInfo.mainImage ? 'bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm' : 'bg-white/80 hover:bg-white text-gray-700'} font-medium rounded-lg transition-all duration-200 shadow-sm hover:shadow ${phaseInfo.mainImage ? '' : 'border border-gray-200'} group`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                          </svg>
                          <span>{phaseInfo.moreInfoLink.title || 'اطلاعات بیشتر'}</span>
                          <svg 
                            className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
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
                {!phaseInfo.mainImage && (
                  <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-gradient-to-br from-white to-transparent pointer-events-none"></div>
                )}
              </div>

              {/* Steps in this phase */}
              <div className="space-y-4">
                {phaseSteps.map((step, phaseIndex) => {
                  const currentIndex = globalIndex++
                  const isLastInPhase = phaseIndex === phaseSteps.length - 1

                  return (
                    <div key={step.id} className="relative">
                      {/* Modern Timeline line */}
                      {!isLastInPhase && (
                        <div className="absolute right-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-gray-200 via-gray-300 to-transparent"></div>
                      )}
                      
                      <div className="relative flex items-start gap-4">
                        {/* Modern Timeline dot with Severity */}
                        <div className={`flex-shrink-0 relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                          step.completed 
                            ? 'bg-gradient-to-br from-green-500 to-green-600 text-white ring-4 ring-green-100' 
                            : step.severity === 'blocking'
                              ? 'bg-gradient-to-br from-red-500 to-red-600 text-white ring-4 ring-red-100'
                              : step.severity === 'important'
                                ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-white ring-4 ring-amber-100'
                                : 'bg-gradient-to-br from-blue-500 to-blue-600 text-white ring-4 ring-blue-100'
                        }`}>
                          {step.completed ? (
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <span className="font-bold text-lg">{currentIndex + 1}</span>
                          )}
                        </div>

                        {/* Content Card */}
                        <div className="flex-1 min-w-0">
                          <div className={`bg-white rounded-xl border-2 transition-all duration-300 hover:shadow-lg ${
                            step.expanded 
                              ? 'border-blue-300 shadow-md' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <button
                              onClick={() => onToggle(step.id)}
                              className="w-full text-right p-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors rounded-xl"
                            >
                              <div className="flex-1 text-right min-w-0">
                                <h3 className={`text-lg font-semibold mb-2 ${
                                  step.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                                }`}>
                                  {step.title}
                                </h3>
                                {/* Deadline Badge */}
                                {step.deadline && (
                                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium border border-amber-200">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{step.deadline}</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex-shrink-0">
                                <svg 
                                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                                    step.expanded ? 'rotate-180' : ''
                                  }`} 
                                  fill="none" 
                                  stroke="currentColor" 
                                  viewBox="0 0 24 24"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                  </div>
                </button>

                {step.expanded && (
                              <div className="px-5 pb-5 space-y-4 animate-fadeIn">
                                {/* What Happens If I Don't Do This? - Prominent Warning */}
                                {step.warning && (
                                  <div className="relative overflow-hidden bg-gradient-to-br from-red-500 to-orange-500 rounded-xl border-2 border-red-400 shadow-xl">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                                    <div className="relative p-5 text-white">
                                      <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
                                          <span className="text-3xl">⚠️</span>
                                        </div>
                                        <div className="flex-1">
                                          <h4 className="text-xl font-bold mb-2">
                                            اگر این کار را انجام ندهید:
                                          </h4>
                                          <p className="text-white/95 text-base leading-relaxed font-medium">
                                            {step.warning}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Tip Card */}
                                {step.tip && (
                                  <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-r-4 border-blue-400 shadow-sm">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                                      <span className="text-lg">🧠</span>
                                    </div>
                                    <div className="flex-1">
                                      <strong className="block text-blue-900 font-semibold mb-1">نکته ویژه مهاجران ایرانی</strong>
                                      <p className="text-blue-800 text-sm leading-relaxed">{step.tip}</p>
                                    </div>
                                  </div>
                                )}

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
                                          bullet: ({children}) => <ul className="list-disc list-inside mb-3 space-y-1 text-gray-700">{children}</ul>,
                                          number: ({children}) => <ol className="list-decimal list-inside mb-3 space-y-1 text-gray-700">{children}</ol>,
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

                                {/* More Info Link */}
                                {step.moreInfoLink && step.moreInfoLink.url && (
                                  <div className="border-t border-gray-200 pt-4">
                                    <a
                                      href={step.moreInfoLink.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                      className="inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 text-blue-700 font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow-md border border-blue-200 group"
                              >
                                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                      </svg>
                                      <span>{step.moreInfoLink.title || 'اطلاعات بیشتر'}</span>
                                <svg 
                                        className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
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
      </div>
    </div>
  )
}

export default Timeline
