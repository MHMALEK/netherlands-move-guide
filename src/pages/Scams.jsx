import StoredCollection from '../components/StoredCollection'
import { SCAMS } from '../content/scams'

function Scams() {
  return (
    <StoredCollection
      kicker="Before you pay"
      title="Common scams"
      intro="Only scams with an official page. Cancellation periods and amounts stay on that page."
      items={SCAMS}
    />
  )
}

export default Scams
