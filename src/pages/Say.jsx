import { Check, ChevronRight, Copy, Info, Mail, Phone, Volume2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { OutsideLink } from '../components/Entry'
import { GroupHeading, LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import {
  detailKey,
  emailLines,
  emailText,
  fill,
  mailAddress,
  missingFields,
  needsLatin,
  piecesOf,
  soundOf,
  valuesFor,
} from '../content/dutchFill'
import {
  CALL_BASICS,
  CALL_OPENING,
  DUTCH_CHECKED,
  DUTCH_FIELDS,
  DUTCH_GROUPS,
  DUTCH_LABELS,
  DUTCH_TEXTS,
  dutchPath,
  findDutchText,
} from '../content/dutchTexts'
import { formatDate } from '../content/personalDeadlines'
import { dutchTextHead } from '../content/pageHead'
import { PAGE_PICTURES, SUBJECT_PICTURES } from '../content/pictograms'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { readVisit, writeVisit } from '../content/visitMemory'
import { useLocale } from '../contexts/LocaleContext'
import { useDutchVoice } from '../hooks/useDutchVoice'
import { useTranslations } from '../utils/translations'

const INPUT = 'mt-1.5 h-12 w-full rounded-xl border border-gray-400 bg-white px-4 text-base outline-none focus:border-sign focus:ring-1 focus:ring-sign'
const LINK = 'inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-sign underline-offset-4 hover:underline'
const PAGE_TITLE = USEFUL_PAGES.find((page) => page.id === 'say').title

/** The labels of this page, and the language its Dutch texts are explained in. */
function useSay() {
  const { language: siteLanguage } = useLocale()
  const language = siteLanguage === 'fa' ? 'fa' : 'en'
  const say = (key, places = {}) =>
    Object.entries(places).reduce((text, [name, value]) => text.replace(`{${name}}`, value), DUTCH_LABELS[key][language])
  return { language, siteLanguage, say }
}

/** What was typed, in this tab only. A name typed for one situation is there in the next. */
function useDetails(situation) {
  const [details, setDetails] = useState(() => readVisit('/say', 'details', {}))
  const save = (next) => {
    setDetails(next)
    writeVisit('/say', 'details', next)
  }
  return {
    values: valuesFor(situation, details),
    change: (field, value) => save({ ...details, [detailKey(situation.id, field)]: value }),
    clear: () => save({}),
  }
}

function Pieces({ text, values, language }) {
  return piecesOf(text, values, language).map((piece, index) => {
    if (piece.gap) return <mark key={index} className="rounded bg-due-tint px-0.5 text-due-dark">{piece.text}</mark>
    if (piece.filled) return <bdi key={index}>{piece.text}</bdi>
    return <span key={index}>{piece.text}</span>
  })
}

function Field({ field, value, onChange }) {
  const { language, say } = useSay()
  const { label, type = 'text', options, example, hint, optional } = DUTCH_FIELDS[field]
  const id = `say-${field}`
  const latin = !options && needsLatin(value)
  const help = hint ? say('onPaper', { text: hint[language] }) : example ? say('example', { text: `\u2066${example}\u2069` }) : ''
  const common = {
    id,
    value,
    onChange: (event) => onChange(event.target.value),
    'aria-describedby': [help ? `${id}-help` : '', latin ? `${id}-latin` : ''].filter(Boolean).join(' ') || undefined,
    className: INPUT,
  }
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="font-semibold">
        {label[language]}
        {optional ? <span className="font-normal text-gray-600"> ({say('optional')})</span> : null}
      </label>
      {options ? (
        <select {...common}>
          <option value="">{say('choose')}</option>
          {options.map((option, index) => (
            <option key={option.nl} value={String(index)}>
              {option[language]}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={type === 'number' ? 'text' : type}
          inputMode={type === 'number' ? 'decimal' : undefined}
          dir={type === 'date' ? undefined : value || type === 'tel' ? 'ltr' : 'auto'}
          autoComplete="off"
        />
      )}
      {help ? (
        <p id={`${id}-help`} className="mt-1 text-sm text-gray-600">
          {help}
        </p>
      ) : null}
      {latin ? (
        <p id={`${id}-latin`} className="mt-1 text-sm font-medium text-due-dark">
          {say('latin')}
        </p>
      ) : null}
    </div>
  )
}

function CopyButton({ text, label, main = false }) {
  const { say } = useSay()
  const [state, setState] = useState('')
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async () => {
    let done = 'copied'
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      done = 'copyFailed'
    }
    setState(done)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState(''), done === 'copied' ? 2500 : 8000)
  }
  const Icon = state === 'copied' ? Check : Copy
  return (
    <span className={main ? 'block sm:inline-block' : 'inline-block'}>
      <button
        type="button"
        onClick={copy}
        className={
          main
            ? 'inline-flex min-h-12 w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-sign px-6 font-semibold text-white hover:bg-sign-dark sm:w-auto'
            : LINK
        }
      >
        <Icon className="size-4 shrink-0" aria-hidden />
        {state === 'copied' ? say('copied') : label}
      </button>
      <span role="status" className={state === 'copyFailed' ? 'mt-1 block text-sm font-medium text-red-700' : 'sr-only'}>
        {state ? say(state) : ''}
      </span>
    </span>
  )
}

/** Each Dutch line with what it says under it, so nobody sends something they cannot read. */
function Email({ situation, values }) {
  const { language, say } = useSay()
  const subject = fill(situation.subject.nl, values, 'nl')
  const body = emailText(situation, values)
  const missing = missingFields(situation, values).map((field) => DUTCH_FIELDS[field].label[language])
  return (
    <section aria-labelledby="email" className="mt-8">
      <h2 id="email" className="flex scroll-mt-20 items-center gap-2 text-lg font-bold">
        <Mail className="size-5 text-sign" aria-hidden />
        {say('email')}
      </h2>
      <div className="panel mt-3 py-4">
        <div className="border-b border-gray-200 pb-3">
          <p className="text-sm text-gray-600">{say('subject')}</p>
          <p lang="nl" dir="ltr" className="font-semibold leading-relaxed [overflow-wrap:anywhere]">
            <Pieces text={situation.subject.nl} values={values} language="nl" />
          </p>
          <p className="text-sm leading-relaxed text-gray-600 [overflow-wrap:anywhere]">
            <Pieces text={situation.subject[language]} values={values} language={language} />
          </p>
        </div>
        <div className="space-y-4 py-4">
          {emailLines(situation, values).map((line) => (
            <div key={line.nl} className="[overflow-wrap:anywhere]">
              <p lang="nl" dir="ltr" className="whitespace-pre-line leading-relaxed text-gray-950">
                <Pieces text={line.nl} values={values} language="nl" />
              </p>
              <p className="mt-0.5 whitespace-pre-line text-[0.9375rem] leading-relaxed text-gray-600">
                <Pieces text={line[language]} values={values} language={language} />
              </p>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-200 pt-4">
          {missing.length ? (
            <p className="mb-3 text-sm leading-relaxed text-due-dark">{say('gaps', { fields: missing.join(language === 'fa' ? '، ' : ', ') })}</p>
          ) : null}
          <CopyButton main text={body} label={say('copyEmail')} />
          <div className="mt-1 flex flex-wrap gap-x-6">
            <CopyButton text={subject} label={say('copySubject')} />
            {/* A button, not a link: the address holds the whole email, and it belongs in no history or log. */}
            <button type="button" className={LINK} onClick={() => window.location.assign(mailAddress(subject, body))}>
              <Mail className="size-4 shrink-0" aria-hidden />
              {say('openMail')}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Sentence({ sentence, values, speak }) {
  const { language, say } = useSay()
  const sound = soundOf(sentence, values, language)
  const dutch = fill(sentence.nl, values, 'nl')
  return (
    <li className="flex items-start gap-3 border-b border-gray-200 py-3 last:border-b-0">
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <p lang="nl" dir="ltr" className="font-semibold leading-snug rtl:text-right">
          <Pieces text={sentence.nl} values={values} language="nl" />
        </p>
        {sound ? <p className="mt-1 text-[0.9375rem] leading-relaxed text-sign">{sound}</p> : null}
        <p className="mt-0.5 text-[0.9375rem] leading-relaxed text-gray-600">
          <Pieces text={sentence[language]} values={values} language={language} />
        </p>
      </div>
      {speak ? (
        <button
          type="button"
          onClick={() => speak(dutch)}
          aria-label={say('listen', { text: dutch })}
          className="-me-2 flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-full text-sign hover:bg-sign-tint"
        >
          <Volume2 className="size-5" aria-hidden />
        </button>
      ) : null}
    </li>
  )
}

function Sentences({ title, sentences, values = {}, speak }) {
  return (
    <div className="mt-3">
      <h3 className="font-bold text-gray-800">{title}</h3>
      <ul className="panel mt-2">
        {sentences.map((sentence) => (
          <Sentence key={sentence.nl} sentence={sentence} values={values} speak={speak} />
        ))}
      </ul>
    </div>
  )
}

function Call({ situation, values }) {
  const { say } = useSay()
  const speak = useDutchVoice()
  return (
    <section aria-labelledby="call" className="mt-8 space-y-6">
      <h2 id="call" className="-mb-3 flex scroll-mt-20 items-center gap-2 text-lg font-bold">
        <Phone className="size-5 text-sign" aria-hidden />
        {say('call')}
      </h2>
      <Sentences title={say('youSay')} sentences={[CALL_OPENING, ...situation.call]} values={values} speak={speak} />
      <Sentences title={say('youHear')} sentences={situation.hear} speak={speak} />
      <Sentences title={say('always')} sentences={CALL_BASICS} speak={speak} />
    </section>
  )
}

function Note({ situation }) {
  const { language, say } = useSay()
  const { note, link, see } = situation
  return (
    <section aria-labelledby="note" className="panel flex gap-3 py-4">
      <Info className="mt-0.5 size-5 shrink-0 text-sign" aria-hidden />
      <div className="min-w-0">
        <h2 id="note" className="font-bold">
          {say('goodToKnow')}
        </h2>
        <p className="mt-0.5 leading-relaxed text-gray-800">{note[language]}</p>
        <div className="mt-1 flex flex-wrap gap-x-6">
          {link ? <OutsideLink href={link.url}>{link.title[language]}</OutsideLink> : null}
          {see ? (
            <Link to={see.href} className={LINK}>
              {see.title[language]}
              <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function Situation({ situation }) {
  const { language, say } = useSay()
  const { values, change, clear } = useDetails(situation)
  const email = <Email key="email" situation={situation} values={values} />
  const call = <Call key="call" situation={situation} values={values} />
  const jumps = [
    { id: 'email', icon: Mail },
    { id: 'call', icon: Phone },
  ]
  if (situation.callFirst) jumps.reverse()

  return (
    // Names and addresses are on this page. `ph-no-capture` keeps them out of the statistics.
    <div className="ph-no-capture">
      <PageTitle
        parent={{ to: '/say', label: say('all') }}
        title={situation.title[language]}
        intro={situation.summary[language]}
        picture={SUBJECT_PICTURES[situation.group]}
        head={dutchTextHead(situation, language)}
      >
        <nav aria-label={situation.title[language]} className="mt-4 flex flex-wrap gap-2">
          {jumps.map((jump) => (
            <Link
              key={jump.id}
              to={`#${jump.id}`}
              replace
              className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-xl border border-gray-400 px-4 font-semibold text-sign hover:border-sign"
            >
              <jump.icon className="size-4" aria-hidden />
              {say(jump.id)}
            </Link>
          ))}
        </nav>
      </PageTitle>
      <Note situation={situation} />
      <section aria-labelledby="details" className="panel mt-4 py-5">
        <h2 id="details" className="text-lg font-bold">
          {say('details')}
        </h2>
        <p className="mt-0.5 text-sm leading-relaxed text-gray-600">{say('privacy')}</p>
        <form autoComplete="off" onSubmit={(event) => event.preventDefault()}>
          {/* In the HTML from the build the fields are closed: what is typed before the page has started would be lost. */}
          <fieldset disabled={import.meta.env.SSR} className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">
            {situation.fields.map((field) => (
              <Field key={field} field={field} value={values[field]} onChange={(value) => change(field, value)} />
            ))}
          </fieldset>
        </form>
        {Object.values(values).some(Boolean) ? (
          <button type="button" onClick={clear} className={`${LINK} mt-3`}>
            {say('clear')}
          </button>
        ) : null}
      </section>
      {situation.callFirst ? [call, email] : [email, call]}
      <Checked />
    </div>
  )
}

function Checked() {
  const { language, say } = useSay()
  return <p className="mt-8 text-sm leading-relaxed text-gray-600">{say('checked', { date: formatDate(DUTCH_CHECKED, language) })}</p>
}

export function SayTextPage() {
  const { id } = useParams()
  const situation = findDutchText(id)
  return situation ? <Situation key={id} situation={situation} /> : <Navigate to="/say" replace />
}

export function SayPage() {
  const { language, siteLanguage, say } = useSay()
  const t = useTranslations(siteLanguage)
  const speak = useDutchVoice()
  return (
    <>
      <PageTitle
        parent={{ to: '/start', label: t('navHome') }}
        title={inLanguage(PAGE_TITLE, siteLanguage)}
        intro={say('intro')}
        picture={PAGE_PICTURES.say}
      />
      {DUTCH_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`say-${group.id}`} className="mt-8 first-of-type:mt-0">
          <GroupHeading id={`say-${group.id}`} picture={SUBJECT_PICTURES[group.id]}>
            {group.title[language]}
          </GroupHeading>
          <ul className="panel mt-3">
            {DUTCH_TEXTS.filter((item) => item.group === group.id).map((item) => (
              <LinkRow key={item.id} to={dutchPath(item.id)} title={item.title[language]} text={item.summary[language]} />
            ))}
          </ul>
        </section>
      ))}
      <section className="mt-8">
        <Sentences title={say('always')} sentences={CALL_BASICS} speak={speak} />
      </section>
      <Checked />
    </>
  )
}
