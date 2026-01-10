import { PortableText } from '@portabletext/react'

const phaseLabels = {
  'phase-0': { title: '🟡 Phase 0 — قبل از پرواز', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-500' },
  'phase-1': { title: '✈️ Phase 1 — روز 1 تا 7', bgColor: 'bg-blue-50', borderColor: 'border-blue-500' },
  'phase-2': { title: '💰 Phase 2 — بدون بانک', bgColor: 'bg-green-50', borderColor: 'border-green-500' },
  'phase-3': { title: '🏦 Phase 3 — بانک', bgColor: 'bg-purple-50', borderColor: 'border-purple-500' },
  'phase-4': { title: '🏥 Phase 4 — بیمه', bgColor: 'bg-red-50', borderColor: 'border-red-500' },
  'phase-5': { title: '🏠 Phase 5 — خانه', bgColor: 'bg-orange-50', borderColor: 'border-orange-500' },
  'phase-6': { title: '🧠 Phase 6 — شوک مهاجرت', bgColor: 'bg-pink-50', borderColor: 'border-pink-500' },
}

function Timeline({ steps, onToggle }) {
  // Group steps by phase
  const stepsByPhase = {}
  steps.forEach(step => {
    const phase = step.phase || 'unknown'
    if (!stepsByPhase[phase]) {
      stepsByPhase[phase] = []
    }
    stepsByPhase[phase].push(step)
  })

  const phaseOrder = ['phase-0', 'phase-1', 'phase-2', 'phase-3', 'phase-4', 'phase-5', 'phase-6']

  let globalIndex = 0

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">خط زمانی</h2>
      <div className="space-y-8">
        {phaseOrder.map(phase => {
          const phaseSteps = stepsByPhase[phase] || []
          if (phaseSteps.length === 0) return null

          const phaseInfo = phaseLabels[phase] || { title: phase, bgColor: 'bg-gray-50', borderColor: 'border-gray-500' }

          return (
            <div key={phase} className="space-y-6">
              {/* Phase Header */}
              <div className={`${phaseInfo.bgColor} border-r-4 ${phaseInfo.borderColor} p-4 rounded-lg`}>
                <h3 className="text-xl font-bold text-gray-900">{phaseInfo.title}</h3>
              </div>

              {/* Steps in this phase */}
              {phaseSteps.map((step, phaseIndex) => {
                const currentIndex = globalIndex++
                const isLastInPhase = phaseIndex === phaseSteps.length - 1

                return (
                  <div key={step.id} className="relative">
                    {/* Timeline line */}
                    {!isLastInPhase && (
                      <div className="absolute right-6 top-16 bottom-0 w-0.5 bg-gray-300"></div>
                    )}
                    
                    <div className="relative flex items-start">
                      {/* Timeline dot */}
                      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                        step.completed 
                          ? 'bg-green-500 text-white' 
                          : 'bg-blue-500 text-white'
                      }`}>
                        <span className="font-semibold">{currentIndex + 1}</span>
                      </div>

                      {/* Content */}
                      <div className="mr-6 flex-1">
                        <button
                          onClick={() => onToggle(step.id)}
                          className="w-full text-right flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex-1 text-right">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {step.title}
                            </h3>
                            {/* Deadline */}
                            {step.deadline && (
                              <div className="mt-1 text-sm text-gray-600 flex items-center gap-2 justify-end">
                                <span>⏳</span>
                                <span>{step.deadline}</span>
                              </div>
                            )}
                          </div>
                          <div className="mr-4">
                            {step.expanded ? (
                              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            ) : (
                              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                              </svg>
                            )}
                          </div>
                        </button>

                        {step.expanded && (
                          <div className="mt-4 space-y-4 animate-fadeIn">
                            {/* Warning */}
                            {step.warning && (
                              <div className="flex items-start gap-2 text-orange-700 bg-orange-50 p-3 rounded-lg border-r-4 border-orange-500">
                                <span className="text-orange-500 mt-0.5">⚠️</span>
                                <div>
                                  <strong className="block mb-1">هشدار:</strong>
                                  <span>{step.warning}</span>
                                </div>
                              </div>
                            )}

                            {/* Tip */}
                            {step.tip && (
                              <div className="flex items-start gap-2 text-blue-700 bg-blue-50 p-3 rounded-lg border-r-4 border-blue-500">
                                <span className="text-blue-500 mt-0.5">🧠</span>
                                <div>
                                  <strong className="block mb-1">نکته مهاجر ایرانی:</strong>
                                  <span>{step.tip}</span>
                                </div>
                              </div>
                            )}
                            {/* Image */}
                            {step.image && (
                              <div className="rounded-lg overflow-hidden">
                                <img 
                                  src={step.image} 
                                  alt={step.title}
                                  className="w-full h-64 object-cover"
                                />
                              </div>
                            )}

                            {/* Portable Text Content */}
                            {step.content && (
                      <div className="prose max-w-none text-gray-700">
                        <PortableText
                          value={step.content}
                          components={{
                            block: {
                              h1: ({children}) => <h1 className="text-2xl font-bold mt-6 mb-3">{children}</h1>,
                              h2: ({children}) => <h2 className="text-xl font-bold mt-5 mb-2">{children}</h2>,
                              h3: ({children}) => <h3 className="text-lg font-bold mt-4 mb-2">{children}</h3>,
                              normal: ({children}) => <p className="mb-3 leading-relaxed">{children}</p>,
                              blockquote: ({children}) => (
                                <blockquote className="border-r-4 border-blue-500 pr-4 my-3 italic text-gray-700">
                                  {children}
                                </blockquote>
                              ),
                            },
                            marks: {
                              strong: ({children}) => <strong className="font-bold">{children}</strong>,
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
                              bullet: ({children}) => <ul className="list-disc list-inside mb-3 space-y-1">{children}</ul>,
                              number: ({children}) => <ol className="list-decimal list-inside mb-3 space-y-1">{children}</ol>,
                            },
                            types: {
                              image: ({value}) => {
                                if (!value?.asset) return null
                                // You'll need to import urlFor here if needed
                                return (
                                  <figure className="my-4">
                                    <img
                                      src={value.asset.url}
                                      alt={value.alt || ''}
                                      className="w-full rounded-lg"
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

                            {/* Links */}
                            {step.links && step.links.length > 0 && (
                              <div className="border-t pt-4">
                                <h4 className="text-sm font-semibold text-gray-900 mb-2">
                                  منابع و مراجع:
                                </h4>
                                <ul className="space-y-2">
                                  {step.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                      <a
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:text-blue-800 underline flex items-center"
                                      >
                                        {link.title}
                                        <svg 
                                          className="w-4 h-4 ml-2" 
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
                                    </li>
                                  ))}
                                </ul>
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
          )
        })}
      </div>
    </div>
  )
}

export default Timeline

