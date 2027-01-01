import { Check, ChevronDown } from 'lucide-react'
import Reveal from './Reveal'

/** The line that ties the parts of a plan together. */
export function Timeline({ children }) {
  return <ol className="mt-6">{children}</ol>
}

/**
 * A part of the move: its mark on the line, a heading that opens and closes it, and its cards.
 * `share` is how much of it is done, from 0 to 1: the line fills up with it, next to the card that was just ticked.
 */
export function Stage({ id, icon, title, share = 0, note = '', badge = '', count, current = false, open, onToggle, children }) {
  return (
    <li className="relative pb-7 ps-9 last:pb-0 sm:ps-12">
      <span aria-hidden className="absolute bottom-0 start-[0.8125rem] top-4 w-0.5 bg-line sm:start-[1.0625rem]">
        <span
          className="absolute inset-x-[-1px] top-0 rounded-full bg-done transition-[height] duration-500 ease-out"
          style={{ height: `${share * 100}%` }}
        />
      </span>
      <span
        aria-hidden
        className={`absolute start-0 top-1.5 flex size-7 items-center justify-center rounded-full border-2 transition-colors duration-300 sm:top-0 [&_svg]:size-4 sm:[&_svg]:size-5 sm:size-9 ${
          share === 1 ? 'border-done bg-done text-white' : current ? 'border-sign bg-sign text-white' : 'border-line bg-white text-gray-700'
        }`}
      >
        {share === 1 ? <Check strokeWidth={3} /> : icon}
      </span>
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`stage-${id}`}
          onClick={onToggle}
          className="flex min-h-11 w-full touch-manipulation items-start gap-3 pt-1.5 text-start sm:pt-1"
        >
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-lg font-bold leading-7">{title}</span>
              {badge ? (
                <span className="rounded-full bg-sign px-2.5 py-0.5 text-xs font-semibold text-white">{badge}</span>
              ) : null}
            </span>
            <span className="ph-no-capture block text-sm font-normal text-gray-700">
              <span className="block">{count}</span>
              {note ? <span className="block first-letter:uppercase">{note}</span> : null}
            </span>
          </span>
          <ChevronDown className={`turn mt-1 size-5 shrink-0 text-gray-600 ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h2>
      <Reveal id={`stage-${id}`} open={open}>
        <div className="pt-3">
          <ul className="panel !px-0">{children}</ul>
        </div>
      </Reveal>
    </li>
  )
}
