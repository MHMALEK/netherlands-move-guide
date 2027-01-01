import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { headFor } from '../content/pageHead'
import { parentOf } from '../content/subjects'
import { useLocale } from '../contexts/LocaleContext'
import { noteHead } from '../server/renderNotes'
import { showTitle } from '../utils/documentHead'
import Pictogram from './Pictogram'

/** The page above this one. A fixed link, so it also works for someone who arrived from a search engine. */
function ParentLink({ to, children }) {
  return (
    <Link
      to={to}
      state={{ keepPlace: true }}
      className="no-print -ms-1.5 mb-1 inline-flex min-h-11 items-center gap-0.5 rounded-lg pe-2 text-[0.9375rem] font-medium text-sign hover:underline"
    >
      <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
      {children}
    </Link>
  )
}

/** The white band under the header that says where you are. The page above it comes from the map in subjects.js, `parent` is `{ to, label }` for a page that is not on it. `picture` is a name from pictograms.js.
 * `lead` is what stands above the title, `dark` is for Home.
 * `head` is `{ title, description }` for search engines, where the words on the page say too little on their own. */
function PageTitle({ title, intro = '', parent: given = null, picture = '', urgent = false, head = null, lead = null, dark = false, children = null }) {
  const { pathname } = useLocation()
  const { language } = useLocale()
  const parent = parentOf(pathname, language) ?? given
  const { title: headTitle, description } = headFor({ pathname, language, title: head?.title ?? title, description: head?.description ?? intro })
  if (import.meta.env.SSR && title) noteHead({ title: headTitle, description })

  useEffect(() => {
    if (title) showTitle({ title: headTitle, description })
  }, [title, headTitle, description])

  return (
    <div className={`page-band mb-6 pb-6 ${dark ? 'page-band-dark text-white' : ''} ${parent ? 'pt-3' : 'pt-7'}`}>
      {picture ? (
        <Pictogram name={picture} urgent={urgent} className="page-picture absolute end-0 top-3 size-12 sm:top-6 sm:size-24" />
      ) : null}
      {parent ? <ParentLink to={parent.to}>{parent.label}</ParentLink> : null}
      {lead}
      {title ? <h1 className={`text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl ${dark ? '' : 'text-head'} ${picture ? 'sm:pe-28' : ''}`}>{title}</h1> : null}
      {intro ? <p className={`mt-2 leading-relaxed ${dark ? 'text-white/85' : 'text-gray-600'} ${picture ? 'sm:pe-28' : ''}`}>{intro}</p> : null}
      {children}
    </div>
  )
}

export default PageTitle
