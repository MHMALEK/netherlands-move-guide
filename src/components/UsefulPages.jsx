import { Link, useLocation } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useTranslations } from '../utils/translations'
import { ChevronRight } from './icons'
import Sign from './Sign'

/** The pages that help in any guide. The one that is open is left out. */
function UsefulPages({ className = 'mt-10' }) {
  const { pathname } = useLocation()
  const { language } = useLocale()
  const t = useTranslations(language)

  return (
    <nav className={className} aria-labelledby="useful-pages">
      <h2 id="useful-pages" className="text-xl font-bold text-gray-950">
        {t('usefulPages')}
      </h2>
      <ul className="mt-3 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-300 bg-white">
        {USEFUL_PAGES.filter((page) => page.href !== pathname).map((page) => (
          <li key={page.id}>
            <Link to={page.href} className="flex min-h-14 items-center gap-3 px-4 py-3 text-start hover:bg-gray-50">
              <Sign place={page.id} />
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold leading-snug text-gray-900">
                  {inLanguage(page.title, language)}
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-gray-600">
                  {inLanguage(page.summary, language)}
                </span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default UsefulPages
