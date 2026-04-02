import { useState, useEffect } from 'react'
import { fetchGuideCategories, fetchRequirements, fetchCountries, fetchPhases, fetchChecklistItems } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import {
  ClipboardList,
  Flag,
  Globe,
  PartyPopper,
  PhaseOrEmojiIcon,
  Star,
  Target,
  User,
} from './icons'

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
  const [showInfo, setShowInfo] = useState(true)
  const [previewData, setPreviewData] = useState({ phases: 0, items: 0 })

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

  // Load preview data when selections change
  useEffect(() => {
    const loadPreview = async () => {
      if (selectedCountry !== null && selectedCategory) {
        try {
          const requirementId = selectedRequirement?._id || null
          const guideCategoryId = selectedCategory?._id || null
          const countryCode = selectedCountry || null
          
          const [phasesData, itemsData] = await Promise.all([
            fetchPhases(language, countryCode, requirementId, guideCategoryId),
            fetchChecklistItems(language, countryCode, requirementId, guideCategoryId)
          ])
          
          const phaseCount = phasesData.order?.length || 0
          const itemCount = Object.values(itemsData || {}).reduce((sum, items) => {
            return sum + (Array.isArray(items) ? items.length : 0)
          }, 0)
          
          setPreviewData({ phases: phaseCount, items: itemCount })
        } catch (error) {
          console.error('Error loading preview:', error)
        }
      }
    }
    loadPreview()
  }, [selectedCountry, selectedCategory, selectedRequirement, language])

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
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50/30 rounded-2xl border border-gray-200/50 shadow-xl">
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gray-100">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 transition-all duration-500 ease-out shadow-sm"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

        {/* Wizard Header */}
        <div className="px-6 sm:px-8 pt-8 sm:pt-10 pb-6 sm:pb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <Target className="size-8 text-white" strokeWidth={2} aria-hidden />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Personalize Your Guide
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Customize your moving journey to the Netherlands with content tailored to your specific situation
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span>Step {currentStep + 1} of {totalSteps}</span>
                  </div>
                  {selectedCountry && selectedCategory && (
                    <div className="flex items-center gap-2 text-sm text-emerald-600 font-medium">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{previewData.phases} phases • {previewData.items} items ready</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle information"
            >
              <svg className={`w-5 h-5 transition-transform ${showInfo ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Information Card */}
          {showInfo && (
            <div className="mb-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/50 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">How the Personalization Wizard Works</h4>
                  <p className="text-sm text-gray-700 leading-relaxed mb-3">
                    This wizard helps you filter content based on your origin country, profile type, and specific requirements. 
                    Each selection narrows down the timeline phases, checklist items, and articles shown below.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                    <div className="bg-white/60 rounded-lg p-3 border border-blue-100">
                      <div className="text-xs font-semibold text-blue-700 mb-1">Step 1: Country</div>
                      <div className="text-xs text-gray-600">Select your origin country for country-specific guidance</div>
                    </div>
                    <div className="bg-white/60 rounded-lg p-3 border border-blue-100">
                      <div className="text-xs font-semibold text-blue-700 mb-1">Step 2: Profile</div>
                      <div className="text-xs text-gray-600">Choose your situation (Student, Worker, etc.)</div>
                    </div>
                    {requirements.length > 0 && (
                      <div className="bg-white/60 rounded-lg p-3 border border-blue-100">
                        <div className="text-xs font-semibold text-blue-700 mb-1">Step 3: Requirement</div>
                        <div className="text-xs text-gray-600">Pick a specific timeline or requirement</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Success Message */}
          {showSuccess && (
            <div className="mb-6 p-5 bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 border-2 border-emerald-200 rounded-xl shadow-lg animate-in fade-in slide-in-from-top-2">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h5 className="font-bold text-gray-900 mb-2 text-lg flex items-center gap-2 flex-wrap">
                    <span>Selection Complete!</span>
                    <PartyPopper className="size-6 text-amber-500 shrink-0" strokeWidth={2} aria-hidden />
                  </h5>
                  <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                    Your personalized content is ready. Scroll down to explore your customized timeline with <strong>{previewData.phases} phases</strong> and <strong>{previewData.items} checklist items</strong>.
                  </p>
                  <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>Content filtered and ready to view</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-white/50 rounded"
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
          <div className="px-6 sm:px-8 pb-8 sm:pb-10 space-y-6">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-5 border border-gray-200/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Globe className="size-5 text-blue-700" strokeWidth={2} aria-hidden />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    Step 1: Where are you coming from?
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">Select your origin country</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-4 pl-13">
                Choose your source country to see content tailored to your origin. This helps us show you country-specific 
                requirements, timelines, and important information. Destination:{' '}
                <strong className="text-blue-600 inline-flex items-center gap-1">
                  Netherlands
                  <Flag className="size-4 text-red-600 shrink-0" strokeWidth={2} aria-hidden />
                </strong>
              </p>
              <div className="bg-blue-50/50 rounded-lg p-3 border border-blue-100">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-blue-800">
                    <strong>Tip:</strong> Select "Global" if you want to see all content regardless of origin country.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {/* "Global" option */}
              <button
                onClick={() => {
                  onSelectCountry(null)
                  setCurrentStep(1)
                }}
                className={`group relative p-5 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-[1.02] ${
                  selectedCountry === null
                    ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg shadow-blue-200/50 scale-[1.02]'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md hover:bg-blue-50/30'
                }`}
              >
                <div className="flex flex-col items-start gap-3">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                    selectedCountry === null
                      ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600 group-hover:scale-110'
                  }`}>
                    <PhaseOrEmojiIcon value="🌍" className="size-8 text-current" strokeWidth={2} />
                  </div>
                  <div className="w-full">
                    <h5 className="font-bold text-gray-900 mb-1.5 text-base">Global</h5>
                    <p className="text-xs text-gray-600 leading-relaxed">Content for all source countries</p>
                  </div>
                  {selectedCountry === null && (
                    <div className="absolute top-3 right-3 w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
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
                  className={`group relative p-5 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-[1.02] ${
                    selectedCountry === country.code
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg shadow-blue-200/50 scale-[1.02]'
                      : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md hover:bg-blue-50/30'
                  }`}
                >
                  <div className="flex flex-col items-start gap-3">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                      selectedCountry === country.code
                        ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600 group-hover:scale-110'
                    }`}>
                      <PhaseOrEmojiIcon value={country.flag || '🌍'} className="size-8 text-current" strokeWidth={2} />
                    </div>
                    <div className="w-full">
                      <h5 className="font-bold text-gray-900 mb-1.5 text-base">{country.name}</h5>
                      {country.description && (
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{country.description}</p>
                      )}
                    </div>
                    {selectedCountry === country.code && (
                      <div className="absolute top-3 right-3 w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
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
          <div className="px-6 sm:px-8 pb-8 sm:pb-10 space-y-6">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-5 border border-gray-200/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <User className="size-5 text-indigo-700" strokeWidth={2} aria-hidden />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    Step 2: Who are you?
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">Select your profile type</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-4 pl-13">
                Choose your profile type to see timelines, checklist items, and articles specifically tailored to your situation. 
                Each profile has different requirements and steps.
              </p>
              {selectedCountry && (
                <div className="bg-indigo-50/50 rounded-lg p-3 border border-indigo-100">
                  <div className="flex items-center gap-2 text-xs text-indigo-800">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Filtering content for: <strong>{countries.find(c => c.code === selectedCountry)?.name || 'Selected country'}</strong></span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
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
                  className={`group relative p-5 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-[1.02] ${
                    selectedCategory?._id === cat._id
                      ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-lg shadow-indigo-200/50 scale-[1.02]'
                      : 'border-gray-200 bg-white hover:border-indigo-300 hover:shadow-md hover:bg-indigo-50/30'
                  }`}
                >
                  <div className="flex flex-col items-start gap-3">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                      selectedCategory?._id === cat._id
                        ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-indigo-100 group-hover:text-indigo-600 group-hover:scale-110'
                    }`}>
                      <PhaseOrEmojiIcon value={cat.icon || '👤'} className="size-8 text-current" strokeWidth={2} />
                    </div>
                    <div className="w-full">
                      <h5 className="font-bold text-gray-900 mb-1.5 text-base">{cat.title}</h5>
                      {cat.description && (
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{cat.description}</p>
                      )}
                    </div>
                    {selectedCategory?._id === cat._id && (
                      <div className="absolute top-3 right-3 w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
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
          <div className="px-6 sm:px-8 pb-8 sm:pb-10 space-y-6">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-5 border border-gray-200/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <ClipboardList className="size-5 text-purple-700" strokeWidth={2} aria-hidden />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    Step 3: What's your situation?
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">Select a specific requirement or timeline</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-4 pl-13">
                Choose a specific requirement or timeline to see detailed phases and checklist items. 
                Each requirement has its own timeline with organized steps.
              </p>
              {selectedCategory && (
                <div className="bg-purple-50/50 rounded-lg p-3 border border-purple-100">
                  <div className="flex items-center gap-2 text-xs text-purple-800">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Profile: <strong>{selectedCategory.title}</strong></span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {/* "All Requirements" option */}
              <button
                  onClick={() => {
                    onSelectRequirement(null)
                  }}
                className={`group relative p-5 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-[1.02] ${
                  selectedRequirement === null
                    ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg shadow-purple-200/50 scale-[1.02]'
                    : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md hover:bg-purple-50/30'
                }`}
              >
                <div className="flex flex-col items-start gap-3">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                    selectedRequirement === null
                      ? 'bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 group-hover:bg-purple-100 group-hover:text-purple-600 group-hover:scale-110'
                  }`}>
                    <ClipboardList className="size-8 text-current" strokeWidth={2} aria-hidden />
                  </div>
                  <div className="w-full">
                    <h5 className="font-bold text-gray-900 mb-1.5 text-base">All Requirements</h5>
                    <p className="text-xs text-gray-600 leading-relaxed">View all timelines and requirements</p>
                  </div>
                  {selectedRequirement === null && (
                    <div className="absolute top-3 right-3 w-7 h-7 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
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
                  className={`group relative p-5 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-[1.02] ${
                    selectedRequirement?._id === req._id
                      ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg shadow-purple-200/50 scale-[1.02]'
                      : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md hover:bg-purple-50/30'
                  }`}
                >
                  <div className="flex flex-col items-start gap-3">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                      selectedRequirement?._id === req._id
                        ? 'bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-purple-100 group-hover:text-purple-600 group-hover:scale-110'
                    }`}>
                      <PhaseOrEmojiIcon value={req.icon || '📝'} className="size-8 text-current" strokeWidth={2} />
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <h5 className="font-bold text-gray-900 text-base">{req.title}</h5>
                        {req.isDefault && (
                          <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-semibold border border-purple-200 inline-flex items-center gap-1">
                            <Star className="size-3 shrink-0" strokeWidth={2} aria-hidden />
                            Default
                          </span>
                        )}
                      </div>
                      {req.description && (
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{req.description}</p>
                      )}
                    </div>
                    {selectedRequirement?._id === req._id && (
                      <div className="absolute top-3 right-3 w-7 h-7 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Back Button */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all transform hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Profile Selection
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default PersonalizationWizard

