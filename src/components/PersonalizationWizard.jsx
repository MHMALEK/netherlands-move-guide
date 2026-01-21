import { useState, useEffect } from 'react'
import { fetchGuideCategories, fetchRequirements, fetchCountries } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'

function PersonalizationWizard({ 
  selectedCategory, 
  onSelectCategory, 
  selectedRequirement, 
  onSelectRequirement,
  selectedCountry,
  onSelectCountry
}) {
  const { language } = useLocale()
  const [categories, setCategories] = useState([])
  const [requirements, setRequirements] = useState([])
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [cats, reqs, countriesData] = await Promise.all([
          fetchGuideCategories(language, selectedCountry),
          fetchRequirements(language, selectedCountry),
          fetchCountries()
        ])
        setCategories(cats)
        setRequirements(reqs)
        setCountries(countriesData)
        
        // Set default requirement if available
        const defaultReq = reqs.find(r => r.isDefault)
        if (defaultReq && !selectedRequirement) {
          onSelectRequirement(defaultReq)
        }
        
        // Set current step based on selections
        if (!selectedCountry) {
          setCurrentStep(0)
        } else if (!selectedCategory) {
          setCurrentStep(1)
        } else if (requirements.length > 0) {
          setCurrentStep(2)
        }
      } catch (error) {
        console.error('Error loading data:', error)
        setCategories([])
        setRequirements([])
        setCountries([])
      } finally {
        setLoading(false)
      }
    }
    loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, selectedCountry])

  // Auto-advance when selections are made (no delay)
  useEffect(() => {
    if (selectedCountry && currentStep === 0) {
      setCurrentStep(1)
    } else if (selectedCategory && currentStep === 1 && requirements.length > 0) {
      setCurrentStep(2)
    }
  }, [selectedCountry, selectedCategory, currentStep, requirements.length])

  // Show success message when selections are complete
  useEffect(() => {
    if (selectedCountry && selectedCategory && (selectedRequirement || requirements.length === 0)) {
      setShowSuccess(true)
      // Hide success message after 5 seconds
      const timer = setTimeout(() => setShowSuccess(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [selectedCountry, selectedCategory, selectedRequirement, requirements.length])

  const totalSteps = requirements.length > 0 ? 3 : 2
  const progress = (currentStep / (totalSteps - 1)) * 100

  if (loading) {
    return (
      <div className="mb-6 sm:mb-8">
        <div className="text-sm text-gray-500">Loading personalization options...</div>
      </div>
    )
  }

  if (categories.length === 0 && requirements.length === 0) {
    return null
  }


  return (
    <div className="relative overflow-hidden">
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gray-100">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

        {/* Wizard Header */}
        <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-6 sm:pb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🎯</span>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Personalize Your Guide
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Step {currentStep + 1} of {totalSteps}
                </p>
              </div>
            </div>
          </div>
          
          {/* Success Message */}
          {showSuccess && (
            <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-1">Selection Complete! 🎉</h5>
                  <p className="text-sm text-gray-600">
                    Your personalized content is ready. Scroll down to explore your timeline and articles.
                  </p>
                </div>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="ml-auto text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Dismiss success message"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          )}

        {/* Step 0: Source Country Selection */}
        {currentStep === 0 && (
          <div className="px-6 sm:px-8 pb-6 sm:pb-8 space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Step 1: Where are you coming from?
              </h4>
              <p className="text-sm text-gray-600 mb-6">
                Select your source country to see content tailored to your origin. Destination: Netherlands 🇳🇱
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* "Global" option */}
              <button
                onClick={() => {
                  onSelectCountry(null)
                  setCurrentStep(1)
                }}
                className={`group relative p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                  selectedCountry === null
                    ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <div className="flex flex-col items-start gap-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    selectedCountry === null
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
                  } transition-colors`}>
                    <span className="text-2xl">🌍</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Global</h5>
                    <p className="text-xs text-gray-600">Content for all source countries</p>
                  </div>
                  {selectedCountry === null && (
                    <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </button>

              {/* Country options */}
              {countries.map((country) => (
                <button
                  key={country._id}
                  onClick={() => {
                    onSelectCountry(country.code)
                    setCurrentStep(1)
                  }}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedCountry === country.code
                      ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                      : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col items-start gap-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      selectedCountry === country.code
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
                    } transition-colors`}>
                      <span className="text-2xl">{country.flag || '🌍'}</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">{country.name}</h5>
                      {country.description && (
                        <p className="text-xs text-gray-600 line-clamp-2">{country.description}</p>
                      )}
                    </div>
                    {selectedCountry === country.code && (
                      <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: User Type Selection */}
        {currentStep === 1 && (
          <div className="px-6 sm:px-8 pb-6 sm:pb-8 space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Step 2: Who are you?
              </h4>
              <p className="text-sm text-gray-600 mb-6">
                Select your profile to see relevant timelines and articles tailored to your situation
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* "Everyone" option */}
              <button
                onClick={() => {
                  onSelectCategory(null)
                  if (requirements.length > 0) {
                    setCurrentStep(2)
                  }
                }}
                className={`group relative p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                  selectedCategory === null
                    ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <div className="flex flex-col items-start gap-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    selectedCategory === null
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
                  } transition-colors`}>
                    <span className="text-2xl">🌍</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Everyone</h5>
                    <p className="text-xs text-gray-600">General content for all users</p>
                  </div>
                  {selectedCategory === null && (
                    <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </button>

              {/* Category options */}
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => {
                    onSelectCategory(cat)
                    if (requirements.length > 0) {
                      setCurrentStep(2)
                    }
                  }}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedCategory?._id === cat._id
                      ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                      : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col items-start gap-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      selectedCategory?._id === cat._id
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
                    } transition-colors`}>
                      <span className="text-2xl">{cat.icon || '👤'}</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">{cat.title}</h5>
                      {cat.description && (
                        <p className="text-xs text-gray-600 line-clamp-2">{cat.description}</p>
                      )}
                    </div>
                    {selectedCategory?._id === cat._id && (
                      <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Requirements Selection */}
        {currentStep === 2 && requirements.length > 0 && (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Step 2: What's your situation?
              </h4>
              <p className="text-sm text-gray-600 mb-6">
                Choose a specific requirement or timeline to see detailed steps
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* "All Requirements" option */}
              <button
                  onClick={() => {
                    onSelectRequirement(null)
                  }}
                className={`group relative p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                  selectedRequirement === null
                    ? 'border-indigo-500 bg-indigo-50 shadow-lg scale-105'
                    : 'border-gray-200 bg-white hover:border-indigo-300 hover:shadow-md'
                }`}
              >
                <div className="flex flex-col items-start gap-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    selectedRequirement === null
                      ? 'bg-indigo-500 text-white'
                      : 'bg-gray-100 text-gray-600 group-hover:bg-indigo-100 group-hover:text-indigo-600'
                  } transition-colors`}>
                    <span className="text-2xl">📋</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">All Requirements</h5>
                    <p className="text-xs text-gray-600">View all timelines</p>
                  </div>
                  {selectedRequirement === null && (
                    <div className="absolute top-3 right-3 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </button>

              {/* Requirement options */}
              {requirements.map((req) => (
                <button
                  key={req._id}
                  onClick={() => {
                    onSelectRequirement(req)
                  }}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedRequirement?._id === req._id
                      ? 'border-indigo-500 bg-indigo-50 shadow-lg scale-105'
                      : 'border-gray-200 bg-white hover:border-indigo-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col items-start gap-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      selectedRequirement?._id === req._id
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-indigo-100 group-hover:text-indigo-600'
                    } transition-colors`}>
                      <span className="text-2xl">{req.icon || '📝'}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h5 className="font-semibold text-gray-900">{req.title}</h5>
                        {req.isDefault && (
                          <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
                            Default
                          </span>
                        )}
                      </div>
                      {req.description && (
                        <p className="text-xs text-gray-600 line-clamp-2">{req.description}</p>
                      )}
                    </div>
                    {selectedRequirement?._id === req._id && (
                      <div className="absolute top-3 right-3 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Back Button */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default PersonalizationWizard

