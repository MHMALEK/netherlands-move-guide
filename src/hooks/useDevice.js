import { useSyncExternalStore } from 'react'
import { deviceVersion, subscribeDevice } from '../content/deviceStore'

/** `read()` from this browser's storage, again after every change: here, in another tab, or from the account. */
export function useDevice(read) {
  useSyncExternalStore(subscribeDevice, deviceVersion, () => 0)
  return read()
}
