import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InfoSections, { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import SearchField from '../components/SearchField'
import { writeStage } from '../content/lists'
import { matchTimeline } from '../content/matchTimeline'
import { QUESTIONS, START_OPTIONS, timelineById } from '../content/timelines'
import { writeVisit } from '../content/visitMemory'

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

function InfoSearch() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  return (
    <form
      role="search"
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        // Handed over in this tab, so the words do not end up in the address or in analytics.
        writeVisit('/info', 'query', query.trim())
        navigate('/info')
      }}
    >
      <div className="min-w-0 flex-1">
        <SearchField
          id="start-search"
          value={query}
          onChange={setQuery}
          label="Search the information"
          placeholder="DigiD, bank, doctor…"
        />
      </div>
      <button type="submit" className="h-12 rounded-xl bg-sign px-5 text-sm font-semibold text-white hover:bg-sign-dark">
        Search
      </button>
    </form>
  )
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
          <ul>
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

function Start() {
  const navigate = useNavigate()
  return (
    <>
      <PageTitle title="What do you need?" intro="Free steps and official links for life in the Netherlands. No account needed." />

      <ul className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {START_OPTIONS.map((option) => (
          <li key={option.option} className="border-t border-gray-200 first:border-t-0">
            <button
              type="button"
              onClick={() => {
                if (option.stage) writeStage(option.stage)
                navigate(option.href)
              }}
              className="group flex min-h-16 w-full touch-manipulation items-center gap-3 px-4 py-3.5 text-start hover:bg-sign-tint"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[1.0625rem] font-semibold leading-snug">{option.option}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{option.summary}</span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-gray-500" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <AskInWords />

      <section aria-labelledby="look-up" className="mt-10">
        <h2 id="look-up" className="text-2xl font-bold tracking-tight">
          Or look something up
        </h2>
        <div className="mt-4">
          <InfoSearch />
        </div>
        <div className="mt-2">
          <InfoSections />
        </div>
      </section>
    </>
  )
}

export default Start
