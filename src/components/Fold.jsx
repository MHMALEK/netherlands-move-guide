import { ChevronDown } from 'lucide-react'
import Pictogram from './Pictogram'

/** A closed part inside a page, `<details>` with the same arrow as every other row that opens. `quiet` is for what few people need. */
function Fold({ summary, note = '', picture = '', quiet = false, className = '', children, ...props }) {
  return (
    <details className={`group/fold ${className}`} {...props}>
      <summary
        className={`flex cursor-pointer touch-manipulation list-none items-center gap-3 [&::-webkit-details-marker]:hidden ${
          quiet ? 'min-h-11 py-2 text-sm font-semibold text-gray-700' : 'min-h-14 py-3 font-semibold leading-snug'
        }`}
      >
        {picture ? <Pictogram name={picture} className="size-8" /> : null}
        <span className="min-w-0 flex-1">
          <span className="block first-letter:uppercase">{summary}</span>
          {note ? <span className="mt-0.5 block text-sm font-normal text-gray-600">{note}</span> : null}
        </span>
        <ChevronDown className="size-5 shrink-0 text-gray-500 group-open/fold:rotate-180" aria-hidden />
      </summary>
      {children}
    </details>
  )
}

export default Fold
