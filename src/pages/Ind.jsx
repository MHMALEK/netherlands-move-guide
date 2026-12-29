import StoredTimeline from '../components/StoredTimeline'
import { IND_STEPS, IND_STORAGE_KEY } from '../content/ind'

function Ind() {
  return (
    <StoredTimeline
      place="ind"
      kicker="Residence permit"
      title="IND residence permit"
      intro="The order of the steps, each with its IND page. Amounts, nationalities, and document lists stay there."
      steps={IND_STEPS}
      storageKey={IND_STORAGE_KEY}
    />
  )
}

export default Ind
