import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Timeline from './components/Timeline'
import TodoList from './components/TodoList'
import ImportantTopics from './components/ImportantTopics'
import UsefulApps from './components/UsefulApps'
import PostDetail from './pages/PostDetail'
import { fetchChecklistItems, fetchPhases } from './services/api'
import { useLocale } from './contexts/LocaleContext'
import { useTranslations } from './utils/translations'
import { LocaleProvider } from './contexts/LocaleContext'
import './App.css'

function HomePage() {
  const { language, country, isRTL } = useLocale()
  const t = useTranslations(language)
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)
  const [phases, setPhases] = useState({ byId: {}, order: [] })

  // Load phases and checklist items
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        
        // Fetch phases and checklist items in parallel
        const [phasesData, items] = await Promise.all([
          fetchPhases(language, country),
          fetchChecklistItems(language, country)
        ])
        
        setPhases(phasesData)
        
        // Load completed items from localStorage
        const saved = localStorage.getItem('completedChecklistItems')
        const savedCompleted = saved ? JSON.parse(saved) : []
        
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
              completed: savedCompleted.includes(item._id),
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
      } finally {
        setLoading(false)
      }
    }
    
    loadData()
  }, [language, country])

  const toggleStep = (id) => {
    // Update steps state
    const updatedSteps = steps.map(step => 
      step.id === id ? { ...step, completed: !step.completed } : step
    )
    setSteps(updatedSteps)
    
    // Save completed items to localStorage
    const completedIds = updatedSteps.filter(step => step.completed).map(step => step.id)
    localStorage.setItem('completedChecklistItems', JSON.stringify(completedIds))
  }

  const toggleStepExpanded = (id) => {
    setSteps(steps.map(step => 
      step.id === id ? { ...step, expanded: !step.expanded } : step
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">{t('loading')}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 bg-clip-text text-transparent mb-3">
              {t('title')}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </header>

        {loading ? (
          <div className="text-center py-12 text-gray-500">
            <p>{t('loading')}</p>
          </div>
        ) : steps.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>{t('noChecklist')}</p>
          </div>
        ) : (
          <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 ${isRTL ? 'lg:grid-flow-col-dense' : ''}`}>
            <div className={`lg:col-span-1 ${isRTL ? 'lg:col-start-3' : ''}`}>
              <TodoList 
                steps={steps} 
                phases={phases}
                onToggle={toggleStep}
              />
            </div>
            <div className={`lg:col-span-2 ${isRTL ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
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
        <div className="mt-12">
          <UsefulApps />
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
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
    </Routes>
  )
}

export default App
