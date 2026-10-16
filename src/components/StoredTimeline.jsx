import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StepDetails from './StepDetails'
import StepDoneCheckbox from './StepDoneCheckbox'
import { ChecklistProgressProvider, useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { LocaleProvider } from '../contexts/LocaleContext'
import { useScrollNextUndone } from '../hooks/useScrollNextUndone'

function Guide({ kicker, title, intro, steps }) {
  const { toggleStep, isDone } = useChecklistProgress()
  const [openIds, setOpenIds] = useState(() => new Set())
  useScrollNextUndone(steps, 80)

  const toggleOpen = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  useEffect(() => {
    document.title = `${title} — hometo.nl`
  }, [title])

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-stone-950">
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-white">
        <div className="h-1 bg-stone-900" aria-hidden />
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/start" className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-stone-900 text-sm font-bold text-white">
              H
            </span>
            <span className="truncate text-base font-semibold tracking-tight">hometo.nl</span>
          </Link>
          <Link
            to="/start"
            className="shrink-0 rounded-full border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:border-stone-900 hover:text-stone-950"
          >
            What do you need?
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{kicker}</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-stone-600">{intro}</p>

        <ol className="mt-8 space-y-4">
          {steps.map((step, index) => {
            const done = isDone(step.id)
            const collapsed = done && !openIds.has(step.id)
            return (
              <li
                key={step.id}
                id={`step-${step.id}`}
                className={`rounded-3xl border bg-white p-4 shadow-sm sm:p-5 ${
                  done ? 'border-emerald-200' : 'border-stone-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      done ? 'bg-emerald-600 text-white' : 'bg-stone-900 text-white'
                    }`}
                  >
                    {done ? '✓' : index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className={`text-lg font-semibold leading-snug ${done ? 'text-stone-400 line-through' : ''}`}>
                        {step.title}
                      </h2>
                      <StepDoneCheckbox
                        className="-mt-2 -me-2 shrink-0"
                        checked={done}
                        onChange={() => toggleStep(step.id)}
                        ariaLabel={`Mark as done: ${step.title}`}
                      />
                    </div>
                    {collapsed ? (
                      <button
                        type="button"
                        onClick={() => toggleOpen(step.id)}
                        className="mt-2 text-sm font-medium text-stone-500 underline-offset-2 hover:underline"
                      >
                        Show
                      </button>
                    ) : (
                      <>
                        {step.deadline ? (
                          <p className="mt-2 inline-flex rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                            {step.deadline}
                          </p>
                        ) : null}
                        {step.summary ? (
                          <p className="mt-3 text-sm leading-relaxed text-stone-700">{step.summary}</p>
                        ) : null}
                        <StepDetails step={step} />
                        {done ? (
                          <button
                            type="button"
                            onClick={() => toggleOpen(step.id)}
                            className="mt-3 text-sm font-medium text-stone-500 underline-offset-2 hover:underline"
                          >
                            Hide
                          </button>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </main>
    </div>
  )
}

function StoredTimeline({ kicker, title, intro, steps, storageKey }) {
  return (
    <LocaleProvider>
      <ChecklistProgressProvider steps={steps} storageKey={storageKey}>
        <Guide kicker={kicker} title={title} intro={intro} steps={steps} />
      </ChecklistProgressProvider>
    </LocaleProvider>
  )
}

export default StoredTimeline
