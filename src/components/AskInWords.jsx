import { useState } from 'react'
import { matchTimeline } from '../content/matchTimeline'
import { QUESTIONS, timelineById } from '../content/timelines'
import { LinkRow } from './InfoSections'

async function ask(text) {
  try {
    const response = await fetch('/api/choose-timeline', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
    if (!response.ok) throw new Error('choose failed')
    const data = await response.json()
    if (!data || (data.type !== 'timeline' && data.type !== 'clarify' && data.type !== 'none')) {
      throw new Error('unexpected choice')
    }
    return data
  } catch {
    return matchTimeline(text)
  }
}

function AskInWords() {
  const [text, setText] = useState('')
  const [answer, setAnswer] = useState(null)
  const [busy, setBusy] = useState(false)
  const found = answer?.type === 'timeline' ? timelineById(answer.id) : null
  const question = answer?.type === 'clarify' ? QUESTIONS[answer.questionId] : null
  const answerWith = (id) => setAnswer({ type: 'timeline', id, questionId: null })

  const onSubmit = async (event) => {
    event.preventDefault()
    const query = text.trim()
    if (!query || busy) return
    setBusy(true)
    try {
      setAnswer(await ask(query))
    } finally {
      setBusy(false)
    }
  }

  return (
    <details className="mt-4">
      <summary className="inline-block cursor-pointer py-2 text-sm font-semibold text-sign">
        None of these? Ask in your own words
      </summary>
      <form onSubmit={onSubmit} className="mt-2 flex gap-2">
        <label htmlFor="need" className="sr-only">
          Your question
        </label>
        <input
          id="need"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="My parents want to visit"
          className="h-12 min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 text-base outline-none placeholder:text-gray-600 focus:border-sign focus:ring-1 focus:ring-sign"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={busy || !text.trim()}
          className="h-12 rounded-xl bg-sign px-5 text-sm font-semibold text-white disabled:bg-gray-200 disabled:text-gray-600"
        >
          {busy ? 'Looking…' : 'Find'}
        </button>
      </form>
      <div className="mt-3" aria-live="polite">
        {question ? (
          <section>
            <h2 className="font-semibold">{question.prompt}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {question.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => answerWith(option.id)}
                  className="min-h-11 rounded-lg border border-gray-300 bg-white px-4 text-sm font-semibold text-sign hover:border-sign"
                >
                  {option.label}
                </button>
              ))}
              <button type="button" onClick={() => answerWith(question.skipId)} className="min-h-11 px-2 text-sm text-gray-700 underline underline-offset-2">
                Skip
              </button>
            </div>
          </section>
        ) : null}
        {found ? (
          <ul className="panel">
            <LinkRow to={found.href} title={found.title} text={found.summary} />
          </ul>
        ) : null}
        {answer?.type === 'none' ? (
          <p className="text-gray-700">
            <span className="font-semibold text-gray-950">We have no data yet.</span> Nothing stored matches that.
          </p>
        ) : null}
      </div>
    </details>
  )
}

export default AskInWords
