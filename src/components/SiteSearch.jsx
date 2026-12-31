import { Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import SearchField from './SearchField'
import SearchResults from './SearchResults'
import TopicChips from './TopicChips'

/** The search button in the header of every page. It opens over the page, so closing it loses nothing. */
function SiteSearch() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { key } = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const dialog = useRef(null)
  const field = useRef(null)
  const results = useRef(null)
  const searching = query.trim().length >= 2

  // Opening a result, or going back, shows the page.
  useEffect(() => {
    dialog.current?.close()
  }, [key])

  // Focus inside the tap itself: otherwise an iPhone does not show its keyboard.
  const open = () => {
    dialog.current.showModal()
    field.current.focus()
    field.current.select()
    setIsOpen(true)
  }
  const search = (text) => {
    setQuery(text)
    results.current.scrollTop = 0
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={t('navSearch')}
        aria-haspopup="dialog"
        className="inline-flex size-11 shrink-0 touch-manipulation items-center justify-center gap-2 rounded-full bg-white/15 text-sm font-semibold hover:bg-white/25 focus-visible:outline-white sm:w-auto sm:px-4"
      >
        <Search className="size-5" aria-hidden />
        <span className="hidden sm:inline">{t('navSearch')}</span>
      </button>
      <dialog
        ref={dialog}
        aria-label={t('navSearch')}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="ph-no-capture m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-gray-950 backdrop:bg-gray-950/50 sm:mx-auto sm:mt-16 sm:h-fit sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="flex h-full flex-col pt-[env(safe-area-inset-top)] sm:max-h-[calc(100dvh-8rem)] sm:pt-0">
          <form
            role="search"
            // Everything is already found while typing. Enter only puts the phone's keyboard away.
            onSubmit={(event) => {
              event.preventDefault()
              field.current.blur()
            }}
            className="safe-x border-b border-gray-300 bg-white"
          >
            <div className="flex items-center gap-1 py-2 pe-2 ps-4 sm:ps-5">
              <div className="min-w-0 flex-1">
                <SearchField
                  ref={field}
                  id="site-search"
                  value={query}
                  onChange={search}
                  label={t('homeSearchLabel')}
                  placeholder={t('homeSearchExample')}
                />
              </div>
              <button
                type="button"
                onClick={() => dialog.current.close()}
                className="inline-flex min-h-11 shrink-0 touch-manipulation items-center rounded-lg px-3 text-[0.9375rem] font-semibold text-sign hover:underline"
              >
                {t('cardClose')}
              </button>
            </div>
          </form>
          <div ref={results} className={`safe-x min-h-0 flex-1 overflow-y-auto overscroll-contain ${searching ? '' : 'bg-white'}`}>
            {/* Room below on a phone, so the last result can be scrolled above the keyboard. */}
            <div className="px-4 pb-[45dvh] sm:px-5 sm:pb-6">
              {!isOpen ? null : searching ? <SearchResults query={query.trim()} /> : <TopicChips />}
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default SiteSearch
