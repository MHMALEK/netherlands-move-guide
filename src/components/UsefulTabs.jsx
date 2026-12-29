import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useTranslations } from '../utils/translations'
import Sign from './Sign'

/** The useful pages as plain links on every page: a row that slides on a phone, in the header on a computer. */
function UsefulTabs({ inHeader = false }) {
  const { pathname } = useLocation()
  const { language } = useLocale()
  const t = useTranslations(language)
  const listRef = useRef(null)

  // On a phone the open page can sit outside the row.
  useEffect(() => {
    listRef.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [pathname])

  if (inHeader) {
    return (
      <ul aria-label={t('usefulPages')} className="hidden min-w-0 items-center lg:flex">
        {USEFUL_PAGES.map((page) => {
          const active = page.href === pathname
          return (
            <li key={page.id}>
              <Link
                to={page.href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-sm font-semibold ${
                  active ? 'bg-white text-gray-950' : 'text-white hover:bg-white/15'
                }`}
              >
                <Sign place={page.id} size="small" className="!hidden ring-1 ring-white/40 xl:!flex" />
                {inLanguage(page.short, language)}
              </Link>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <nav aria-label={t('usefulPages')} className="border-b border-gray-200 bg-white lg:hidden">
      <ul ref={listRef} className="hide-scrollbar flex gap-1 overflow-x-auto px-2 py-1.5">
        {USEFUL_PAGES.map((page) => {
          const active = page.href === pathname
          return (
            <li key={page.id} className="shrink-0">
              <Link
                to={page.href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-gray-900 ${
                  active ? 'bg-gray-200' : ''
                }`}
              >
                <Sign place={page.id} size="small" />
                {inLanguage(page.short, language)}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default UsefulTabs
