/** The tags in the head that differ per page. The build writes the same ones as text, see src/server/headHtml.js. */
function setTag(selector, create, attribute, value) {
  let element = document.head.querySelector(selector)
  if (value === null) {
    element?.remove()
    return
  }
  if (!element) {
    element = create()
    document.head.appendChild(element)
  }
  element.setAttribute(attribute, value)
}

function setMeta(key, name, content) {
  const create = () => {
    const meta = document.createElement('meta')
    meta.setAttribute(key, name)
    return meta
  }
  setTag(`meta[${key}="${name}"]`, create, 'content', content)
}

function setLink(rel, href, hreflang = '') {
  const create = () => {
    const link = document.createElement('link')
    link.rel = rel
    if (hreflang) link.hreflang = hreflang
    return link
  }
  setTag(`link[rel="${rel}"]${hreflang ? `[hreflang="${hreflang}"]` : ''}`, create, 'href', href)
}

export function showTitle({ title, description }) {
  document.title = title
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
}

export function showHead({ title, description, canonical, en, fa, language, indexed }) {
  showTitle({ title, description })
  setMeta('property', 'og:url', canonical)
  setMeta('property', 'og:locale', language === 'fa' ? 'fa_IR' : 'en_US')
  setMeta('name', 'robots', indexed ? null : 'noindex')
  setLink('canonical', canonical)
  setLink('alternate', en, 'en')
  setLink('alternate', fa, 'fa')
  setLink('alternate', en, 'x-default')
  document.head.querySelector('link[rel="alternate"][type="text/markdown"]')?.remove()
}
