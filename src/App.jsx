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
import { fetchChecklistItems, fetchPhases, fetchGuideCategories, fetchRequirements } from './services/api'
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
  const [selectedRequirement, setSelectedRequirement] = useState(null)
  const [selectedGuideCategory, setSelectedGuideCategory] = useState(null)
  const [selectedCountry, setSelectedCountry] = useState(null)

  // Get selections from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const countryParam = params.get('country')
    const categoryParam = params.get('category')
    const requirementParam = params.get('requirement')
    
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
    
    if (requirementParam) {
      // Fetch requirement by ID and set it
      fetchRequirements(language, countryParam).then(reqs => {
        const req = reqs.find(r => r._id === requirementParam)
        if (req) {
          setSelectedRequirement(req)
        }
      })
    }
  }, [language])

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
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 ${isRTL ? 'lg:pr-72' : 'lg:pl-72'}`}>
        {/* Personalization Status Bar */}
        {(selectedCountry || selectedGuideCategory) && (
          <div className="mb-8">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Personalized Guide</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {selectedCountry && selectedCountry}
                      {selectedCountry && selectedGuideCategory && ' • '}
                      {selectedGuideCategory && selectedGuideCategory.title}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/${language}/wizard`)}
                  className="px-3 py-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                >
                  Change
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Sections */}
        <div className="space-y-8 sm:space-y-10 pb-12">
          {/* Timeline Section */}
          <section id="immigration-timeline" className="scroll-mt-20 sm:scroll-mt-24">
            {loading ? (
              <div className="text-center py-16">
                <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">{t('loading')}</p>
              </div>
            ) : steps.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-gray-600">{t('noChecklist')}</p>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Section Header */}
                <div className="bg-gray-50 px-6 sm:px-8 py-5 border-b border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                        <span className="text-xl">📅</span>
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                          {t('timeline')}
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">
                          {t('timelineDescription')}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Search Bar */}
                  {!loading && steps.length > 0 && (
                    <div>
                      <SearchBar items={steps} onItemClick={handleSearchItemClick} />
                    </div>
                  )}
                </div>

                {/* Timeline Content */}
                <div className="p-6 sm:p-8">
                  <Timeline 
                    steps={steps} 
                    phases={phases}
                    onToggle={toggleStepExpanded}
                  />
                </div>
              </div>
            )}
          </section>

          {/* Useful Apps Section */}
          <section id="useful-apps" className="scroll-mt-20 sm:scroll-mt-24">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 sm:px-8 py-5 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <span className="text-xl">📱</span>
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Useful Apps</h2>
                    <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">Essential apps for your move to the Netherlands</p>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <UsefulApps />
              </div>
            </div>
          </section>

          {/* Articles Section */}
          <section id="articles" className="scroll-mt-20 sm:scroll-mt-24">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 sm:px-8 py-5 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-xl">📚</span>
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Articles & Guides</h2>
                    <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">Helpful articles and resources for your journey</p>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <Articles guideCategoryId={selectedGuideCategory?._id || null} country={selectedCountry || country} />
              </div>
            </div>
          </section>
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
