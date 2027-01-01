import { useLocation } from 'react-router-dom'
import { useVisitState } from './useVisitState'

/** A row that opens in place: `[open, toggle]`. `#id` in the address opens it too, and Back finds it as it was left. */
export function useOpenRow(id, name = `entry.${id}`) {
  const { hash, key } = useLocation()
  // `true` is open. A key is the visit in which it was closed, so a later link to it opens it again.
  const [state, setState] = useVisitState(name, null)
  const open = state === true || (hash === `#${id}` && state !== key)
  return [open, () => setState(open ? key : true)]
}
