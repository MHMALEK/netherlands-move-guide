import { ChevronRight } from 'lucide-react'
import { helpLink } from '../content/helpLinks'
import { useLocale } from '../contexts/LocaleContext'
import SheetLink from './SheetLink'

/** Pages to read or apps to get, one line each. `kinds` also says whether it is a question, an app or an article. */
function HelpRows({ hrefs, kinds = false }) {
  const { language } = useLocale()
  return (
    <ul>
      {hrefs.map((href) => {
        const { to, title, kind } = helpLink(href, language)
        return (
          <li key={to} className="border-b border-gray-300 last:border-b-0">
            <SheetLink to={to} className="group flex min-h-14 touch-manipulation items-center gap-3 py-2.5">
              <span className="min-w-0 flex-1">
                {kinds ? <span className="block text-sm text-gray-600">{kind}</span> : null}
                <span className="block font-semibold leading-snug text-sign underline-offset-4 group-hover:underline">{title}</span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
            </SheetLink>
          </li>
        )
      })}
    </ul>
  )
}

export default HelpRows
