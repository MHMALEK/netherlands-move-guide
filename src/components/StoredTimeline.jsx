import { useEffect, useState } from 'react'
import ContinueChecklistBar from './ContinueChecklistBar'
import Navigation from './Navigation'
import Sidebar from './Sidebar'
import StepDetails from './StepDetails'
import StepDoneCheckbox from './StepDoneCheckbox'
import UsefulPages from './UsefulPages'
import { ChecklistProgressProvider, useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { LocaleProvider, useLocale } from '../contexts/LocaleContext'
import { useScrollNextUndone } from '../hooks/useScrollNextUndone'

function Guide({ kicker, title, intro, steps, notice = null }) {
  const { isRTL } = useLocale()
  const { toggleStep, isDone } = useChecklistProgress()
  const [openIds, setOpenIds] = useState(() => new Set())
  const phasedSteps = steps.map((step) => ({ ...step, phase: 'steps' }))
  const phases = { order: ['steps'], byId: { steps: { title: kicker } } }
  useScrollNextUndone(steps, 120)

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
    <div className="min-h-screen bg-gray-50 text-stone-950">
      <Navigation />
      <Sidebar steps={phasedSteps} phases={phases} />
      <main className={`mx-auto px-4 pt-6 sm:px-6 sm:pt-8 ${isRTL ? 'lg:pr-72' : 'lg:pl-72'}`}>
        <ContinueChecklistBar />
        <div className="mx-auto max-w-3xl pb-12">
        {kicker ? (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{kicker}</p>
        ) : null}
        <h1 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${kicker ? 'mt-1' : ''}`}>{title}</h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-stone-600">{intro}</p>

        {notice ? <p className="mt-8 text-sm text-stone-500">{notice}</p> : (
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
        )}
        <UsefulPages />
        </div>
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

export { Guide }
export default StoredTimeline
