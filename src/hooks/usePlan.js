import { useMemo } from 'react'
import { currentStage, planStages } from '../content/datePlan'
import { readStage } from '../content/lists'
import { PATHS, pathSteps } from '../content/paths'
import { PLAN_PERMITS } from '../content/permits'
import { localToday } from '../content/personalDeadlines'
import { useLocale } from '../contexts/LocaleContext'
import { useSettleInSteps } from './useSettleInSteps'

/** The steps of a plan, `{ steps, loading, english }`. `path` is a reason for coming from paths.js, or null for the plan for everyone. */
export function usePlanSteps(path, language, country = null) {
  const { steps: settleIn, loading } = useSettleInSteps(language, country)
  // The steps of a path are stored here, so they also show when Sanity cannot be reached.
  const steps = useMemo(() => {
    if (loading) return settleIn
    const [first, ...others] = pathSteps(path, settleIn, language)
    if (!first) return settleIn
    // The first task of a path is about the permit, so the page about that permit belongs to it.
    return [PLAN_PERMITS[path] ? { ...first, see: PLAN_PERMITS[path] } : first, ...others]
  }, [path, settleIn, language, loading])
  return { steps, loading, english: !path && language !== 'en' && settleIn.every((step) => step.language === 'en') }
}

/** The stages of a plan and where someone is now, `{ stages, current }`. */
export function usePlan(steps, path, arrival) {
  const { language } = useLocale()
  const today = localToday()
  return {
    stages: planStages(steps, { arrival, today, language, hideDeadlines: PATHS[path]?.hideDeadlines }),
    current: currentStage({ arrival, stage: readStage(), today }),
  }
}
