import { Flag } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { checkReport, DETAILS_MAX, PAGE_REPORT, REPORT_KINDS } from '../content/pageReport'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'

/** Stays the same when one form is sent again, so a lost answer does not give two reports. */
const newKey = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('')

async function send(body) {
  try {
    const response = await fetch('/api/page-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const answer = await response.json()
    if (response.ok && answer.ok) return ''
    return answer.error in PAGE_REPORT.errors ? answer.error : 'failed'
  } catch {
    return 'failed'
  }
}

function ReportForm({ onSent, onCancel }) {
  const { language } = useLocale()
  const { pathname } = useLocation()
  const say = (text) => inLanguage(text, language)
  const [kind, setKind] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [key] = useState(newKey)
  const first = useRef(null)
  const text = useRef(null)

  useEffect(() => first.current?.focus(), [])

  const showError = (found) => {
    setError(found)
    if (found === 'kind') first.current?.focus()
    else if (['details', 'long', 'bsn'].includes(found)) text.current?.focus()
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (sending) return
    const leaveEmpty = event.target.elements.leaveEmpty.value
    const report = { kind, details, page: pathname, language: language === 'fa' ? 'fa' : 'en' }
    const { value, error: found } = checkReport(report)
    if (!value) {
      showError(found ?? 'failed')
      return
    }
    setError('')
    setSending(true)
    const problem = await send({ ...value, key, leaveEmpty })
    setSending(false)
    if (problem) showError(problem)
    else onSent()
  }

  const aboutText = ['details', 'long', 'bsn'].includes(error)
  return (
    <form onSubmit={onSubmit} noValidate className="panel space-y-4 py-5">
      <fieldset aria-describedby={error === 'kind' ? 'report-error' : undefined}>
        <legend className="font-semibold">{say(PAGE_REPORT.kindLabel)}</legend>
        <div className="mt-1">
          {REPORT_KINDS.map((id, index) => (
            <label key={id} className="flex min-h-11 cursor-pointer items-center gap-3">
              <input
                ref={index === 0 ? first : undefined}
                type="radio"
                name="kind"
                value={id}
                checked={kind === id}
                onChange={() => {
                  setKind(id)
                  setError('')
                }}
                className="size-5 shrink-0 accent-sign"
              />
              {say(PAGE_REPORT.kinds[id])}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="report-details" className="font-semibold">
          {say(PAGE_REPORT.details)}
          {kind === 'other' ? null : <span className="font-normal text-gray-600"> ({say(PAGE_REPORT.optional)})</span>}
        </label>
        <p id="report-hint" className="mt-0.5 text-sm leading-relaxed text-gray-600">
          {say(PAGE_REPORT.detailsHint)}
        </p>
        <textarea
          ref={text}
          id="report-details"
          rows={3}
          dir="auto"
          maxLength={DETAILS_MAX}
          autoComplete="off"
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          aria-invalid={aboutText}
          aria-describedby={aboutText ? 'report-hint report-error' : 'report-hint'}
          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-base leading-relaxed outline-none focus:border-sign focus:ring-1 focus:ring-sign ${
            aboutText ? 'border-red-700' : 'border-gray-400'
          }`}
        />
      </div>
      <input type="text" name="leaveEmpty" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <p className="text-sm leading-relaxed text-gray-700">{say(PAGE_REPORT.privacy)}</p>
      <p id="report-error" role="alert" className="font-medium leading-relaxed text-red-700 empty:hidden">
        {error ? say(PAGE_REPORT.errors[error]) : null}
      </p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          disabled={sending}
          className="min-h-12 rounded-xl bg-sign px-6 font-semibold text-white hover:bg-sign-dark disabled:bg-gray-200 disabled:text-gray-600"
        >
          {say(sending ? PAGE_REPORT.sending : PAGE_REPORT.send)}
        </button>
        <button type="button" onClick={onCancel} className="min-h-12 rounded-lg px-2 font-semibold text-sign hover:underline">
          {say(PAGE_REPORT.cancel)}
        </button>
      </div>
    </form>
  )
}

/** The end of a page: tell us that something on it is wrong. Nothing of this goes to the statistics. */
function PageReport() {
  const { language } = useLocale()
  const [state, setState] = useState('closed')
  const button = useRef(null)
  const thanks = useRef(null)
  const cancelled = useRef(false)

  useEffect(() => {
    if (state === 'sent') thanks.current?.focus()
    if (state === 'closed' && cancelled.current) button.current?.focus()
  }, [state])

  return (
    <div className="ph-no-capture no-print mx-auto w-full max-w-2xl px-4 pb-10 sm:px-6">
      {state === 'open' ? (
        <ReportForm
          onSent={() => setState('sent')}
          onCancel={() => {
            cancelled.current = true
            setState('closed')
          }}
        />
      ) : state === 'sent' ? (
        <p ref={thanks} tabIndex={-1} className="panel py-4 font-medium outline-none">
          {inLanguage(PAGE_REPORT.sent, language)}
        </p>
      ) : (
        <button
          ref={button}
          type="button"
          onClick={() => setState('open')}
          className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-lg text-[0.9375rem] font-medium text-gray-700 underline-offset-4 hover:text-sign hover:underline"
        >
          <Flag className="size-[1.125rem] shrink-0" aria-hidden />
          {inLanguage(PAGE_REPORT.open, language)}
        </button>
      )}
    </div>
  )
}

export default PageReport
