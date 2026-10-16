import { useEffect, useRef } from 'react'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'

/** Scroll the next undone step to the top once. Earlier steps stay above it, in order. */
export function useScrollNextUndone(steps, offset = 96) {
  const { nextIncompleteStep } = useChecklistProgress()
  const scrolled = useRef(false)

  useEffect(() => {
    if (scrolled.current || !nextIncompleteStep || !steps?.length) return
    const index = steps.findIndex((step) => step.id === nextIncompleteStep.id)
    if (index <= 0) {
      scrolled.current = true
      return
    }
    const id = `step-${nextIncompleteStep.id}`
    // After the settle-in page restores a saved scroll position.
    const timer = window.setTimeout(() => {
      const element = document.getElementById(id)
      if (!element) return
      scrolled.current = true
      const top = element.getBoundingClientRect().top + window.pageYOffset - offset
      window.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
    }, 50)
    return () => window.clearTimeout(timer)
  }, [nextIncompleteStep, steps, offset])
}
