import { createContext, useContext, useMemo, useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useTranslations } from '../utils/translations'
import { scrollToSection } from '../utils/scrollToSection'
import { CheckCircle2 } from './icons'
import StepDoneCheckbox from './StepDoneCheckbox'

const MobileSidebarContext = createContext(null)

export function SidebarProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const value = useMemo(
    () => ({
      isOpen,
      setIsOpen,
      toggle: () => setIsOpen((o) => !o),
      close: () => setIsOpen(false),
    }),
    [isOpen],
  )
  return (
    <MobileSidebarContext.Provider value={value}>
      {children}
    </MobileSidebarContext.Provider>
  )
}

export function useMobileSidebar() {
  const ctx = useContext(MobileSidebarContext)
  if (!ctx) {
    return {
      isOpen: false,
      setIsOpen: () => {},
      toggle: () => {},
      close: () => {},
    }
  }
  return ctx
}

function Sidebar({ steps = [], phases = { order: [], byId: {} } }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { isOpen, close } = useMobileSidebar()
  const {
    toggleStep,
    isDone,
    isPhaseComplete,
    getPhaseProgress,
    completedCount,
    totalCount,
    nextIncompleteStep,
  } = useChecklistProgress()

  const phaseOrder = phases.order || []

  const stepsByPhase = useMemo(() => {
    const map = {}
    steps.forEach((step) => {
      const p = step.phase || 'unknown'
      if (!map[p]) map[p] = []
      map[p].push(step)
    })
    return map
  }, [steps])

  const afterNavigate = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      close()
    }
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/10 z-40 lg:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      <aside
        id="site-checklist-sidebar"
        className={`
          fixed top-14 sm:top-16 bottom-0 z-40
          ${isRTL ? 'right-0 border-l' : 'left-0 border-r'}
          w-[min(100vw-2rem,20rem)] sm:w-72 bg-white border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : isRTL ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col overflow-hidden
        `}
        aria-label={t('sidebarChecklistAria')}
      >
        <div className="p-4 sm:p-5 border-b border-gray-200 shrink-0">
          <h2 className="text-base font-bold text-gray-900">{t('todoList')}</h2>
          <p className="text-xs text-gray-500 mt-1">{t('sidebarChecklistHint')}</p>
          {totalCount > 0 ? (
            <div className="mt-3">
              <div className="flex justify-between text-xs font-medium text-gray-600 mb-1.5">
                <span>{t('overallProgress')}</span>
                <span>
                  {completedCount}/{totalCount}
                </span>
              </div>
              <div
                className="h-2 rounded-full bg-gray-100 overflow-hidden"
                role="progressbar"
                aria-valuenow={completedCount}
                aria-valuemin={0}
                aria-valuemax={totalCount}
              >
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{
                    width: `${Math.round((completedCount / totalCount) * 100)}%`,
                  }}
                />
              </div>
            </div>
          ) : null}
        </div>

        <nav className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-5">
          {nextIncompleteStep ? (
            <div>
              <h3 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wide text-gray-900">
                {t('continueBarLabel')}
              </h3>
              <button
                type="button"
                onClick={() =>
                  scrollToSection(`step-${nextIncompleteStep.id}`, {
                    onAfter: afterNavigate,
                  })
                }
                className={`w-full rounded-lg px-2 py-1.5 text-sm font-medium text-gray-900 hover:bg-gray-50 ${
                  isRTL ? 'text-right' : 'text-left'
                }`}
              >
                {nextIncompleteStep.title}
              </button>
            </div>
          ) : null}
          {steps.length === 0 ? (
            <p className="text-sm text-gray-500">{t('loading')}</p>
          ) : (
            phaseOrder.map((phaseId) => {
              const phaseSteps = stepsByPhase[phaseId] || []
              if (phaseSteps.length === 0) return null
              const phaseTitle = phases.byId?.[phaseId]?.title || phaseId
              const phaseDone = isPhaseComplete(phaseId)
              const { done: phaseDoneCount, total: phaseTotal } =
                getPhaseProgress(phaseId)
              const ratioLabel = t('phaseProgressRatio')
                .replace('{done}', String(phaseDoneCount))
                .replace('{total}', String(phaseTotal))
              const progressTitle = t('phaseSectionProgress')
                .replace('{done}', String(phaseDoneCount))
                .replace('{total}', String(phaseTotal))
              return (
                <div key={phaseId}>
                  <div
                    className={`flex items-center gap-2 mb-2 px-1 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <h3
                      className={`text-[11px] font-semibold uppercase tracking-wide flex-1 min-w-0 ${
                        phaseDone ? 'text-emerald-700' : 'text-gray-400'
                      }`}
                    >
                      {phaseTitle}
                    </h3>
                    {phaseDone ? (
                      <span
                        className="inline-flex items-center gap-0.5 shrink-0 rounded-full bg-emerald-100 text-emerald-800 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                        title={t('phaseCompleteHint')}
                      >
                        <CheckCircle2 className="size-3" strokeWidth={2.5} aria-hidden />
                        {t('phaseCompleteBadge')}
                      </span>
                    ) : phaseTotal > 0 ? (
                      <span
                        className="shrink-0 rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-gray-600"
                        title={progressTitle}
                      >
                        {ratioLabel}
                      </span>
                    ) : null}
                  </div>
                  <ul className="space-y-0.5">
                    {phaseSteps.map((step) => {
                      const done = isDone(step.id)
                      return (
                        <li key={step.id}>
                          <div
                            className={`
                              flex items-center gap-1.5 rounded-lg ps-1 pe-2 py-1 transition-colors
                              ${isRTL ? 'flex-row-reverse' : ''}
                              hover:bg-gray-50
                            `}
                          >
                            <StepDoneCheckbox
                              density="compact"
                              checked={done}
                              onChange={() => toggleStep(step.id)}
                              ariaLabel={`${t('markStepDone')}: ${step.title}`}
                              className="min-h-10 min-w-10 shrink-0 -ms-0.5"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                scrollToSection(`step-${step.id}`, {
                                  onAfter: afterNavigate,
                                })
                              }
                              className={`
                                min-w-0 flex-1 text-left text-sm leading-snug rounded-md py-0.5 -my-0.5
                                ${isRTL ? 'text-right' : 'text-left'}
                                ${done ? 'text-gray-500 line-through' : 'text-gray-800 font-medium'}
                              `}
                            >
                              {step.title}
                            </button>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })
          )}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
