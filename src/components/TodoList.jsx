function TodoList({ steps, phases, onToggle }) {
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
    <div className="bg-white rounded-3xl shadow-xl border border-gray-200/50 p-6 sticky top-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">فهرست کارها</h2>
        
        {/* Progress Stats with Time-based Info */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">پیشرفت کلی</span>
            <span className="text-sm font-bold text-gray-900">{completedCount} / {totalCount}</span>
          </div>
          
          {/* Modern Progress Bar */}
          <div className="relative w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-2">
            <div 
              className="absolute top-0 right-0 h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500 ease-out shadow-sm"
              style={{ width: `${progressPercentage}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
            </div>
          </div>
          
          {/* Time-based Progress Info */}
          <div className="text-xs text-gray-600 text-right">
            {progressPercentage === 100 ? (
              <span className="text-green-600 font-semibold">✅ همه کارها انجام شده</span>
            ) : (
              <span>{Math.round(progressPercentage)}% تکمیل شده</span>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto custom-scrollbar">
        {phaseOrder.map(phaseId => {
          const phaseSteps = stepsByPhase[phaseId] || []
          if (phaseSteps.length === 0) return null

          const phaseInfo = phases.byId[phaseId] || { title: phaseId, emoji: '' }
          const completedInPhase = phaseSteps.filter(step => step.completed).length
          const phaseProgress = phaseSteps.length > 0 ? (completedInPhase / phaseSteps.length) * 100 : 0
          
          // Extract phase number from title
          const phaseTitle = phaseInfo.title.split('—')[0].trim() || phaseInfo.title

          return (
            <div key={phaseId} className="space-y-3">
              {/* Modern Phase Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border-2 border-gray-200 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{phaseInfo.emoji}</span>
                  <span className="text-sm font-bold text-gray-800">
                    {phaseTitle}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-bold ${
                    completedInPhase === phaseSteps.length ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {completedInPhase}/{phaseSteps.length}
                  </span>
                  {/* Mini progress bar */}
                  <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        completedInPhase === phaseSteps.length 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                          : 'bg-gradient-to-r from-blue-400 to-blue-500'
                      }`}
                      style={{ width: `${phaseProgress}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Steps in this phase */}
              <div className="space-y-2 pl-3">
                {phaseSteps.map((step) => (
                  <label
                    key={step.id}
                    className="flex items-start gap-3 p-4 rounded-xl hover:bg-gray-50 cursor-pointer transition-all duration-200 group border-2 border-transparent hover:border-gray-200 hover:shadow-md flex-row-reverse"
                  >
                    {/* Custom Checkbox */}
                    <div className="relative flex-shrink-0 mt-0.5">
                      <input
                        type="checkbox"
                        checked={step.completed || false}
                        onChange={() => onToggle(step.id)}
                        className="sr-only"
                      />
                      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 shadow-sm ${
                        step.completed
                          ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-500'
                          : 'border-gray-300 group-hover:border-blue-400 bg-white'
                      }`}>
                        {step.completed && (
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                    
                    <span className={`flex-1 text-base leading-relaxed transition-all duration-200 ${
                      step.completed 
                        ? 'line-through text-gray-400' 
                        : 'text-gray-900 font-semibold'
                    }`}>
                      {step.title}
                    </span>
                    
                    {step.completed && (
                      <div className="flex-shrink-0">
                        <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center shadow-sm">
                          <svg 
                            className="w-4 h-4 text-green-600" 
                            fill="currentColor" 
                            viewBox="0 0 20 20"
                          >
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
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
