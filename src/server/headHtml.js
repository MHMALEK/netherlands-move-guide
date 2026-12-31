/** The tags of src/utils/documentHead.js as text, for the pages the build writes. */
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
export const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (sign) => ENTITIES[sign])

/** JSON inside a script tag. `<` would let a text end the tag. */
const json = (data) => JSON.stringify(data).replaceAll('<', '\\u003c')

export function headHtml({ title, description, canonical, en, fa, language, indexed, markdown = '', data = null, stored = [] }) {
  const meta = (key, name, content) => `<meta ${key}="${name}" content="${escapeHtml(content)}" />`
  const alternate = (hreflang, href) => `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}" />`
  return [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    indexed ? '' : meta('name', 'robots', 'noindex'),
    ...(indexed ? [`<link rel="canonical" href="${escapeHtml(canonical)}" />`, alternate('en', en), alternate('fa', fa), alternate('x-default', en)] : []),
    markdown ? `<link rel="alternate" type="text/markdown" href="${escapeHtml(markdown)}" />` : '',
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', canonical),
    meta('property', 'og:locale', language === 'fa' ? 'fa_IR' : 'en_US'),
    data ? `<script type="application/ld+json" id="page-data">${json(data)}</script>` : '',
    stored.length ? `<script type="application/json" id="stored-text">${json(stored)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ')
}
