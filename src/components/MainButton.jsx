import { ChevronRight, ExternalLink } from 'lucide-react'
import SheetLink from './SheetLink'

const LOOK =
  'inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-xl bg-due px-4 py-2 text-sm font-semibold text-head hover:brightness-110'

/** The one thing to do next, at most one per item. `href` is another website, `to` is an answer or page of ours. */
function MainButton({ href = '', to = '', children }) {
  if (to) {
    return (
      <SheetLink to={to} className={LOOK}>
        {children}
        <ChevronRight className="size-4 shrink-0 rtl:rotate-180" aria-hidden />
      </SheetLink>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LOOK}>
      {children}
      <ExternalLink className="size-4 shrink-0" aria-hidden />
    </a>
  )
}

export default MainButton
