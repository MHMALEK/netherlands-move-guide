import { useState, useEffect } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { fetchUsefulApps } from '../services/api'
import { urlFor } from '../services/api'

function UsefulApps() {
  const { language, country, isRTL } = useLocale()
  const t = useTranslations(language)
  const [appsByCategory, setAppsByCategory] = useState({})
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState(null)

  useEffect(() => {
    const loadApps = async () => {
      try {
        setLoading(true)
        const apps = await fetchUsefulApps(language, country)
        setAppsByCategory(apps)
        
        // Set first category as active
        const categoryIds = Object.keys(apps)
        if (categoryIds.length > 0) {
          setActiveCategory(categoryIds[0])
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

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center py-8 text-gray-500">
          <p>{t('loading')}</p>
        </div>
      </div>
    )
  }

  const categoryEntries = Object.entries(appsByCategory)
  
  if (categoryEntries.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('usefulApps')}</h2>
        <p className="text-gray-600 mb-6">{t('usefulAppsSubtitle')}</p>
        <div className="text-center py-8 text-gray-500">
          <p>{t('noAppsFound')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('usefulApps')}</h2>
      <p className="text-gray-600 mb-6">{t('usefulAppsSubtitle')}</p>
      
      {/* Category Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <div className={`flex flex-wrap gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {categoryEntries.map(([categoryId, { category }]) => (
            <button
              key={categoryId}
              onClick={() => setActiveCategory(categoryId)}
              className={`px-4 py-2 rounded-t-lg font-medium transition-colors ${
                activeCategory === categoryId
                  ? 'bg-blue-600 text-white border-b-2 border-blue-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category?.icon && <span className="mr-2">{category.icon}</span>}
              {category?.title || 'Uncategorized'}
              <span className={`${isRTL ? 'mr-2' : 'ml-2'} text-sm opacity-75`}>
                ({appsByCategory[categoryId].apps.length})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Apps Grid */}
      {activeCategory && appsByCategory[activeCategory] && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {appsByCategory[activeCategory].apps.map((app) => (
            <a
              key={app._id}
              href={app.websiteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all hover:border-blue-500"
            >
              <div className={`flex items-start ${isRTL ? 'flex-row-reverse' : ''} gap-4`}>
                {/* App Icon */}
                {app.icon && (
                  <div className="flex-shrink-0">
                    <img
                      src={urlFor(app.icon).width(64).height(64).url()}
                      alt={app.title}
                      className="w-16 h-16 rounded-lg object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                  </div>
                )}
                
                {/* App Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {app.title}
                  </h3>
                  
                  {app.description && (
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {app.description}
                    </p>
                  )}
                  
                  {/* Tags */}
                  {app.tags && app.tags.length > 0 && (
                    <div className={`flex flex-wrap gap-1 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      {app.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {/* Visit Link */}
                  <div className="flex items-center text-blue-600 text-sm font-medium mt-2">
                    <span>{t('visitWebsite')}</span>
                    <svg 
                      className={`w-4 h-4 ${isRTL ? 'mr-1' : 'ml-1'}`}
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
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export default UsefulApps

