import StoredCollection from '../components/StoredCollection'
import { URGENT_HELP } from '../content/urgentHelp'

function UrgentHelp() {
  return (
    <StoredCollection
      kicker="If something is wrong"
      title="Urgent help"
      intro="Numbers and pages that already exist. There is no stored page for a bed tonight."
      items={URGENT_HELP}
    />
  )
}

export default UrgentHelp
