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
    const key = `${PREFIX}.${page}.${name}`
    if (value === undefined) sessionStorage.removeItem(key)
    else sessionStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* private mode or full: Back then opens the page at the top */
  }
}

/** What someone typed or chose in the search of a page, on Home, in the lists and in the apps. */
const SEARCHES = ['query', 'filter', 'search']
const LANGUAGE_SWITCH = ['switch', 'language']

/** Call before a link to the other language: that loads the site again, but it is the same visit. */
export function keepSearchOnLoad() {
  writeVisit(...LANGUAGE_SWITCH, true)
}

/**
 * Runs once when the site loads. The router calls every load "going back", so without this a refresh
 * of Home showed the old search in place of Home. Only a real Back, or a language switch, keeps the search.
 */
export function startVisit(page, loadType) {
  const isSwitch = readVisit(...LANGUAGE_SWITCH, false)
  if (isSwitch) writeVisit(...LANGUAGE_SWITCH, false)
  if (isSwitch || loadType === 'back_forward') return
  const searched = SEARCHES.filter((name) => {
    const saved = readVisit(page, name, '')
    return Boolean(typeof saved === 'string' ? saved : saved?.search || saved?.groupId)
  })
  searched.forEach((name) => writeVisit(page, name, undefined))
  // How far the results were scrolled says nothing about the whole page.
  if (searched.length) writeVisit(page, 'top', 0)
}

/** Where a page should open. A saved place counts only when the reader comes back to the page. */
export function openingPlace({ isReturn, savedTop, hash }) {
  if (isReturn && typeof savedTop === 'number') return { top: savedTop }
  if (hash.length > 1) return { id: hash.slice(1) }
  return { top: 0 }
}
