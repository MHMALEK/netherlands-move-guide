/**
 * PostHog (optional, env-driven).
 *
 * VITE_POSTHOG_KEY=phc_...        (required to enable)
 * VITE_POSTHOG_HOST=...           (optional; EU: https://eu.i.posthog.com, US: https://us.i.posthog.com)
 *
 * Loads in production only, unless VITE_ANALYTICS_ENABLED=true (for local testing).
 */

import posthog from 'posthog-js'

const posthogKey = import.meta.env.VITE_POSTHOG_KEY?.trim() || ''
const posthogHost =
  import.meta.env.VITE_POSTHOG_HOST?.trim() || 'https://us.i.posthog.com'

const analyticsAllowed =
  import.meta.env.PROD || import.meta.env.VITE_ANALYTICS_ENABLED === 'true'

let started = false

/**
 * Call once at app startup (e.g. from App.jsx).
 */
export function initAnalytics() {
  if (!analyticsAllowed || !posthogKey || started) return
  started = true

  posthog.init(posthogKey, {
    api_host: posthogHost,
    // Initial $pageview + pageviews on pushState/replaceState/popstate (React Router)
    capture_pageview: 'history_change',
    capture_pageleave: true,
    persistence: 'localStorage',
    autocapture: true,
    person_profiles: 'identified_only',
  })
}

/**
 * Manual pageview (e.g. hash-only URL changes). Prefer PostHog’s history capture for path-based SPA routes.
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
  return analyticsAllowed && Boolean(posthogKey)
}

export { posthog }
