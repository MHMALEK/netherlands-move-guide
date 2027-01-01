import { X } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { findQuestion, howToEntry } from '../content/howTo'
import { ARRIVAL_DEADLINES, findStepFor } from '../content/personalDeadlines'
import { sheetFor } from '../content/sheets'
import { taskName, taskSlug } from '../content/taskNames'
import { useLocale } from '../contexts/LocaleContext'
import { useSettleInSteps } from '../hooks/useSettleInSteps'
import { useTranslations } from '../utils/translations'
import DeadlineInfo from './DeadlineInfo'
import { EntryBody } from './Entry'
import StepDetails from './StepDetails'

/** The sheet itself: from the bottom on a phone, in the middle on a wide screen. */
function Sheet({ title, page, onClose, children }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const dialog = useRef(null)

  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    // Closing before it leaves the page gives the focus back to the link that opened it.
    return () => element.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="sheet-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="answer-sheet no-print mx-auto mb-0 mt-auto max-h-[85dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-white p-0 text-start text-gray-950 shadow-xl backdrop:bg-gray-950/45 sm:my-auto sm:max-w-xl sm:rounded-3xl"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <div className="flex items-start gap-2 border-b border-gray-200 px-5 pb-3 pt-4">
          <h2 id="sheet-title" className="min-w-0 flex-1 pt-1.5 text-xl font-bold leading-snug">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('cardClose')}
            className="-me-2 inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
          {children}
          <Link to={page} className="mt-2 inline-flex min-h-11 items-center text-sm text-gray-600 underline underline-offset-4">
            {t('sheetPage')}
          </Link>
        </div>
      </div>
    </dialog>
  )
}

function QuestionSheet({ id, ...sheet }) {
  const { language } = useLocale()
  const { title, text, ...details } = howToEntry(findQuestion(id), language)
  return (
    <Sheet title={title} {...sheet}>
      <p className="mb-4 leading-relaxed text-gray-800">{text}</p>
      <EntryBody {...details} own="" headings="h3" />
    </Sheet>
  )
}

function TopicSheet({ id, ...sheet }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { steps, loading } = useSettleInSteps(language)
  const step = steps.find((item) => taskSlug(item) === id)
  const deadline = step ? ARRIVAL_DEADLINES.find((item) => findStepFor(item, [step])) : null
  return (
    <Sheet title={step ? taskName(step, language) : t(loading ? 'loading' : 'noChecklist')} {...sheet}>
      {step ? <StepDetails step={step} plain deadline={deadline ? <DeadlineInfo deadline={deadline} /> : null} /> : null}
    </Sheet>
  )
}

/** The short answer that `SheetLink` opened. It is part of the history of the browser, so Back closes it. */
function AnswerSheet() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const answer = sheetFor(state?.sheet)
  if (!answer) return null
  const Answer = answer.kind === 'how' ? QuestionSheet : TopicSheet
  // One answer can lead to the next one. Closing leaves all of them.
  return <Answer key={state.sheet} id={answer.id} page={answer.page} onClose={() => navigate(-(state.sheets ?? 1))} />
}

export default AnswerSheet
