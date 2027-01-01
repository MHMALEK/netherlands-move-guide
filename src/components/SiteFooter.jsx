import { Link } from 'react-router-dom'
import { ACCOUNT_TEXT, ACCOUNTS_OPEN } from '../content/accounts'
import { GUIDE_PATH } from '../content/guideSteps'
import { PRIVACY } from '../content/privacy'
import { SHARING, SHARING_OPEN } from '../content/sharing'
import { GUIDES_PATH } from '../content/subjects'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import LogoMark from './LogoMark'
import { useTranslations } from '../utils/translations'

/** The end of every page. The padding keeps it clear of the bottom menu on a phone. */
function SiteFooter() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const links = [
    { to: '/start', label: t('navHome') },
    { to: GUIDE_PATH, label: t('navPlan') },
    { to: GUIDES_PATH, label: t('navGuides') },
    { to: '/urgent-help', label: t('navUrgent') },
    { to: '/help', label: t('helpTitle') },
    ...(SHARING_OPEN ? [{ to: '/shared', label: inLanguage(SHARING.title, language) }] : []),
    ...(ACCOUNTS_OPEN ? [{ to: '/account', label: inLanguage(ACCOUNT_TEXT.title, language) }] : []),
    { to: '/install', label: t('installLink') },
    { to: '/privacy', label: inLanguage(PRIVACY.title, language) },
  ]
  return (
    <footer className="no-print bg-head text-white">
      <div className="mx-auto max-w-2xl px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-8 sm:px-6 lg:pb-10">
        <p className="flex items-center gap-2 text-lg font-bold">
          <LogoMark className="h-7" />
          hometo.nl
        </p>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-white/85">{t('footerText')}</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-white">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default SiteFooter
