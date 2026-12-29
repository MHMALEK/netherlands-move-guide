import StoredCollection from '../components/StoredCollection'
import { URGENT_HELP } from '../content/urgentHelp'

function UrgentHelp() {
  return (
    <StoredCollection
      place="urgent-help"
      title="Urgent help"
      intro="Who to call, and the official page for each situation."
      items={URGENT_HELP}
    />
  )
}

export default UrgentHelp
