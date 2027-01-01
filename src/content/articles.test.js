import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import test from 'node:test'
import { ARTICLES } from './articles/index.js'
import { NATIONAL_HELP } from './freeHelp.js'
import { GUIDE_PLANS } from './guidePlans.js'
import { HOWTO } from './howTo.js'
import { PATH_IDS } from './paths.js'
import { COMPARE_PATH, permitPath, PERMITS } from './permits.js'
import { SCAMS } from './scams.js'
import { TIPS } from './tips.js'
import { USEFUL_PAGES } from './usefulPages.js'
import { WORDS } from './words.js'

/** The numbers of a line, "€1,914" and «۱۹۱۴» alike. */
const numbersIn = (text) =>
  (text.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0)).replace(/٫/g, '.').replace(/٬/g, ',').match(/\d[\d,.-]*/g) ?? [])
    .map((number) => number.replace(/,|[.-]+$/g, ''))
    .sort()
const isPersian = (text) => /[\u0600-\u06ff]/.test(text)
const ANCHORS = { '/how': HOWTO, '/scams': SCAMS, '/words': WORDS, '/help': NATIONAL_HELP, '/tips': TIPS, ...Object.fromEntries(ARTICLES.map(({ slug, sections }) => [`/articles/${slug}`, sections])) }
const PAGES = new Set([
  ...USEFUL_PAGES.map(({ href }) => href),
  ...PATH_IDS.map((id) => `/${id}`),
  ...GUIDE_PLANS.map(({ href }) => href),
  ...ARTICLES.map(({ slug }) => `/articles/${slug}`),
  ...PERMITS.map(({ id }) => permitPath(id)),
  ...['/stay', '/permits', COMPARE_PATH],
  ...['/global', '/ind', '/bring-family', '/family-visit', '/asylum'],
  ...['/allowances', '/what-to-bring'],
])

test('every article file is in the list, and has its own address', async () => {
  const files = (await readdir(new URL('./articles/', import.meta.url))).filter((file) => file !== 'index.js')
  assert.deepEqual(ARTICLES.map(({ slug }) => `${slug}.js`).sort(), files.sort())
})

for (const article of ARTICLES) {
  const { slug, checked, title, summary, short, read = [], also, sections } = article

  test(`${slug}: English and Persian say the same amount`, () => {
    assert.match(checked, /^\d{4}-\d\d-\d\d$/)
    assert.ok(also)
    const lines = [short, ...sections.flatMap(({ text, steps, points }) => [text, steps, points])].filter(Boolean)
    for (const { en, fa } of lines) {
      assert.equal(en.length, fa.length, en[0])
      assert.equal(new Set(en).size, en.length)
      assert.equal(new Set(fa).size, fa.length)
      for (const line of fa) assert.ok(isPersian(line), line)
    }
    const titles = [title, summary, ...read.map((link) => link.title), ...sections.flatMap(({ title, links = [], see = [] }) => [title, ...[...links, ...see].map((link) => link.title)])]
    for (const { en, fa } of titles) assert.ok(en && fa, en)
    assert.ok(short.en.length >= 3 && short.en.length <= 6)
  })

  test(`${slug}: every section has a source, and every link leads somewhere`, () => {
    assert.equal(new Set(sections.map(({ id }) => id)).size, sections.length)
    for (const { id, text, steps, points, links = [], see = [] } of sections) {
      assert.ok(text || steps || points, id)
      assert.ok(links.length || see.length, `${id} has no source`)
      for (const { href } of see) {
        const [page, anchor] = href.split('#')
        if (anchor) assert.ok(ANCHORS[page]?.some((item) => item.id === anchor), href)
        else assert.ok(PAGES.has(page), href)
      }
    }
    for (const { url } of [...read, ...sections.flatMap(({ links = [] }) => links)]) {
      for (const address of typeof url === 'string' ? [url] : [url.en, url.fa]) assert.match(address, /^https:\/\//)
    }
  })

  test(`${slug}: amounts of money only with the year they are for, and the same in both languages`, () => {
    assert.equal(JSON.stringify(article).includes('€'), Boolean(article.figures))
    if (!article.figures) return
    assert.ok(Number(checked.slice(0, 4)) >= article.figures)
    for (const { en, fa } of [short, ...sections.flatMap(({ text, steps, points }) => [text, steps, points])].filter(Boolean)) {
      en.forEach((line, index) => assert.deepEqual(numbersIn(line), numbersIn(fa[index]), line))
    }
  })
}
