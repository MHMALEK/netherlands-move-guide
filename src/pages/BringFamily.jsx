import StoredTimeline from '../components/StoredTimeline'
import { BRING_FAMILY_STEPS, BRING_FAMILY_STORAGE_KEY } from '../content/bringFamily'

function BringFamily() {
  return (
    <StoredTimeline
      place="bring-family"
      kicker="Coming to live here"
      title="Bring a partner or family"
      intro="They come to live here. The steps follow IND’s family and partner pages. Amounts, ages, and document lists stay there."
      steps={BRING_FAMILY_STEPS}
      storageKey={BRING_FAMILY_STORAGE_KEY}
    />
  )
}

export default BringFamily
