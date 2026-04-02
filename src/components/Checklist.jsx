import { useState } from 'react'
import { PortableText } from '@portabletext/react'
import { AlertTriangle, Brain, Clock, PhaseOrEmojiIcon } from './icons'

const phaseLabels = {
  'phase-0': {
    icon: '🟡',
    title: 'Phase 0 — قبل از پرواز',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-500',
  },
  'phase-1': {
    icon: '✈️',
    title: 'Phase 1 — روز 1 تا 7',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-500',
  },
  'phase-2': {
    icon: '💰',
    title: 'Phase 2 — بدون بانک',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-500',
  },
  'phase-3': {
    icon: '🏦',
    title: 'Phase 3 — بانک',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-500',
  },
  'phase-4': {
    icon: '🏥',
    title: 'Phase 4 — بیمه',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-500',
  },
  'phase-5': {
    icon: '🏠',
    title: 'Phase 5 — خانه',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-500',
  },
  'phase-6': {
    icon: '🧠',
    title: 'Phase 6 — شوک مهاجرت',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-500',
  },
}

function Checklist({ items, completedItems = [], onToggleItem }) {
  const [expandedItems, setExpandedItems] = useState({})

  const toggleExpanded = (itemId) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }))
  }

  const phaseOrder = ['phase-0', 'phase-1', 'phase-2', 'phase-3', 'phase-4', 'phase-5', 'phase-6']

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {phaseOrder.map(phase => {
        const phaseItems = items[phase] || []
        if (phaseItems.length === 0) return null

        const phaseInfo = phaseLabels[phase] || {
          icon: null,
          title: phase,
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-500',
        }
        const completedInPhase = phaseItems.filter(item => 
          completedItems.includes(item._id)
        ).length

        return (
          <div key={phase} className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Phase Header */}
            <div className={`${phaseInfo.bgColor} border-r-4 ${phaseInfo.borderColor} p-4`}>
              <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2 flex-wrap">
                {phaseInfo.icon && (
                  <PhaseOrEmojiIcon value={phaseInfo.icon} className="size-7 text-gray-800 shrink-0" strokeWidth={2} />
                )}
                <span>{phaseInfo.title}</span>
              </h2>
              <p className="text-sm text-gray-600">
                {completedInPhase} از {phaseItems.length} تکمیل شده
              </p>
            </div>

            {/* Checklist Items */}
            <div className="divide-y divide-gray-200">
              {phaseItems.map((item) => {
                const isCompleted = completedItems.includes(item._id)
                const isExpanded = expandedItems[item._id]

                return (
                  <div key={item._id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      {/* Checkbox */}
                      <div className="flex-shrink-0 mt-1">
                        <input
                          type="checkbox"
                          checked={isCompleted}
                          onChange={() => onToggleItem(item._id)}
                          className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {/* Title */}
                        <label
                          className={`block text-lg font-medium cursor-pointer ${
                            isCompleted
                              ? 'line-through text-gray-500'
                              : 'text-gray-900'
                          }`}
                          onClick={() => onToggleItem(item._id)}
                        >
                          {item.title}
                        </label>

                        {/* Deadline, Warning, Tip */}
                        <div className="mt-2 space-y-2 text-sm">
                          {/* Deadline */}
                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock className="size-4 text-gray-400 shrink-0" strokeWidth={2} aria-hidden />
                            <span>{item.deadline}</span>
                          </div>

                          {/* Warning */}
                          {item.warning && (
                            <div className="flex items-start gap-2 text-orange-700 bg-orange-50 p-2 rounded">
                              <AlertTriangle className="size-4 text-orange-500 mt-0.5 shrink-0" strokeWidth={2} aria-hidden />
                              <span>{item.warning}</span>
                            </div>
                          )}

                          {/* Tip */}
                          {item.tip && (
                            <div className="flex items-start gap-2 text-blue-700 bg-blue-50 p-2 rounded">
                              <Brain className="size-4 text-blue-500 mt-0.5 shrink-0" strokeWidth={2} aria-hidden />
                              <span className="font-medium">نکته مهاجر ایرانی:</span>
                              <span>{item.tip}</span>
                            </div>
                          )}
                        </div>

                        {/* Expandable Content */}
                        {(item.content || (item.sources && item.sources.length > 0)) && (
                          <div className="mt-3">
                            <button
                              onClick={() => toggleExpanded(item._id)}
                              className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                            >
                              {isExpanded ? (
                                <>
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                  </svg>
                                  بستن جزئیات
                                </>
                              ) : (
                                <>
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                  </svg>
                                  مشاهده جزئیات
                                </>
                              )}
                            </button>

                            {isExpanded && (
                              <div className="mt-3 space-y-4 animate-fadeIn">
                                {/* Content */}
                                {item.content && (
                                  <div className="prose max-w-none text-gray-700">
                                    <PortableText
                                      value={item.content}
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
                                      }}
                                    />
                                  </div>
                                )}

                                {/* Sources */}
                                {item.sources && item.sources.length > 0 && (
                                  <div className="border-t pt-4">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                                      منابع و مراجع:
                                    </h4>
                                    <ul className="space-y-2">
                                      {item.sources.map((source, index) => (
                                        <li key={index}>
                                          <a
                                            href={source.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 hover:text-blue-800 underline flex items-center gap-2"
                                          >
                                            {source.title}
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
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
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
        )
      })}
    </div>
  )
}

export default Checklist

