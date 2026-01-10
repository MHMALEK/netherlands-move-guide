import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Timeline from './components/Timeline'
import TodoList from './components/TodoList'
import InterestingFacts from './components/InterestingFacts'
import ImportantTopics from './components/ImportantTopics'
import PostDetail from './pages/PostDetail'
import './App.css'

function App() {
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call - replace with actual API endpoint
    const fetchSteps = async () => {
      try {
        // TODO: Replace with actual API endpoint
        // const response = await fetch('YOUR_API_ENDPOINT')
        // const data = await response.json()
        
        // Mock data for now
        const mockData = [
          {
            id: 1,
            title: 'درخواست شماره BSN (شماره خدمات شهروندی)',
            content: '<p>شما باید ظرف ۵ روز پس از ورود به هلند در شهرداری محلی خود ثبت‌نام کنید. این کار به شما شماره BSN می‌دهد که برای همه چیز ضروری است.</p>',
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
            links: [
              { title: 'وب‌سایت دولت', url: 'https://www.government.nl' },
              { title: 'راهنمای شهرداری', url: 'https://www.amsterdam.nl' }
            ],
            completed: false
          },
          {
            id: 2,
            title: 'افتتاح حساب بانکی هلندی',
            content: '<p>شما برای دریافت حقوق، پرداخت اجاره و معاملات روزمره به یک حساب بانکی هلندی نیاز دارید. اکثر بانک‌ها به شماره BSN و اثبات آدرس نیاز دارند.</p>',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
            links: [
              { title: 'بانک ING', url: 'https://www.ing.nl' },
              { title: 'بانک ABN AMRO', url: 'https://www.abnamro.nl' }
            ],
            completed: false
          },
          {
            id: 3,
            title: 'یافتن محل اقامت',
            content: '<p>مسکن در هلند، به خصوص در شهرهای بزرگ، می‌تواند چالش‌برانگیز باشد. زود شروع به جستجو کنید و تمام مدارک لازم را آماده داشته باشید.</p>',
            image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            links: [
              { title: 'فوندا', url: 'https://www.funda.nl' },
              { title: 'پاراریوس', url: 'https://www.pararius.com' }
            ],
            completed: false
          },
          {
            id: 4,
            title: 'ثبت‌نام برای بیمه درمانی',
            content: '<p>بیمه درمانی در هلند اجباری است. شما باید ظرف ۴ ماه پس از ورود، بیمه درمانی پایه دریافت کنید.</p>',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800',
            links: [
              { title: 'زورگ‌ورزکرینگ', url: 'https://www.zorgverzekering.nl' },
              { title: 'ایندیپندر', url: 'https://www.independer.nl' }
            ],
            completed: false
          },
          {
            id: 5,
            title: 'دریافت مجوز اقامت (در صورت نیاز)',
            content: '<p>اگر از خارج از اتحادیه اروپا/منطقه اقتصادی اروپا هستید، ممکن است به مجوز اقامت نیاز داشته باشید. برای الزامات، وب‌سایت IND را بررسی کنید.</p>',
            image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800',
            links: [
              { title: 'وب‌سایت IND', url: 'https://ind.nl' },
              { title: 'الزامات', url: 'https://ind.nl/en' }
            ],
            completed: false
          }
        ]
        
        // Initialize with expanded: false for all steps
        const stepsWithState = mockData.map(step => ({ ...step, expanded: false }))
        setSteps(stepsWithState)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching steps:', error)
        setLoading(false)
      }
    }

    fetchSteps()
  }, [])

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
              </header>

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
