import { useState, useEffect } from 'react'
import { useLocale } from '../contexts/LocaleContext'

function BackToTop() {
  const { isRTL } = useLocale()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!isVisible) return null

  return (
    <button
      onClick={scrollToTop}
      className={`
        fixed z-50 border border-gray-300 bg-white text-gray-900 hover:border-gray-900 rounded-full shadow-md
        p-3 transition-all duration-300 touch-manipulation no-print
        ${isRTL ? 'left-4 sm:left-6' : 'right-4 sm:right-6'}
        bottom-4 sm:bottom-6
        hover:scale-110 active:scale-95
      `}
      aria-label="Back to top"
    >
      <svg 
        className="w-5 h-5 sm:w-6 sm:h-6" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M5 10l7-7m0 0l7 7m-7-7v18" 
        />
      </svg>
    </button>
  )
}

export default BackToTop

