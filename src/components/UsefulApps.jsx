import { useState, useEffect, useMemo, useRef } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { fetchUsefulApps } from '../services/api'
import { urlFor } from '../services/api'

function UsefulApps() {
  const { language, country, isRTL } = useLocale()
  const t = useTranslations(language)
  const [appsByCategory, setAppsByCategory] = useState({})
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategoryId, setSelectedCategoryId] = useState(null)
  const categoryRefs = useRef({})
  const scrollContainerRef = useRef(null)
  const [showRightArrow, setShowRightArrow] = useState(false)
  const [showLeftArrow, setShowLeftArrow] = useState(false)

  useEffect(() => {
    const loadApps = async () => {
      try {
        setLoading(true)
        // Don't filter by country - show all apps to everyone
        const apps = await fetchUsefulApps(language, null)
        setAppsByCategory(apps)
        
        // Set first category as selected by default
        const categoryIds = Object.keys(apps)
        if (categoryIds.length > 0) {
          setSelectedCategoryId(categoryIds[0])
        }
      } catch (error) {
        console.error('Error loading useful apps:', error)
        setAppsByCategory({})
      } finally {
        setLoading(false)
      }
    }
    
    loadApps()
  }, [language, country])

  // Scroll to category
  const scrollToCategory = (categoryId) => {
    const element = categoryRefs.current[categoryId]
    if (element) {
      const headerOffset = 200 // Increased offset to account for sticky header
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  // Filter apps based on selected category and search query
  const filteredCategories = useMemo(() => {
    let categoriesToShow = appsByCategory
    
    // If a category is selected, show only that category
    if (selectedCategoryId && appsByCategory[selectedCategoryId]) {
      categoriesToShow = {
        [selectedCategoryId]: appsByCategory[selectedCategoryId]
      }
    }
    
    // Apply search filter
    if (!searchQuery.trim()) {
      return categoriesToShow
    }
    
    const query = searchQuery.toLowerCase()
    const filtered = {}
    
    Object.entries(categoriesToShow).forEach(([categoryId, categoryData]) => {
      const filteredApps = categoryData.apps.filter(app => 
        app.title?.toLowerCase().includes(query) ||
        app.description?.toLowerCase().includes(query) ||
        app.tags?.some(tag => tag.toLowerCase().includes(query)) ||
        categoryData.category?.title?.toLowerCase().includes(query)
      )
      
      if (filteredApps.length > 0) {
        filtered[categoryId] = {
          ...categoryData,
          apps: filteredApps
        }
      }
    })
    
    return filtered
  }, [appsByCategory, searchQuery, selectedCategoryId])

  const categoryEntries = Object.entries(filteredCategories)
  
  // Get all categories for the navigation (not filtered)
  const allCategoryEntries = Object.entries(appsByCategory)

  // Check scroll position for arrow indicators
  useEffect(() => {
    const checkScroll = () => {
      const container = scrollContainerRef.current
      if (!container) return

      const { scrollLeft, scrollWidth, clientWidth } = container
      
      if (isRTL) {
        // For RTL, scrollLeft works differently
        setShowLeftArrow(scrollLeft > 0)
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1)
      } else {
        // For LTR
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1)
        setShowLeftArrow(scrollLeft > 0)
      }
    }

    const container = scrollContainerRef.current
    if (container) {
      checkScroll()
      container.addEventListener('scroll', checkScroll)
      window.addEventListener('resize', checkScroll)
      
      return () => {
        container.removeEventListener('scroll', checkScroll)
        window.removeEventListener('resize', checkScroll)
      }
    }
  }, [allCategoryEntries.length, isRTL])

  // Scroll functions
  const scrollLeft = () => {
    const container = scrollContainerRef.current
    if (container) {
      const scrollAmount = isRTL ? 300 : -300
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    const container = scrollContainerRef.current
    if (container) {
      const scrollAmount = isRTL ? -300 : 300
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  if (loading) {
    return (
      <div className="text-center py-16">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-gray-900 mb-4"></div>
        <p className="text-gray-600">{t('loading')}</p>
      </div>
    )
  }
  
  if (categoryEntries.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('usefulApps')}</h2>
        <p className="text-sm text-gray-600 mb-8">{t('usefulAppsSubtitle')}</p>
        <div className="text-center py-16 text-gray-500">
          <p>{t('noAppsFound')}</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header Section */}
      <div className="mb-8 pb-6 border-b border-gray-200">
        <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            {t('usefulApps')}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-2">
            {t('usefulAppsSubtitle')}
          </p>
          <p className="text-xs sm:text-sm text-gray-500 italic">
            Available to everyone - no personalization needed
          </p>
        </div>
      </div>
      
      <div>
            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative">
                  <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none`}>
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchApps') || 'Search apps...'}
                    className={`block w-full ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-3.5 bg-white border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 text-sm transition-all hover:border-gray-300`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className={`absolute inset-y-0 ${isRTL ? 'left-0 pl-4' : 'right-0 pr-4'} flex items-center text-gray-400 hover:text-gray-600 transition-colors`}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Category Navigation */}
            <div className="mb-8">
              <div className="sticky top-4 z-10 bg-white border border-gray-200 rounded-lg shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">
                  {t('categories') || 'Categories'}
                </h3>
                <div className="relative">
                  {/* Left Arrow */}
                  {showLeftArrow && (
                    <button
                      onClick={scrollLeft}
                        className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'right-0' : 'left-0'} z-20 w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors`}
                      aria-label="Scroll left"
                    >
                      <svg 
                        className={`w-4 h-4 text-gray-700 ${isRTL ? 'rotate-180' : ''}`}
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                  )}

                  {/* Right Arrow */}
                  {showRightArrow && (
                    <button
                      onClick={scrollRight}
                        className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'left-0' : 'right-0'} z-20 w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors`}
                      aria-label="Scroll right"
                    >
                      <svg 
                        className={`w-4 h-4 text-gray-700 ${isRTL ? 'rotate-180' : ''}`}
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                  
                  <div 
                    ref={scrollContainerRef}
                    className={`p-2 flex gap-3 overflow-x-auto pb-2 hide-scrollbar ${isRTL ? 'flex-row-reverse' : ''} ${showLeftArrow ? (isRTL ? 'pr-10' : 'pl-10') : ''} ${showRightArrow ? (isRTL ? 'pl-10' : 'pr-10') : ''}`}
                  >
                    {allCategoryEntries.map(([categoryId, categoryData]) => {
                    const { category, apps } = categoryData
                    const isSelected = selectedCategoryId === categoryId
                    
                    return (
                      <button
                        key={categoryId}
                        onClick={() => {
                          setSelectedCategoryId(categoryId)
                          setSearchQuery('')
                          scrollToCategory(categoryId)
                        }}
                        className={`flex-shrink-0 px-5 py-3 rounded-xl border-2 transition-all duration-200 ${
                          isSelected
                            ? 'bg-gray-900 text-white border-gray-900 shadow-md hover:bg-gray-800'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:shadow-md shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {category?.icon && (
                            <span className="text-xl">{category.icon}</span>
                          )}
                          <div>
                            <div className="font-semibold text-sm whitespace-nowrap">
                              {category?.title || 'Uncategorized'}
                            </div>
                            <div className={`text-xs mt-1 font-medium ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                              {apps.length} {apps.length === 1 ? 'app' : 'apps'}
                            </div>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                  </div>
                </div>
              </div>
            </div>

              {/* All Categories View */}
              <div className="space-y-12">
                {categoryEntries.map(([categoryId, categoryData], index) => {
                  const { category, apps } = categoryData
                  
                  return (
                    <div 
                      key={categoryId} 
                      ref={(el) => (categoryRefs.current[categoryId] = el)}
                      className={`relative scroll-mt-32 ${index === 0 ? 'pt-4' : ''}`}
                    >
                      {/* Category Header */}
                      <div className="mb-8 pb-6 border-b-2 border-gray-200">
                        <div className="flex items-start gap-4">
                          {category?.icon && (
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-200 flex items-center justify-center text-2xl shadow-sm">
                              {category.icon}
                            </div>
                          )}
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{category?.title || 'Uncategorized'}</h3>
                            {category?.description && (
                              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{category.description}</p>
                            )}
                          </div>
                          <span className="flex-shrink-0 text-sm font-semibold text-gray-700 px-4 py-2 bg-gray-100 rounded-lg border border-gray-200 shadow-sm">
                            {apps.length} {apps.length === 1 ? 'app' : 'apps'}
                          </span>
                        </div>
                      </div>

                      {/* Apps Grid */}
                      {apps.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                          <p>{t('noAppsFound')}</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                          {apps.map((app) => (
                            <a
                              key={app._id}
                              href={app.websiteLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 flex flex-col"
                            >
                              <div className={`flex ${isRTL ? 'flex-row-reverse' : ''} gap-4 mb-4`}>
                                {/* App Icon */}
                                {app.icon ? (
                                  <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-200 shadow-sm group-hover:shadow-md transition-shadow">
                                      <img
                                        src={urlFor(app.icon).width(80).height(80).url()}
                                        alt={app.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                      />
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-200 flex items-center justify-center">
                                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                    </svg>
                                  </div>
                                )}
                                
                                {/* App Info */}
                                <div className="flex-1 min-w-0">
                                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-gray-700 transition-colors">
                                    {app.title}
                                  </h3>
                                  
                                  {app.description && (
                                    <p className="text-sm text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                                      {app.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                              
                              {/* Tags */}
                              {app.tags && app.tags.length > 0 && (
                                <div className={`flex flex-wrap gap-2 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  {app.tags.slice(0, 3).map((tag, tagIndex) => (
                                    <span
                                      key={tagIndex}
                                      className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-md border border-gray-200 hover:bg-gray-200 transition-colors"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                  {app.tags.length > 3 && (
                                    <span className="px-2.5 py-1 text-xs font-medium bg-gray-50 text-gray-600 rounded-md border border-gray-200">
                                      +{app.tags.length - 3}
                                    </span>
                                  )}
                                </div>
                              )}
                              
                              {/* Visit Link */}
                              <div className={`mt-auto flex items-center gap-2 text-sm font-semibold text-gray-900 group-hover:text-gray-700 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <span>{t('visitWebsite')}</span>
                                <svg 
                                  className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''}`}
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
                              </div>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

            {/* Results Count */}
            {searchQuery && categoryEntries.length > 0 && (
              <div className="mt-10 text-center">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 shadow-sm">
                  <span>
                    {t('showingResults') || 'Showing'} <strong>{categoryEntries.reduce((sum, [, data]) => sum + data.apps.length, 0)}</strong> {t('results') || 'results'}
                  </span>
                </div>
              </div>
            )}
      </div>
    </div>
  )
}

export default UsefulApps
