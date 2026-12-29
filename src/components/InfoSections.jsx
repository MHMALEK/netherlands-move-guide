import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'

/** A row that leads to another page. */
export function LinkRow({ to, state, title, text = '', onClick }) {
  return (
    <li className="border-b border-gray-200">
      <Link to={to} state={state} onClick={onClick} className="group flex min-h-14 touch-manipulation items-center gap-3 py-3">
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug group-hover:text-sign">{title}</span>
          {text ? <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{text}</span> : null}
        </span>
        <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
      </Link>
    </li>
  )
}

function InfoSections() {
  const { language } = useLocale()
  return (
    <ul>
      {USEFUL_PAGES.map((page) => (
        <LinkRow
          key={page.id}
          to={page.href}
          title={inLanguage(page.title, language)}
          text={inLanguage(page.summary, language)}
        />
      ))}
    </ul>
  )
}

export default InfoSections
