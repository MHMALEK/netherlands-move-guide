import { useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import { ExternalRow } from '../components/Directory'
import AskInWords from '../components/AskInWords'
import { LinkRow } from '../components/InfoSections'
import Options from '../components/Options'
import PageTitle from '../components/PageTitle'
import SearchField from '../components/SearchField'
import { ASYLUM_STEPS } from '../content/asylum'
import { searchInfo } from '../content/infoSearch'
import { LISTS, STORED_LISTS } from '../content/lists'
import { OFFICIAL_LINKS } from '../content/officialLinks'
import { PATH_IDS, PATHS } from '../content/paths'
import { SCAMS } from '../content/scams'
import { taskName, taskSlug } from '../content/taskNames'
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

/** The order of the results. Someone who needs help now finds that first. */
const TYPES = {
  urgent: 'Urgent help',
  tasks: 'How to',
  words: 'Words',
  scams: 'Scams',
  apps: 'Apps',
  government: 'Government pages',
  articles: 'Articles',
  websites: 'Websites',
}

const ASYLUM_LIST = { ...LISTS.find((list) => list.id === 'asylum'), steps: ASYLUM_STEPS }

const collection = (type, path, items) =>
  items.map((item) => ({ type, id: `${type}-${item.id}`, title: item.term, text: item.meaning, href: `${path}#${item.id}` }))
const links = (type, items) =>
  items.map((item) => ({
    type,
    id: `${type}-${item.id}`,
    title: item.title.en,
    text: item.description.en,
    href: item.href,
    external: true,
  }))

const STORED_ENTRIES = [
  ...collection('urgent', '/urgent-help', URGENT_HELP),
  ...collection('words', '/words', WORDS),
  ...collection('scams', '/scams', SCAMS),
  ...links('government', OFFICIAL_LINKS),
  ...links('websites', WEB_LINKS),
  ...LISTS.filter((list) => STORED_LISTS[list.id]).flatMap((list) =>
    STORED_LISTS[list.id].steps.map((step) => ({
      type: 'tasks',
      id: step.id,
      title: step.title,
      text: `${inLanguage(list.title, 'en')}. ${step.summary}`,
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

  return [
    ...steps.map((step) => ({
      type: 'tasks',
      id: step.id,
      title: taskName(step, language),
      text: step.summary,
      also: step.title,
      href: topicPath(taskSlug(step)),
    })),
    ...pathEntries(language),
    ...STORED_ENTRIES,
    ...Object.values(apps ?? {}).flatMap((group) =>
      group.apps.map((app) => ({
        type: 'apps',
        id: app._id,
        title: app.title,
        text: app.description,
        also: [group.category?.title, ...(app.tags ?? [])].join(' '),
        href: app.websiteLink,
        external: true,
      })),
    ),
    ...(articles ?? []).map((article) => ({
      type: 'articles',
      id: article._id,
      title: article.title,
      text: typeof article.shortDesc === 'string' ? article.shortDesc : '',
      href: `/articles/${article.slug?.current ?? article.slug}`,
    })),
  ]
}

function Results({ query }) {
  const groups = searchInfo(useEntries(), query, Object.keys(TYPES))
  if (!groups.length) {
    return (
      <p className="py-8 text-gray-700">
        Nothing found for “<bdi>{query}</bdi>”. Try one word, in English or Dutch.
      </p>
    )
  }
  return groups.map((group) => (
    <section key={group.type} aria-labelledby={`found-${group.type}`} className="mt-8">
      <h2 id={`found-${group.type}`} className="text-lg font-bold">
        {TYPES[group.type]}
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
  const [query, setText] = useState(firstQuery)
  const setQuery = (text) => {
    setText(text)
    writeVisit(pathname, 'query', text)
  }
  const searching = query.trim().length >= 2

  return (
    <>
      <PageTitle title="What do you need?" intro="Search, or choose below. Free, no account needed.">
        <div className="mt-5">
          <SearchField
            id="info-search"
            value={query}
            onChange={setQuery}
            label="Search words, apps, tasks and official pages"
            placeholder="For example DigiD or bank"
          />
          {searching ? null : (
            <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
              {TOPICS.map(({ slug, label }) => (
                <li key={slug}>
                  <Link
                    to={topicPath(slug)}
                    className="inline-flex min-h-10 touch-manipulation items-center rounded-full bg-sign-tint px-3.5 text-sm font-semibold text-sign hover:underline"
                  >
                    {label}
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
