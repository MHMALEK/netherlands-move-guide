import { ChevronDown, ChevronRight, ExternalLink, Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { taskLink } from '../content/taskNames'
import { englishProps } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'
import Pictogram, { LetterTile } from './Pictogram'
import Reveal from './Reveal'

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline'

export function PhoneButton({ phone }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <a
      href={`tel:${phone.replace(/\D/g, '')}`}
      className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-due px-5 font-semibold text-head hover:brightness-110"
    >
      <Phone className="size-4" aria-hidden />
      {t('callPhone').replace('{phone}', phone)}
    </a>
  )
}

export function OutsideLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
      <ExternalLink className="size-4" aria-hidden />
    </a>
  )
}

export function InsideLink({ to, children }) {
  return (
    <Link to={to} className={LINK}>
      {children}
      <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
    </Link>
  )
}

/** One labelled part of an entry. `body` is a sentence or a list of them, numbered when the order matters. */
function Part({ label, body, strong = false, ordered = false, as = 'h4' }) {
  const Heading = as
  const List = ordered ? 'ol' : 'ul'
  return (
    <div className={strong ? 'rounded-xl bg-sign-tint px-4 py-3' : ''}>
      <Heading className="text-sm font-bold text-gray-950">{label}</Heading>
      {Array.isArray(body) ? (
        <List
          className={`mt-1 space-y-1 leading-relaxed text-gray-700 ${
            ordered ? 'list-decimal ps-6 marker:font-semibold marker:text-gray-600' : 'list-disc ps-5 marker:text-gray-400'
          }`}
        >
          {body.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </List>
      ) : (
        <p className="mt-0.5 leading-relaxed text-gray-800">{body}</p>
      )}
    </div>
  )
}

/**
 * What an entry says after its short answer. `parts` are `{ label, body, strong, ordered }`, `links` are
 * `{ href, title }`, `dutch` is the ready Dutch text that goes with it, a `task` leads to its own page, and `own` is the address of the page of the entry itself.
 */
export function EntryBody({ say = '', more = '', parts = [], links = [], see = null, dutch = null, task = '', own = '', headings = 'h4' }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const topic = task ? taskLink(task, language) : null
  return (
    <div className="space-y-3 pb-3">
      {say ? (
        <p className="text-sm text-gray-600">
          {t('soundsLike')} <span className="font-semibold text-gray-900">{say}</span>
        </p>
      ) : null}
      {more ? <p className="leading-relaxed text-gray-800">{more}</p> : null}
      {parts
        .filter((part) => part.body?.length)
        .map((part) => (
          <Part key={part.label} as={headings} {...part} />
        ))}
      <div className="flex flex-wrap gap-x-6">
        {links.map((link) => (
          <OutsideLink key={link.href + link.title} href={link.href}>
            {link.title}
          </OutsideLink>
        ))}
        {dutch ? <InsideLink to={dutch.href}>{dutch.title}</InsideLink> : null}
        {see ? <InsideLink to={see.href}>{see.title}</InsideLink> : null}
        {topic ? <InsideLink to={topic.href}>{topic.title}</InsideLink> : null}
        {own ? <InsideLink to={own}>{t('questionPage')}</InsideLink> : null}
      </div>
    </div>
  )
}

/**
 * A row with the short answer, that opens in place for the rest. `#id` in the address opens it too.
 * `folded` keeps the short answer for after the tap, so that a long list stays easy to scan.
 */
function Entry({ id, title, language: textLanguage = 'en', text, picture = '', letter = '', folded = false, ...rest }) {
  const { language } = useLocale()
  const { hash, key } = useLocation()
  // `true` is open. A key is the visit in which it was closed, so a later link to it opens it again.
  const [state, setState] = useVisitState(`entry.${id}`, null)
  const open = state === true || (hash === `#${id}` && state !== key)

  return (
    <li id={id} {...englishProps(textLanguage === 'en', language)} className="scroll-mt-20 border-b border-gray-200 last:border-b-0">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setState(open ? key : true)}
          className="group flex min-h-14 w-full touch-manipulation items-start gap-3 py-3.5 text-start"
        >
          {picture ? <Pictogram name={picture} className="mt-0.5 size-10" /> : null}
          {letter ? <LetterTile letter={letter} className="mt-0.5 size-10" /> : null}
          <span className="min-w-0 flex-1">
            <span className="block font-semibold leading-snug group-hover:text-sign">{title}</span>
            {folded ? null : <span className="mt-0.5 block text-[0.9375rem] font-normal leading-relaxed text-gray-700">{text}</span>}
          </span>
          <ChevronDown className={`mt-0.5 size-5 shrink-0 text-gray-500 turn ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h3>
      <Reveal open={open}>
        {folded ? <p className="pb-3 leading-relaxed text-gray-800">{text}</p> : null}
        <EntryBody {...rest} />
      </Reveal>
    </li>
  )
}

export default Entry
