import StoredTimeline from '../components/StoredTimeline'
import { BRING_FAMILY_STEPS, BRING_FAMILY_STORAGE_KEY } from '../content/bringFamily'

function BringFamily() {
  return (
    <StoredTimeline
      kicker="Coming to live here"
      title="Bring a partner or family"
      intro="They come to live here. This follows IND’s family and partner pages. It is separate from a short visit, and from the general residence-permit path. Amounts, ages, and document lists stay on the IND page."
      steps={BRING_FAMILY_STEPS}
      storageKey={BRING_FAMILY_STORAGE_KEY}
    />
  )
}

export default BringFamily
