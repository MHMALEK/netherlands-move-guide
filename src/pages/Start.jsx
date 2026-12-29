import { useLayoutEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import StartTimeline from '../components/StartTimeline'
import { ChevronDown, ChevronRight } from '../components/icons'
import { readArrival } from '../content/personalDeadlines'
import { CHOICE_KEY, readSavedChoice } from '../content/returnVisit'
import { QUESTIONS, TIMELINES, timelineById } from '../content/timelines'
import { matchTimeline } from '../content/matchTimeline'

const OPTION_ROW = 'flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5'

const LOOK_UP = [
  { href: '/apps', title: 'Dutch apps' },
  { href: '/websites', title: 'Websites' },
  { href: '/government', title: 'Government pages' },
  { href: '/articles', title: 'Articles' },
  { href: '/guides', title: 'Guidelines' },
]

const ALSO_STORED = [
  { href: '/words', title: 'Words on letters' },
  { href: '/urgent-help', title: 'Urgent help' },
  { href: '/scams', title: 'Common scams' },
]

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

function saveChoice(id) {
  try {
    localStorage.setItem(CHOICE_KEY, JSON.stringify({ type: 'timeline', id, questionId: null }))
  } catch {
    /* private mode */
  }
}

function Start() {
  const [text, setText] = useState('')
  const [answer, setAnswer] = useState(null)
  const [busy, setBusy] = useState(false)
  const [settleOpen, setSettleOpen] = useState(
    () => readSavedChoice()?.id === 'settle-in' || Boolean(readArrival()),
  )

  useLayoutEffect(() => {
    const root = document.documentElement
    const previous = { dir: root.getAttribute('dir'), lang: root.getAttribute('lang') }
    root.setAttribute('dir', 'ltr')
    root.setAttribute('lang', 'en')
    document.title = 'What do you need? — hometo.nl'
    return () => {
      if (previous.dir) root.setAttribute('dir', previous.dir)
      if (previous.lang) root.setAttribute('lang', previous.lang)
    }
  }, [])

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

  const found = answer?.type === 'timeline' ? timelineById(answer.id) : null
  const question = answer?.type === 'clarify' ? QUESTIONS[answer.questionId] : null
  const answerWith = (id) => setAnswer({ type: 'timeline', id, questionId: null })

  return (
    <div className="min-h-screen bg-gray-50 text-stone-950">
      <Navigation showChecklist={false} />

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.05]">
          What do you need?
        </h1>

        <ul className="mt-6 space-y-3 sm:mt-8">
          {TIMELINES.map((item) =>
            item.id === 'settle-in' ? (
              <li key={item.id} className="overflow-hidden rounded-2xl border border-stone-300 bg-white">
                <h2>
                  <button
                    type="button"
                    aria-expanded={settleOpen}
                    aria-controls="settle-in-steps"
                    onClick={() => {
                      if (!settleOpen) saveChoice(item.id)
                      setSettleOpen(!settleOpen)
                    }}
                    className={OPTION_ROW}
                  >
                    <OptionText item={item} />
                    <ChevronDown
                      className={`size-5 shrink-0 text-stone-500 transition-transform ${settleOpen ? 'rotate-180' : ''}`}
                      aria-hidden
                    />
                  </button>
                </h2>
                <div id="settle-in-steps" hidden={!settleOpen} className="border-t border-stone-200 px-4 py-4 sm:px-5">
                  {settleOpen ? <StartTimeline /> : null}
                  <Link
                    to={item.href}
                    className="mt-4 inline-flex rounded-xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white"
                  >
                    Open all steps
                  </Link>
                </div>
              </li>
            ) : (
              <li key={item.id} className="rounded-2xl border border-stone-300 bg-white hover:border-stone-900">
                <Link to={item.href} onClick={() => saveChoice(item.id)} className={OPTION_ROW}>
                  <OptionText item={item} />
                  <ChevronRight className="size-5 shrink-0 text-stone-500" aria-hidden />
                </Link>
              </li>
            ),
          )}
        </ul>

        <details className="mt-6">
          <summary className="inline-block cursor-pointer py-2 text-sm font-medium text-stone-700 underline underline-offset-2">
            None of these? Ask in your own words
          </summary>
          <form onSubmit={onSubmit} className="mt-2">
            <label htmlFor="need" className="sr-only">
              Your question
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="need"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="My parents want to visit"
                className="min-w-0 flex-1 rounded-xl border border-stone-400 bg-white px-4 py-3 text-base outline-none ring-stone-900 placeholder:text-stone-500 focus:ring-2"
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={busy || !text.trim()}
                className="rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
              >
                {busy ? 'Looking…' : 'Find a guide'}
              </button>
            </div>
          </form>
          <div className="mt-3" aria-live="polite">
            {question ? (
              <QuestionResult
                question={question}
                onChoose={answerWith}
                onSkip={() => answerWith(question.skipId)}
              />
            ) : null}
            {found ? (
              <Link
                to={found.href}
                onClick={() => saveChoice(found.id)}
                className="flex items-center justify-between gap-4 rounded-2xl border border-stone-900 bg-white px-4 py-4"
              >
                <span className="font-semibold">Open the guide: {found.title}</span>
                <ChevronRight className="size-5 shrink-0" aria-hidden />
              </Link>
            ) : null}
            {answer?.type === 'none' ? <NoneResult /> : null}
          </div>
        </details>

        <nav className="mt-10" aria-label="Look up">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Look up</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {LOOK_UP.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="inline-flex rounded-full border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-800 hover:border-stone-900"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="mt-8" aria-label="Also stored">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Also stored</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ALSO_STORED.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="inline-flex rounded-full border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-800 hover:border-stone-900"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </div>
  )
}

function OptionText({ item }) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block text-lg font-semibold leading-snug">{item.option}</span>
      <span className="mt-0.5 block text-sm font-normal leading-relaxed text-stone-600">{item.summary}</span>
    </span>
  )
}

function QuestionResult({ question, onChoose, onSkip }) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4">
      <h2 className="text-base font-semibold">{question.prompt}</h2>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChoose(option.id)}
            className="rounded-xl border border-stone-300 px-3 py-2 text-left text-sm font-medium hover:border-stone-900"
          >
            {option.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onSkip}
        className="mt-3 text-sm text-stone-500 underline-offset-2 hover:underline"
      >
        Skip
      </button>
    </section>
  )
}

function NoneResult() {
  return (
    <p className="rounded-2xl border border-dashed border-stone-300 bg-white px-4 py-3 text-sm text-stone-700">
      <span className="font-semibold text-stone-950">We have no data yet.</span> Nothing stored matches that.
    </p>
  )
}

export default Start
