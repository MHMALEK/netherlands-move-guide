import { useState, useEffect } from 'react'
import { fetchGuideCategories } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { PhaseOrEmojiIcon } from './icons'

function UserTypeSelector({ selectedCategory, onSelectCategory }) {
  const { language, country } = useLocale()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoading(true)
        const data = await fetchGuideCategories(language, country)
        setCategories(data)
      } catch (error) {
        console.error('Error loading guide categories:', error)
        setCategories([])
      } finally {
        setLoading(false)
      }
    }
    loadCategories()
  }, [language, country])

  if (loading) {
    return (
      <div className="mb-6 sm:mb-8">
        <div className="text-sm text-gray-500">Loading...</div>
      </div>
    )
  }

  if (categories.length === 0) {
    return null
  }

  return (
    <div className="mb-6 sm:mb-8">
      <div className="mb-4 sm:mb-5">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          I am a:
        </h3>
        <p className="text-sm sm:text-base text-gray-600">
          Select your profile to see personalized timelines and articles
        </p>
      </div>
      
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {/* "All" option */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`px-4 sm:px-5 py-2.5 text-sm sm:text-base font-medium rounded-lg border-2 transition-all ${
            selectedCategory === null
              ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm'
              : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
          }`}
        >
          Everyone
        </button>

        {/* Category options */}
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => onSelectCategory(cat)}
            className={`px-4 sm:px-5 py-2.5 text-sm sm:text-base font-medium rounded-lg border-2 transition-all flex items-center gap-2 ${
              selectedCategory?._id === cat._id
                ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm'
                : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
            }`}
          >
            {cat.icon && (
              <PhaseOrEmojiIcon value={cat.icon} className="size-5 text-current" strokeWidth={2} />
            )}
            <span>{cat.title}</span>
          </button>
        ))}
      </div>

      {/* Selected category info */}
      {selectedCategory && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            {selectedCategory.icon && (
              <PhaseOrEmojiIcon value={selectedCategory.icon} className="size-8 text-blue-800" strokeWidth={2} />
            )}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-1">
                {selectedCategory.title}
              </h4>
              {selectedCategory.description && (
                <p className="text-xs sm:text-sm text-gray-600">
                  {selectedCategory.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserTypeSelector

