import { createContext, useContext, useMemo, useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { CalendarDays, Landmark, Smartphone, Star, iconClass } from './icons'

const MobileSidebarContext = createContext(null)

export function SidebarProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const value = useMemo(
    () => ({
      isOpen,
      setIsOpen,
      toggle: () => setIsOpen((o) => !o),
      close: () => setIsOpen(false),
    }),
    [isOpen]
  )
  return (
    <MobileSidebarContext.Provider value={value}>
      {children}
    </MobileSidebarContext.Provider>
  )
}

export function useMobileSidebar() {
  const ctx = useContext(MobileSidebarContext)
  if (!ctx) {
    return {
      isOpen: false,
      setIsOpen: () => {},
      toggle: () => {},
      close: () => {},
    }
  }
  return ctx
}

function Sidebar() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { isOpen, close } = useMobileSidebar()

  const scrollToSection = (sectionId) => {
    if (sectionId === 'top') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        const offset = 100
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        })
      }
    }
    if (window.innerWidth < 1024) {
      close()
    }
  }

  const navItems = [
    { id: 'important-steps', label: t('importantStepsNavShort'), Icon: Star },
    { id: 'immigration-timeline', label: t('timeline'), Icon: CalendarDays },
    { id: 'official-sources', label: t('officialSources'), Icon: Landmark },
    { id: 'useful-apps', label: t('usefulApps'), Icon: Smartphone },
  ]

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/10 z-40 lg:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      <aside
        id="site-section-nav"
        className={`
          fixed top-14 sm:top-16 bottom-0 z-40
          ${isRTL ? 'right-0' : 'left-0'}
          w-72 sm:w-64 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : isRTL ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto
        `}
      >
        <div className="p-5 sm:p-6">
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Navigation</h2>
            <p className="text-xs text-gray-500 mt-1">Quick access to all sections</p>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const NavIcon = item.Icon
              return (
              <button
                key={item.id}
                type="button"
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
                <NavIcon className={iconClass.sidebar} strokeWidth={2} aria-hidden />
                <span>{item.label}</span>
              </button>
              )
            })}
          </nav>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
