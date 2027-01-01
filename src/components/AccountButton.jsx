import { CircleUserRound } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ACCOUNT_TEXT, ACCOUNTS_OPEN, signInPath } from '../content/accounts'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useKeptIn } from '../hooks/useAccount'

/** In the header. A phone has no room for it: there it is in the footer and under the steps. */
function AccountButton() {
  const { language } = useLocale()
  const { pathname } = useLocation()
  const keptIn = useKeptIn()
  if (!ACCOUNTS_OPEN) return null
  const known = keptIn === 'account'
  const label = inLanguage(known ? ACCOUNT_TEXT.tab : ACCOUNT_TEXT.signIn, language)
  return (
    <Link
      to={known ? '/account' : signInPath(pathname)}
      aria-label={label}
      className="hidden min-h-11 min-w-11 touch-manipulation items-center justify-center gap-1.5 rounded-lg text-sm font-semibold hover:underline focus-visible:outline-white sm:inline-flex lg:px-2"
    >
      <CircleUserRound className="size-6 lg:size-5" aria-hidden />
      <span className="hidden lg:inline">{label}</span>
    </Link>
  )
}

export default AccountButton
