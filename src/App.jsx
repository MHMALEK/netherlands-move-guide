import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Timeline from './components/Timeline'
import TimelineHorizontal from './components/TimelineHorizontal'
import ImportantTopics from './components/ImportantTopics'
import UsefulApps from './components/UsefulApps'
import Articles from './components/Articles'
import PostDetail from './pages/PostDetail'
import Guides from './pages/Guides'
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
import RequirementsSelector from './components/RequirementsSelector'
import UserTypeSelector from './components/UserTypeSelector'
import { fetchChecklistItems, fetchPhases, fetchRequirements } from './services/api'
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
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)
  const [phases, setPhases] = useState({ byId: {}, order: [] })
  const [selectedRequirement, setSelectedRequirement] = useState(null)
  const [requirements, setRequirements] = useState([])
  const [selectedGuideCategory, setSelectedGuideCategory] = useState(null)

  // Load requirements and set default
  useEffect(() => {
    const loadRequirements = async () => {
      try {
        const reqs = await fetchRequirements(language, country)
        setRequirements(reqs)
        
        // Set default requirement if available
        const defaultReq = reqs.find(r => r.isDefault)
        if (defaultReq) {
          setSelectedRequirement(defaultReq)
        }
      } catch (error) {
        console.error('Error loading requirements:', error)
      }
    }
    loadRequirements()
  }, [language, country])

  // Load phases and checklist items
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        
        const requirementId = selectedRequirement?._id || null
        
        // Get guideCategory ID if selected
        const guideCategoryId = selectedGuideCategory?._id || null
        
        // Fetch phases and checklist items in parallel
        const [phasesData, items] = await Promise.all([
          fetchPhases(language, country, requirementId, guideCategoryId),
          fetchChecklistItems(language, country, requirementId, guideCategoryId)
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
  }, [language, country, selectedRequirement, selectedGuideCategory])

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

        {/* User Type Selector (Guide Category) */}
        <div className="mb-6 sm:mb-8">
          <UserTypeSelector
            selectedCategory={selectedGuideCategory}
            onSelectCategory={setSelectedGuideCategory}
          />
        </div>

        {/* Requirements Selector */}
        {requirements.length > 0 && (
          <div className="mb-6 sm:mb-8">
            <RequirementsSelector
              selectedRequirement={selectedRequirement}
              onSelectRequirement={setSelectedRequirement}
            />
          </div>
        )}

        {/* Search Bar */}
        {!loading && steps.length > 0 && (
          <div className="mb-6 sm:mb-8 md:mb-10">
            <SearchBar items={steps} onItemClick={handleSearchItemClick} />
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-gray-500">
            <p>{t('loading')}</p>
          </div>
        ) : steps.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>{t('noChecklist')}</p>
          </div>
        ) : (
          <div id="immigration-timeline" className="mb-8 sm:mb-12 md:mb-16 scroll-mt-20 sm:scroll-mt-24 space-y-12 sm:space-y-16">
            {/* Horizontal Timeline */}
            <div>
              <div className="mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Horizontal Timeline</h2>
              </div>
              <TimelineHorizontal 
                steps={steps} 
                phases={phases}
                onToggle={toggleStepExpanded}
              />
            </div>
            
            {/* Vertical Timeline */}
            <div>
              <div className="mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Vertical Timeline</h2>
              </div>
              <Timeline 
                steps={steps} 
                phases={phases}
                onToggle={toggleStepExpanded}
              />
            </div>
          </div>
        )}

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
        <Articles guideCategoryId={selectedGuideCategory?._id || null} />
      </div>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Redirect root to /ir by default */}
        <Route path="/" element={<Navigate to="/ir" replace />} />
        {/* Locale-based routes - wrap with LocaleProvider to access route params */}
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
