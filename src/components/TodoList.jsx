const phaseLabels = {
  'phase-0': { title: 'Phase 0', emoji: '🟡' },
  'phase-1': { title: 'Phase 1', emoji: '✈️' },
  'phase-2': { title: 'Phase 2', emoji: '💰' },
  'phase-3': { title: 'Phase 3', emoji: '🏦' },
  'phase-4': { title: 'Phase 4', emoji: '🏥' },
  'phase-5': { title: 'Phase 5', emoji: '🏠' },
  'phase-6': { title: 'Phase 6', emoji: '🧠' },
}

function TodoList({ steps, onToggle }) {
  const completedCount = steps.filter(step => step.completed).length
  const totalCount = steps.length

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

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">فهرست کارها</h2>
        <div className="text-sm text-gray-600">
          {completedCount} از {totalCount} تکمیل شده
        </div>
        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(completedCount / totalCount) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-4 max-h-[calc(100vh-250px)] overflow-y-auto">
        {phaseOrder.map(phase => {
          const phaseSteps = stepsByPhase[phase] || []
          if (phaseSteps.length === 0) return null

          const phaseInfo = phaseLabels[phase] || { title: phase, emoji: '' }
          const completedInPhase = phaseSteps.filter(step => step.completed).length

          return (
            <div key={phase} className="space-y-2">
              {/* Phase Header */}
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2">
                {phaseInfo.emoji} {phaseInfo.title} ({completedInPhase}/{phaseSteps.length})
              </div>

              {/* Steps in this phase */}
              <div className="space-y-1">
                {phaseSteps.map((step) => (
                  <label
                    key={step.id}
                    className="flex items-start p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group flex-row-reverse"
                  >
                    <input
                      type="checkbox"
                      checked={step.completed || false}
                      onChange={() => onToggle(step.id)}
                      className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <span className={`mr-2 flex-1 text-sm ${
                      step.completed 
                        ? 'line-through text-gray-500' 
                        : 'text-gray-900'
                    }`}>
                      {step.title}
                    </span>
                    {step.completed && (
                      <svg 
                        className="w-4 h-4 text-green-500 mr-1 flex-shrink-0" 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path 
                          fillRule="evenodd" 
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" 
                          clipRule="evenodd" 
                        />
                      </svg>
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

