import StoredTimeline from '../components/StoredTimeline'
import { IND_STEPS, IND_STORAGE_KEY } from '../content/ind'

function Ind() {
  return (
    <StoredTimeline
      kicker="Residence permit"
      title="IND residence permit"
      intro="The residence-permit order, each step on an IND page. Open the permit that matches why you are coming. This stays separate from a short visit and from bringing a partner or family. Amounts, nationalities, and document lists stay on the IND page."
      steps={IND_STEPS}
      storageKey={IND_STORAGE_KEY}
    />
  )
}

export default Ind
