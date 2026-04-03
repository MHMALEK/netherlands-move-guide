import { CalendarDays, Globe, Landmark, Smartphone } from './icons'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { scrollToSection } from '../utils/scrollToSection'
import { trackEvent } from '../utils/analytics'
import { useMobileSidebar } from './Sidebar'

const SECTION_OFFSET = 100

function SectionLink({ sectionId, label, icon, onNavigate }) {
  const Icon = icon
  return (
    <button
      type="button"
      onClick={() => {
        trackEvent('nav_section_click', { section_id: sectionId })
        scrollToSection(sectionId, {
          offset: SECTION_OFFSET,
          onAfter: onNavigate,
        })
      }}
      className="inline-flex items-center gap-1.5 shrink-0 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors touch-manipulation whitespace-nowrap"
    >
      <Icon className="size-4 sm:size-[1.05rem] shrink-0 opacity-80" strokeWidth={2} aria-hidden />
      {label}
    </button>
  )
}

function Navigation() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { isOpen, toggle, close } = useMobileSidebar()

  const afterSectionNav = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      close()
    }
  }

  const navItems = [
    { id: 'immigration-timeline', label: t('timeline'), icon: CalendarDays },
    { id: 'official-sources', label: t('officialSources'), icon: Landmark },
    { id: 'useful-websites', label: t('usefulWebsitesNavShort'), icon: Globe },
    { id: 'useful-apps', label: t('usefulApps'), icon: Smartphone },
  ]

  return (
    <nav className="sticky top-0 z-[60] bg-white border-b border-gray-200 shadow-sm">
      <div className="mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-14 sm:min-h-16 h-14 sm:h-16 gap-2 sm:gap-3">
          <div className="flex items-center gap-2 min-w-0 flex-1 pr-1">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center shrink-0">
              <span className="text-white text-sm sm:text-lg font-bold leading-none">H</span>
            </div>
            <span className="text-base sm:text-lg md:text-xl font-bold text-gray-900 truncate leading-tight">
              hometo.nl
            </span>
          </div>

          {/* Desktop / tablet: section links */}
          <div
            className={`hidden md:flex items-center gap-0.5 lg:gap-1 flex-1 justify-center min-w-0 mx-2 ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            {navItems.map((item) => (
              <SectionLink
                key={item.id}
                sectionId={item.id}
                label={item.label}
                icon={item.icon}
                onNavigate={afterSectionNav}
              />
            ))}
          </div>

          <div className={`flex items-center gap-0.5 sm:gap-2 shrink-0 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <button
              type="button"
              onClick={toggle}
              className="lg:hidden inline-flex items-center justify-center size-10 sm:size-9 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors touch-manipulation"
              aria-expanded={isOpen}
              aria-controls="site-checklist-sidebar"
              aria-label={t('openChecklist')}
            >
              <svg className="w-[22px] h-[22px] sm:w-5 sm:h-5 text-gray-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                )}
              </svg>
            </button>

            <a
              href="https://github.com/mhmalek/netherlands-move-guide"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center sm:justify-start gap-2 text-gray-600 hover:text-gray-900 transition-colors size-10 sm:size-auto sm:p-0 rounded-lg sm:rounded-none hover:bg-gray-50 sm:hover:bg-transparent"
              aria-label="GitHub Repository"
            >
              <svg className="w-[22px] h-[22px] sm:w-5 sm:h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>

        {/* Mobile: horizontal section links */}
        <div
          className={`md:hidden flex overflow-x-auto pb-2 -mb-px gap-1 border-t border-gray-100 pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {navItems.map((item) => (
            <SectionLink
              key={item.id}
              sectionId={item.id}
              label={item.label}
              icon={item.icon}
              onNavigate={afterSectionNav}
            />
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
