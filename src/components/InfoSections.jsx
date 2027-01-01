import { ChevronRight } from 'lucide-react'
import Pictogram from './Pictogram'
import PictureLink from './PictureLink'

/** The heading of a group, with the picture of its subject if it has one. */
export function GroupHeading({ id, picture = '', as = 'h2', className = '', children }) {
  const Heading = as
  return (
    <Heading id={id} className={`flex scroll-mt-20 items-center gap-2.5 text-lg font-bold ${className}`}>
      {picture ? <Pictogram name={picture} className="size-7" /> : null}
      <span className="min-w-0">{children}</span>
    </Heading>
  )
}

/** A row that leads to another page. */
export function LinkRow({ to, state, title, text = '', picture = '', onClick }) {
  return (
    <li className="border-b border-gray-200 last:border-b-0">
      <PictureLink to={to} state={state} onClick={onClick} className="group flex min-h-14 touch-manipulation items-center gap-3 py-3">
        {picture ? <Pictogram name={picture} /> : null}
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug group-hover:text-sign">{title}</span>
          {text ? <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{text}</span> : null}
        </span>
        <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
      </PictureLink>
    </li>
  )
}
