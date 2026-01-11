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
        const apps = await fetchUsefulApps(language, country)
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
      <div className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl border border-white/20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50"></div>
        <div className="relative text-center py-16">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mb-4"></div>
          <p className="text-gray-600 font-medium">{t('loading')}</p>
        </div>
      </div>
    )
  }
  
  if (categoryEntries.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl border border-white/20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50"></div>
        <div className="relative p-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">{t('usefulApps')}</h2>
          <p className="text-gray-600 mb-8 text-lg">{t('usefulAppsSubtitle')}</p>
          <div className="text-center py-16 text-gray-500">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
              <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <p className="text-lg">{t('noAppsFound')}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl border border-white/20">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-sky-50/20 to-indigo-50/30 rounded-3xl"></div>
      
      <div className="relative">
        {/* Modern Header */}
        <div className="relative px-8 pt-10 pb-8 overflow-hidden rounded-t-3xl">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600 opacity-95"></div>
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-4xl font-extrabold text-white tracking-tight">{t('usefulApps')}</h2>
            </div>
            <p className="text-blue-100 text-lg font-medium ml-16">{t('usefulAppsSubtitle')}</p>
          </div>
        </div>

        <div className="relative">
          <div className="p-8">
            {/* Modern Search Bar */}
            <div className="mb-6">
              <div className="relative group">
                  <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none`}>
                    <svg className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchApps') || 'Search apps...'}
                    className={`block w-full ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-4 bg-white/60 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-400 font-medium shadow-sm hover:shadow-md`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className={`absolute inset-y-0 ${isRTL ? 'left-0 pl-4' : 'right-0 pr-4'} flex items-center hover:scale-110 transition-transform`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors">
                      <svg className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                  </button>
                )}
              </div>
            </div>

            {/* Category Navigation - Top Bar */}
            <div className="mb-8">
              <div className="sticky top-4 z-10 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-gray-200/60 shadow-lg p-4">
                <h3 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">
                  {t('categories') || 'Categories'}
                </h3>
                <div className="relative">
                  {/* Left Arrow */}
                  {showLeftArrow && (
                    <button
                      onClick={scrollLeft}
                        className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'right-0' : 'left-0'} z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border-2 border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-xl transition-all duration-200 group`}
                      aria-label="Scroll left"
                    >
                      <svg 
                        className={`w-5 h-5 text-gray-700 group-hover:text-blue-600 transition-colors ${isRTL ? 'rotate-180' : ''}`}
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                  )}

                  {/* Right Arrow */}
                  {showRightArrow && (
                    <button
                      onClick={scrollRight}
                        className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'left-0' : 'right-0'} z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border-2 border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-xl transition-all duration-200 group`}
                      aria-label="Scroll right"
                    >
                      <svg 
                        className={`w-5 h-5 text-gray-700 group-hover:text-blue-600 transition-colors ${isRTL ? 'rotate-180' : ''}`}
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}

                  {/* Scroll fade indicator - right side */}
                  {showRightArrow && (
                    <div className={`absolute top-0 bottom-0 w-16 pointer-events-none z-10 ${isRTL ? 'left-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent' : 'right-0 bg-gradient-to-l from-white/80 via-white/40 to-transparent'}`}></div>
                  )}
                  
                  {/* Scroll fade indicator - left side */}
                  {showLeftArrow && (
                    <div className={`absolute top-0 bottom-0 w-16 pointer-events-none z-10 ${isRTL ? 'right-0 bg-gradient-to-l from-white/80 via-white/40 to-transparent' : 'left-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent'}`}></div>
                  )}
                  
                  <div 
                    ref={scrollContainerRef}
                    className={`p-2 flex gap-3 overflow-x-auto pb-2 hide-scrollbar ${isRTL ? 'flex-row-reverse' : ''} ${showLeftArrow ? (isRTL ? 'pr-12' : 'pl-12') : ''} ${showRightArrow ? (isRTL ? 'pl-12' : 'pr-12') : ''}`}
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
                        className={`flex-shrink-0 px-5 py-3 rounded-xl transition-all duration-200 group ${
                          isSelected
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-105 ring-2 ring-blue-400/50'
                            : 'bg-white/60 text-gray-700 hover:bg-white/80 hover:shadow-md border-2 border-transparent hover:border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {category?.icon && (
                            <span className="text-lg">{category.icon}</span>
                          )}
                          <div className="text-left">
                            <div className="font-semibold text-sm whitespace-nowrap">
                              {category?.title || 'Uncategorized'}
                            </div>
                            <div className={`text-xs mt-0.5 ${isSelected ? 'text-blue-100' : 'text-gray-500'}`}>
                              {apps.length} {apps.length === 1 ? 'app' : 'apps'}
                            </div>
                          </div>
                          {isSelected && (
                            <div className="w-2 h-2 rounded-full bg-white ml-1"></div>
                          )}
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
                      <div className="mb-6">
                        <div className="flex items-center gap-4 mb-3">
                          {category?.icon && (
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-3xl shadow-lg">
                              {category.icon}
                            </div>
                          )}
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">{category?.title || 'Uncategorized'}</h3>
                            {category?.description && (
                              <p className="text-sm text-gray-600 leading-relaxed">{category.description}</p>
                            )}
                          </div>
                          <div className="ml-auto">
                            <span className="px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold">
                              {apps.length} {apps.length === 1 ? 'app' : 'apps'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Apps Grid */}
                      {apps.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                          <p>{t('noAppsFound')}</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                          {apps.map((app, index) => (
                            <a
                              key={app._id}
                              href={app.websiteLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200/60 rounded-3xl p-6 hover:shadow-2xl hover:border-blue-300/60 transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] overflow-hidden"
                              style={{ animationDelay: `${index * 50}ms` }}
                            >
                              {/* Gradient Overlay on Hover */}
                              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-indigo-50/0 group-hover:from-blue-50/50 group-hover:to-indigo-50/30 transition-all duration-500 rounded-3xl"></div>
                              
                              {/* Shine Effect */}
                              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                              </div>
                              
                              <div className={`relative flex ${isRTL ? 'flex-row-reverse' : ''} gap-5`}>
                                {/* App Icon - Only show if icon exists */}
                                {app.icon && (
                                  <div className="flex-shrink-0">
                                    <img
                                      src={urlFor(app.icon).width(80).height(80).url()}
                                      alt={app.title}
                                      className="w-20 h-20 rounded-2xl object-cover shadow-lg ring-2 ring-gray-100 group-hover:ring-blue-200 transition-all duration-300"
                                    />
                                  </div>
                                )}
                                
                                {/* App Info */}
                                <div className="flex-1 min-w-0">
                                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300 line-clamp-1">
                                    {app.title}
                                  </h3>
                                  
                                  {app.description && (
                                    <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                                      {app.description}
                                    </p>
                                  )}
                                  
                                  {/* Modern Tags */}
                                  {app.tags && app.tags.length > 0 && (
                                    <div className={`flex flex-wrap gap-2 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                      {app.tags.slice(0, 3).map((tag, tagIndex) => (
                                        <span
                                          key={tagIndex}
                                          className="px-3 py-1.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded-full border border-blue-200/50 shadow-sm"
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                      {app.tags.length > 3 && (
                                        <span className="px-3 py-1.5 text-xs font-semibold bg-gray-100 text-gray-600 rounded-full border border-gray-200">
                                          +{app.tags.length - 3}
                                        </span>
                                      )}
                                    </div>
                                  )}
                                  
                                  {/* Modern Visit Link */}
                                  <div className="flex items-center gap-2 mt-auto">
                                    <span className="text-blue-600 text-sm font-bold group-hover:text-blue-700 transition-colors">
                                      {t('visitWebsite')}
                                    </span>
                                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
                                      <svg 
                                        className={`w-3.5 h-3.5 text-blue-600 transform ${isRTL ? '-rotate-90' : 'rotate-90'} group-hover:scale-110 transition-transform`}
                                        fill="none" 
                                        stroke="currentColor" 
                                        viewBox="0 0 24 24"
                                      >
                                        <path 
                                          strokeLinecap="round" 
                                          strokeLinejoin="round" 
                                          strokeWidth={2.5} 
                                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                                        />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              
                              {/* Bottom Accent Line */}
                              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-3xl"></div>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

            {/* Modern Results Count */}
            {searchQuery && categoryEntries.length > 0 && (
              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-50/80 backdrop-blur-sm border border-blue-100 text-sm font-semibold text-blue-700 shadow-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>
                    {t('showingResults') || 'Showing'} <strong>{categoryEntries.reduce((sum, [, data]) => sum + data.apps.length, 0)}</strong> {t('results') || 'results'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UsefulApps
