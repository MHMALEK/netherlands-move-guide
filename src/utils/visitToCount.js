/**
 * Decides what the visit counter (Vercel Web Analytics, no cookies) gets to see of a page view.
 * Someone's asylum procedure is nobody else's business, so that page is not counted at all.
 * Of the rest of the address only the page and the campaign tags of a shared link (utm_…) are kept.
 *
 * @param {{ type: string, url: string }} event
 */
export function visitToCount(event) {
  const url = new URL(event.url)
  if (/\/asylum(\/|$)/.test(url.pathname)) return null
  for (const name of [...url.searchParams.keys()]) {
    if (!name.startsWith('utm_')) url.searchParams.delete(name)
  }
  url.hash = ''
  return { ...event, url: url.href }
}
