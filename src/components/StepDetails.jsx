import { PortableText } from '@portabletext/react'
import { Link } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { Lightbulb } from 'lucide-react'
import { AlertTriangle, Briefcase, ChevronRight } from './icons'
import Sign from './Sign'
import { readHowTo, readOfficialLink, readWhatToBring } from '../content/stepDetails'
import { readLines, splitHowTo } from '../content/stepSections'
import { inLanguage, pageForStep } from '../content/usefulPages'

function StepHeading({ children }) {
  return <p className="mb-1 mt-4 text-sm font-semibold text-gray-900 first:mt-0">{children}</p>
}

const portableTextComponents = {
  block: {
    h1: StepHeading,
    h2: StepHeading,
    h3: StepHeading,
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
    bullet: ({ children }) => <ul className="mb-2 list-disc space-y-1 ps-5 text-sm leading-relaxed text-gray-700">{children}</ul>,
    number: ({ children }) => <ol className="mb-2 list-decimal space-y-1 ps-5 text-sm leading-relaxed text-gray-700">{children}</ol>,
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

function FieldLabel({ children, icon: Icon = null }) {
  return (
    <p className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-gray-900">
      {Icon ? <Icon className="size-4 shrink-0" aria-hidden /> : null}
      {children}
    </p>
  )
}

function Lines({ label, lines, icon, box }) {
  if (!lines.length) return null
  return (
    <div className={`rounded-lg p-3 ${box}`}>
      <FieldLabel icon={icon}>{label}</FieldLabel>
      <ul className="list-disc space-y-1 ps-5 text-sm leading-relaxed text-gray-700">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

/** What to do comes first. The background is there for whoever wants it. */
function StepDetails({ step }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const howTo = readHowTo(step)
  const officialLink = readOfficialLink(step)
  const whatToBring = readWhatToBring(step)
  const related = pageForStep(step.title)
  const warnings = readLines(step.warning)
  const tips = readLines(step.tip)
  const { toDo, background } =
    howTo?.kind === 'blocks'
      ? splitHowTo(howTo.value, { hasDeadline: Boolean(step.deadline) })
      : { toDo: [], background: [] }

  if (!howTo && !officialLink && !whatToBring && !related && !warnings.length && !tips.length) return null

  return (
    <div className="mt-3 space-y-4 text-start">
      {howTo?.kind === 'text' ? (
        <div>
          <FieldLabel>{t('stepHowTo')}</FieldLabel>
          <div className="space-y-2 text-sm leading-relaxed text-gray-700">
            {howTo.text.split(/\n\n+/).map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line">
                <LinkedText text={paragraph} />
              </p>
            ))}
          </div>
        </div>
      ) : null}
      {toDo.length ? (
        <div>
          <PortableText value={toDo} components={portableTextComponents} />
        </div>
      ) : null}

      {whatToBring ? (
        <div className="rounded-lg bg-[#E8F0FA] p-3">
          <FieldLabel icon={Briefcase}>{t('stepWhatToBring')}</FieldLabel>
          <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">{whatToBring}</p>
        </div>
      ) : null}

      {officialLink ? (
        <a
          href={officialLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sign px-4 py-2 text-sm font-semibold text-white hover:bg-sign-dark"
        >
          <span>{officialLink.title || t('stepOfficialPage')}</span>
          <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      ) : null}

      <Lines label={t('stepWatchOut')} lines={warnings} icon={AlertTriangle} box="bg-[#FCE8EB]" />
      <Lines label={t('stepTips')} lines={tips} icon={Lightbulb} box="bg-[#E6F4EA]" />

      {related ? (
        <Link
          to={related.href}
          className="flex min-h-11 items-center gap-1 text-sm font-semibold text-sign underline underline-offset-4"
        >
          <Sign place={related.href.slice(1).split('#')[0]} size="small" className="me-1" />
          {inLanguage(related.title, language)}
          <ChevronRight className="size-4 shrink-0 rtl:rotate-180" aria-hidden />
        </Link>
      ) : null}

      {background.length ? (
        <details>
          <summary className="inline-block cursor-pointer py-2 text-sm font-medium text-gray-700 underline underline-offset-4">
            {t('stepBackground')}
          </summary>
          <div className="mt-1">
            <PortableText value={background} components={portableTextComponents} />
          </div>
        </details>
      ) : null}
    </div>
  )
}

export default StepDetails
