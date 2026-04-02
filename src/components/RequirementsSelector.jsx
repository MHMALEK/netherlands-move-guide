import { useState, useEffect } from 'react'
import { fetchRequirements } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { urlFor } from '../services/api'
import { PhaseOrEmojiIcon } from './icons'

function RequirementsSelector({ selectedRequirement, onSelectRequirement }) {
  const { language, country } = useLocale()
  const [requirements, setRequirements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadRequirements = async () => {
      try {
        setLoading(true)
        const data = await fetchRequirements(language, country)
        setRequirements(data)
      } catch (error) {
        console.error('Error loading requirements:', error)
        setRequirements([])
      } finally {
        setLoading(false)
      }
    }
    loadRequirements()
  }, [language, country])

  if (loading) {
    return (
      <div className="mb-6 sm:mb-8">
        <div className="text-sm text-gray-500">Loading requirements...</div>
      </div>
    )
  }

  if (requirements.length === 0) {
    return null
  }

  return (
    <div className="mb-6 sm:mb-8">
      <div className="mb-4 sm:mb-5">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Select Timeline:
        </h3>
        <p className="text-sm sm:text-base text-gray-600">
          Choose a specific requirement to view its personalized timeline
        </p>
      </div>
      
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {/* "All" option */}
        <button
          onClick={() => onSelectRequirement(null)}
          className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border-2 transition-all ${
            selectedRequirement === null
              ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm'
              : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
          }`}
        >
          All Requirements
        </button>

        {/* Requirement options */}
        {requirements.map((req) => (
          <button
            key={req._id}
            onClick={() => onSelectRequirement(req)}
            className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border-2 transition-all flex items-center gap-2 ${
              selectedRequirement?._id === req._id
                ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm'
                : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
            }`}
          >
            {req.icon && (
              <PhaseOrEmojiIcon value={req.icon} className="size-4 text-current" strokeWidth={2} />
            )}
            <span>{req.title}</span>
            {req.isDefault && (
              <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">
                Default
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Selected requirement details */}
      {selectedRequirement && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            {selectedRequirement.featuredImage && (
              <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden">
                <img
                  src={urlFor(selectedRequirement.featuredImage).width(64).height(64).url()}
                  alt={selectedRequirement.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-1">
                {selectedRequirement.icon && (
                  <span className="mr-1">{selectedRequirement.icon}</span>
                )}
                {selectedRequirement.title}
              </h4>
              {selectedRequirement.description && (
                <p className="text-xs sm:text-sm text-gray-600 mb-2">
                  {selectedRequirement.description}
                </p>
              )}
              {selectedRequirement.tags && selectedRequirement.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {selectedRequirement.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-[10px] sm:text-xs px-2 py-0.5 bg-white border border-gray-300 text-gray-600 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RequirementsSelector

