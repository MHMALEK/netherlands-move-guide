import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { useInstalled } from '../utils/webApp'
import { LinkRow } from './InfoSections'

/** Leads to the install page. Gone once the site is opened from its icon. */
function InstallRow() {
  const { language } = useLocale()
  const t = useTranslations(language)
  if (useInstalled()) return null
  return (
    <ul className="panel mt-8">
      <LinkRow
        to="/install"
        picture="install"
        title={t('installTitle')}
        text={t('installText')}
      />
    </ul>
  )
}

export default InstallRow
