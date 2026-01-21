import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Timeline from './components/Timeline'
import TimelineHorizontal from './components/TimelineHorizontal'
import ImportantTopics from './components/ImportantTopics'
import UsefulApps from './components/UsefulApps'
import Articles from './components/Articles'
import PostDetail from './pages/PostDetail'
import Guides from './pages/Guides'
import Wizard from './pages/Wizard'
import MetaTags from './components/MetaTags'
import Navigation from './components/Navigation'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import BackToTop from './components/BackToTop'
import LoadingSkeleton from './components/LoadingSkeleton'
import ErrorBoundary from './components/ErrorBoundary'
import SearchBar from './components/SearchBar'
import ShareButton from './components/ShareButton'
import ExportButton from './components/ExportButton'
import StructuredData from './components/StructuredData'
import PersonalizationWizard from './components/PersonalizationWizard'
import { fetchChecklistItems, fetchPhases, fetchGuideCategories } from './services/api'
import { useLocale } from './contexts/LocaleContext'
import { useTranslations } from './utils/translations'
import { LocaleProvider } from './contexts/LocaleContext'
import { initAnalytics } from './utils/analytics'
import './App.css'

// Initialize analytics
initAnalytics()

function HomePage() {
  const { language, country, isRTL } = useLocale()
  const t = useTranslations(language)
  const navigate = useNavigate()
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)
  const [phases, setPhases] = useState({ byId: {}, order: [] })
  const [selectedRequirement] = useState(null)
  const [selectedGuideCategory, setSelectedGuideCategory] = useState(null)
  const [selectedCountry, setSelectedCountry] = useState(null)

  // Get selections from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const countryParam = params.get('country')
    const categoryParam = params.get('category')
    
    if (countryParam) {
      setSelectedCountry(countryParam)
    }
    
    if (categoryParam) {
      // Fetch category by ID and set it
      fetchGuideCategories(language, countryParam).then(cats => {
        const cat = cats.find(c => c._id === categoryParam)
        if (cat) {
          setSelectedGuideCategory(cat)
        }
      })
    }
  }, [language, selectedCountry])

  // Load phases and checklist items
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        
        const requirementId = selectedRequirement?._id || null
        
        // Get guideCategory ID if selected
        const guideCategoryId = selectedGuideCategory?._id || null
        
        // Use selected country or fallback to locale country
        const countryCode = selectedCountry || country
        
        // Fetch phases and checklist items in parallel
        const [phasesData, items] = await Promise.all([
          fetchPhases(language, countryCode, requirementId, guideCategoryId),
          fetchChecklistItems(language, countryCode, requirementId, guideCategoryId)
        ])
        
        setPhases(phasesData)
        
        // Transform checklist items to steps format using phase order from API
        const phaseOrder = phasesData.order || []
        const transformedSteps = []
        
        phaseOrder.forEach(phaseId => {
          const phaseItems = items[phaseId] || []
          phaseItems.forEach(item => {
            transformedSteps.push({
              id: item._id,
              title: item.title,
              mainImage: item.mainImage,
              color: item.color || 'blue',
              summary: item.summary,
              phase: item.phase,
              deadline: item.deadline,
              warning: item.warning,
              tip: item.tip,
              description: item.description || item.content, // Use description, fallback to content for backward compatibility
              content: item.content,
              moreInfoLink: item.moreInfoLink,
              links: item.sources || [],
              expanded: false,
              order: item.order || 0
            })
          })
        })
        
        // Sort by phase and order
        transformedSteps.sort((a, b) => {
          const phaseOrderA = phaseOrder.indexOf(a.phase)
          const phaseOrderB = phaseOrder.indexOf(b.phase)
          if (phaseOrderA !== phaseOrderB) {
            return phaseOrderA - phaseOrderB
          }
          return (a.order || 0) - (b.order || 0)
        })
        
        setSteps(transformedSteps)
      } catch (error) {
        console.error('Error loading data:', error)
        setSteps([])
        // You could add error state here for better UX
        // setError(t('errorLoadingData'))
      } finally {
        setLoading(false)
      }
    }
    
    loadData()
  }, [language, country, selectedRequirement, selectedGuideCategory, selectedCountry])

  const toggleStepExpanded = (id) => {
    setSteps(steps.map(step => 
      step.id === id ? { ...step, expanded: !step.expanded } : step
    ))
  }

  const handleSearchItemClick = (item) => {
    // Find the item in steps and expand it, then scroll to it
    const step = steps.find(s => s.id === item.id)
    if (step) {
      toggleStepExpanded(item.id)
      setTimeout(() => {
        const element = document.getElementById(`step-${item.id}`)
        if (element) {
          const offset = 120
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - offset
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
        }
      }, 100)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MetaTags />
        <Navigation />
        <div className={`max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 lg:py-10 ${isRTL ? 'lg:pr-72' : 'lg:pl-72'}`}>
          <LoadingSkeleton />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MetaTags />
      <StructuredData steps={steps} phases={phases} />
      <Navigation />
      <Sidebar />
      <BackToTop />
      <div className={`max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 ${isRTL ? 'lg:pr-72' : 'lg:pl-72'}`}>
        {/* Hero Section */}
        <Hero />

        {/* Unified Timeline Section Container */}
        <div className=" overflow-hidden mb-8 sm:mb-12 md:mb-16">
            {/* Personalization Wizard - Compact view for changing selections */}
            {selectedCountry || selectedGuideCategory ? (
              <div className="border-b border-gray-200 px-6 sm:px-8 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                      <span className="text-xl">✓</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Personalization Active</h3>
                      <p className="text-xs text-gray-600">
                        {selectedCountry && `Country: ${selectedCountry}`}
                        {selectedCountry && selectedGuideCategory && ' • '}
                        {selectedGuideCategory && `Type: ${selectedGuideCategory.title}`}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/${language}/wizard`)}
                    className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    Change
                  </button>
                </div>
              </div>
            ) : (
              <div className="border-b border-gray-200 px-6 sm:px-8 py-4 text-center">
                <button
                  onClick={() => navigate(`/${language}/wizard`)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  Personalize Your Guide
                </button>
              </div>
            )}

          {/* Search Bar */}
          {!loading && steps.length > 0 && (
            <div className="px-6 sm:px-8 py-4 sm:py-6 border-b border-gray-200 bg-gray-50">
              <SearchBar items={steps} onItemClick={handleSearchItemClick} />
            </div>
          )}

          {/* Timeline Content */}
          <div id="immigration-timeline" className="scroll-mt-20 sm:scroll-mt-24">
            {loading ? (
              <div className="text-center py-12 text-gray-500">
                <p>{t('loading')}</p>
              </div>
            ) : steps.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p>{t('noChecklist')}</p>
              </div>
            ) : (
              <div>
                {/* Section Header */}
                <div className="text-center px-6 sm:px-8 pt-8 sm:pt-10 pb-6 sm:pb-8">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-2xl">📅</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                      {t('timeline')}
                    </h2>
                  </div>
                  <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                    {t('timelineDescription')}
                  </p>
                </div>

                {/* Timeline */}
                <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                  <p className="text-sm text-gray-600 mb-6 text-center">Comprehensive step-by-step guide</p>
                  <Timeline 
                    steps={steps} 
                    phases={phases}
                    onToggle={toggleStepExpanded}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Important Topics Section
        <div className="mt-12">
          <ImportantTopics />
        </div> */}

        {/* Useful Apps Section */}
        <div id="useful-apps" className="mt-12 sm:mt-16 scroll-mt-20 sm:scroll-mt-24">
          <div className="flex items-center justify-between mb-4">
          </div>
          <UsefulApps />
        </div>

            {/* Articles Section */}
            <div id="articles" className="scroll-mt-20 sm:scroll-mt-24">
              <Articles guideCategoryId={selectedGuideCategory?._id || null} country={selectedCountry || country} />
            </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Redirect root to global wizard by default */}
        <Route path="/" element={<Navigate to="/global/wizard" replace />} />
        {/* Locale-based routes - wrap with LocaleProvider to access route params */}
        <Route path="/:locale/wizard" element={
          <LocaleProvider>
            <Wizard />
          </LocaleProvider>
        } />
        <Route path="/:locale" element={
          <LocaleProvider>
            <HomePage />
          </LocaleProvider>
        } />
        <Route path="/:locale/post/:slug" element={
          <LocaleProvider>
            <PostDetail />
          </LocaleProvider>
        } />
        <Route path="/:locale/guides" element={
          <LocaleProvider>
            <Guides />
          </LocaleProvider>
        } />
      </Routes>
    </ErrorBoundary>
  )
}

export default App
