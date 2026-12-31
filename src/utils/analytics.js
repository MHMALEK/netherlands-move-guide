/**
 * PostHog helpers for non-React code. Initialization is done by `PostHogProvider` in `main.jsx`
 * (see PostHog React docs: https://posthog.com/docs/libraries/react ).
 *
 * Env (Vite) — official names:
 *   VITE_PUBLIC_POSTHOG_PROJECT_TOKEN
 *   VITE_PUBLIC_POSTHOG_HOST (e.g. https://eu.i.posthog.com)
 *
 * Legacy fallbacks (still supported):
 *   VITE_POSTHOG_KEY, VITE_POSTHOG_HOST
 *
 * Production only unless VITE_ANALYTICS_ENABLED=true.
 */

import posthog from 'posthog-js'
import { posthogProviderOptions as optionsFor } from './analyticsOptions.js'

export const posthogProjectToken = (
  import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN ||
  import.meta.env.VITE_POSTHOG_KEY ||
  ''
)
  .trim()

export const posthogApiHost = (
  import.meta.env.VITE_PUBLIC_POSTHOG_HOST ||
  import.meta.env.VITE_POSTHOG_HOST ||
  'https://eu.i.posthog.com'
)
  .trim()

/** @type {import('posthog-js').PostHogConfig} */
export const posthogProviderOptions = optionsFor(posthogApiHost)

const analyticsAllowed =
  import.meta.env.PROD || import.meta.env.VITE_ANALYTICS_ENABLED === 'true'

export const shouldEnablePostHog =
  analyticsAllowed && Boolean(posthogProjectToken)

/**
 * Manual pageview (e.g. hash-only URL changes). React Router path changes are handled by PostHog defaults.
 * @param {string} path - pathname + search
 */
export function trackPageView(path) {
  if (!isAnalyticsEnabled() || !posthog.__loaded) return
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const p = path.startsWith('/') ? path : `/${path}`
  posthog.capture('$pageview', { $current_url: `${origin}${p}` })
}

/**
 * @param {string} eventName
 * @param {Record<string, unknown>} [properties]
 */
export function trackEvent(eventName, properties = {}) {
  if (!isAnalyticsEnabled() || !eventName || !posthog.__loaded) return
  posthog.capture(eventName, properties)
}

export function isAnalyticsEnabled() {
  return shouldEnablePostHog
}

export { posthog }
