import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { readVisit, writeVisit } from '../content/visitMemory'

/** `useState` that is still there when the reader comes back to this page. */
export function useVisitState(name, initial) {
  const { pathname } = useLocation()
  const [value, setValue] = useState(() => readVisit(pathname, name, initial))
  const change = useCallback(
    (next) => {
      setValue(next)
      writeVisit(pathname, name, next)
    },
    [pathname, name],
  )
  return [value, change]
}
