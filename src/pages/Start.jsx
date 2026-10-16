import { useLayoutEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CHOICE_KEY, readSavedChoice } from '../content/returnVisit'
import { QUESTIONS, TIMELINES, timelineById } from '../content/timelines'
import { matchTimeline } from '../content/matchTimeline'

const EXAMPLE_STEPS = [
  { title: 'Before arrival', detail: 'Right to stay, a bed, money that works here' },
  { title: 'Register', detail: 'Municipality, in the first days' },
  { title: 'BSN', detail: 'The number the rest of the steps need' },
  { title: 'DigiD and insurance', detail: 'Then a bank, a GP, daily life' },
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

function Start() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(() => readSavedChoice())
  const [busy, setBusy] = useState(false)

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

  const remember = (next) => {
    setResult(next)
    try {
      if (!next || next.type === 'empty') localStorage.removeItem(CHOICE_KEY)
      else localStorage.setItem(CHOICE_KEY, JSON.stringify(next))
    } catch {
      /* private mode */
    }
  }

  const chooseTimeline = (id) => {
    remember({ type: 'timeline', id, questionId: null })
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const query = text.trim()
    if (!query || busy) return
    setBusy(true)
    try {
      const next = await ask(query)
      if (next.type === 'empty') return
      remember(next)
    } finally {
      setBusy(false)
    }
  }

  const timeline = result?.type === 'timeline' ? timelineById(result.id) : null
  const question = result?.type === 'clarify' ? QUESTIONS[result.questionId] : null

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-stone-950">
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-white">
        <div className="h-1 bg-stone-900" aria-hidden />
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-stone-900 text-sm font-bold text-white">
              H
            </span>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-base font-semibold tracking-tight">hometo.nl</div>
              <div className="truncate text-xs text-stone-500">Start here, before and after you arrive</div>
            </div>
          </div>
          <Link
            to="/global"
            className="shrink-0 rounded-full border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:border-stone-900 hover:text-stone-950"
          >
            Current guide
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-5xl sm:leading-[1.05]">
            What do you need?
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Ask in your own words, or tap a guide. We open one we already stored, in order, with the official page.
          </p>
        </div>

        <section aria-label="In short" className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          <Insight
            figure="308k"
            label="people immigrated in 2025"
            source="CBS"
          />
          <Insight
            figure="The order"
            label="is what gets lost after landing"
          />
          <Insight
            figure="We show it"
            label="stored steps, then the official page"
          />
        </section>

        <div className="mt-6 grid items-start gap-4 lg:mt-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
          <section>
            <form onSubmit={onSubmit}>
              <label htmlFor="need" className="mb-2 block text-sm font-medium text-stone-700">
                Ask
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="need"
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder="My parents want to visit"
                  className="min-w-0 flex-1 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base outline-none ring-stone-900 placeholder:text-stone-400 focus:ring-2"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  disabled={busy || !text.trim()}
                  className="rounded-2xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {busy ? 'Looking…' : 'Show the guide'}
                </button>
              </div>
            </form>

            <ul className="mt-3 flex flex-wrap gap-2">
              {TIMELINES.map((item) => {
                const selected = result?.type === 'timeline' && result.id === item.id
                return (
                  <li key={item.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => chooseTimeline(item.id)}
                      className={`rounded-full border px-3 py-2 text-left text-xs font-medium sm:text-sm ${
                        selected
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-300 bg-white text-stone-800 hover:border-stone-500'
                      }`}
                    >
                      {item.suggestion}
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="mt-3" aria-live="polite">
              {question ? (
                <QuestionResult
                  question={question}
                  onChoose={chooseTimeline}
                  onSkip={() => chooseTimeline(question.skipId)}
                />
              ) : null}
              {result?.type === 'none' ? <NoneResult /> : null}
              {timeline && !timeline.stored ? (
                <p className="rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700">
                  <span className="font-semibold text-stone-950">{timeline.title}.</span>{' '}
                  No steps are stored for this yet.
                </p>
              ) : null}
              {timeline?.stored && timeline.href && timeline.id !== 'settle-in' ? (
                <section className="rounded-2xl border border-stone-200 bg-white px-4 py-3">
                  <h2 className="text-base font-semibold">{timeline.title}</h2>
                  <p className="mt-1 text-sm text-stone-600">{timeline.summary}</p>
                  <Link
                    to={timeline.href}
                    className="mt-3 inline-flex rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Open these steps
                  </Link>
                </section>
              ) : null}
            </div>
          </section>

          <ExampleTimeline />
          <nav className="mt-6" aria-label="Also stored">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Also stored</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              <li>
                <Link
                  to="/words"
                  className="inline-flex rounded-full border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-800 hover:border-stone-900"
                >
                  Words on letters
                </Link>
              </li>
              <li>
                <Link
                  to="/urgent-help"
                  className="inline-flex rounded-full border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-800 hover:border-stone-900"
                >
                  Urgent help
                </Link>
              </li>
              <li>
                <Link
                  to="/scams"
                  className="inline-flex rounded-full border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-800 hover:border-stone-900"
                >
                  Common scams
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </main>
    </div>
  )
}

function Insight({ figure, label, source }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white px-3 py-3 sm:px-4">
      <p className="text-lg font-semibold leading-none tracking-tight sm:text-2xl">{figure}</p>
      <p className="mt-1.5 text-[11px] leading-snug text-stone-600 sm:text-xs">
        {label}
        {source ? <span className="text-stone-400"> · {source}</span> : null}
      </p>
    </div>
  )
}

function ExampleTimeline() {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
        Timeline example
      </p>
      <h2 className="mt-1 text-xl font-semibold tracking-tight">Settle in</h2>
      <p className="mt-1 text-sm text-stone-600">
        Before arrival, then the first weeks. This is the stored order.
      </p>
      <ol className="mt-4 space-y-0">
        {EXAMPLE_STEPS.map((step, index) => {
          const current = index === 1
          const done = index === 0
          return (
            <li key={step.title} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={`mt-0.5 flex size-6 items-center justify-center rounded-full text-[11px] font-semibold ${
                    done
                      ? 'bg-emerald-600 text-white'
                      : current
                        ? 'bg-stone-900 text-white'
                        : 'border border-stone-300 text-stone-500'
                  }`}
                >
                  {done ? '✓' : index + 1}
                </span>
                {index < EXAMPLE_STEPS.length - 1 ? (
                  <span className="w-px flex-1 bg-stone-200" aria-hidden />
                ) : null}
              </div>
              <div className={`pb-3 ${current ? '' : ''}`}>
                <p className={`text-sm font-semibold ${done ? 'text-stone-400 line-through' : ''}`}>
                  {step.title}
                  {current ? (
                    <span className="ms-2 text-[11px] font-medium uppercase tracking-wide text-stone-500">
                      Next
                    </span>
                  ) : null}
                </p>
                <p className="text-xs leading-snug text-stone-500">{step.detail}</p>
              </div>
            </li>
          )
        })}
      </ol>
      <Link
        to="/global"
        className="mt-1 inline-flex rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white"
      >
        Open these steps
      </Link>
    </section>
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
    <p className="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-4 py-3 text-sm text-stone-700">
      <span className="font-semibold text-stone-950">We have no data yet.</span> Nothing stored matches that.
    </p>
  )
}

export default Start
