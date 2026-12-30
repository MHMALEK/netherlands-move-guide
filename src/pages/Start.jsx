import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import { ExternalRow } from '../components/Directory'
import AskInWords from '../components/AskInWords'
import { LinkRow } from '../components/InfoSections'
import InstallRow from '../components/InstallRow'
import Options from '../components/Options'
import PageTitle from '../components/PageTitle'
import SearchField from '../components/SearchField'
import { ASYLUM_STEPS } from '../content/asylum'
import { appPath } from '../content/appGuide'
import { appEntry, entriesIn, scamEntry, tipEntry, wordEntry } from '../content/entries'
import { searchInfo } from '../content/infoSearch'
import { letterPath, SENDERS } from '../content/letters'
import { LISTS, STORED_LISTS } from '../content/lists'
import { HELP_CITIES, NATIONAL_HELP } from '../content/freeHelp'
import { OFFICIAL_LINKS } from '../content/officialLinks'
import { PATH_IDS, PATHS } from '../content/paths'
import { SCAMS } from '../content/scams'
import { appGroupsIn, articleIn, scamsIn, storedStepsIn, tipsIn, urgentHelpIn, wordsIn } from '../content/persian'
import { taskName, taskSlug } from '../content/taskNames'
import { TIPS } from '../content/tips'
import { TOPICS, topicPath } from '../content/topics'
import { URGENT_HELP } from '../content/urgentHelp'
import { inLanguage } from '../content/usefulPages'
import { readVisit, writeVisit } from '../content/visitMemory'
import { WEB_LINKS } from '../content/webLinks'
import { WORDS } from '../content/words'
import { useLocale } from '../contexts/LocaleContext'
import { useSettleInSteps } from '../hooks/useSettleInSteps'
import { useStored } from '../hooks/useStored'
import { fetchArticles, fetchUsefulApps } from '../services/api'
import { getTranslation, useTranslations } from '../utils/translations'

/** The order of the results. Someone who needs help now finds that first. */
const TYPES = ['urgent', 'tasks', 'letters', 'words', 'tips', 'scams', 'help', 'apps', 'government', 'articles', 'websites']

const ASYLUM_LIST = { ...LISTS.find((list) => list.id === 'asylum'), steps: ASYLUM_STEPS }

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
  ...NATIONAL_HELP.map((item) => ({
    type: 'help',
    id: `help-${item.id}`,
    title: inLanguage(item.name, language),
    text: inLanguage(item.what, language),
    also: `${item.name.en} ${item.dutchName}`,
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
  [...PATH_IDS.map((id) => ({ href: `/${id}`, title: PATHS[id].title, steps: PATHS[id].steps })), ASYLUM_LIST].flatMap(({ href, title, steps }) =>
    steps.map((step) => ({
      type: 'tasks',
      id: `${href}-${step.id}`,
      title: inLanguage(step.title, language),
      text: `${inLanguage(title, language)}. ${inLanguage(step.summary, language)}`,
      also: `${step.title.en} ${title.en}`,
      href: `${href}#step-${step.id}`,
    })),
  )

function useEntries() {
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
    ...(articles ?? []).map((article) => articleIn(article, language)).map((article) => ({
      type: 'articles',
      id: article._id,
      title: article.title,
      text: typeof article.shortDesc === 'string' ? article.shortDesc : '',
      href: `/articles/${article.slug?.current ?? article.slug}`,
    })),
  ]
}

function Results({ query }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const groups = searchInfo(useEntries(), query, TYPES)
  if (!groups.length) {
    return (
      <p className="py-8 text-gray-700">
        {t('homeNothingFound').split('{query}')[0]}
        <bdi>{query}</bdi>
        {t('homeNothingFound').split('{query}')[1]}
      </p>
    )
  }
  return groups.map((group) => (
    <section key={group.type} aria-labelledby={`found-${group.type}`} className="mt-8">
      <h2 id={`found-${group.type}`} className="text-lg font-bold">
        {t(`found_${group.type}`)}
      </h2>
      <ul className="panel mt-3">
        {group.items.map((item) =>
          item.external ? (
            <ExternalRow key={item.id} href={item.href} title={item.title} text={item.text} />
          ) : (
            <LinkRow key={item.id} to={item.href} title={item.title} text={item.text} />
          ),
        )}
      </ul>
    </section>
  ))
}

function Home({ firstQuery }) {
  const { pathname } = useLocation()
  const { language } = useLocale()
  const t = useTranslations(language)
  const [query, setText] = useState(firstQuery)
  const setQuery = (text) => {
    setText(text)
    writeVisit(pathname, 'query', text)
  }
  const searching = query.trim().length >= 2

  return (
    <>
      <PageTitle title={t('homeTitle')} intro={t('homeIntro')}>
        <div className="mt-5">
          <SearchField
            id="info-search"
            value={query}
            onChange={setQuery}
            label={t('homeSearchLabel')}
            placeholder={t('homeSearchExample')}
          />
          {searching ? null : (
            <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
              {TOPICS.map(({ slug, label }) => (
                <li key={slug}>
                  <Link
                    to={topicPath(slug)}
                    className="inline-flex min-h-10 touch-manipulation items-center rounded-full bg-sign-tint px-3.5 text-sm font-semibold text-sign hover:underline"
                  >
                    {inLanguage(label, language)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </PageTitle>
      {searching ? (
        <div className="ph-no-capture">
          <Results query={query.trim()} />
        </div>
      ) : (
        <>
          <Options />
          <AskInWords />
          <InstallRow />
        </>
      )}
    </>
  )
}

/** Back returns to the results. Opening Home, also from Home itself, starts with every choice again. */
function Start() {
  const { key, pathname } = useLocation()
  const isBack = useNavigationType() === 'POP'
  return <Home key={key} firstQuery={isBack ? readVisit(pathname, 'query', '') : ''} />
}

export default Start
