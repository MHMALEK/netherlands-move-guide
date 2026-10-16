import { useLayoutEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { CHOICE_KEY, readSavedChoice } from '../content/returnVisit'
import { QUESTIONS, TIMELINES, timelineById } from '../content/timelines'
import { matchTimeline } from '../content/matchTimeline'

const EXAMPLE_STEPS = [
  { title: 'Before arrival', detail: 'Right to stay, a bed, money that works here' },
  { title: 'Register', detail: 'Municipality, in the first days' },
  { title: 'BSN', detail: 'The number the rest of the steps need' },
  { title: 'DigiD and insurance', detail: 'Then a bank, a GP, daily life' },
]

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
  const showSettlePreview = !timeline || timeline.id === 'settle-in'

  return (
    <div className="min-h-screen bg-gray-50 text-stone-950">
      <Navigation showChecklist={false} />

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <h1 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.05]">
          What do you need?
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
          Ask in your own words, or open a guide. We show the stored steps, then the official page.
        </p>

        <form onSubmit={onSubmit} className="mt-8">
          <label htmlFor="need" className="sr-only">
            Ask
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="need"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="My parents want to visit"
              className="min-w-0 flex-1 rounded-2xl border border-stone-300 bg-white px-4 py-3.5 text-base outline-none ring-stone-900 placeholder:text-stone-400 focus:ring-2"
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={busy || !text.trim()}
              className="rounded-2xl bg-stone-900 px-5 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              {busy ? 'Looking…' : 'Show the guide'}
            </button>
          </div>
        </form>

        <div className="mt-4" aria-live="polite">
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
              <span className="font-semibold text-stone-950">{timeline.title}.</span> No steps are stored for this yet.
            </p>
          ) : null}
        </div>

        <ol className="mt-8 space-y-3">
          {TIMELINES.map((item, index) => {
            const selected = timeline?.id === item.id
            const openPreview = item.id === 'settle-in' && showSettlePreview
            return (
              <li key={item.id}>
                <article
                  className={`overflow-hidden rounded-3xl border bg-white shadow-sm ${
                    selected ? 'border-stone-900' : 'border-stone-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => chooseTimeline(item.id)}
                    className="flex w-full items-start gap-4 px-4 py-4 text-left sm:px-5 sm:py-5"
                  >
                    <span
                      className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        selected ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold leading-snug">{item.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-stone-600">{item.summary}</span>
                    </span>
                  </button>

                  {openPreview ? (
                    <div className="border-t border-stone-100 px-4 py-4 sm:px-5">
                      <ol className="space-y-0">
                        {EXAMPLE_STEPS.map((step, stepIndex) => {
                          const current = stepIndex === 1
                          const done = stepIndex === 0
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
                                  {done ? '✓' : stepIndex + 1}
                                </span>
                                {stepIndex < EXAMPLE_STEPS.length - 1 ? (
                                  <span className="min-h-4 w-px flex-1 bg-stone-200" aria-hidden />
                                ) : null}
                              </div>
                              <div className="pb-3">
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
                    </div>
                  ) : null}

                  {item.stored && item.href && (selected || openPreview) ? (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                      <Link
                        to={item.href}
                        className="inline-flex rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white"
                      >
                        Open these steps
                      </Link>
                    </div>
                  ) : null}
                </article>
              </li>
            )
          })}
        </ol>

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
