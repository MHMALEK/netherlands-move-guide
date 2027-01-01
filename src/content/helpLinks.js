import { APP_GROUPS, APP_GUIDE } from './appGuide.js'
import { appIn } from './persian.js'
import { appLook } from './pictograms.js'
import { HELP_PAGES, SUBJECTS } from './subjects.js'
import { inLanguage } from './usefulPages.js'

const TITLES = new Map([...SUBJECTS.flatMap(({ groups }) => groups.flatMap(({ items }) => items)), ...HELP_PAGES].map(({ href, title }) => [href, title]))
/** Titles that say too little away from their subject. */
const FULL_TITLES = {
  '/articles/health-insurance-explained': { en: 'Health insurance: which one, and what do I pay myself?', fa: 'کدام بیمهٔ درمانی، و چه چیزی را خودم می‌دهم؟' },
  '/articles/work-contracts': { en: 'Work contract: what to check before you sign', fa: 'قرارداد کار: قبل از امضا چه چیزی را ببینم' },
}
const KINDS = {
  how: { en: 'Question', fa: 'سؤال' },
  apps: { en: 'App or site', fa: 'اپ یا سایت' },
  articles: { en: 'Article', fa: 'مقاله' },
}

/** A page by its address, as `{ to, kind, title, text, picture, letter }`. The title comes from the map in subjects.js, or from the app itself. */
export function helpLink(to, language) {
  const kind = inLanguage(KINDS[to.split('/')[1]] ?? { en: 'Guide', fa: 'راهنما' }, language)
  const [group, id] = to.replace('/apps/', '').split('#')
  const app = id && APP_GROUPS.some((item) => item.id === group) ? APP_GUIDE.find((item) => item.id === id && item.group === group) : null
  if (app) return { to, kind, title: appIn(app, language).title, text: appIn(app, language).text, ...appLook(app) }
  const title = FULL_TITLES[to] ?? TITLES.get(to)
  return title ? { to, kind, title: inLanguage(title, language) } : null
}
