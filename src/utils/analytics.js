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

/** Someone's asylum procedure is nobody else's business, so nothing about that page is sent. */
const withoutAsylum = (event) => (event && JSON.stringify(event.properties ?? {}).includes('/asylum') ? null : event)

/** What someone types on the pages with Dutch texts stays with them. Only that a page was opened is counted. */
const withoutDutchTexts = (event) => {
  const onPage = /\/say(\/|$|[?#])/.test(event?.properties?.$current_url ?? '')
  return onPage && !['$pageview', '$pageleave'].includes(event.event) ? null : event
}

/** @type {import('posthog-js').PostHogConfig} */
export const posthogProviderOptions = {
  api_host: posthogApiHost,
  defaults: '2026-01-30',
  before_send: [withoutAsylum, withoutDutchTexts],
}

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
