import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navigation from './Navigation'
import UsefulPages from './UsefulPages'
import { LocaleProvider } from '../contexts/LocaleContext'

function Collection({ kicker, title, intro, items }) {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = `${title} — hometo.nl`
  }, [title])

  // `/scams#rental-fraud` opens at that entry.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <div className="min-h-screen bg-gray-50 text-stone-950">
      <Navigation showChecklist={false} />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{kicker}</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-stone-600">{intro}</p>

        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li key={item.id} id={item.id} className="scroll-mt-20 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-lg font-semibold leading-snug">{item.term}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">{item.meaning}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(item.phones ?? []).map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\D/g, '')}`}
                    className="inline-flex min-h-11 items-center rounded-xl bg-stone-900 px-4 text-sm font-semibold text-white"
                  >
                    Call {phone}
                  </a>
                ))}
                <a
                  href={item.officialLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-xl border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800 hover:border-stone-900"
                >
                  {item.officialLink.title}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <UsefulPages />
      </main>
    </div>
  )
}

function StoredCollection(props) {
  return (
    <LocaleProvider>
      <Collection {...props} />
    </LocaleProvider>
  )
}

export default StoredCollection
