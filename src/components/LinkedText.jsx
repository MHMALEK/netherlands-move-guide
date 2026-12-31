import { ChevronRight, X } from 'lucide-react'
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { englishProps } from '../content/usefulPages'
import { linkWords } from '../content/wordLinks'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { EntryBody, InsideLink } from './Entry'

const NONE = { partsOf: new Map(), open: null }
const WordLinksContext = createContext(NONE)

/** The explanation of one word or question. It lies over the page, so closing it is back at the same line. */
function WordCard({ ref, entry, onOpen }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const isWord = entry?.href.startsWith('/words')

  return (
    <dialog
      ref={ref}
      aria-labelledby="word-card-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="word-card no-print mx-0 mb-0 mt-auto max-h-[85dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl bg-white p-0 text-gray-950 backdrop:bg-gray-950/50 sm:m-auto sm:max-w-lg sm:rounded-2xl"
    >
      {entry ? (
        <div className="safe-x">
          <div {...englishProps(entry.language === 'en', language)} className="px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-5">
            <div className="sticky top-0 flex items-start gap-3 bg-white pt-3">
              <h2 id="word-card-title" className="min-w-0 flex-1 py-2 text-lg font-bold leading-snug">
                {entry.title}
              </h2>
              <button
                type="button"
                onClick={() => ref.current.close()}
                aria-label={t('cardClose')}
                className="-me-2 inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <p className="mb-3 leading-relaxed text-gray-800">{entry.text}</p>
            <EntryBody {...entry} />
            <div className="border-t border-gray-200 pt-2">
              {entry.ask ? (
                <button
                  type="button"
                  onClick={() => onOpen(entry.ask)}
                  className="group flex min-h-12 w-full touch-manipulation items-center gap-2 py-2 text-start"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-gray-600">{t('wordAsk')}</span>
                    <span className="block font-semibold group-hover:text-sign">{entry.ask.title}</span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
                </button>
              ) : null}
              <InsideLink to={entry.href}>{t(isWord ? 'wordAllWords' : 'wordAllHow')}</InsideLink>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}

/**
 * Around a text whose words may link to their explanation. `texts` are all its paragraphs and list items, in reading
 * order: over all of them together only the first mention of a word links.
 */
export function WordLinks({ texts, children }) {
  const { language } = useLocale()
  const { key } = useLocation()
  const [entry, setEntry] = useState(null)
  const card = useRef(null)
  const all = JSON.stringify(texts)

  const value = useMemo(() => {
    const list = JSON.parse(all)
    const parts = linkWords(list, language)
    const partsOf = new Map()
    // A sentence that is there twice keeps the links of the first time.
    list.forEach((text, index) => {
      if (!partsOf.has(text)) partsOf.set(text, parts[index])
    })
    return {
      partsOf,
      open: (next) => {
        setEntry(next)
        if (!card.current.open) card.current.showModal()
        card.current.scrollTop = 0
      },
    }
  }, [all, language])

  // A link in the card opens its page.
  useEffect(() => {
    card.current?.close()
  }, [key])

  return (
    <WordLinksContext.Provider value={value}>
      {children}
      <WordCard ref={card} entry={entry} onOpen={value.open} />
    </WordLinksContext.Provider>
  )
}

/** One of the `texts` of the `WordLinks` around it. Any other text shows as it is. */
function LinkedText({ children }) {
  const { partsOf, open } = useContext(WordLinksContext)
  const parts = partsOf.get(children)
  if (!parts) return children

  return parts.map(({ text, entry }, index) =>
    entry ? (
      // A real link, for a new tab and for search engines. A plain tap stays on the page.
      <Link
        key={index}
        to={entry.href}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          open(entry)
        }}
        className="word-link font-medium text-sign underline decoration-dotted decoration-from-font underline-offset-4 hover:decoration-solid"
      >
        {text}
      </Link>
    ) : (
      text
    ),
  )
}

export default LinkedText
