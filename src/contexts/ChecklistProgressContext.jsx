/* eslint-disable react-refresh/only-export-components -- hook + provider belong together */
import { createContext, useCallback, useContext, useMemo } from 'react'
import { readDeviceTicks, writeDeviceTicks } from '../content/deviceTicks'
import { useDevice } from '../hooks/useDevice'
import { useLocale } from './LocaleContext'
import { trackEvent } from '../utils/analytics'

const ChecklistProgressContext = createContext(null)

/**
 * The ticks are in this browser. For someone with an account `AccountSync` keeps them the same as the account.
 * Plans can share a key and show different steps, so a tick for a step that is not in `steps` is kept, not counted.
 * `isPrivate` leaves a list out of the statistics.
 */
export function ChecklistProgressProvider({ steps, children, storageKey: storageKeyProp, isPrivate = false }) {
  const { locale } = useLocale()
  const storageKey = storageKeyProp || `hometo.checklist.v1.${locale}`
  const ticks = useDevice(() => readDeviceTicks(storageKey).join('\n'))
  const completedIds = useMemo(() => new Set(ticks ? ticks.split('\n') : []), [ticks])

  const toggleStep = useCallback(
    (id) => {
      const next = new Set(readDeviceTicks(storageKey))
      const wasDone = next.has(id)
      if (wasDone) next.delete(id)
      else next.add(id)
      writeDeviceTicks(storageKey, next)
      if (!isPrivate) trackEvent(wasDone ? 'checklist_step_uncompleted' : 'checklist_step_completed', { step_id: id })
    },
    [storageKey, isPrivate],
  )

  const isDone = useCallback((id) => completedIds.has(id), [completedIds])

  const isPhaseComplete = useCallback(
    (phaseId) => {
      const list = (steps ?? []).filter(
        (s) => (s.phase || 'unknown') === phaseId,
      )
      if (list.length === 0) return false
      return list.every((s) => completedIds.has(s.id))
    },
    [steps, completedIds],
  )

  const getPhaseProgress = useCallback(
    (phaseId) => {
      const list = (steps ?? []).filter(
        (s) => (s.phase || 'unknown') === phaseId,
      )
      let done = 0
      for (const s of list) {
        if (completedIds.has(s.id)) done += 1
      }
      return { done, total: list.length }
    },
    [steps, completedIds],
  )

  const nextIncompleteStep = (steps ?? []).find((step) => !completedIds.has(step.id)) ?? null

  const value = useMemo(
    () => ({
      completedIds,
      toggleStep,
      isDone,
      isPhaseComplete,
      getPhaseProgress,
      nextIncompleteStep,
      completedCount: (steps ?? []).filter((step) => completedIds.has(step.id)).length,
      totalCount: steps?.length ?? 0,
    }),
    [
      completedIds,
      toggleStep,
      isDone,
      isPhaseComplete,
      getPhaseProgress,
      nextIncompleteStep,
      steps,
    ],
  )

  return (
    <ChecklistProgressContext.Provider value={value}>
      {children}
    </ChecklistProgressContext.Provider>
  )
}

export function useChecklistProgress() {
  const ctx = useContext(ChecklistProgressContext)
  if (!ctx) {
    throw new Error(
      'useChecklistProgress must be used within ChecklistProgressProvider',
    )
  }
  return ctx
}
