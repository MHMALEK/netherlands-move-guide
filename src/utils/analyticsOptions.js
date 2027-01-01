/** Someone's asylum procedure is nobody else's business, so nothing about that page is sent. */
const withoutAsylum = (event) => (event && JSON.stringify(event.properties ?? {}).includes('/asylum') ? null : event)

/** What someone fills in for a Dutch text or answers in a check stays with them. Only that a page was opened is counted. */
const withoutAnswers = (event) => {
  const onPage = /\/(?:say|allowances|what-to-bring)(\/|$|[?#])/.test(event?.properties?.$current_url ?? '')
  return onPage && !['$pageview', '$pageleave'].includes(event.event) ? null : event
}

/**
 * No screen recordings: PostHog packs them before `before_send` sees them, so the asylum page and the ticks
 * would be in them. This wins from the switch in PostHog itself. The privacy page says so too.
 *
 * @returns {import('posthog-js').PostHogConfig}
 */
export const posthogProviderOptions = (apiHost) => ({
  api_host: apiHost,
  defaults: '2026-01-30',
  disable_session_recording: true,
  before_send: [withoutAsylum, withoutAnswers],
})
