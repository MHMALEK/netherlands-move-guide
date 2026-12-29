import { useAuth, useClerk } from '@clerk/react'
import { clerkPublishableKey } from '../components/AccountButton'

const NO_ACCOUNT = {
  isLoaded: false,
  isSignedIn: false,
  getToken: async () => null,
  clerk: null,
}

function useClerkAccount() {
  const { isLoaded, isSignedIn, getToken } = useAuth()
  const clerk = useClerk()
  return { isLoaded, isSignedIn, getToken, clerk }
}

/**
 * Clerk's hooks throw without ClerkProvider, and main.jsx leaves that out when no key is set.
 * The key is fixed at build time, so the same hook runs on every render.
 */
export const useAccount = clerkPublishableKey ? useClerkAccount : () => NO_ACCOUNT
