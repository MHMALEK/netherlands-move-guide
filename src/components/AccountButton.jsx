import { CircleUserRound } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ACCOUNT_TEXT, ACCOUNTS_OPEN, signInPath } from '../content/accounts'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useKeptIn } from '../hooks/useAccount'

/** In the header of a wide screen. On a phone the account is in the menu at the bottom. */
function AccountButton() {
  const { language } = useLocale()
  const { pathname } = useLocation()
  const keptIn = useKeptIn()
  if (!ACCOUNTS_OPEN) return null
  const known = keptIn === 'account'
  return (
    <Link
      to={known ? '/account' : signInPath(pathname)}
      className="hidden min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold hover:underline focus-visible:outline-white lg:inline-flex"
    >
      <CircleUserRound className="size-5" aria-hidden />
      {inLanguage(known ? ACCOUNT_TEXT.tab : ACCOUNT_TEXT.signIn, language)}
    </Link>
  )
}

export default AccountButton
