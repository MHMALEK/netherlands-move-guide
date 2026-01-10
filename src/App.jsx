import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Timeline from './components/Timeline'
import TodoList from './components/TodoList'
import InterestingFacts from './components/InterestingFacts'
import ImportantTopics from './components/ImportantTopics'
import PostDetail from './pages/PostDetail'
import { fetchChecklistItems } from './services/api'
import './App.css'

function App() {
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)

  // Load checklist items and transform to steps
  useEffect(() => {
    const loadChecklist = async () => {
      try {
        setLoading(true)
        const items = await fetchChecklistItems('fa')
        
        // Load completed items from localStorage
        const saved = localStorage.getItem('completedChecklistItems')
        const savedCompleted = saved ? JSON.parse(saved) : []
        
        // Transform checklist items to steps format
        const phaseOrder = ['phase-0', 'phase-1', 'phase-2', 'phase-3', 'phase-4', 'phase-5', 'phase-6']
        const transformedSteps = []
        
        phaseOrder.forEach(phase => {
          const phaseItems = items[phase] || []
          phaseItems.forEach(item => {
            transformedSteps.push({
              id: item._id,
              title: item.title,
              phase: item.phase,
              deadline: item.deadline,
              warning: item.warning,
              tip: item.tip,
              content: item.content,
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
        console.error('Error loading checklist:', error)
        setSteps([])
      } finally {
        setLoading(false)
      }
    }
    
    loadChecklist()
  }, [])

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
        <div className="text-xl text-gray-600">در حال بارگذاری...</div>
      </div>
    )
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <header className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  اقامت در هلند
                </h1>
                <p className="text-lg text-gray-600">
                  راهنمای گام‌به‌گام شما برای نقل‌مکان
                </p>
              </header>

              {loading ? (
                <div className="text-center py-12 text-gray-500">
                  <p>در حال بارگذاری...</p>
                </div>
              ) : steps.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p>چک‌لیستی یافت نشد. لطفاً در Sanity Studio آیتم‌های چک‌لیست ایجاد کنید.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                  <div className="lg:col-span-1">
                    <TodoList 
                      steps={steps} 
                      onToggle={toggleStep}
                    />
                  </div>
                  <div className="lg:col-span-2">
                    <Timeline 
                      steps={steps} 
                      onToggle={toggleStepExpanded}
                    />
                  </div>
                </div>
              )}

              {/* Important Topics Section */}
              <div className="mt-12">
                <ImportantTopics />
              </div>

              {/* Interesting Facts Section */}
              <div className="mt-12">
                <InterestingFacts />
              </div>
            </div>
          </div>
        }
      />
      <Route path="/post/:slug" element={<PostDetail />} />
    </Routes>
  )
}

export default App
