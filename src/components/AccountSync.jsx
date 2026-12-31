import { useEffect, useRef } from 'react'
import { useAccount } from '../hooks/useAccount'
import { keepSynced } from '../utils/keepSynced'

/** Keeps this browser and the account the same, on every page. */
function AccountSync() {
  const { isSignedIn, userId, getToken } = useAccount()
  const latest = useRef(getToken)
  useEffect(() => {
    latest.current = getToken
  }, [getToken])

  useEffect(() => {
    if (!isSignedIn || !userId) return undefined
    return keepSynced(userId, () => latest.current())
  }, [isSignedIn, userId])

  return null
}

export default AccountSync
