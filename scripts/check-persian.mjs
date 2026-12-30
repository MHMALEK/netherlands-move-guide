/**
 * Says which English texts in Sanity changed after their Persian text was written.
 *   npm run check:persian            compare
 *   npm run check:persian -- --save  after updating the Persian text: remember today's English
 */
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { ARTICLES_FA } from '../src/content/fa/articles.js'
import { SETTLE_IN_FA } from '../src/content/fa/settleInSteps.js'

const SEEN = new URL('../src/content/fa/sources.json', import.meta.url)
const DATA = 'https://wdnm68zw.apicdn.sanity.io/v2024-01-01/data/query/production'
const QUERY = `{
  "steps": *[_type == "checklistItem"] | order(_id asc) { ..., "key": title },
  "articles": *[_type == "article"] | order(_id asc) { ..., "key": slug.current }
}`

const response = await fetch(`${DATA}?query=${encodeURIComponent(QUERY)}`)
if (!response.ok) throw new Error(`Sanity answered ${response.status}`)
const { result } = await response.json()
if (!result.steps.length) throw new Error('Sanity returned no steps')

/** Some steps are stored more than once under one title, so a title can have several texts. */
const hashes = (items) => {
  const byKey = {}
  for (const { key, ...item } of items) {
    // Only what a reader sees: `_updatedAt` also changes when nothing was rewritten.
    const text = Object.entries(item).filter(([field]) => !field.startsWith('_'))
    const hash = createHash('sha256').update(JSON.stringify(text)).digest('hex').slice(0, 16)
    byKey[key.trim()] = [...new Set([...(byKey[key.trim()] ?? []), hash])].sort()
  }
  return byKey
}
const now = { steps: hashes(result.steps), articles: hashes(result.articles) }

if (process.argv.includes('--save')) {
  await writeFile(SEEN, `${JSON.stringify(now, null, 2)}\n`)
  console.log('Saved.')
} else {
  const seen = JSON.parse(await readFile(SEEN, 'utf8'))
  const problems = []
  for (const [kind, persian] of [
    ['steps', SETTLE_IN_FA],
    ['articles', ARTICLES_FA],
  ]) {
    for (const [key, hash] of Object.entries(now[kind])) {
      if (!persian[key]) problems.push(`No Persian text: ${key}`)
      else if (String(hash) !== String(seen[kind][key])) problems.push(`English changed: ${key}`)
    }
    for (const key of Object.keys(persian)) if (!now[kind][key]) problems.push(`No longer in Sanity: ${key}`)
  }
  console.log(problems.join('\n') || 'All Persian texts match the English in Sanity.')
  process.exitCode = problems.length ? 1 : 0
}
