import { ClerkProvider } from '@clerk/react'
import { PERSIAN_BASE } from '../content/siteLanguage'

const publishableKey = import.meta.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || ''

/** Clerk's own forms in the colours and the letters of the site. */
const appearance = {
  variables: {
    colorPrimary: '#0a4da2',
    colorDanger: '#b91c1c',
    colorSuccess: '#177a45',
    borderRadius: '0.75rem',
    fontFamily: 'inherit',
    fontSize: '1rem',
  },
  elements: {
    // Deleting is on our own page: that also removes what is in our database.
    profileSection__danger: { display: 'none' },
  },
}

function AccountProvider({ isPersian, localization, children }) {
  const base = isPersian ? PERSIAN_BASE : ''
  return (
    <ClerkProvider
      publishableKey={publishableKey}
      localization={localization}
      appearance={appearance}
      signInUrl={`${base}/sign-in`}
      signUpUrl={`${base}/sign-up`}
      afterSignOutUrl={`${base}/start`}
    >
      {children}
    </ClerkProvider>
  )
}

export default AccountProvider
