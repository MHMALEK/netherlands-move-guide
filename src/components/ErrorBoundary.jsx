import React from 'react'
import { isPersianPath } from '../content/siteLanguage'
import { getTranslation } from '../utils/translations'

class ErrorBoundaryClass extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      // The router may be what failed, so read the address itself.
      const { pathname } = window.location
      const language = isPersianPath(pathname) ? 'fa' : pathname === '/fr' ? 'fr' : 'en'

      return (
        <ErrorFallback 
          onReset={() => this.setState({ hasError: false, error: null })}
          language={language}
        />
      )
    }

    return this.props.children
  }
}

function ErrorFallback({ onReset, language = 'en' }) {
  const t = (key) => getTranslation(language, key)

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center">
        <div className="mb-4">
          <svg 
            className="w-16 h-16 mx-auto text-red-500" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {t('errorTitle')}
        </h1>
        <p className="text-gray-600 mb-6">
          {t('errorMessage')}
        </p>
        <button
          onClick={onReset}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          {t('tryAgain')}
        </button>
      </div>
    </div>
  )
}

function ErrorBoundary({ children }) {
  return <ErrorBoundaryClass>{children}</ErrorBoundaryClass>
}

export default ErrorBoundary

