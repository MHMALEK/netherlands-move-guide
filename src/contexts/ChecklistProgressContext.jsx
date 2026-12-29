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
import {
  clearDeviceTicks,
  mergeTicks,
  readDeviceTicks,
  writeDeviceTicks,
} from '../content/deviceTicks'
import { useAccount } from '../hooks/useAccount'
import { useLocale } from './LocaleContext'
import { trackEvent } from '../utils/analytics'

const ChecklistProgressContext = createContext(null)

/** Throws when the account cannot be read, so a failed read is never mistaken for "no ticks". */
async function readAccountTicks(token, storageKey) {
  const response = await fetch('/api/progress', {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) throw new Error('progress read failed')
  const data = await response.json()
  const ids = data?.ticks?.[storageKey]
  return Array.isArray(ids) ? ids : []
}

async function writeAccountTicks(token, storageKey, ids) {
  const response = await fetch('/api/progress', {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ storageKey, ids }),
  })
  if (!response.ok) throw new Error('progress save failed')
}

/**
 * Someone who signs in has their ticks on the account. For everyone else they stay on the
 * device, and are merged into the account if they sign in later.
 */
export function ChecklistProgressProvider({ steps, children, storageKey: storageKeyProp }) {
  const { locale } = useLocale()
  const { isLoaded, isSignedIn, getToken, clerk } = useAccount()
  /** Offered, never needed: the site works in full without an account. */
  const openSignIn = isLoaded && !isSignedIn ? () => clerk.openSignIn() : null
  const storageKey = storageKeyProp || `hometo.checklist.v1.${locale}`
  const [completedIds, setCompletedIds] = useState(() => new Set(readDeviceTicks(storageKey)))
  const [accountKey, setAccountKey] = useState(null)
  const onAccount = Boolean(isSignedIn) && accountKey === storageKey
  const saveTimer = useRef(null)
  const getTokenRef = useRef(getToken)

  useEffect(() => {
    getTokenRef.current = getToken
  }, [getToken])

  const scheduleSave = useCallback(
    (ids) => {
      window.clearTimeout(saveTimer.current)
      saveTimer.current = window.setTimeout(async () => {
        try {
          const token = await getTokenRef.current()
          if (!token) return
          await writeAccountTicks(token, storageKey, [...ids])
          clearDeviceTicks(storageKey)
        } catch {
          /* the tick stays on screen until the next successful save */
        }
      }, 300)
    },
    [storageKey],
  )

  useEffect(() => {
    let cancel = false
    const load = async () => {
      setAccountKey(null)
      setCompletedIds(new Set(readDeviceTicks(storageKey)))
      if (!isSignedIn) return
      try {
        const token = await getTokenRef.current()
        if (!token || cancel) return
        const accountIds = await readAccountTicks(token, storageKey)
        if (cancel) return
        const deviceIds = readDeviceTicks(storageKey)
        const merged = new Set(mergeTicks(accountIds, deviceIds))
        setCompletedIds(merged)
        setAccountKey(storageKey)
        if (deviceIds.length) scheduleSave(merged)
      } catch {
        /* keep using the device ticks; the next visit tries again */
      }
    }
    load()
    return () => {
      cancel = true
    }
  }, [isSignedIn, storageKey, scheduleSave])

  useEffect(() => {
    if (!steps?.length) return
    const valid = new Set(steps.map((step) => step.id))
    setCompletedIds((prev) => {
      const next = new Set([...prev].filter((id) => valid.has(id)))
      if (next.size === prev.size) return prev
      if (onAccount) scheduleSave(next)
      return next
    })
  }, [steps, storageKey, onAccount, scheduleSave])

  const toggleStep = useCallback(
    (id) => {
      setCompletedIds((prev) => {
        const wasDone = prev.has(id)
        const next = new Set(prev)
        if (wasDone) next.delete(id)
        else next.add(id)
        if (onAccount) scheduleSave(next)
        else writeDeviceTicks(storageKey, next)
        queueMicrotask(() => {
          trackEvent(
            wasDone ? 'checklist_step_uncompleted' : 'checklist_step_completed',
            { step_id: id },
          )
        })
        return next
      })
    },
    [onAccount, scheduleSave, storageKey],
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
      onAccount,
      openSignIn,
    }),
    // `openSignIn` follows these two.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      isLoaded,
      isSignedIn,
      onAccount,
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
