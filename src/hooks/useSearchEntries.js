import { useMemo } from 'react'
import { ALLOWANCES_PATH, ALLOWANCES_TITLE } from '../content/allowances'
import { appPath } from '../content/appGuide'
import { ASYLUM_STEPS } from '../content/asylum'
import { DUTCH_TEXTS, dutchPath } from '../content/dutchTexts'
import { appEntry, entriesIn, scamEntry, tipEntry, wordEntry } from '../content/entries'
import { EARLY } from '../content/early'
import { EXPLORE, exploreIn } from '../content/explore'
import { HELP_CITIES, NATIONAL_HELP } from '../content/freeHelp'
import { GUIDE_PLANS } from '../content/guidePlans'
import { GUIDE_PATH, GUIDE_TEXT } from '../content/guideSteps'
import { HOWTO, howToEntry } from '../content/howTo'
import { letterPath, SENDERS } from '../content/letters'
import { LISTS, STORED_LISTS } from '../content/lists'
import { OFFICIAL_LINKS } from '../content/officialLinks'
import { comparePermitsHead, PAGE_HEADS } from '../content/pageHead'
import { PATH_IDS, PATHS } from '../content/paths'
import { SCAMS } from '../content/scams'
import { COMPARE_PATH, permitPath, PERMITS } from '../content/permits'
import { appGroupsIn, scamsIn, senderIn, storedStepsIn, tipsIn, urgentHelpIn, wordsIn } from '../content/persian'
import { STAY_STEPS } from '../content/stay'
import { taskName, taskSlug } from '../content/taskNames'
import { SHARING_OPEN } from '../content/sharing'
import { TIMELINES } from '../content/timelines'
import { TIPS } from '../content/tips'
import { topicPath } from '../content/topics'
import { URGENT_HELP } from '../content/urgentHelp'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { WEB_LINKS } from '../content/webLinks'
import { BRING_ALSO, BRING_PATH, BRING_TITLE } from '../content/whatToBring'
import { WORDS } from '../content/words'
import { useLocale } from '../contexts/LocaleContext'
import { fetchSharedPosts, fetchUsefulApps } from '../services/api'
import { getTranslation } from '../utils/translations'
import { useArticles } from './useArticles'
import { useSettleInSteps } from './useSettleInSteps'
import { useStored } from './useStored'

/** The order of the results. Someone who needs help now finds that first. */
export const TYPES = ['urgent', 'howto', 'plans', 'articles', 'tasks', 'letters', 'say', 'words', 'tips', 'scams', 'help', 'apps', 'government', 'shared', 'explore', 'websites']

const ASYLUM_LIST = { ...LISTS.find((list) => list.id === 'asylum'), steps: ASYLUM_STEPS }
const STAY_LIST = { ...LISTS.find((list) => list.id === 'stay'), steps: STAY_STEPS }

const collection = (type, path, entries) =>
  entries.map(({ id, title, text, also }) => ({ type, id: `${type}-${id}`, title, text, also, href: `${path}#${id}` }))
const links = (type, items, language) =>
  items.map((item) => ({
    type,
    id: `${type}-${item.id}`,
    title: inLanguage(item.title, language),
    text: inLanguage(item.description, language),
    also: item.title.en,
    href: item.href,
    external: true,
  }))

const LETTERS = USEFUL_PAGES.find((page) => page.id === 'letters')
const TIMELINE = USEFUL_PAGES.find((page) => page.id === 'timeline')

const storedEntries = (language) => [
  ...collection('urgent', '/urgent-help', entriesIn(urgentHelpIn(URGENT_HELP, language), tipEntry, language)),
  ...collection('howto', '/how', entriesIn(HOWTO, howToEntry, language)),
  {
    type: 'plans',
    id: 'plans-steps',
    title: inLanguage(GUIDE_TEXT.title, language),
    text: inLanguage(PAGE_HEADS[GUIDE_PATH].description, language),
    also: `${GUIDE_TEXT.title.en} start begin first newcomer just arrived what to do order step by step شروع اول تازه وارد تازه رسیدم رسیدم قدم به قدم ترتیب`,
    href: GUIDE_PATH,
  },
  ...[...TIMELINES, ...GUIDE_PLANS].map((plan) => ({
    type: 'plans',
    id: `plans-${plan.id}`,
    title: inLanguage(plan.title, language),
    text: inLanguage(plan.summary, language),
    also: `${plan.title.en} ${plan.summary.en} ${plan.also ?? ''}`,
    href: plan.href,
  })),
  {
    type: 'plans',
    id: 'plans-timeline',
    title: inLanguage(TIMELINE.title, language),
    text: inLanguage(TIMELINE.summary, language),
    also: `${TIMELINE.title.en} timeline deadlines dates years permanent residence تایم لاین خط زمانی مهلت تاریخ اقامت دائم`,
    href: TIMELINE.href,
  },
  {
    type: 'plans',
    id: 'plans-allowances',
    title: inLanguage(ALLOWANCES_TITLE, language),
    text: inLanguage(PAGE_HEADS[ALLOWANCES_PATH].description, language),
    also: `${ALLOWANCES_TITLE.en} toeslag toeslagen allowance benefit benefits subsidy check calculator low income zorgtoeslag huurtoeslag kinderbijslag kindgebonden budget kinderopvangtoeslag کمک هزینه کمک هزینه‌ها یارانه کمک دولتی درآمد کم محاسبه`,
    href: ALLOWANCES_PATH,
  },
  {
    type: 'plans',
    id: 'plans-bring',
    title: inLanguage(BRING_TITLE, language),
    text: inLanguage(PAGE_HEADS[BRING_PATH].description, language),
    also: `${BRING_TITLE.en} ${BRING_ALSO}`,
    href: BRING_PATH,
  },
  {
    type: 'plans',
    id: 'plans-permits',
    title: inLanguage(PAGE_HEADS['/permits'].title, language),
    text: inLanguage(PAGE_HEADS['/permits'].description, language),
    also: `${PAGE_HEADS['/permits'].title.en} visa types residence permit move moving come immigrate ویزا انواع ویزا اقامت مهاجرت بیام بیایم اومدن آمدن`,
    href: '/permits',
  },
  {
    type: 'plans',
    id: 'plans-permits-compare',
    title: comparePermitsHead(language).title,
    text: comparePermitsHead(language).description,
    also: `${comparePermitsHead('en').title} ${comparePermitsHead('fa').title} compare difference kennismigrant GVVA مقایسه مزایا فرق هایلی اسکیل بلو کارت`,
    href: COMPARE_PATH,
  },
  ...PERMITS.map((permit) => ({
    type: 'plans',
    id: `plans-permit-${permit.id}`,
    title: inLanguage(permit.title, language),
    text: inLanguage(permit.fits, language),
    also: `${permit.title.en} ${permit.dutch} ${permit.also} visa permit ویزا اقامت`,
    href: permitPath(permit.id),
  })),
  {
    type: 'letters',
    id: 'letters-all',
    title: inLanguage(LETTERS.title, language),
    text: inLanguage(LETTERS.summary, language),
    also: `${LETTERS.title.en} letter post mail envelope brief نامه پست پاکت`,
    href: LETTERS.href,
  },
  ...SENDERS.map((sender) => senderIn(sender, language)).flatMap((sender) =>
    sender.letters.map((letter) => ({
      type: 'letters',
      id: `letters-${letter.id}`,
      title: letter.name,
      text: `${sender.dutch}: ${letter.dutch}`,
      also: `${sender.name} ${sender.hint} letter brief نامه`,
      href: `${letterPath(sender.id)}#${letter.id}`,
    })),
  ),
  ...DUTCH_TEXTS.map((item) => ({
    type: 'say',
    id: `say-${item.id}`,
    title: inLanguage(item.title, language),
    text: inLanguage(item.summary, language),
    also: `${item.title.en} ${item.subject.nl} ${item.also} dutch email call phone ایمیل تلفن هلندی`,
    href: dutchPath(item.id),
  })),
  ...collection('words', '/words', entriesIn(wordsIn(WORDS, language), wordEntry, language)),
  ...EARLY.map((item) => ({
    type: 'tips',
    id: `tips-${item.id}`,
    title: inLanguage(item.title, language),
    text: inLanguage(item.text, language),
    also: `${item.title.en} ${inLanguage(item.todo, language)} ${item.also}`,
    href: `/tips#${item.id}`,
  })),
  ...collection('tips', '/tips', entriesIn(tipsIn(TIPS, language), tipEntry, language)),
  ...collection('scams', '/scams', entriesIn(scamsIn(SCAMS, language), scamEntry, language)),
  // Each one leads straight to the page about it.
  ...EXPLORE.map((item) => ({ ...exploreIn(item, language), type: 'explore', id: `explore-${item.id}`, external: true })),
  ...NATIONAL_HELP.map((item) => ({
    type: 'help',
    id: `help-${item.id}`,
    title: inLanguage(item.name, language),
    text: inLanguage(item.what, language),
    also: `${item.name.en} ${item.dutchName} ${item.also ?? ''}`,
    href: `/help#${item.id}`,
  })),
  ...HELP_CITIES.map((city) => ({
    type: 'help',
    id: `help-${city.id}`,
    title: getTranslation(language, 'helpInCity').replace('{city}', inLanguage(city.name, language)),
    text: city.places.map((place) => place.dutchName).join(', '),
    also: city.name.en,
    href: `/help#city-${city.id}`,
  })),
  ...links('government', OFFICIAL_LINKS, language),
  ...links('websites', WEB_LINKS, language),
  ...LISTS.filter((list) => STORED_LISTS[list.id]).flatMap((list) =>
    storedStepsIn(STORED_LISTS[list.id].steps, language).map((step) => ({
      type: 'tasks',
      id: step.id,
      title: step.title,
      text: `${inLanguage(list.title, language)}. ${step.summary}`,
      also: step.englishTitle,
      href: `${list.href}#step-${step.id}`,
    })),
  ),
]

/** The steps of each plan per reason for coming. Found by their English words too. */
const pathEntries = (language) =>
  [...PATH_IDS.map((id) => ({ href: `/${id}`, title: PATHS[id].title, steps: PATHS[id].steps })), ASYLUM_LIST, STAY_LIST, ...GUIDE_PLANS].flatMap(({ href, title, steps }) =>
    steps.map((step) => ({
      type: 'tasks',
      id: `${href}-${step.id}`,
      title: inLanguage(step.title, language),
      text: `${inLanguage(title, language)}. ${inLanguage(step.summary, language)}`,
      also: `${step.title.en} ${title.en}`,
      href: `${href}#step-${step.id}`,
    })),
  )

/** Everything on the site that a search can find. */
export function useSearchEntries() {
  const { language } = useLocale()
  const { steps } = useSettleInSteps(language)
  const { data: apps } = useStored(`apps.${language}`, () => fetchUsefulApps(language, null))
  const { data: articles } = useArticles()

  const { data: shared } = useStored('shared', SHARING_OPEN ? fetchSharedPosts : async () => null)

  const stored = useMemo(() => storedEntries(language), [language])

  return [
    ...steps.map((step) => ({
      type: 'tasks',
      id: step.id,
      title: taskName(step, language),
      text: step.summary,
      // Someone may know a task by its English name, or by a Dutch word in its explanation.
      also: [taskName(step, 'en'), step.title, ...(step.guide?.toDo ?? [])].join(' '),
      href: topicPath(taskSlug(step)),
    })),
    ...pathEntries(language),
    ...stored,
    ...appGroupsIn(apps, language).flatMap((group) =>
      entriesIn(group.items, appEntry, language).map((app) => ({
        type: 'apps',
        id: `apps-${app.id}`,
        title: app.title,
        text: app.text,
        also: `${group.title} ${group.text} ${app.also}`,
        href: appPath(group.id, app.id),
      })),
    ),
    ...(articles ?? []).map((article) => ({
      type: 'articles',
      id: `articles-${article.slug}`,
      title: inLanguage(article.title, language),
      text: inLanguage(article.summary, language),
      also: [article.also, article.title.en, ...article.sections.flatMap(({ title }) => [title.en, title.fa])].join(' '),
      href: `/articles/${article.slug}`,
    })),
    ...(shared ?? []).map((post) => ({
      type: 'shared',
      id: post._id,
      title: post.title,
      text: [post.city, post.body.slice(0, 120)].filter(Boolean).join('. '),
      also: post.body,
      href: `/shared#${post._id}`,
    })),
  ]
}
