import { settleInStepIn } from '../content/persian'
import { toSettleInStep } from '../content/settleInLinks'
import { fetchChecklistItems, fetchPhases } from '../services/api'
import { useStored } from './useStored'

export async function loadSteps(language, country) {
  const [phases, items] = await Promise.all([
    fetchPhases(language, country, null, null),
    fetchChecklistItems(language, country, null, null),
  ])
  const steps = (phases.order ?? []).flatMap((phaseId) =>
    (items[phaseId] ?? [])
      .map((item) => settleInStepIn(toSettleInStep(item), language))
      .sort((a, b) => a.order - b.order),
  )
  return steps.length ? { steps, phases } : {}
}

const NOTHING = { byId: {}, order: [] }
const NO_STEPS = []

export function useSettleInSteps(language, country = null) {
  const { data, loading } = useStored(`steps.${language}.${country}`, () => loadSteps(language, country))
  return { steps: data?.steps ?? NO_STEPS, phases: data?.phases ?? NOTHING, loading }
}
