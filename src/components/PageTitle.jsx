import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

/** The page above this one. A fixed link, so it also works for someone who arrived from a search engine. */
export function ParentLink({ to, children }) {
  return (
    <Link
      to={to}
      state={{ keepPlace: true }}
      className="no-print -ms-1.5 inline-flex min-h-11 items-center gap-0.5 rounded-lg pe-2 text-[0.9375rem] font-medium text-sign hover:underline"
    >
      <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
      {children}
    </Link>
  )
}

function PageTitle({ title, intro = '' }) {
  useEffect(() => {
    document.title = `${title} — hometo.nl`
  }, [title])

  return (
    <>
      <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl">{title}</h1>
      {intro ? <p className="mt-2 leading-relaxed text-gray-600">{intro}</p> : null}
    </>
  )
}

export default PageTitle
