import { useVisitState } from './useVisitState'

/** Which stages of a plan are open: the one where someone is now, until the reader opens or closes one. Gives `{ isOpen, set, reset }`. */
export function useStages(now, name = 'stages') {
  const [chosen, setChosen] = useVisitState(name, {})
  return {
    isOpen: (id) => chosen[id] ?? id === now,
    set: (id, open) => setChosen({ ...chosen, [id]: open }),
    reset: () => setChosen({}),
  }
}
