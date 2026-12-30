import { Smartphone } from 'lucide-react'
import { useInstalled } from '../utils/webApp'
import { IconTile, LinkRow } from './InfoSections'

/** Leads to the install page. Gone once the site is opened from its icon. */
function InstallRow() {
  if (useInstalled()) return null
  return (
    <ul className="panel mt-8">
      <LinkRow
        to="/install"
        icon={<IconTile icon={Smartphone} />}
        title="Put hometo.nl on your phone"
        text="Opens like an app, also without internet"
      />
    </ul>
  )
}

export default InstallRow
