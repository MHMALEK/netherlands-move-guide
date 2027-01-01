import { PLAN_PERMITS } from '../content/permits'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { LinkRow } from './InfoSections'

/** Above the steps of a plan: the page about the permit that goes with it. Nothing for a plan without one. */
function PermitOfPlan({ plan }) {
  const { language } = useLocale()
  const permit = PLAN_PERMITS[plan]
  if (!permit) return null
  return (
    <ul className="panel mb-6">
      <LinkRow to={permit.href} picture="permit" title={inLanguage(permit.title, language)} text={inLanguage(permit.text, language)} />
    </ul>
  )
}

export default PermitOfPlan
