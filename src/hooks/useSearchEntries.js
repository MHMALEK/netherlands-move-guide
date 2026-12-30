import { useMemo } from 'react'
import { appPath } from '../content/appGuide'
import { appEntry, entriesIn, scamEntry, tipEntry, wordEntry } from '../content/entries'
import { LISTS, STORED_LISTS } from '../content/lists'
import { OFFICIAL_LINKS } from '../content/officialLinks'
import { SCAMS } from '../content/scams'
import { appGroupsIn, articleIn, scamsIn, storedStepsIn, tipsIn, urgentHelpIn, wordsIn } from '../content/persian'
import { taskName, taskSlug } from '../content/taskNames'
import { TIPS } from '../content/tips'
import { topicPath } from '../content/topics'
import { URGENT_HELP } from '../content/urgentHelp'
import { inLanguage } from '../content/usefulPages'
import { letterPath, SENDERS } from '../content/letters'
import { WEB_LINKS } from '../content/webLinks'
import { WORDS } from '../content/words'
import { useLocale } from '../contexts/LocaleContext'
import { fetchArticles, fetchUsefulApps } from '../services/api'
import { useSettleInSteps } from './useSettleInSteps'
import { useStored } from './useStored'

/** The order of the results. Someone who needs help now finds that first. */
export const TYPES = ['urgent', 'tasks', 'letters', 'words', 'tips', 'scams', 'apps', 'government', 'articles', 'websites']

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

const storedEntries = (language) => [
  ...collection('urgent', '/urgent-help', entriesIn(urgentHelpIn(URGENT_HELP, language), tipEntry, language)),
  ...SENDERS.flatMap((sender) =>
    sender.letters.map((letter) => ({
      type: 'letters',
      id: `letters-${letter.id}`,
      title: letter.name,
      text: `${sender.dutch}: ${letter.dutch}`,
      also: `${sender.name} ${sender.hint} letter brief`,
      href: `${letterPath(sender.id)}#${letter.id}`,
    })),
  ),
  ...collection('words', '/words', entriesIn(wordsIn(WORDS, language), wordEntry, language)),
  ...collection('tips', '/tips', entriesIn(tipsIn(TIPS, language), tipEntry, language)),
  ...collection('scams', '/scams', entriesIn(scamsIn(SCAMS, language), scamEntry, language)),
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

/** Everything on the site that a search can find. */
export function useSearchEntries() {
  const { language } = useLocale()
  const { steps } = useSettleInSteps(language)
  const { data: apps } = useStored(`apps.${language}`, () => fetchUsefulApps(language, null))
  const { data: articles } = useStored(`articles.${language}`, () => fetchArticles(language))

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
    ...(articles ?? []).map((article) => articleIn(article, language)).map((article) => ({
      type: 'articles',
      id: article._id,
      title: article.title,
      text: typeof article.shortDesc === 'string' ? article.shortDesc : '',
      href: `/articles/${article.slug?.current ?? article.slug}`,
    })),
  ]
}
