import StoredTimeline from '../components/StoredTimeline'
import { FAMILY_VISIT_STEPS, FAMILY_VISIT_STORAGE_KEY } from '../content/familyVisit'

function FamilyVisit() {
  return (
    <StoredTimeline
      kicker="Short stay"
      title="Family or friends visiting"
      intro="A short stay with someone who lives here. The order below is the one on the official invitation page. Amounts and document lists stay on the linked page."
      steps={FAMILY_VISIT_STEPS}
      storageKey={FAMILY_VISIT_STORAGE_KEY}
    />
  )
}

export default FamilyVisit
