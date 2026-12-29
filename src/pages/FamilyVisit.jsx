import StoredTimeline from '../components/StoredTimeline'
import { FAMILY_VISIT_STEPS, FAMILY_VISIT_STORAGE_KEY } from '../content/familyVisit'

function FamilyVisit() {
  return (
    <StoredTimeline
      place="family-visit"
      kicker="Short stay"
      title="Family or friends visiting"
      intro="A short stay with someone who lives here, in the order of the official invitation page. Amounts and document lists stay there."
      steps={FAMILY_VISIT_STEPS}
      storageKey={FAMILY_VISIT_STORAGE_KEY}
    />
  )
}

export default FamilyVisit
