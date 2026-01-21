import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchGuideCategories, fetchCountries } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'

function Wizard() {
  const { language } = useLocale()
  const navigate = useNavigate()
  const [countries, setCountries] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [countriesData, categoriesData] = await Promise.all([
          fetchCountries(),
          fetchGuideCategories(language, null)
        ])
        setCountries(countriesData)
        setCategories(categoriesData)
      } catch (error) {
        console.error('Error loading wizard data:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [language])

  const handleComplete = () => {
    // Store selections in URL params or state
    const params = new URLSearchParams()
    if (selectedCountry) params.set('country', selectedCountry)
    if (selectedCategory?._id) params.set('category', selectedCategory._id)
    
    // Navigate to main page with selections
    navigate(`/${language}?${params.toString()}`)
  }

  const totalSteps = 2
  const progress = ((currentStep + 1) / totalSteps) * 100

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Simple Progress Bar */}
        <div className="mb-6">
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Simple Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Welcome
          </h1>
          <p className="text-gray-600">
            Let's personalize your guide
          </p>
        </div>

        {/* Step 0: Source Country Selection */}
        {currentStep === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Where are you coming from?
              </h2>
              <p className="text-sm text-gray-600">
                Destination: Netherlands 🇳🇱
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {/* "Global" option */}
              <button
                onClick={() => {
                  setSelectedCountry(null)
                  setCurrentStep(1)
                }}
                className={`relative p-4 rounded-lg border-2 transition-all text-center ${
                  selectedCountry === null
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="text-3xl mb-2">🌍</div>
                <div className="text-sm font-medium text-gray-900">Global</div>
                {selectedCountry === null && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>

              {/* Country options */}
              {countries.map((country) => (
                <button
                  key={country._id}
                  onClick={() => {
                    setSelectedCountry(country.code)
                    setCurrentStep(1)
                  }}
                  className={`relative p-4 rounded-lg border-2 transition-all text-center ${
                    selectedCountry === country.code
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{country.flag || '🌍'}</div>
                  <div className="text-sm font-medium text-gray-900">{country.name}</div>
                  {selectedCountry === country.code && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: User Type Selection */}
        {currentStep === 1 && (
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Who are you?
              </h2>
              <p className="text-sm text-gray-600">
                Select your profile type
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {/* "Everyone" option */}
              <button
                onClick={() => {
                  setSelectedCategory(null)
                }}
                className={`relative p-4 rounded-lg border-2 transition-all text-center ${
                  selectedCategory === null
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="text-3xl mb-2">🌍</div>
                <div className="text-sm font-medium text-gray-900">Everyone</div>
                {selectedCategory === null && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>

              {/* Category options */}
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => {
                    setSelectedCategory(cat)
                  }}
                  className={`relative p-4 rounded-lg border-2 transition-all text-center ${
                    selectedCategory?._id === cat._id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{cat.icon || '👤'}</div>
                  <div className="text-sm font-medium text-gray-900">{cat.title}</div>
                  {selectedCategory?._id === cat._id && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Continue Button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleComplete}
                className="px-6 py-2.5 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Wizard

