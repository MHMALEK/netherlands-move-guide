import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { GUIDE_NAV } from '../content/guides'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function GuideMenu() {
  const { pathname } = useLocation()
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const current = GUIDE_NAV.find((guide) => guide.href === pathname)

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative min-w-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 max-w-full items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900"
      >
        <span className="truncate">{current && current.id !== 'start' ? current.title : t('guidesNav')}</span>
        <svg className="size-3.5 shrink-0 opacity-70" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>
      {open ? (
        <ul
          role="list"
          className={`absolute top-full z-[70] mt-1 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg ${
            isRTL ? 'left-0' : 'right-0'
          }`}
        >
          {GUIDE_NAV.map((guide) => {
            const active = guide.href === pathname
            return (
              <li key={guide.id}>
                <Link
                  to={guide.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2.5 text-sm ${
                    active ? 'bg-gray-100 font-semibold text-gray-950' : 'text-gray-700 hover:bg-gray-50'
                  } ${isRTL ? 'text-right' : 'text-left'}`}
                >
                  {guide.title}
                </Link>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

export default GuideMenu
