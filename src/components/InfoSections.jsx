import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/** The picture tells the rows apart. Only urgent help has a colour of its own. */
export function IconTile({ icon, urgent = false }) {
  const Picture = icon
  return (
    <span
      aria-hidden
      className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${urgent ? 'bg-red-100 text-red-700' : 'bg-sign-tint text-sign'}`}
    >
      <Picture className="size-[1.375rem]" />
    </span>
  )
}

/** A row that leads to another page. */
export function LinkRow({ to, state, title, text = '', icon = null, onClick }) {
  return (
    <li className="border-b border-gray-200 last:border-b-0">
      <Link to={to} state={state} onClick={onClick} className="group flex min-h-14 touch-manipulation items-center gap-3 py-3">
        {icon}
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug group-hover:text-sign">{title}</span>
          {text ? <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{text}</span> : null}
        </span>
        <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
      </Link>
    </li>
  )
}
