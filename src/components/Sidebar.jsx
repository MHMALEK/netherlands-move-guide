import { useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function Sidebar() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    if (sectionId === 'top') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        const offset = 100 // Offset for sticky header
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      }
    }
    // Close sidebar on mobile after clicking
    if (window.innerWidth < 1024) {
      setIsOpen(false)
    }
  }

  const navItems = [
    { id: 'top', label: 'Home', icon: '🏠' },
    { id: 'immigration-timeline', label: t('timeline'), icon: '📅' },
    { id: 'articles', label: t('articles'), icon: '📰' },
    { id: 'useful-apps', label: t('usefulApps'), icon: '📱' },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed ${isRTL ? 'left-3' : 'right-3'} top-20 z-50 lg:hidden bg-white rounded p-2.5 border border-gray-200 hover:bg-gray-50 transition-colors touch-manipulation`}
        aria-label="Toggle menu"
      >
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/10 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-16 bottom-0 z-40
          ${isRTL ? 'right-0' : 'left-0'}
          w-72 sm:w-64 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : isRTL ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto
        `}
      >
        <div className="p-5 sm:p-6">
          {/* Sidebar Header */}
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Navigation</h2>
            <p className="text-xs text-gray-500 mt-1">Quick access to all sections</p>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (!item.isPlaceholder) {
                    scrollToSection(item.id)
                  }
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg
                  text-sm font-medium
                  transition-all touch-manipulation
                  ${item.isPlaceholder 
                    ? 'text-gray-400 cursor-not-allowed' 
                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700 hover:shadow-sm active:bg-blue-100'
                  }
                  ${isRTL ? 'flex-row-reverse text-right' : 'flex-row text-left'}
                `}
                disabled={item.isPlaceholder}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>
    </>
  )
}

export default Sidebar

