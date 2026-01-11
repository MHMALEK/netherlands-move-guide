import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function TodoList({ steps, phases, onToggle }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const completedCount = steps.filter(step => step.completed).length
  const totalCount = steps.length
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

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

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6 sticky top-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">{t('todoList')}</h2>
        
        {/* Modern Progress Card */}
        <div className="mb-5 p-4 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 shadow-sm">
          <div className={`flex items-center justify-between mb-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="text-sm font-semibold text-gray-700">{t('overallProgress')}</span>
            <span className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{completedCount} / {totalCount}</span>
          </div>
          
          {/* Enhanced Progress Bar */}
          <div className="relative w-full h-4 bg-gray-100/80 rounded-full overflow-hidden mb-2 shadow-inner">
            <div 
              className={`absolute top-0 h-full rounded-full transition-all duration-700 ease-out shadow-lg ${
                isRTL 
                  ? 'bg-gradient-to-l from-emerald-500 via-green-500 to-emerald-600' 
                  : 'bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600'
              }`}
              style={{ 
                width: `${progressPercentage}%`,
                [isRTL ? 'right' : 'left']: 0
              }}
            >
              <div className={`absolute inset-0 animate-pulse ${
                isRTL 
                  ? 'bg-gradient-to-l from-transparent via-white/30 to-transparent' 
                  : 'bg-gradient-to-r from-transparent via-white/30 to-transparent'
              }`}></div>
            </div>
          </div>
          
          {/* Progress Info */}
          <div className={`text-xs font-medium ${isRTL ? 'text-right' : 'text-left'}`}>
            {progressPercentage === 100 ? (
              <span className="text-emerald-600 font-bold">{t('allTasksCompleted')}</span>
            ) : (
              <span className="text-gray-600">{Math.round(progressPercentage)}% {t('completed')}</span>
            )}
          </div>
        </div>
      </div>

      <div className={`space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto custom-scrollbar ${isRTL ? 'pl-4' : 'pr-4'}`}>
        {phaseOrder.map(phaseId => {
          const phaseSteps = stepsByPhase[phaseId] || []
          if (phaseSteps.length === 0) return null

          const phaseInfo = phases.byId[phaseId] || { title: phaseId, emoji: '' }
          const completedInPhase = phaseSteps.filter(step => step.completed).length
          const phaseProgress = phaseSteps.length > 0 ? (completedInPhase / phaseSteps.length) * 100 : 0
          
          // Extract phase number from title
          const phaseTitle = phaseInfo.title.split('—')[0].trim() || phaseInfo.title

          return (
            <div key={phaseId} className="space-y-4">
              {/* Enhanced Phase Header */}
              <div className={`flex items-center justify-between px-5 py-3.5 bg-gradient-to-br from-white to-gray-50/50 rounded-xl border border-gray-200/60 shadow-md hover:shadow-lg transition-all duration-300 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`flex items-center gap-3.5 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-xl shadow-sm">
                    {phaseInfo.emoji}
                  </div>
                  <span className="text-sm font-bold text-gray-800">
                    {phaseTitle}
                  </span>
                </div>
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className={`text-sm font-bold ${
                    completedInPhase === phaseSteps.length ? 'text-emerald-600' : 'text-gray-600'
                  }`}>
                    {completedInPhase}/{phaseSteps.length}
                  </span>
                  {/* Enhanced mini progress bar */}
                  <div className="w-20 h-2.5 bg-gray-200/60 rounded-full overflow-hidden shadow-inner">
                    <div 
                      className={`h-full rounded-full transition-all duration-700 ${
                        completedInPhase === phaseSteps.length 
                          ? (isRTL ? 'bg-gradient-to-l from-emerald-500 to-green-500' : 'bg-gradient-to-r from-emerald-500 to-green-500')
                          : (isRTL ? 'bg-gradient-to-l from-blue-500 to-indigo-500' : 'bg-gradient-to-r from-blue-500 to-indigo-500')
                      } shadow-sm`}
                      style={{ 
                        width: `${phaseProgress}%`,
                        [isRTL ? 'marginRight' : 'marginLeft']: 0
                      }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Steps in this phase */}
              <div className="space-y-2.5">
                {phaseSteps.map((step) => (
                  <label
                    key={step.id}
                    className={`flex items-center gap-3.5 p-4 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-white cursor-pointer transition-all duration-300 group border border-transparent hover:border-gray-200/60 hover:shadow-md ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {/* For LTR: Checkbox first, Text second */}
                    {!isRTL && (
                      <>
                        {/* Enhanced Checkbox */}
                        <div className="relative flex-shrink-0">
                          <input
                            type="checkbox"
                            checked={step.completed || false}
                            onChange={() => onToggle(step.id)}
                            className="sr-only"
                          />
                          <div className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all duration-300 shadow-md group-hover:scale-110 ${
                            step.completed
                              ? 'bg-gradient-to-br from-emerald-500 to-green-600 border-emerald-500 shadow-emerald-200/50'
                              : 'border-gray-300 group-hover:border-blue-400 bg-white group-hover:bg-blue-50/30'
                          }`}>
                            {step.completed && (
                              <svg className="w-4 h-4 text-white animate-in fade-in zoom-in duration-200" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </div>
                        
                        <span className={`flex-1 text-base leading-relaxed transition-all duration-300 text-left ${
                          step.completed 
                            ? 'line-through text-gray-400' 
                            : 'text-gray-900 font-semibold group-hover:text-gray-950'
                        }`}>
                          {step.title}
                        </span>
                        
                        {step.completed && (
                          <div className="flex-shrink-0">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 flex items-center justify-center shadow-md">
                              <svg 
                                className="w-5 h-5 text-emerald-600" 
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                              >
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                    
                    {/* For RTL: Text first, Checkbox second (with flex-row-reverse, checkbox appears on right) */}
                    {isRTL && (
                      <>
                        <span className={`flex-1 text-base leading-relaxed transition-all duration-300 text-right ${
                          step.completed 
                            ? 'line-through text-gray-400' 
                            : 'text-gray-900 font-semibold group-hover:text-gray-950'
                        }`}>
                          {step.title}
                        </span>
                        
                        {/* Enhanced Checkbox */}
                        <div className="relative flex-shrink-0">
                          <input
                            type="checkbox"
                            checked={step.completed || false}
                            onChange={() => onToggle(step.id)}
                            className="sr-only"
                          />
                          <div className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all duration-300 shadow-md group-hover:scale-110 ${
                            step.completed
                              ? 'bg-gradient-to-br from-emerald-500 to-green-600 border-emerald-500 shadow-emerald-200/50'
                              : 'border-gray-300 group-hover:border-blue-400 bg-white group-hover:bg-blue-50/30'
                          }`}>
                            {step.completed && (
                              <svg className="w-4 h-4 text-white animate-in fade-in zoom-in duration-200" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </div>
                        
                        {step.completed && (
                          <div className="flex-shrink-0">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 flex items-center justify-center shadow-md">
                              <svg 
                                className="w-5 h-5 text-emerald-600" 
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                              >
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </label>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default TodoList
