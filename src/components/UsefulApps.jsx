import { useState, useEffect, useMemo, useRef } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { fetchUsefulApps } from '../services/api'
import { urlFor } from '../services/api'
import { PhaseOrEmojiIcon, Smartphone } from './icons'

function UsefulApps() {
  const { language, country, isRTL } = useLocale()
  const t = useTranslations(language)
  const [appsByCategory, setAppsByCategory] = useState({})
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategoryId, setSelectedCategoryId] = useState(null)
  const categoryRefs = useRef({})
  const categoriesSectionRef = useRef(null)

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

  // Scroll to category apps section quickly
  const scrollToCategory = (categoryId) => {
    const element = categoryRefs.current[categoryId]
    if (element) {
      const headerOffset = 120 // Offset to account for header and sticky button
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      })
    }
  }

  // Scroll back to categories section quickly
  const scrollToCategories = () => {
    if (categoriesSectionRef.current) {
      const headerOffset = 100
      const elementPosition = categoriesSectionRef.current.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      })
    }
  }

  // Handle category selection with immediate scroll
  const handleCategorySelect = (categoryId) => {
    setSelectedCategoryId(categoryId)
    setSearchQuery('')
    // Use requestAnimationFrame to ensure DOM update before scrolling
    requestAnimationFrame(() => {
      setTimeout(() => {
        scrollToCategory(categoryId)
      }, 50)
    })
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
    
    const query = searchQuery.toLowerCase().trim()
    const filtered = {}
    
    Object.entries(categoriesToShow).forEach(([categoryId, categoryData]) => {
      let filteredApps = categoryData.apps
      
      // Apply search filter
      if (query) {
        filteredApps = filteredApps.filter(app => 
          app.title?.toLowerCase().includes(query) ||
          app.description?.toLowerCase().includes(query) ||
          app.tags?.some(tag => tag.toLowerCase().includes(query)) ||
          categoryData.category?.title?.toLowerCase().includes(query)
        )
      }
      
      // Sort apps by order (default)
      filteredApps = [...filteredApps].sort((a, b) => (a.order || 0) - (b.order || 0))
      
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

  if (loading) {
    return (
      <div>
        <div className="mb-8 pb-6 border-b border-gray-200">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              {t('usefulApps')}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {t('usefulAppsSubtitle')}
            </p>
          </div>
        </div>
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-gray-900 mb-4"></div>
          <p className="text-gray-600">{t('loading')}</p>
        </div>
      </div>
    )
  }
  
  if (categoryEntries.length === 0 && !loading) {
    return (
      <div>
        <div className="mb-8 pb-6 border-b border-gray-200">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              {t('usefulApps')}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {t('usefulAppsSubtitle')}
            </p>
          </div>
        </div>
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('noAppsFound')}</h3>
          <p className="text-gray-500 mb-6">
            {searchQuery 
              ? t('noResults') || 'No results found'
              : t('noAppsFound')
            }
          </p>
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedCategoryId(null)
              }}
              className="px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              {t('clearFilters') || 'Clear filters'}
            </button>
          )}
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
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            {t('usefulAppsSubtitle')}
          </p>
        </div>
      </div>
      
      <div>
            {/* Search and Filters Bar */}
            <div className="mb-8 space-y-4">
              {/* Search Bar */}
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

            {/* Category Navigation - Grid Layout */}
            <div ref={categoriesSectionRef} className="mb-10 scroll-mt-24">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    {t('categories') || 'Categories'}
                  </h3>
                  {selectedCategoryId && (
                    <button
                      onClick={() => {
                        setSelectedCategoryId(null)
                        setSearchQuery('')
                      }}
                      className="text-sm font-medium text-gray-600 hover:text-gray-900 underline transition-colors"
                    >
                      {t('showAllCategories') || 'Show All'}
                    </button>
                  )}
                </div>
                <p className="text-sm text-gray-600">
                  {t('selectCategoryToFilter') || 'Select a category to filter apps, or view all'}
                </p>
              </div>

              {/* Categories Grid - All visible in one view */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {/* All Categories Card */}
                <button
                  onClick={() => {
                    setSelectedCategoryId(null)
                    setSearchQuery('')
                    // Scroll to categories if we're scrolled down
                    if (window.scrollY > 300) {
                      scrollToCategories()
                    }
                  }}
                  className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 text-left ${isRTL ? 'text-right' : 'text-left'} ${
                    !selectedCategoryId
                      ? 'bg-gradient-to-br from-gray-900 to-gray-800 text-white border-gray-900 shadow-xl transform scale-105'
                      : 'bg-white text-gray-900 border-gray-200 hover:border-gray-400 hover:shadow-lg hover:scale-105 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                      !selectedCategoryId 
                        ? 'bg-white/20 backdrop-blur-sm' 
                        : 'bg-gradient-to-br from-gray-100 to-gray-200'
                    }`}>
                      <Smartphone
                        className={`size-8 ${!selectedCategoryId ? 'text-white' : 'text-gray-700'}`}
                        strokeWidth={2}
                        aria-hidden
                      />
                    </div>
                    {!selectedCategoryId && (
                      <div className="absolute top-4 right-4">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <h4 className={`text-lg font-bold mb-2 ${!selectedCategoryId ? 'text-white' : 'text-gray-900'}`}>
                    {t('allCategories') || 'All Categories'}
                  </h4>
                  <p className={`text-sm mb-3 ${!selectedCategoryId ? 'text-gray-200' : 'text-gray-600'}`}>
                    {t('viewAllApps') || 'View all apps across all categories'}
                  </p>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-semibold text-sm ${
                    !selectedCategoryId 
                      ? 'bg-white/20 text-white' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    <span>{allCategoryEntries.reduce((sum, [, data]) => sum + data.apps.length, 0)}</span>
                    <span>{t('apps') || 'apps'}</span>
                  </div>
                </button>

                {/* Individual Category Cards */}
                {allCategoryEntries.map(([categoryId, categoryData]) => {
                  const { category, apps } = categoryData
                  const isSelected = selectedCategoryId === categoryId
                  
                  return (
                    <button
                      key={categoryId}
                      onClick={() => handleCategorySelect(categoryId)}
                      className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 text-left ${isRTL ? 'text-right' : 'text-left'} ${
                        isSelected
                          ? 'bg-gradient-to-br from-gray-900 to-gray-800 text-white border-gray-900 shadow-xl transform scale-105'
                          : 'bg-white text-gray-900 border-gray-200 hover:border-gray-400 hover:shadow-lg hover:scale-105 shadow-sm'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                          isSelected 
                            ? 'bg-white/20 backdrop-blur-sm' 
                            : 'bg-gradient-to-br from-gray-100 to-gray-200'
                        }`}>
                          <PhaseOrEmojiIcon
                            value={category?.icon || '📦'}
                            className={`size-8 ${isSelected ? 'text-white' : 'text-gray-700'}`}
                            strokeWidth={2}
                          />
                        </div>
                        {isSelected && (
                          <div className="absolute top-4 right-4">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <h4 className={`text-lg font-bold mb-2 line-clamp-1 ${isSelected ? 'text-white' : 'text-gray-900'}`}>
                        {category?.title || 'Uncategorized'}
                      </h4>
                      {category?.description && (
                        <p className={`text-sm mb-3 line-clamp-2 ${isSelected ? 'text-gray-200' : 'text-gray-600'}`}>
                          {category.description}
                        </p>
                      )}
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-semibold text-sm ${
                        isSelected 
                          ? 'bg-white/20 text-white' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        <span>{apps.length}</span>
                        <span>{apps.length === 1 ? (t('app') || 'app') : (t('apps') || 'apps')}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

              {/* Back to Categories Button - Sticky */}
              {selectedCategoryId && (
                <div className="sticky top-4 z-20 mb-6 animate-fadeIn">
                  <button
                    onClick={() => {
                      setSelectedCategoryId(null)
                      setSearchQuery('')
                      scrollToCategories()
                    }}
                    className={`w-full ${isRTL ? 'text-right' : 'text-left'} flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group`}
                  >
                    <svg 
                      className={`w-5 h-5 transition-transform ${isRTL ? 'rotate-180' : ''} group-hover:-translate-x-1 ${isRTL ? 'group-hover:translate-x-1' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="font-semibold text-base">
                      {t('backToCategories') || 'Back to Categories'}
                    </span>
                    <span className={`ml-auto text-sm opacity-80 ${isRTL ? 'mr-auto ml-0' : ''}`}>
                      {t('viewAllCategories') || 'View all categories'}
                    </span>
                  </button>
                </div>
              )}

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
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-200 flex items-center justify-center text-gray-900 shadow-sm [&_svg]:size-6">
                              <PhaseOrEmojiIcon value={category.icon} className="size-6 shrink-0" strokeWidth={2} />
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
                              className="group bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-gray-400 transition-all duration-300 flex flex-col transform hover:-translate-y-1"
                            >
                              <div className={`flex ${isRTL ? 'flex-row-reverse' : ''} gap-4 mb-4`}>
                                {/* App Icon */}
                                {app.icon ? (
                                  <div className="flex-shrink-0">
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200 shadow-md group-hover:shadow-lg transition-all group-hover:scale-105">
                                      <img
                                        src={urlFor(app.icon).width(100).height(100).url()}
                                        alt={app.title}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                      />
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200 flex items-center justify-center shadow-md">
                                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                  {app.tags.slice(0, 4).map((tag, tagIndex) => (
                                    <span
                                      key={tagIndex}
                                      className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-lg border border-gray-200 hover:bg-gray-200 transition-colors cursor-default"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                  {app.tags.length > 4 && (
                                    <span className="px-3 py-1.5 text-xs font-medium bg-gray-50 text-gray-600 rounded-lg border border-gray-200">
                                      +{app.tags.length - 4}
                                    </span>
                                  )}
                                </div>
                              )}
                              
                              {/* Visit Link */}
                              <div className={`mt-auto pt-4 border-t border-gray-100 flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <div className={`flex items-center gap-2 text-sm font-semibold text-gray-900 group-hover:text-gray-700 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}>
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
