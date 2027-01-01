/**
 * Opens every page that the site links to, in the code and in Sanity, for the monthly check of the content.
 *
 *   npm run check:sources                     every link that does not work, with where it stands
 *   npm run check:sources -- --texts <folder> also keeps the text of each page there, and shows what changed since
 *                                             the last run with the same folder
 *   npm run check:sources -- --list           only the links, nothing is opened
 *   npm run check:sources -- --hosts          only the websites
 *   … --only ind.nl,www.rdw.nl                only these websites
 *
 * It changes nothing on the site. Behind a proxy, set NODE_USE_ENV_PROXY=1.
 */
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const argument = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : '')
const has = (name) => process.argv.includes(name)
const only = argument('--only').split(',').filter(Boolean)
const texts = argument('--texts')

const URLS = /https?:\/\/[^\s"'`<>\\)\]}]+/g
/** Our own site, examples, names of formats, and addresses the code fills in. */
const NOT_A_SOURCE = /^https?:\/\/((www\.)?hometo\.nl|example\.com|schema\.org|www\.w3\.org|[^/]*\$|[^/]*\.sanity\.io|[^/]*i\.posthog\.com)/

/** Writes out `${IND}/fees` where the file says `const IND = 'https://…'`, and leaves out the line with the constant. */
function withFullAddresses(code) {
  let text = code
  for (const [line, name, start] of code.matchAll(/^(?:export )?const (\w+) = ['"`](https?:\/\/[^'"`\n]+)['"`].*$/gm)) {
    if (!code.includes(`\${${name}}`)) continue
    text = text.replace(line, '').replaceAll(`\${${name}}`, () => start)
  }
  return text
}

/** `Map` of address to the places it stands in. */
async function sources() {
  const found = new Map()
  const note = (text, place) => {
    for (const match of text.matchAll(URLS)) {
      const url = match[0].replace(/[.,;:]+$/, '').replace(/#.*$/, '')
      if (NOT_A_SOURCE.test(url) || url.includes('${') || !URL.canParse(url) || (only.length && !only.includes(new URL(url).hostname))) continue
      if (!found.has(url)) found.set(url, new Set())
      found.get(url).add(place)
    }
  }
  for (const folder of ['src/content', 'src/components', 'src/pages', 'src/utils']) {
    for (const entry of await readdir(join(root, folder), { recursive: true, withFileTypes: true })) {
      if (!entry.isFile() || !/\.(js|jsx|json)$/.test(entry.name) || entry.name.endsWith('.test.js')) continue
      const file = join(entry.parentPath, entry.name)
      const lines = withFullAddresses(await readFile(file, 'utf8')).split('\n')
      lines.forEach((line, index) => note(line, `${relative(root, file)}:${index + 1}`))
    }
  }
  const query = encodeURIComponent('*[!(_id in path("drafts.**")) && !(_type match "system.*") && !(_type match "sanity.*")]')
  const response = await fetch(`https://wdnm68zw.apicdn.sanity.io/v2024-01-01/data/query/production?query=${query}`)
  if (!response.ok) throw new Error(`Sanity answered ${response.status}`)
  for (const document of (await response.json()).result) note(JSON.stringify(document).replaceAll('\\n', ' '), `sanity:${document._type}:${document._id}`)
  return new Map([...found].sort(([a], [b]) => a.localeCompare(b)))
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', euro: '€', rsquo: '’', lsquo: '‘', ndash: '–', eacute: 'é', euml: 'ë' }

/** The lines of a page that a reader sees, without menus. Good enough to compare two months. */
function readable(html) {
  const body = html.match(/<main[\s>].*<\/main>/is)?.[0] ?? html.match(/<body[\s>].*<\/body>/is)?.[0] ?? html
  return body
    .replace(/<(script|style|nav|header|footer|svg|noscript|form)[\s>].*?<\/\1>/gis, '\n')
    .replace(/<\/?(p|div|li|ul|ol|h[1-6]|tr|td|th|table|section|article|br|dt|dd|main|button|summary)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(x?)([0-9a-f]+);/gi, (_all, hex, code) => String.fromCodePoint(parseInt(code, hex ? 16 : 10)))
    .replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all)
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length > 2)
}

/** `{ state, note, lines }`. `refused` says nothing about the page: many websites refuse robots. */
async function open(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(25_000),
        headers: { 'User-Agent': 'link-check/1.0', Accept: 'text/html,*/*', 'Accept-Language': 'en,nl;q=0.8' },
      })
      const { status } = response
      if (status >= 500 && attempt < 3) continue
      if (status === 404 || status === 410) return { state: 'gone', note: String(status) }
      if (!response.ok) return { state: 'refused', note: String(status) }
      const isPage = (response.headers.get('content-type') ?? '').includes('html')
      const lines = isPage ? readable(await response.text()) : []
      const bare = (address) => address.replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/$/, '')
      // Government websites often send a page that was removed to their home page.
      if (bare(response.url) !== bare(url)) return { state: 'moved', note: response.url, lines }
      return { state: 'ok', lines }
    } catch (error) {
      if (attempt < 3) continue
      return { state: 'failed', note: error.cause?.code ?? error.cause?.message ?? error.name }
    }
  }
}

async function changesSince(url, lines) {
  const file = join(texts, `${createHash('sha256').update(url).digest('hex').slice(0, 16)}.txt`)
  const before = await readFile(file, 'utf8').then((text) => text.split('\n').slice(1), () => null)
  await writeFile(file, [url, ...lines].join('\n'))
  if (!before) return null
  const [old, now] = [new Set(before), new Set(lines)]
  return { added: lines.filter((line) => !old.has(line)), removed: before.filter((line) => !now.has(line)) }
}

const all = await sources()
if (has('--hosts')) {
  console.log([...new Set([...all.keys()].map((url) => new URL(url).hostname))].sort().join('\n'))
  process.exit(0)
}
if (has('--list')) {
  for (const [url, places] of all) console.log(`${url}\n  ${[...places].join(', ')}`)
  process.exit(0)
}
if (texts) await mkdir(texts, { recursive: true })

const results = []
// One website at a time gets one request, so that nobody is flooded.
const byHost = Map.groupBy(all.keys(), (url) => new URL(url).hostname)
const queue = [...byHost.values()]
await Promise.all(
  Array.from({ length: 12 }, async () => {
    for (let urls = queue.shift(); urls; urls = queue.shift()) {
      let silent = 0
      for (const url of urls) {
        // After two links without an answer the website itself is out of reach: waiting for the others takes minutes each.
        const result = silent < 2 ? await open(url) : { state: 'failed', note: 'not tried: the links before it gave no answer' }
        silent = result.state === 'failed' ? silent + 1 : 0
        // A page without text is made by its own JavaScript, so there is nothing to compare.
        const changes = texts && result.lines?.length ? await changesSince(url, result.lines) : null
        results.push({ url, places: [...all.get(url)], ...result, changes })
      }
    }
  }),
)

const show = (title, state) => {
  const rows = results.filter((result) => result.state === state).sort((a, b) => a.url.localeCompare(b.url))
  if (rows.length) console.log(`\n## ${title}: ${rows.length}\n`)
  for (const { url, note, places } of rows) console.log(`- ${url}\n  ${state === 'moved' ? 'now ' : ''}${note}\n  in ${places.join(', ')}`)
}
console.log(`${results.length} links, ${results.filter(({ state }) => state === 'ok').length} work.`)
show('Gone', 'gone')
show('No answer (or not allowed from here)', 'failed')
show('Goes to another address', 'moved')
show('Refused a robot, open these by hand', 'refused')

const changed = results.filter(({ changes }) => changes && (changes.added.length || changes.removed.length))
if (changed.length) console.log(`\n## Text changed since the last run: ${changed.length}`)
for (const { url, places, changes } of changed) {
  console.log(`\n### ${url}\nin ${places.join(', ')}`)
  for (const line of changes.removed.slice(0, 40)) console.log(`- ${line.slice(0, 300)}`)
  for (const line of changes.added.slice(0, 40)) console.log(`+ ${line.slice(0, 300)}`)
}
