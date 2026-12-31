import { couldReadPersian, PERSIAN_BASE, writeLanguage } from '../content/siteLanguage'
import { keepSearchOnLoad, writeVisit } from '../content/visitMemory'
import { useLocale } from '../contexts/LocaleContext'

/** A Persian search on an English page: the same search on the Persian site is one tap away. */
function PersianOffer({ query }) {
  const { language } = useLocale()
  if (!couldReadPersian(language, query)) return null
  return (
    <a
      href={`${PERSIAN_BASE}/start`}
      lang="fa"
      dir="rtl"
      hrefLang="fa"
      onClick={() => {
        writeLanguage('fa')
        writeVisit('/start', 'query', query)
        keepSearchOnLoad()
      }}
      className="press mt-6 flex min-h-12 touch-manipulation items-center justify-between gap-3 rounded-xl border border-sign bg-white px-4 py-2 font-semibold text-sign hover:bg-sign-tint"
    >
      نتیجه‌ها را به فارسی ببینید
      <span aria-hidden>←</span>
    </a>
  )
}

export default PersianOffer
