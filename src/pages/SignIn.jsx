import { ClerkDegraded, ClerkFailed, ClerkLoaded, ClerkLoading, SignIn, SignUp } from '@clerk/react'
import { Link, Navigate, useHref, useSearchParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { ACCOUNT_TEXT, ACCOUNTS_OPEN, afterSignIn } from '../content/accounts'
import { PRIVACY } from '../content/privacy'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useAccount } from '../hooks/useAccount'
import { useTranslations } from '../utils/translations'

const FORM = { elements: { rootBox: { width: '100%' }, cardBox: { width: '100%', maxWidth: '26rem', marginInline: 'auto' } } }

function Forms({ isNew }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isSignedIn } = useAccount()
  const [params] = useSearchParams()
  const after = afterSignIn(params.get('from'))
  const query = after === '/account' ? '' : `?from=${encodeURIComponent(after)}`
  const afterUrl = useHref(after)
  const signInUrl = useHref(`/sign-in${query}`)
  const signUpUrl = useHref(`/sign-up${query}`)
  if (isSignedIn) return <Navigate to={after} replace />

  // `hash`: the steps of the form come after the #, so they need no addresses of their own.
  const props = { routing: 'hash', appearance: FORM, fallbackRedirectUrl: afterUrl }
  return (
    <>
      <ClerkLoading>
        <p role="status" className="py-12 text-center text-gray-700">
          {t('loading')}
        </p>
      </ClerkLoading>
      <ClerkFailed>
        <p role="alert" className="panel py-5 leading-relaxed">
          {inLanguage(ACCOUNT_TEXT.unreachable, language)}
        </p>
      </ClerkFailed>
      <ClerkDegraded>{null}</ClerkDegraded>
      <ClerkLoaded>
        {isNew ? (
          <SignUp {...props} signInUrl={signInUrl} signInFallbackRedirectUrl={afterUrl} />
        ) : (
          <SignIn {...props} signUpUrl={signUpUrl} signUpFallbackRedirectUrl={afterUrl} />
        )}
      </ClerkLoaded>
    </>
  )
}

/** `/sign-in` and `/sign-up`, with `?from=/work` to go back to that plan. */
function SignInPage({ isNew = false }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const text = (name) => inLanguage(ACCOUNT_TEXT[name], language)
  return (
    <>
      <PageTitle
        parent={{ to: '/start', label: t('navHome') }}
        title={text(isNew ? 'createAccount' : 'signIn')}
        intro={text(isNew ? 'signUpIntro' : 'signInIntro')}
      />
      <div className="ph-no-capture">
        {ACCOUNTS_OPEN ? <Forms isNew={isNew} /> : <p className="panel py-5 leading-relaxed">{text('unreachable')}</p>}
      </div>
      <p className="mt-4 text-center">
        <Link to="/privacy" className="inline-flex min-h-11 items-center text-sm font-semibold text-sign underline-offset-4 hover:underline">
          {inLanguage(PRIVACY.link, language)}
        </Link>
      </p>
    </>
  )
}

export default SignInPage
