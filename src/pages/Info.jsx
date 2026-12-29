import { ExternalRow } from '../components/Directory'
import InfoSections, { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import SearchField from '../components/SearchField'
import { searchInfo } from '../content/infoSearch'
import { LISTS, STORED_LISTS } from '../content/lists'
import { OFFICIAL_LINKS } from '../content/officialLinks'
import { SCAMS } from '../content/scams'
import { taskName, taskSlug } from '../content/taskNames'
import { URGENT_HELP } from '../content/urgentHelp'
import { inLanguage } from '../content/usefulPages'
import { WEB_LINKS } from '../content/webLinks'
import { WORDS } from '../content/words'
import { useLocale } from '../contexts/LocaleContext'
import { useSettleInSteps } from '../hooks/useSettleInSteps'
import { useStored } from '../hooks/useStored'
import { useVisitState } from '../hooks/useVisitState'
import { fetchArticles, fetchUsefulApps } from '../services/api'
import { useTranslations } from '../utils/translations'

/** The order of the results. Someone who needs help now finds that first. */
const TYPES = {
  urgent: 'Urgent help',
  tasks: 'Tasks',
  words: 'Words',
  scams: 'Scams',
  apps: 'Apps',
  government: 'Government pages',
  articles: 'Articles',
  websites: 'Websites',
}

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
      href: `/global#step-${taskSlug(step)}`,
    })),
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
      <h2 id={`found-${group.type}`} className="border-b border-gray-300 pb-2 text-lg font-bold">
        {TYPES[group.type]}
      </h2>
      <ul>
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

function Info() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [query, setQuery] = useVisitState('query', '')
  const searching = query.trim().length >= 2

  return (
    <>
      <PageTitle title={t('navInfo')} intro="For anyone, without an account and without filling anything in." />
      <div className="mt-6">
        <SearchField
          id="info-search"
          value={query}
          onChange={setQuery}
          label="Search words, apps, tasks and official pages"
          placeholder="Search, for example DigiD or bank"
        />
      </div>
      {searching ? (
        <div className="ph-no-capture">
          <Results query={query.trim()} />
        </div>
      ) : (
        <div className="mt-4">
          <InfoSections />
        </div>
      )}
    </>
  )
}

export default Info
