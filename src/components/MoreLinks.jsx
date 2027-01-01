import { Children } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import Fold from './Fold'

/** Links that are not the main button. One is just there, more of them open on a tap. `lead` keeps the first one in sight. */
function MoreLinks({ lead = false, children }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const links = Children.toArray(children)
  const inSight = lead ? links.slice(0, 1) : []
  const rest = links.slice(inSight.length)
  if (!links.length) return null
  if (rest.length < 2) return <div className="flex flex-col items-start">{links}</div>
  return (
    <div>
      {inSight}
      <Fold quiet summary={t('moreLinks')} className="border-t border-gray-200">
        <div className="flex flex-col items-start">{rest}</div>
      </Fold>
    </div>
  )
}

export default MoreLinks
