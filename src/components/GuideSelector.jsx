import { useState, useEffect } from 'react'
import { fetchGuidesByCategory, fetchAllGuides } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { urlFor } from '../services/api'

function GuideSelector({ selectedCategory, selectedGuide, onSelectGuide }) {
  const { language, country } = useLocale()
  const [guides, setGuides] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadGuides = async () => {
      try {
        setLoading(true)
        let data
        if (selectedCategory) {
          data = await fetchGuidesByCategory(selectedCategory.slug.current, language, country)
        } else {
          data = await fetchAllGuides(language, country)
        }
        setGuides(data)
      } catch (error) {
        console.error('Error loading guides:', error)
        setGuides([])
      } finally {
        setLoading(false)
      }
    }
    loadGuides()
  }, [selectedCategory, language, country])

  if (loading) {
    return (
      <div className="mb-6 sm:mb-8">
        <div className="text-sm text-gray-500">Loading guides...</div>
      </div>
    )
  }

  if (guides.length === 0) {
    return (
      <div className="mb-6 sm:mb-8">
        <div className="text-sm text-gray-500">No guides found for this category.</div>
      </div>
    )
  }

  return (
    <div className="mb-6 sm:mb-8">
      <div className="mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
          Select Guide:
        </h3>
        <p className="text-xs sm:text-sm text-gray-600">
          Choose a guide to view its timeline
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {guides.map((guide) => (
          <button
            key={guide._id}
            onClick={() => onSelectGuide(guide)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedGuide?._id === guide._id
                ? 'bg-blue-50 border-blue-500 shadow-sm'
                : 'bg-white border-gray-300 hover:border-gray-400 hover:bg-gray-50'
            }`}
          >
            {guide.featuredImage && (
              <div className="w-full h-32 sm:h-40 mb-3 rounded overflow-hidden">
                <img
                  src={urlFor(guide.featuredImage).width(400).height(300).url()}
                  alt={guide.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <h4 className={`text-sm sm:text-base font-semibold mb-1 ${
              selectedGuide?._id === guide._id ? 'text-blue-900' : 'text-gray-900'
            }`}>
              {guide.title}
            </h4>
            {guide.description && (
              <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">
                {guide.description}
              </p>
            )}
            <div className="mt-2 flex flex-wrap gap-1.5">
              {guide.posts && guide.posts.length > 0 && (
                <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                  {guide.posts.length} {guide.posts.length === 1 ? 'post' : 'posts'}
                </span>
              )}
              {guide.articles && guide.articles.length > 0 && (
                <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                  {guide.articles.length} {guide.articles.length === 1 ? 'article' : 'articles'}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default GuideSelector

