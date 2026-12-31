import { Show, SignInButton, UserButton } from '@clerk/react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

/** The build writes the pages as someone without an account sees them. */
export const clerkPublishableKey = import.meta.env.SSR
  ? ''
  : import.meta.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || ''

function AccountButton() {
  const { language } = useLocale()
  const t = useTranslations(language)
  if (!clerkPublishableKey) return null

  return (
    <>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold hover:underline focus-visible:outline-white"
          >
            {t('signIn')}
          </button>
        </SignInButton>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </>
  )
}

export default AccountButton
