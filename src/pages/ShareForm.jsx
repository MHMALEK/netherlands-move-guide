import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { checkShared, fieldsOf, isRequired, SHARE_LIMITS, SHARING, SHARING_OPEN } from '../content/sharing'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { trackEvent } from '../utils/analytics'

const INPUT = 'mt-1.5 w-full rounded-xl border bg-white px-4 text-base outline-none focus:border-sign focus:ring-1 focus:ring-sign'

/** Stays the same when one form is sent again, so a lost answer does not give two texts. */
const newKey = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('')

async function send(body) {
  try {
    const response = await fetch('/api/share', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const answer = await response.json()
    if (response.ok && answer.ok) return {}
    return { error: ['busy', 'check'].includes(answer.error) ? answer.error : 'failed', fields: answer.fields ?? {} }
  } catch {
    return { error: 'failed', fields: {} }
  }
}

function Field({ kind, field, value, error, onChange }) {
  const { language } = useLocale()
  const id = `share-${field}`
  const hint = SHARING.hints[kind][field]
  const long = field === 'body'
  const Input = long ? 'textarea' : 'input'
  const described = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ')
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {inLanguage(SHARING.labels[kind][field], language)}
        {isRequired(kind, field) ? null : <span className="font-normal text-gray-600"> ({inLanguage(SHARING.optional, language)})</span>}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-0.5 text-sm leading-relaxed text-gray-600">
          {inLanguage(hint, language)}
        </p>
      ) : null}
      <Input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        dir="auto"
        required={isRequired(kind, field)}
        aria-invalid={Boolean(error)}
        aria-describedby={described || undefined}
        autoComplete="off"
        {...(long ? { rows: kind === 'report' ? 4 : 9 } : { type: 'text' })}
        className={`${INPUT} ${long ? 'py-3 leading-relaxed' : 'h-12'} ${error ? 'border-red-700' : 'border-gray-400'}`}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm font-medium text-red-700">
          {inLanguage(SHARING.errors[error], language).replace('{max}', SHARE_LIMITS[field].toLocaleString(language))}
        </p>
      ) : null}
    </div>
  )
}

function KindChoice({ kind, onChange }) {
  const { language } = useLocale()
  return (
    <fieldset>
      <legend className="font-semibold">{inLanguage(SHARING.kindLabel, language)}</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-2">
        {[['experience', SHARING.kindExperience], ['service', SHARING.kindService]].map(([id, label]) => (
          <label
            key={id}
            className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-3 font-medium ${
              kind === id ? 'border-sign bg-sign-tint text-sign' : 'border-gray-400 bg-white'
            }`}
          >
            <input type="radio" name="kind" value={id} checked={kind === id} onChange={() => onChange(id)} className="size-4 shrink-0 accent-sign" />
            {inLanguage(label, language)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Sent({ report, onAnother }) {
  const { language } = useLocale()
  const heading = useRef(null)
  useEffect(() => heading.current?.focus(), [])
  return (
    <div className="panel py-6">
      <h2 ref={heading} tabIndex={-1} className="text-xl font-bold outline-none">
        {inLanguage(SHARING.sentTitle, language)}
      </h2>
      <p className="mt-1 leading-relaxed text-gray-700">{inLanguage(report ? SHARING.sentReport : SHARING.sentText, language)}</p>
      <div className="mt-3 flex flex-wrap gap-x-6">
        <Link to="/shared" className="inline-flex min-h-11 items-center font-semibold text-sign underline-offset-4 hover:underline">
          {inLanguage(SHARING.readAll, language)}
        </Link>
        {report ? null : (
          <button type="button" onClick={onAnother} className="min-h-11 font-semibold text-sign underline-offset-4 hover:underline">
            {inLanguage(SHARING.another, language)}
          </button>
        )}
      </div>
    </div>
  )
}

/** `/shared/new`, with `?kind=service` for a service and `?about=id` for a note about a text on the site. */
function ShareForm() {
  const { language } = useLocale()
  const [params, setParams] = useSearchParams()
  const about = params.get('about') ?? ''
  const kind = about ? 'report' : params.get('kind') === 'service' ? 'service' : 'experience'
  // A note and a text of one's own do not share what was typed.
  const [form, setForm] = useVisitState(about ? `report.${about}` : 'form', {})
  const [errors, setErrors] = useState({})
  const [problem, setProblem] = useState('')
  const [state, setState] = useState('writing')
  const [key, setKey] = useState(newKey)
  const element = useRef(null)
  const fields = fieldsOf(kind).filter((field) => field !== 'about')

  const showErrors = (found) => {
    setErrors(found)
    const first = fields.find((field) => found[field])
    element.current?.querySelector(`#share-${first}`)?.focus()
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (state === 'sending') return
    setProblem('')
    const { value, errors: found } = checkShared({ ...form, kind, about })
    if (found) {
      showErrors(found)
      return
    }
    setErrors({})
    setState('sending')
    const { error, fields: refused } = await send({ ...value, key, leaveEmpty: event.target.elements.leaveEmpty.value })
    if (error) {
      setState('writing')
      if (error === 'check') showErrors(refused)
      else setProblem(error)
      return
    }
    setForm({})
    setKey(newKey())
    setState('sent')
    trackEvent('text_shared', { kind })
  }

  const title = <PageTitle parent={{ to: '/shared', label: inLanguage(SHARING.title, language) }} title={inLanguage(SHARING.formTitle[kind], language)} intro={inLanguage(SHARING.formIntro[kind], language)} picture="shared" />

  if (!SHARING_OPEN) {
    return (
      <>
        {title}
        <p className="leading-relaxed text-gray-700">{inLanguage(SHARING.closed, language)}</p>
      </>
    )
  }

  return (
    <>
      {title}
      {state === 'sent' ? (
        <Sent report={kind === 'report'} onAnother={() => setState('writing')} />
      ) : (
        <form ref={element} onSubmit={onSubmit} noValidate className="ph-no-capture panel space-y-5 py-5">
          {kind === 'report' ? null : (
            <KindChoice
              kind={kind}
              onChange={(next) => {
                setErrors({})
                setParams(next === 'service' ? { kind: next } : {}, { replace: true, state: { keepPlace: true } })
              }}
            />
          )}
          {fields.map((field) => (
            <Field
              key={field}
              kind={kind}
              field={field}
              value={form[field] ?? ''}
              error={errors[field]}
              onChange={(value) => {
                setForm({ ...form, [field]: value })
                if (errors[field]) setErrors({ ...errors, [field]: undefined })
              }}
            />
          ))}
          <input type="text" name="leaveEmpty" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <p className="text-sm leading-relaxed text-gray-700">{inLanguage(SHARING.privacy[kind], language)}</p>
          <div role="alert">
            {problem ? <p className="font-medium leading-relaxed text-red-700">{inLanguage(SHARING[problem], language)}</p> : null}
          </div>
          <button
            type="submit"
            disabled={state === 'sending'}
            className="min-h-12 w-full rounded-xl bg-sign px-6 font-semibold text-white hover:bg-sign-dark disabled:bg-gray-200 disabled:text-gray-600 sm:w-auto"
          >
            {inLanguage(state === 'sending' ? SHARING.sending : SHARING.send, language)}
          </button>
        </form>
      )}
    </>
  )
}

export default ShareForm
