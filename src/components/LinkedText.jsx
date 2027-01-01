import { X } from 'lucide-react'
import { createContext, useContext, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { cardPlace } from '../content/cardPlace'
import { englishProps } from '../content/usefulPages'
import { linkWords } from '../content/wordLinks'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { InsideLink } from './Entry'

const WordLinksContext = createContext({ partsOf: new Map(), open: null })

/** A few lines beside the word that was tapped. The rest is on the page it links to, and Back returns to this line. */
function WordCard({ entry, word, onClose }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const card = useRef(null)
  const title = useId()

  useLayoutEffect(() => {
    const dialog = card.current
    const place = ({ left, top }) => {
      dialog.style.left = `${left + window.scrollX}px`
      dialog.style.top = `${top + window.scrollY}px`
    }
    // Opening moves focus into the card, and the browser scrolls to it. So it must be near the word before it has a size.
    place({ left: 0, top: word.top })
    dialog.showModal()
    const { clientWidth: width, clientHeight: height } = document.documentElement
    place(cardPlace(word, { width: dialog.offsetWidth, height: dialog.offsetHeight }, { width, height }))
    // After the text turns or the window changes size, the word is somewhere else.
    const close = () => dialog.close()
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [word])

  return (
    <dialog
      ref={card}
      aria-labelledby={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget || event.target.closest('a')) event.currentTarget.close()
      }}
      className="word-card no-print absolute right-auto m-0 max-h-[70dvh] w-80 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-xl border border-gray-300 bg-white p-0 text-start text-base font-normal text-gray-950 shadow-xl backdrop:bg-gray-950/15"
    >
      <div {...englishProps(entry.language === 'en', language)} className="px-4 pb-1">
        <div className="flex items-start gap-2 pt-1">
          <h2 id={title} className="min-w-0 flex-1 pt-2.5 font-bold leading-snug">
            {entry.title}
          </h2>
          <button
            type="button"
            onClick={() => card.current.close()}
            aria-label={t('cardClose')}
            className="-me-3 inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-gray-800">{entry.text}</p>
        <div className="mt-2 flex flex-col items-start border-t border-gray-200 pt-1">
          <InsideLink to={entry.href}>{t(entry.href.startsWith('/words') ? 'wordFull' : 'wordSteps')}</InsideLink>
          {entry.ask ? <InsideLink to={entry.ask.href}>{entry.ask.title}</InsideLink> : null}
        </div>
      </div>
    </dialog>
  )
}

/**
 * Around a text whose words may link to their explanation. `texts` are all its paragraphs and list items, in reading
 * order: over all of them together only the first mention of a word links.
 */
export function WordLinks({ texts, children }) {
  const { language } = useLocale()
  const [shown, setShown] = useState(null)
  const all = JSON.stringify(texts)

  const value = useMemo(() => {
    const list = JSON.parse(all)
    const parts = linkWords(list, language)
    const partsOf = new Map()
    // A sentence that is there twice keeps the links of the first time.
    list.forEach((text, index) => {
      if (!partsOf.has(text)) partsOf.set(text, parts[index])
    })
    return { partsOf, open: setShown }
  }, [all, language])

  return (
    <WordLinksContext.Provider value={value}>
      {children}
      {shown ? <WordCard {...shown} onClose={() => setShown(null)} /> : null}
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
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
          open({ entry, word: { left, right, top, bottom } })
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
