import { Children } from 'react'
import { PortableText } from '@portabletext/react'
import { Link } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { ChevronRight, ExternalLink } from 'lucide-react'
import { readHowTo, readOfficialLink, readWhatToBring } from '../content/stepDetails'
import { readLines, splitHowTo } from '../content/stepSections'
import { lineParts, stepTexts } from '../content/stepTexts'
import { englishProps, inLanguage, pageForStep } from '../content/usefulPages'
import KeptDetails from './KeptDetails'
import LinkedText, { WordLinks } from './LinkedText'

function StepHeading({ children }) {
  return <p className="mb-1 mt-4 text-sm font-semibold text-gray-900 first:mt-0">{children}</p>
}

/** The plain words of a stored text. Its bold words and links stay as they are. */
const withWords = (children) => Children.map(children, (child) => (typeof child === 'string' ? <LinkedText>{child}</LinkedText> : child))

const portableTextComponents = {
  block: {
    h1: StepHeading,
    h2: StepHeading,
    h3: StepHeading,
    normal: ({ children }) => <p className="mb-2 leading-relaxed text-sm text-gray-700">{withWords(children)}</p>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-600 bg-gray-50 py-2 rounded-r">{children}</blockquote>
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
  listItem: ({ children }) => <li>{withWords(children)}</li>,
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      return (
        <figure className="my-4">
          <img src={value.asset.url} alt={value.alt || ''} className="w-full rounded-lg shadow-sm" />
          {value.caption && <figcaption className="text-sm text-gray-500 mt-2 text-center">{value.caption}</figcaption>}
        </figure>
      )
    },
  },
}

/** A line whose web addresses can be opened too. */
function Line({ text }) {
  return lineParts(text).map((part, index) => {
    if (!/^https?:\/\//.test(part)) return <LinkedText key={index}>{part}</LinkedText>
    const url = part.replace(/[).,]+$/, '')
    const trailing = part.slice(url.length)
    return (
      <span key={index}>
        <a href={url} dir="ltr" target="_blank" rel="noopener noreferrer" className="break-all underline">
          {url}
        </a>
        {trailing}
      </span>
    )
  })
}

function FieldLabel({ children }) {
  return (
    <p dir="auto" className="mb-1 text-sm font-semibold text-gray-950">
      {children}
    </p>
  )
}

function Lines({ label, lines }) {
  if (!lines.length) return null
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <ul className="list-disc space-y-1 ps-5 text-sm leading-relaxed text-gray-700">
        {lines.map((line) => (
          <li key={line}>
            <Line text={line} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** A guide written as plain lines: `{ title, toDo, background: [{ heading, lines }] }`. Persian steps are stored like this. */
function GuideLines({ lines }) {
  return (
    <ul className="mb-2 list-disc space-y-1 ps-5 text-sm leading-relaxed text-gray-700">
      {lines.map((line) => (
        <li key={line}>
          <Line text={line} />
        </li>
      ))}
    </ul>
  )
}

function GuideBackground({ sections }) {
  return sections.map(({ heading, lines }, index) => (
    <div key={heading ?? index}>
      {heading ? <StepHeading>{heading}</StepHeading> : null}
      {heading && lines.length > 1 ? (
        <GuideLines lines={lines} />
      ) : (
        lines.map((line) => (
          <p key={line} className="mb-2 text-sm leading-relaxed text-gray-700">
            <Line text={line} />
          </p>
        ))
      )}
    </div>
  ))
}

/** What to do comes first. The background is there for whoever wants it. `deadline` is shown above it. */
function StepDetails({ step, deadline = null }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const howTo = readHowTo(step)
  const officialLink = readOfficialLink(step)
  const whatToBring = readWhatToBring(step)
  const related = step.see ?? pageForStep(step.title)
  const warnings = readLines(step.warning)
  const tips = readLines(step.tip)
  const { toDo, background } =
    howTo?.kind === 'blocks' ? splitHowTo(howTo.value, { hasDeadline: Boolean(step.deadline) }) : { toDo: [], background: [] }

  const texts = stepTexts({ step, howTo, whatToBring, toDo, warnings, tips, background })

  return (
    <WordLinks texts={texts}>
      <div lang={step.language} {...englishProps(step.language === 'en', language)} className="space-y-4 text-start">
        {step.summary ? (
          <p className="leading-relaxed text-gray-800">
            <Line text={step.summary} />
          </p>
        ) : null}
        {deadline}
        {!deadline && step.deadline ? (
          <div>
            <FieldLabel>{t('taskWhen')}</FieldLabel>
            <p className="text-sm leading-relaxed text-gray-700">{step.deadline}</p>
          </div>
        ) : null}
        {howTo?.kind === 'text' ? (
          <div>
            <FieldLabel>{t('stepHowTo')}</FieldLabel>
            <div className="space-y-2 text-sm leading-relaxed text-gray-700">
              {howTo.text.split(/\n\n+/).map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">
                  <Line text={paragraph} />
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

        {step.guide?.toDo.length ? (
          <div>
            <StepHeading>{step.guide.title}</StepHeading>
            <GuideLines lines={step.guide.toDo} />
          </div>
        ) : null}

        {whatToBring ? (
          <div>
            <FieldLabel>{t('stepWhatToBring')}</FieldLabel>
            <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">
              <Line text={whatToBring} />
            </p>
          </div>
        ) : null}

        {officialLink ? (
          <a
            href={officialLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-due px-4 py-2 text-sm font-semibold text-head hover:brightness-110"
          >
            <span>{officialLink.title || t('stepOfficialPage')}</span>
            <ExternalLink className="size-4 shrink-0" aria-hidden />
          </a>
        ) : null}

        <Lines label={t('stepWatchOut')} lines={warnings} />
        <Lines label={t('stepTips')} lines={tips} />

        {related ? (
          <Link
            to={related.href}
            className="flex min-h-11 items-center gap-1 text-sm font-semibold text-sign underline-offset-4 hover:underline"
          >
            {inLanguage(related.title, language)}
            <ChevronRight className="size-4 shrink-0 rtl:rotate-180" aria-hidden />
          </Link>
        ) : null}

        {background.length || step.guide?.background.length ? (
          <KeptDetails
            name={`background.${step.id ?? step.title}`}
            summary={t('stepBackground')}
            summaryClass="inline-block cursor-pointer py-2 text-sm font-medium text-gray-700 underline underline-offset-4"
          >
            <div className="mt-1">
              {step.guide ? (
                <GuideBackground sections={step.guide.background} />
              ) : (
                <PortableText value={background} components={portableTextComponents} />
              )}
            </div>
          </KeptDetails>
        ) : null}
      </div>
    </WordLinks>
  )
}

export default StepDetails
