import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function StoredCollection({ kicker, title, intro, items }) {
  useEffect(() => {
    document.title = `${title} — hometo.nl`
  }, [title])

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-stone-950">
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-white">
        <div className="h-1 bg-stone-900" aria-hidden />
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/start" className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-stone-900 text-sm font-bold text-white">
              H
            </span>
            <span className="truncate text-base font-semibold tracking-tight">hometo.nl</span>
          </Link>
          <Link
            to="/start"
            className="shrink-0 rounded-full border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:border-stone-900 hover:text-stone-950"
          >
            What do you need?
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{kicker}</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-stone-600">{intro}</p>

        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li key={item.id} className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-lg font-semibold leading-snug">{item.term}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">{item.meaning}</p>
              <a
                href={item.officialLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex rounded-xl border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800 hover:border-stone-900"
              >
                {item.officialLink.title}
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

export default StoredCollection
