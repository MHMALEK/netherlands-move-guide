/**
 * The whole site has a Persian address under /fa: /start is English, /fa/start is Persian.
 * `main.jsx` gives the router `/fa` as its base, so a link to /words stays in the language someone reads.
 */
export const PERSIAN_BASE = '/fa'
const LANGUAGE_KEY = 'hometo.language.v1'

export function isPersianPath(pathname) {
  return pathname === PERSIAN_BASE || pathname.startsWith(`${PERSIAN_BASE}/`)
}

/** The address to open instead of this one, or '' to stay. /ir was the Persian plan before /fa existed. */
export function startAddress({ pathname, search = '', hash = '' }, { saved = '', browser = '' } = {}) {
  const rest = `${search}${hash}`
  const old = pathname.match(/^\/ir(\/.*)?$/)
  if (old) {
    const inside = (old[1] ?? '').replace(/\/$/, '')
    if (inside.startsWith('/blog')) return `${PERSIAN_BASE}${inside.replace('/blog', '/articles')}${rest}`
    return `${PERSIAN_BASE}/global${inside.startsWith('/post/') ? inside : ''}${rest}`
  }
  const wantsPersian = saved ? saved === 'fa' : /^fa\b/i.test(browser)
  return pathname === '/' && wantsPersian ? `${PERSIAN_BASE}/start${rest}` : ''
}

/** The address as the router gives it: without /fa. */
export function pageOf(pathname) {
  return isPersianPath(pathname) ? pathname.slice(PERSIAN_BASE.length) || '/' : pathname
}

/** Someone who types Persian on an English page may not know that the site is in Persian too. */
export function couldReadPersian(language, text) {
  return language !== 'fa' && /[\u0600-\u06FF]/.test(text)
}

/** The same page in the other language. `pathname` is the one the router gives, without /fa. */
export function otherLanguage(language, pathname, hash = '') {
  return language === 'fa'
    ? { language: 'en', label: 'English', href: `${pathname}${hash}` }
    : { language: 'fa', label: 'فارسی', href: `${PERSIAN_BASE}${pathname}${hash}` }
}

export function readLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

export function writeLanguage(language) {
  try {
    localStorage.setItem(LANGUAGE_KEY, language)
  } catch {
    /* private mode */
  }
}
