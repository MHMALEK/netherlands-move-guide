import { useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import MetaTags from '../components/MetaTags'
import Navigation from '../components/Navigation'
import Sidebar from '../components/Sidebar'
import BackToTop from '../components/BackToTop'
import GuideCategorySelector from '../components/GuideCategorySelector'
import GuideSelector from '../components/GuideSelector'
import GuideTimeline from '../components/GuideTimeline'

function Guides() {
  const { isRTL } = useLocale()
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedGuide, setSelectedGuide] = useState(null)

  return (
    <div className="min-h-screen bg-gray-50">
      <MetaTags />
      <Navigation />
      <Sidebar />
      <BackToTop />
      <div className={`max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 ${isRTL ? 'lg:pr-72' : 'lg:pl-72'}`}>
        {/* Page Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Migration Guides
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Explore step-by-step guides organized by category. Each guide includes a timeline with phases, checklist items, and related blog posts and articles.
          </p>
        </div>

        {/* Guide Category Selector */}
        <GuideCategorySelector
          selectedCategory={selectedCategory}
          onSelectCategory={(category) => {
            setSelectedCategory(category)
            setSelectedGuide(null) // Reset guide when category changes
          }}
        />

        {/* Guide Selector */}
        {(selectedCategory || !selectedGuide) && (
          <GuideSelector
            selectedCategory={selectedCategory}
            selectedGuide={selectedGuide}
            onSelectGuide={setSelectedGuide}
          />
        )}

        {/* Guide Timeline */}
        {selectedGuide && (
          <div className="mt-8 sm:mt-12">
            <button
              onClick={() => setSelectedGuide(null)}
              className="mb-4 sm:mb-6 text-sm sm:text-base text-blue-600 hover:text-blue-800 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Guides
            </button>
            <GuideTimeline guide={selectedGuide} />
          </div>
        )}
      </div>
    </div>
  )
}

export default Guides

