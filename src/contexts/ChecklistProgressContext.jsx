/* eslint-disable react-refresh/only-export-components -- hook + provider belong together */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useLocale } from './LocaleContext'
import { trackEvent } from '../utils/analytics'

const ChecklistProgressContext = createContext(null)

function readSet(key) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return new Set()
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? new Set(arr) : new Set()
  } catch {
    return new Set()
  }
}

function writeSet(key, set) {
  try {
    localStorage.setItem(key, JSON.stringify([...set]))
  } catch {
    /* quota / private mode */
  }
}

export function ChecklistProgressProvider({ steps, children, storageKey: storageKeyProp }) {
  const { locale } = useLocale()
  const storageKey = storageKeyProp || `hometo.checklist.v1.${locale}`
  const [completedIds, setCompletedIds] = useState(() =>
    typeof window !== 'undefined' ? readSet(storageKey) : new Set(),
  )

  useEffect(() => {
    setCompletedIds(readSet(storageKey))
  }, [storageKey])

  useEffect(() => {
    if (!steps?.length) return
    const valid = new Set(steps.map((s) => s.id))
    setCompletedIds((prev) => {
      const next = new Set([...prev].filter((id) => valid.has(id)))
      if (next.size === prev.size && [...prev].every((id) => next.has(id))) {
        return prev
      }
      writeSet(storageKey, next)
      return next
    })
  }, [steps, storageKey])

  const toggleStep = useCallback(
    (id) => {
      setCompletedIds((prev) => {
        const wasDone = prev.has(id)
        const next = new Set(prev)
        if (wasDone) next.delete(id)
        else next.add(id)
        writeSet(storageKey, next)

        queueMicrotask(() => {
          trackEvent(
            wasDone ? 'checklist_step_uncompleted' : 'checklist_step_completed',
            { step_id: id },
          )
        })

        return next
      })
    },
    [storageKey],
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

  const nextIncompleteStep = useMemo(() => {
    const list = steps ?? []
    for (const s of list) {
      if (!completedIds.has(s.id)) {
        return { id: s.id, title: s.title }
      }
    }
    return null
  }, [steps, completedIds])

  const value = useMemo(
    () => ({
      completedIds,
      toggleStep,
      isDone,
      isPhaseComplete,
      getPhaseProgress,
      nextIncompleteStep,
      completedCount: completedIds.size,
      totalCount: steps?.length ?? 0,
    }),
    [
      completedIds,
      toggleStep,
      isDone,
      isPhaseComplete,
      getPhaseProgress,
      nextIncompleteStep,
      steps?.length,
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
