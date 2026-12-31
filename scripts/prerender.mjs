/**
 * Runs after `vite build`. Writes every page as HTML with its text in it, so that search engines, AI services and
 * link previews can read the site without running it. Also the plain text of each page, the sitemap and llms.txt.
 *
 * `app.html` is the page without text: for addresses that are not known at build time, and for opening offline.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { toMarkdown } from './toMarkdown.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const { LANGUAGES, load, pathnames, render, SITE } = await import(join(root, 'dist-server/entry-server.js'))

const template = await readFile(join(dist, 'app.html'), 'utf8')
const HEAD = /<!--page-head-->.*<!--\/page-head-->/s
const ROOT = '<div id="root"></div>'
if (!HEAD.test(template) || !template.includes(ROOT) || !template.includes('<html lang="en" dir="ltr">')) {
  throw new Error('index.html no longer has the places the build fills in')
}

const baseOf = (language) => (language === 'fa' ? '/fa' : '')
const write = async (path, text) => {
  const file = join(dist, path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, text)
}
/** Functions as replacements: a `$` in a text means nothing then. */
const pageHtml = ({ head, body }, language) =>
  template
    .replace('<html lang="en" dir="ltr">', () => (language === 'fa' ? '<html lang="fa" dir="rtl">' : '<html lang="en" dir="ltr">'))
    .replace(HEAD, () => head)
    .replace(ROOT, () => `<div id="root">${body}</div>`)

await load()
const paths = pathnames()
const pages = { en: [], fa: [] }
for (const language of LANGUAGES) {
  for (const path of paths) {
    const address = baseOf(language) + path
    const page = render(path, language)
    const html = pageHtml(page, language)
    await write(`${address}/index.html`, html)
    await write(`${address}.md`, `${toMarkdown(page.body, SITE + address)}\n\n---\n\nSource: ${SITE}${address}\n`)
    if (address === '/start') await write('index.html', html)
    pages[language].push({ path, address, ...page })
  }
}
await write('404.html', pageHtml(render('/404', 'en'), 'en'))

const escapeXml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const alternates = (path) =>
  [['en', path], ['fa', `/fa${path}`], ['x-default', path]]
    .map(([language, address]) => `<xhtml:link rel="alternate" hreflang="${language}" href="${escapeXml(SITE + address)}"/>`)
    .join('')
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages.en, ...pages.fa].map(({ path, address }) => `<url><loc>${escapeXml(SITE + address)}</loc>${alternates(path)}</url>`).join('\n')}
</urlset>
`,
)
await write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`)

const lines = (list) => list.map(({ address, title, description }) => `- [${title.replace(/ \| hometo\.nl$/, '')}](${SITE}${address}.md): ${description}`).join('\n')
const isDetail = ({ path }) => /^\/[^/]+\/./.test(path)
await write(
  'llms.txt',
  `# hometo.nl

> Free guide for people who move to the Netherlands, in English and Persian (Farsi). What to do and in which order, everyday questions, Dutch letters and words explained, scams, and free help. Practical claims link to the official page they come from.

General information, not legal advice. Amounts and personal conditions are on the linked official pages. Every address below is plain Markdown; without \`.md\` it is the page for people. Please send people to that page.

## Guides in English

${lines(pages.en.filter((page) => !isDetail(page)))}

## راهنماها به فارسی (Persian)

${lines(pages.fa.filter((page) => !isDetail(page)))}

## Single topics in English

${lines(pages.en.filter(isDetail))}

## موضوع‌ها به فارسی (Persian)

${lines(pages.fa.filter(isDetail))}
`,
)
await rm(join(root, 'dist-server'), { recursive: true })
console.log(`Wrote ${paths.length} pages in ${LANGUAGES.length} languages.`)
