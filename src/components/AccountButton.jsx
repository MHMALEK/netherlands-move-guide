import { Show, SignInButton, UserButton } from '@clerk/react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

export const clerkPublishableKey =
  import.meta.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ||
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY ||
  ''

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
            className="inline-flex items-center rounded-full border border-white/70 px-3 py-1.5 text-sm font-medium text-white hover:bg-white/15"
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
