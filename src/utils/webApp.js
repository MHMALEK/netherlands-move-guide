import { useSyncExternalStore } from 'react'

/**
 * What the site needs to work as an app on a phone: the service worker (public/sw.js),
 * the browser's own install window, and whether there is internet.
 */
let installPrompt = null
const listeners = new Set()
const changed = () => listeners.forEach((listener) => listener())

const APP_WINDOW = '(display-mode: standalone)'

/** Opened from its icon, not in a browser tab. Older iPhones only have `navigator.standalone`. */
export const isInstalled = () => window.matchMedia(APP_WINDOW).matches || navigator.standalone === true

export function startWebApp() {
  // Chrome offers this once, often before the page that uses it is open.
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    installPrompt = event
    changed()
  })
  window.addEventListener('appinstalled', () => {
    installPrompt = null
    changed()
  })

  // In development the files change all the time, so nothing is stored there.
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => console.warn('Offline copy is not available:', error))
  })
  // Without an account, ticks and dates are only on the phone. Ask the browser not to clear them when space runs out.
  if (isInstalled()) navigator.storage?.persist?.().catch(() => {})
}

function subscribeInstall(listener) {
  const query = window.matchMedia(APP_WINDOW)
  listeners.add(listener)
  query.addEventListener('change', listener)
  return () => {
    listeners.delete(listener)
    query.removeEventListener('change', listener)
  }
}

export const useInstalled = () => useSyncExternalStore(subscribeInstall, isInstalled, () => false)

/** Opens the browser's install window, or is null where the browser has none (iPhone, Firefox). */
export function useInstallPrompt() {
  const prompt = useSyncExternalStore(subscribeInstall, () => installPrompt, () => null)
  if (!prompt) return null
  return async () => {
    // A prompt works once. Chrome sends a new one if the answer was no.
    installPrompt = null
    await prompt.prompt()
    changed()
  }
}

function subscribeOnline(listener) {
  window.addEventListener('online', listener)
  window.addEventListener('offline', listener)
  return () => {
    window.removeEventListener('online', listener)
    window.removeEventListener('offline', listener)
  }
}

export const useOnline = () => useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true)
