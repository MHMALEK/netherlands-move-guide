import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { GUIDE_NAV } from '../content/guides'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import Sign from './Sign'
import { useTranslations } from '../utils/translations'

function GuideMenu() {
  const { pathname } = useLocation()
  const { language } = useLocale()
  const t = useTranslations(language)
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const groups = [
    { title: t('guidesNav'), items: GUIDE_NAV },
    {
      title: t('usefulPages'),
      items: USEFUL_PAGES.map((page) => ({ ...page, title: inLanguage(page.title, language) })),
    },
  ]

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
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 max-w-full items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-white hover:bg-white/15"
      >
        <span className="truncate">{t('menu')}</span>
        <svg className="size-3.5 shrink-0 opacity-70" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>
      {open ? (
        <div className="fixed inset-x-3 top-14 z-[70] mt-1 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-xl border border-gray-200 bg-white py-2 text-start shadow-lg sm:absolute sm:inset-x-auto sm:start-0 sm:top-full sm:w-72">
          {groups.map((group) => (
            <div key={group.title} className="border-gray-200 [&+&]:mt-2 [&+&]:border-t [&+&]:pt-2">
              <p className="px-4 py-1.5 text-xs font-semibold text-gray-600">{group.title}</p>
              <ul>
                {group.items.map((item) => {
                  const active = item.href === pathname
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.href}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                        className={`flex min-h-11 items-center gap-3 px-4 text-sm ${
                          active ? 'bg-gray-100 font-semibold text-gray-950' : 'text-gray-800 hover:bg-gray-50'
                        }`}
                      >
                        {item.id === 'start' ? <span className="size-7 shrink-0" aria-hidden /> : <Sign place={item.id} size="small" />}
                        <bdi>{item.title}</bdi>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default GuideMenu
