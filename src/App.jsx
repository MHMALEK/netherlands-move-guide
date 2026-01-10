import { useState, useEffect } from 'react'
import { Routes, Route, useSearchParams, useNavigate } from 'react-router-dom'
import Timeline from './components/Timeline'
import TodoList from './components/TodoList'
import InterestingFacts from './components/InterestingFacts'
import ImportantTopics from './components/ImportantTopics'
import PostDetail from './pages/PostDetail'
import { fetchGuidesByCategory, fetchGuideCategories, urlFor } from './services/api'
import './App.css'

function App() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        
        // Get guide category from URL or use first available
        const cats = await fetchGuideCategories('fa')
        setCategories(cats || [])
        
        const categorySlug = searchParams.get('category')
        // Find the selected category or use first one
        const category = categorySlug 
          ? cats?.find(cat => cat.slug?.current === categorySlug) 
          : cats?.[0]
        setSelectedCategory(category)
        
        if (category?.slug?.current) {
          const guides = await fetchGuidesByCategory(category.slug.current, 'fa')
          
          if (guides && guides.length > 0) {
            // Use the first guide (or you can add logic to select which one)
            const guide = guides[0]
            
            // Transform guide posts to steps format
            const transformedSteps = (guide.posts || []).map((orderedPost, index) => {
              const post = orderedPost.post
              if (!post) return null
              
              // Get image URL
              const imageUrl = post.mainImage ? urlFor(post.mainImage).width(800).url() : null
              
              // Get content (prefer content over body)
              const content = post.content || post.body
              
              // Transform sources (from guidePost, not orderedPost)
              const links = (post.sources || []).map(source => ({
                title: source.title,
                url: source.url
              }))
              
              return {
                id: post._id || index,
                title: post.title,
                content: content, // Portable Text content
                image: imageUrl,
                links: links,
                completed: false,
                expanded: false,
                order: orderedPost.order || index
              }
            }).filter(Boolean).sort((a, b) => (a.order || 0) - (b.order || 0))
            
            setSteps(transformedSteps)
          } else {
            setSteps([])
          }
        } else {
          setSteps([])
        }
      } catch (error) {
        console.error('Error loading guide data:', error)
        setSteps([])
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [searchParams])

  const toggleStep = (id) => {
    setSteps(steps.map(step => 
      step.id === id ? { ...step, completed: !step.completed } : step
    ))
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
                
                {/* Category Selector */}
                {categories.length > 0 && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      انتخاب دسته‌بندی:
                    </label>
                    <select
                      value={selectedCategory?.slug?.current || ''}
                      onChange={(e) => {
                        const newSlug = e.target.value
                        navigate(`/?category=${newSlug}`, { replace: true })
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {categories.map(cat => (
                        <option key={cat._id} value={cat.slug?.current || ''}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </header>

              {loading ? (
                <div className="text-center py-12 text-gray-500">
                  <p>در حال بارگذاری...</p>
                </div>
              ) : steps.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p>راهنمایی برای این دسته‌بندی یافت نشد. لطفاً در Sanity Studio یک راهنما ایجاد کنید.</p>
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
