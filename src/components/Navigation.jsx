import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function Navigation() {
  const { language } = useLocale()
  const t = useTranslations(language)

  const scrollToSection = (sectionId) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        const offset = 100
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - offset
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
      }
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo/Brand */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <button
              onClick={() => scrollToSection('top')}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
                <span className="text-white text-lg sm:text-xl font-bold">E</span>
              </div>
              <div className="flex flex-col">
                <span className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
                  ExpatsFriends
                </span>
                <span className="text-[10px] sm:text-xs text-gray-500 leading-tight">
                  Netherlands Guide
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={() => scrollToSection('immigration-timeline')}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            >
              {t('timeline')}
            </button>
            <button
              onClick={() => scrollToSection('articles')}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            >
              {t('articles')}
            </button>
            <button
              onClick={() => scrollToSection('useful-apps')}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            >
              {t('usefulApps')}
            </button>
          </div>

          {/* Language Badge */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg">
              <span className="text-xs font-medium text-gray-600">
                {language.toUpperCase()}
              </span>
            </div>
            <button
              onClick={() => scrollToSection('top')}
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg hover:from-blue-600 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all"
            >
              {t('heroCTA')}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation

