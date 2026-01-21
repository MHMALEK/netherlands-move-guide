import { createContext, useContext, useMemo, useEffect } from 'react'
import { useParams } from 'react-router-dom'

// Locale configuration mapping URL paths to language and country codes
// Note: country is for filtering content, not the user's origin country
// For language-based routes like /ir, country should be null to show all content in that language
const LOCALE_CONFIG = {
  ir: { language: 'fa', country: null, name: 'Iranian', direction: 'rtl' },
  global: { language: 'en', country: null, name: 'Global', direction: 'ltr' },
  fr: { language: 'fr', country: 'FR', name: 'France', direction: 'ltr' },
  // Add more locales as needed
  en: { language: 'en', country: null, name: 'English', direction: 'ltr' },
  de: { language: 'de', country: 'DE', name: 'Germany', direction: 'ltr' },
  nl: { language: 'nl', country: 'NL', name: 'Netherlands', direction: 'ltr' },
}

// Default locale fallback - use global instead of ir
const DEFAULT_LOCALE = 'global'

const LocaleContext = createContext(null)

export function LocaleProvider({ children }) {
  const { locale } = useParams()
  
  const localeData = useMemo(() => {
    const localeKey = locale || DEFAULT_LOCALE
    const config = LOCALE_CONFIG[localeKey] || LOCALE_CONFIG[DEFAULT_LOCALE]
    
    return {
      locale: localeKey,
      language: config.language,
      country: config.country,
      name: config.name,
      direction: config.direction,
      isRTL: config.direction === 'rtl',
    }
  }, [locale])

  // Update document direction when locale changes
  useEffect(() => {
    document.documentElement.setAttribute('dir', localeData.direction)
    document.documentElement.setAttribute('lang', localeData.language)
  }, [localeData.direction, localeData.language])

  return (
    <LocaleContext.Provider value={localeData}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider')
  }
  return context
}

// Helper to get locale config for a given locale key
export function getLocaleConfig(localeKey) {
  return LOCALE_CONFIG[localeKey] || LOCALE_CONFIG[DEFAULT_LOCALE]
}

// Helper to get all available locales
export function getAvailableLocales() {
  return Object.keys(LOCALE_CONFIG).map(key => ({
    key,
    ...LOCALE_CONFIG[key],
  }))
}

