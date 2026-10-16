import { PortableText } from '@portabletext/react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { applySettleInOfficial } from '../content/settleInLinks'
import { readHowTo, readOfficialLink, readWhatToBring } from '../content/stepDetails'

const portableTextComponents = {
  block: {
    h1: ({ children }) => <h1 className="text-lg font-semibold mt-4 mb-2 text-gray-900">{children}</h1>,
    h2: ({ children }) => <h2 className="text-base font-semibold mt-3 mb-2 text-gray-900">{children}</h2>,
    h3: ({ children }) => <h3 className="text-sm font-semibold mt-3 mb-1 text-gray-900">{children}</h3>,
    normal: ({ children }) => <p className="mb-2 leading-relaxed text-sm text-gray-700">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-600 bg-gray-50 py-2 rounded-r">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target={value?.blank ? '_blank' : '_self'}
        rel={value?.blank ? 'noopener noreferrer' : undefined}
        className="text-gray-700 hover:text-gray-900 underline"
      >
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc mb-3 space-y-1 text-gray-700 list-inside">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal mb-3 space-y-1 text-gray-700 list-inside">{children}</ol>,
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      return (
        <figure className="my-4">
          <img src={value.asset.url} alt={value.alt || ''} className="w-full rounded-lg shadow-sm" />
          {value.caption && (
            <figcaption className="text-sm text-gray-500 mt-2 text-center">{value.caption}</figcaption>
          )}
        </figure>
      )
    },
  },
}

function LinkedText({ text }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g)
  return parts.map((part, index) => {
    if (!/^https?:\/\//.test(part)) return <span key={index}>{part}</span>
    const url = part.replace(/[).,]+$/, '')
    const trailing = part.slice(url.length)
    return (
      <span key={index}>
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
          {url}
        </a>
        {trailing}
      </span>
    )
  })
}

function FieldLabel({ children }) {
  return (
    <p className="mb-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-500">
      {children}
    </p>
  )
}

function StepDetails({ step }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const shown = applySettleInOfficial(step)
  const howTo = readHowTo(shown)
  const officialLink = readOfficialLink(shown)
  const whatToBring = readWhatToBring(shown)

  if (!howTo && !officialLink && !whatToBring) return null

  const align = isRTL ? 'text-right' : 'text-left'

  return (
    <div className={`mt-2.5 sm:mt-3 space-y-3 sm:space-y-4 ${align}`}>
      {howTo ? (
        <div>
          <FieldLabel>{t('stepHowTo')}</FieldLabel>
          {howTo.kind === 'text' ? (
            <div className="text-xs sm:text-sm text-gray-700 leading-relaxed space-y-2">
              {howTo.text.split(/\n\n+/).map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">
                  <LinkedText text={paragraph} />
                </p>
              ))}
            </div>
          ) : (
            <div className={`prose prose-sm max-w-none text-gray-700 ${isRTL ? 'prose-rtl' : 'prose-ltr'}`}>
              <PortableText value={howTo.value} components={portableTextComponents} />
            </div>
          )}
        </div>
      ) : null}

      {whatToBring ? (
        <div>
          <FieldLabel>{t('stepWhatToBring')}</FieldLabel>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">{whatToBring}</p>
        </div>
      ) : null}

      {officialLink ? (
        <a
          href={officialLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md sm:rounded-lg hover:bg-gray-200 transition-all shadow-sm hover:shadow-md"
        >
          <span>{officialLink.title || t('stepOfficialPage')}</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      ) : null}
    </div>
  )
}

export default StepDetails
