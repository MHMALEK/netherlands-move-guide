import assert from 'node:assert/strict'
import test from 'node:test'
import { APP_GROUPS } from './appGuide.js'
import { ARTICLES } from './articles/index.js'
import { DUTCH_GROUPS, DUTCH_TEXTS, dutchPath } from './dutchTexts.js'
import { GUIDE_PLANS } from './guidePlans.js'
import { HOWTO, howToPath } from './howTo.js'
import { SENDER_GROUPS, SENDERS } from './letters.js'
import { LISTS } from './lists.js'
import { COMPARE_PATH } from './permits.js'
import { HELP_PAGES, MOST_ITEMS, oldSubjectPath, parentOf, placeOfPage, PLAN_PAGES, SUBJECTS, TOOL_PAGES } from './subjects.js'
import { USEFUL_PAGES } from './usefulPages.js'
import { WORD_GROUPS } from './words.js'

const items = SUBJECTS.flatMap(({ groups }) => groups.flatMap((group) => group.items))
const onMap = [...items.flatMap(({ href, covers }) => [href, ...covers]), ...TOOL_PAGES.map(({ href }) => href), ...HELP_PAGES.map(({ href }) => href), ...PLAN_PAGES]
const isPersian = (text) => /[\u0600-\u06ff]/.test(text)

/** Every page that says something about living here. The index of guides and of questions are the map itself. */
const PAGES = [
  ...ARTICLES.map(({ slug }) => `/articles/${slug}`),
  ...HOWTO.map(({ id }) => howToPath(id)),
  ...LISTS.map(({ href }) => href),
  ...GUIDE_PLANS.map(({ href }) => href),
  ...USEFUL_PAGES.map(({ href }) => href).filter((href) => !['/articles', '/how', '/urgent-help'].includes(href)),
  ...['/permits', COMPARE_PATH, '/allowances', '/what-to-bring'],
]

test('every page has exactly one place on the map', () => {
  for (const page of PAGES) assert.equal(onMap.filter((href) => href === page).length, 1, page)
  assert.equal(new Set(onMap).size, onMap.length)
})

test('every row leads to a page or a part of one that exists', () => {
  const parts = new Set([
    ...PAGES,
    ...SENDER_GROUPS.map(({ id }) => `/letters#from-${id}`),
    ...SENDERS.map(({ id }) => `/letters/${id}`),
    ...DUTCH_GROUPS.map(({ id }) => `/say#say-${id}`),
    ...DUTCH_TEXTS.map(({ id }) => dutchPath(id)),
    ...WORD_GROUPS.map(({ id }) => `/words#group-${id}`),
    ...APP_GROUPS.map(({ id }) => `/apps/${id}`),
  ])
  for (const href of onMap) assert.ok(parts.has(href), href)
})

test('a question that stands for a longer guide leads to it', () => {
  for (const { href, covers } of items) {
    for (const guide of covers.filter((page) => page.startsWith('/articles/'))) assert.equal(HOWTO.find(({ id }) => howToPath(id) === href)?.see?.href, guide, href)
  }
})

test('six subjects, each short enough to choose from, in both languages', () => {
  assert.equal(SUBJECTS.length, 6)
  for (const { id, title, short, text, groups } of SUBJECTS) {
    assert.ok(groups.length <= 6, id)
    assert.equal(new Set(groups.map((group) => group.id)).size, groups.length)
    for (const group of groups) assert.ok(group.items.length && group.items.length <= MOST_ITEMS, `${id} ${group.id}`)
    for (const { en, fa } of [title, short, text, ...groups.flatMap((group) => [group.title, ...group.items.map((item) => item.title)])]) assert.ok(en && isPersian(fa), en)
  }
})

test('the page above a page is its subject', () => {
  assert.deepEqual(parentOf('/articles/taxes', 'en'), { to: '/subject/work#allowances', label: 'Work and money' })
  assert.deepEqual(parentOf('/articles/find-a-job', 'en'), { to: '/subject/work#job', label: 'Work and money' })
  assert.equal(parentOf('/words', 'en').to, '/articles')
  assert.equal(parentOf('/scams', 'en').to, '/urgent-help')
  assert.equal(parentOf('/global', 'en'), null)
  assert.equal(placeOfPage('/how/bsn').group.id, 'register')
})

test('the addresses of the nine old subjects still lead somewhere', () => {
  for (const id of ['residence', 'dutch', 'home', 'work', 'health', 'money', 'family', 'getting-around', 'daily-life']) assert.match(oldSubjectPath(`#${id}`), /^\/subject\//)
  assert.equal(oldSubjectPath('#nope'), '')
})
