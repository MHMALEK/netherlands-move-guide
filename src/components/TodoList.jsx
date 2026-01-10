function TodoList({ steps, onToggle }) {
  const completedCount = steps.filter(step => step.completed).length
  const totalCount = steps.length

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

      <div className="space-y-3">
        {steps.map((step) => (
          <label
            key={step.id}
            className="flex items-start p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group flex-row-reverse"
          >
            <input
              type="checkbox"
              checked={step.completed || false}
              onChange={() => onToggle(step.id)}
              className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
            />
            <span className={`mr-3 flex-1 ${
              step.completed 
                ? 'line-through text-gray-500' 
                : 'text-gray-900'
            }`}>
              {step.title}
            </span>
            {step.completed && (
              <svg 
                className="w-5 h-5 text-green-500 mr-2" 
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
}

export default TodoList

