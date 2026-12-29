/**
 * What a page looked like when it was left: how far it was scrolled and what was open.
 * Kept per page, in this tab only, so Back and the tabs return to the same place.
 */
const PREFIX = 'hometo.visit.v1'

export function readVisit(page, name, fallback) {
  try {
    const raw = sessionStorage.getItem(`${PREFIX}.${page}.${name}`)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeVisit(page, name, value) {
  try {
    sessionStorage.setItem(`${PREFIX}.${page}.${name}`, JSON.stringify(value))
  } catch {
    /* private mode or full: Back then opens the page at the top */
  }
}

/** Where a page should open. A saved place counts only when the reader comes back to the page. */
export function openingPlace({ isReturn, savedTop, hash }) {
  if (isReturn && typeof savedTop === 'number') return { top: savedTop }
  if (hash.length > 1) return { id: hash.slice(1) }
  return { top: 0 }
}
