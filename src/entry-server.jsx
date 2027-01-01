/* eslint-disable react-refresh/only-export-components -- runs in the build, never in a browser */
/** The site as the build renders it, page by page, for readers that do not run JavaScript. See scripts/prerender.mjs. */
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
import { DUTCH_TEXTS, dutchPath } from './content/dutchTexts.js'
import { ARTICLES } from './content/articles/index.js'
import { GUIDE_STEPS, guidePath } from './content/guideSteps.js'
import { HOWTO, howToPath } from './content/howTo.js'
import { SENDERS } from './content/letters.js'
import { isIndexed, PAGE_HEADS, pageAddresses, SITE } from './content/pageHead.js'
import { appGroupsIn, loadPersian } from './content/persian.js'
import { COMPARE_PATH, permitPath, PERMITS } from './content/permits.js'
import { SHARING_OPEN } from './content/sharing.js'
import { PERSIAN_BASE } from './content/siteLanguage.js'
import { taskSlug } from './content/taskNames.js'
import { isTopic } from './content/topics.js'
import { outline } from './hooks/useArticles.js'
import { fillStored } from './hooks/useStored.js'
import { loadSteps } from './hooks/useSettleInSteps.js'
import { headHtml } from './server/headHtml.js'
import { pageData } from './server/pageData.js'
import { startNotes } from './server/renderNotes.js'
import { fetchSharedPosts, fetchUsefulApps } from './services/api.js'

export { SITE }
export const LANGUAGES = ['en', 'fa']

const stored = new Map()
const store = (key, data) => stored.set(key, data)

/** Everything from Sanity, under the names the pages ask for. The fetchers answer a failed request with nothing: then stop. */
async function loadLanguage(language) {
  const [steps, apps] = await Promise.all([loadSteps(language, null), fetchUsefulApps(language, null)])
  if (!steps.steps?.length || !Object.keys(apps ?? {}).length) {
    throw new Error(`Sanity did not answer for "${language}". The site that is online stays as it is.`)
  }
  store(`steps.${language}.null`, steps)
  store(`apps.${language}`, apps)
}

export async function load() {
  await loadPersian()
  for (const language of LANGUAGES) await loadLanguage(language)
  store('articles', ARTICLES.map(outline))
  for (const article of ARTICLES) store(`article.${article.slug}`, article)
  if (SHARING_OPEN) store('shared', await fetchSharedPosts())
  fillStored(stored)
}

/** The address of every page, without /fa. */
export function pathnames() {
  return [
    ...Object.keys(PAGE_HEADS),
    ...GUIDE_STEPS.map(({ slug }) => guidePath(slug)),
    ...stored.get('steps.en.null').steps.map(taskSlug).filter(isTopic).map((slug) => `/topic/${slug}`),
    ...HOWTO.map(({ id }) => howToPath(id)),
    ...DUTCH_TEXTS.map(({ id }) => dutchPath(id)),
    COMPARE_PATH,
    ...PERMITS.map(({ id }) => permitPath(id)),
    ...SENDERS.map(({ id }) => `/letters/${id}`),
    ...appGroupsIn(stored.get('apps.en'), 'en').map(({ id }) => `/apps/${id}`),
    ...ARTICLES.map(({ slug }) => `/articles/${slug}`),
    ...(SHARING_OPEN ? ['/shared'] : []),
  ]
}

const textOf = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .trim()

/** `{ body, head, title, description, heading }`. Stops the build when a page came out empty. */
export function render(pathname, language) {
  const base = language === 'fa' ? PERSIAN_BASE : ''
  const notes = startNotes()
  const body = renderToString(
    <StaticRouter basename={base || undefined} location={base + pathname}>
      <App />
    </StaticRouter>,
  )
  const headings = [...body.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map(([, html]) => textOf(html))
  if (headings.length !== 1 || !headings[0] || !notes.head) throw new Error(`${base}${pathname} has no text: ${headings.length} headings`)

  const heading = headings[0]
  const indexed = isIndexed(pathname)
  const addresses = pageAddresses(pathname, language)
  const about = { pathname, language, ...notes.head, ...addresses }
  const article = pathname.startsWith('/articles/') ? stored.get(`article.${pathname.slice('/articles/'.length)}`) : null
  const head = headHtml({
    ...about,
    indexed,
    markdown: indexed ? `${addresses.canonical}.md` : '',
    data: indexed ? pageData({ ...about, heading, article, settleIn: stored.get(`steps.${language}.null`).steps }) : null,
    stored: [...notes.stored].filter((key) => stored.has(key)).map((key) => [key, stored.get(key)]),
  })
  return { body, head, heading, title: notes.head.title, description: notes.head.description }
}
