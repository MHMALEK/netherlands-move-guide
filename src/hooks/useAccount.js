import { useAuth, useClerk } from '@clerk/react'
import { readOwner } from '../content/accountChanges'
import { ACCOUNTS_OPEN } from '../content/accounts'
import { useDevice } from './useDevice'

const NO_ACCOUNT = { isLoaded: false, isSignedIn: false, userId: null, getToken: async () => null, clerk: null }

function useClerkAccount() {
  const { isLoaded, isSignedIn, userId, getToken } = useAuth()
  const clerk = useClerk()
  return { isLoaded, isSignedIn: Boolean(isSignedIn), userId, getToken, clerk }
}

/**
 * Clerk's hooks throw without ClerkProvider, and main.jsx and the build leave that out.
 * Both are fixed at build time, so the same hook runs on every render.
 */
export const useAccount = ACCOUNTS_OPEN && !import.meta.env.SSR ? useClerkAccount : () => NO_ACCOUNT

/**
 * Where what someone does is kept: 'device' without an account, 'account' with one, and 'paused' for someone whose
 * sign-in ran out. Clerk loads later than the page, or not at all without internet: until then the data here decides.
 */
export function useKeptIn() {
  const { isLoaded, isSignedIn } = useAccount()
  const owner = useDevice(readOwner)
  if (!ACCOUNTS_OPEN) return 'device'
  if (isSignedIn) return 'account'
  if (!owner) return 'device'
  return isLoaded ? 'paused' : 'account'
}
