/* eslint-disable react-refresh/only-export-components -- hook + provider belong together */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useAuth, useClerk } from '@clerk/react'
import { useLocale } from './LocaleContext'
import { trackEvent } from '../utils/analytics'

const ChecklistProgressContext = createContext(null)

function forgetDeviceTicks() {
  try {
    const keys = []
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index)
      if (key?.startsWith('hometo.checklist.v1.') || key === 'hometo.progress.user') {
        keys.push(key)
      }
    }
    for (const key of keys) localStorage.removeItem(key)
  } catch {
    /* private mode */
  }
}

async function readAccountTicks(token, storageKey) {
  const response = await fetch('/api/progress', {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) return []
  const data = await response.json()
  const ids = data?.ticks?.[storageKey]
  return Array.isArray(ids) ? ids : []
}

async function writeAccountTicks(token, storageKey, ids) {
  await fetch('/api/progress', {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ storageKey, ids }),
  })
}

export function ChecklistProgressProvider({ steps, children, storageKey: storageKeyProp }) {
  const { locale } = useLocale()
  const { isLoaded, isSignedIn, getToken } = useAuth()
  const clerk = useClerk()
  const storageKey = storageKeyProp || `hometo.checklist.v1.${locale}`
  const [completedIds, setCompletedIds] = useState(() => new Set())
  const loadedKey = useRef(null)
  const revision = useRef(0)
  const saveTimer = useRef(null)
  const getTokenRef = useRef(getToken)
  getTokenRef.current = getToken

  useEffect(() => {
    forgetDeviceTicks()
  }, [])

  const scheduleSave = useCallback(
    (ids) => {
      window.clearTimeout(saveTimer.current)
      saveTimer.current = window.setTimeout(async () => {
        const token = await getTokenRef.current()
        if (!token) return
        try {
          await writeAccountTicks(token, storageKey, [...ids])
        } catch {
          /* the tick stays on screen until the next successful save */
        }
      }, 300)
    },
    [storageKey],
  )

  useEffect(() => {
    if (!isLoaded) return undefined
    if (!isSignedIn) {
      loadedKey.current = null
      setCompletedIds(new Set())
      return undefined
    }
    let cancel = false
    const revisionAtStart = revision.current
    ;(async () => {
      const token = await getToken()
      if (!token || cancel) return
      const ids = await readAccountTicks(token, storageKey)
      if (cancel || revision.current !== revisionAtStart) return
      setCompletedIds(new Set(ids))
      loadedKey.current = storageKey
    })()
    return () => {
      cancel = true
    }
  }, [isLoaded, isSignedIn, storageKey, getToken])

  useEffect(() => {
    if (!isSignedIn || loadedKey.current !== storageKey || !steps?.length) return
    const valid = new Set(steps.map((step) => step.id))
    setCompletedIds((prev) => {
      const next = new Set([...prev].filter((id) => valid.has(id)))
      if (next.size === prev.size && [...prev].every((id) => next.has(id))) return prev
      scheduleSave(next)
      return next
    })
  }, [steps, storageKey, isSignedIn, scheduleSave])

  const toggleStep = useCallback(
    (id) => {
      if (!isSignedIn) {
        clerk.openSignIn()
        return
      }
      revision.current += 1
      setCompletedIds((prev) => {
        const wasDone = prev.has(id)
        const next = new Set(prev)
        if (wasDone) next.delete(id)
        else next.add(id)
        scheduleSave(next)
        queueMicrotask(() => {
          trackEvent(
            wasDone ? 'checklist_step_uncompleted' : 'checklist_step_completed',
            { step_id: id },
          )
        })
        return next
      })
    },
    [isSignedIn, clerk, scheduleSave],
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
