import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchGuideCategories, fetchRequirements, fetchCountries } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'

function Wizard() {
  const { language } = useLocale()
  const navigate = useNavigate()
  const [countries, setCountries] = useState([])
  const [categories, setCategories] = useState([])
  const [requirements, setRequirements] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedCountry, setSelectedCountry] = useState(undefined)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedRequirement, setSelectedRequirement] = useState(undefined)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [countriesData, categoriesData, requirementsData] = await Promise.all([
          fetchCountries(),
          fetchGuideCategories(language, null),
          fetchRequirements(language, null)
        ])
        setCountries(countriesData)
        setCategories(categoriesData)
        setRequirements(requirementsData || [])
      } catch (error) {
        console.error('Error loading wizard data:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [language])

  const handleContinue = () => {
    if (currentStep === 0 && selectedCountry !== undefined) {
      setCurrentStep(1)
    } else if (currentStep === 1 && selectedCategory) {
      if (requirements.length > 0) {
        setCurrentStep(2)
      } else {
        // No requirements, complete the wizard
        handleComplete()
      }
    } else if (currentStep === 2 && selectedRequirement !== undefined) {
      handleComplete()
    }
  }

  const handleComplete = () => {
    const params = new URLSearchParams()
    if (selectedCountry) params.set('country', selectedCountry)
    if (selectedCategory?._id) params.set('category', selectedCategory._id)
    if (selectedRequirement?._id) params.set('requirement', selectedRequirement._id)
    navigate(`/${language}?${params.toString()}`)
  }

  const canContinue = () => {
    if (currentStep === 0) return selectedCountry !== undefined // null is valid (Global option)
    if (currentStep === 1) return selectedCategory !== null
    if (currentStep === 2) return selectedRequirement !== undefined // null is valid (All Requirements)
    return false
  }

  const totalSteps = requirements.length > 0 ? 3 : 2
  const progress = ((currentStep + 1) / totalSteps) * 100

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-gray-600 font-medium">Loading your guide...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl mb-6 transform hover:scale-105 transition-transform">
            <span className="text-4xl">🇳🇱</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Welcome to Your Netherlands Move Guide
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Your complete guide to moving to the Netherlands with <strong className="text-gray-900">personalized timelines</strong>, 
            step-by-step checklists, and helpful articles.
          </p>
        </div>

        {/* How It Works Section */}
        <div className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl shadow-lg p-8 mb-10 animate-fade-in">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">How It Works</h2>
            <p className="text-gray-600">Personalize your guide in just a few simple steps</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl">🌍</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">1. Select Your Country</h3>
              <p className="text-sm text-gray-600">
                Choose your origin country to get country-specific requirements and information tailored to your situation.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl">👤</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">2. Choose Your Profile</h3>
              <p className="text-sm text-gray-600">
                Select your situation (student, worker, family, etc.) to see relevant timelines and checklists.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">3. Get Your Guide</h3>
              <p className="text-sm text-gray-600">
                Receive personalized timelines, step-by-step checklists, and articles specific to your needs.
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-10 animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700">Progress</span>
            <span className="text-sm font-semibold text-blue-600">Step {currentStep + 1} of {totalSteps}</span>
          </div>
          <div className="h-3 bg-white/60 backdrop-blur-sm rounded-full overflow-hidden shadow-inner border border-gray-200">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-all duration-500 ease-out shadow-lg"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Step 0: Country Selection */}
        {currentStep === 0 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-white/50 shadow-xl p-8 sm:p-10 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Where are you coming from?
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              <button
                onClick={() => setSelectedCountry(null)}
                className={`group relative p-6 rounded-xl border-2 transition-all duration-300 text-center transform hover:scale-105 hover:shadow-lg ${
                  selectedCountry === null
                    ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md scale-105'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/50'
                }`}
              >
                {selectedCountry === null && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">🌍</div>
                <div className="text-sm font-semibold text-gray-900">Global</div>
              </button>

              {countries.map((country) => (
                <button
                  key={country._id}
                  onClick={() => setSelectedCountry(country.code)}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 text-center transform hover:scale-105 hover:shadow-lg ${
                    selectedCountry === country.code
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md scale-105'
                      : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/50'
                  }`}
                >
                  {selectedCountry === country.code && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">{country.flag || '🌍'}</div>
                  <div className="text-sm font-semibold text-gray-900">{country.name}</div>
                </button>
              ))}
            </div>

            {/* Continue Button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleContinue}
                disabled={!canContinue()}
                className={`px-8 py-3 rounded-xl font-semibold text-white transition-all duration-300 transform ${
                  canContinue()
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl hover:scale-105'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Continue
                <svg className="w-5 h-5 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Step 1: Category Selection */}
        {currentStep === 1 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-white/50 shadow-xl p-8 sm:p-10 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  What's your situation?
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => setSelectedCategory(cat)}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 text-center transform hover:scale-105 hover:shadow-lg ${
                    selectedCategory?._id === cat._id
                      ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-md scale-105'
                      : 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50'
                  }`}
                >
                  {selectedCategory?._id === cat._id && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">{cat.icon || '👤'}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{cat.title}</div>
                  {cat.description && (
                    <div className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">{cat.description}</div>
                  )}
                </button>
              ))}
            </div>

            {/* Continue Button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleContinue}
                disabled={!canContinue()}
                className={`px-8 py-3 rounded-xl font-semibold text-white transition-all duration-300 transform ${
                  canContinue()
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg hover:shadow-xl hover:scale-105'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                {requirements.length > 0 ? 'Continue' : 'Get My Guide'}
                <svg className="w-5 h-5 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Requirement Selection */}
        {currentStep === 2 && requirements.length > 0 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-white/50 shadow-xl p-8 sm:p-10 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Choose a timeline (optional)
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <button
                onClick={() => setSelectedRequirement(null)}
                className={`group relative p-6 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-105 hover:shadow-lg ${
                  selectedRequirement === null
                    ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-md scale-105'
                    : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50'
                }`}
              >
                {selectedRequirement === null && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                <div className="text-3xl mb-3 transform group-hover:scale-110 transition-transform">📋</div>
                <div className="text-sm font-semibold text-gray-900 mb-1">All Requirements</div>
                <div className="text-xs text-gray-600 leading-relaxed">View all timelines and requirements</div>
              </button>

              {requirements.map((req) => (
                <button
                  key={req._id}
                  onClick={() => setSelectedRequirement(req)}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-105 hover:shadow-lg ${
                    selectedRequirement?._id === req._id
                      ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-md scale-105'
                      : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50'
                  }`}
                >
                  {selectedRequirement?._id === req._id && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  <div className="text-3xl mb-3 transform group-hover:scale-110 transition-transform">{req.icon || '📝'}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{req.title}</div>
                  {req.description && (
                    <div className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">{req.description}</div>
                  )}
                </button>
              ))}
            </div>

            {/* Continue Button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleContinue}
                disabled={!canContinue()}
                className={`px-8 py-3 rounded-xl font-semibold text-white transition-all duration-300 transform ${
                  canContinue()
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 shadow-lg hover:shadow-xl hover:scale-105'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Get My Guide
                <svg className="w-5 h-5 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Wizard
