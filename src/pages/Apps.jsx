import {
  Bike,
  Bolt,
  HeartPulse,
  House,
  IdCard,
  LayoutGrid,
  Newspaper,
  Package,
  ShieldCheck,
  ShoppingBag,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'
import Entry from '../components/Entry'
import { IconTile, LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import SearchField from '../components/SearchField'
import { APP_GUIDE, APP_STAGES, appPath, buildAppGroups } from '../content/appGuide'
import { appEntry } from '../content/entries'
import { searchInfo } from '../content/infoSearch'
import { useLocale } from '../contexts/LocaleContext'
import { useStored } from '../hooks/useStored'
import { useVisitState } from '../hooks/useVisitState'
import { fetchUsefulApps } from '../services/api'
import { useTranslations } from '../utils/translations'

const ICONS = {
  'getting-around': Bike,
  money: Wallet,
  official: IdCard,
  health: HeartPulse,
  home: House,
  'energy-internet': Bolt,
  food: Utensils,
  shopping: ShoppingBag,
  'post-moving': Package,
  'safety-language': ShieldCheck,
  people: Users,
  news: Newspaper,
}

function useAppGroups() {
  const { language } = useLocale()
  const { data, loading } = useStored(`apps.${language}`, () => fetchUsefulApps(language, null))
  return { groups: buildAppGroups(data), loading }
}

const guide = (id) => APP_GUIDE.find((app) => app.id === id)

function Stage({ stage }) {
  return (
    <section aria-labelledby={`stage-${stage.id}`} className="mt-5">
      <h3 id={`stage-${stage.id}`} className="font-bold">
        {stage.title}
      </h3>
      <p className="text-sm text-gray-600">{stage.text}</p>
      <ul className="panel mt-2">
        {stage.group ? <LinkRow to={appPath(stage.group.id)} title={stage.group.title} text={stage.group.text} /> : null}
        {stage.apps.map((id) => (
          <Entry key={id} {...appEntry(guide(id))} />
        ))}
      </ul>
    </section>
  )
}

function Found({ groups, query, noResults }) {
  const entries = groups.flatMap((group) =>
    group.items.map((app) => {
      const entry = appEntry(app)
      return { ...entry, type: group.id, also: `${group.title} ${group.text} ${entry.also}` }
    }),
  )
  const found = searchInfo(entries, query, groups.map((group) => group.id))
  if (!found.length) {
    return (
      <p className="py-10 text-gray-600" role="status">
        {noResults}
      </p>
    )
  }
  return found.map(({ type, items }) => (
    <section key={type} aria-labelledby={`found-${type}`} className="mt-8 first:mt-6">
      <h2 id={`found-${type}`} className="text-lg font-bold">
        {groups.find((group) => group.id === type).title}
      </h2>
      <ul className="panel mt-3">
        {items.map((item) => (
          <Entry key={item.id} {...item} />
        ))}
      </ul>
    </section>
  ))
}

export function AppsPage() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { groups } = useAppGroups()
  const [search, setSearch] = useVisitState('search', '')
  const query = search.trim()

  return (
    <>
      <PageTitle
        parent={{ to: '/start', label: t('navHome') }}
        title="Dutch apps"
        intro="You need about ten, and not all on the first day. Tap one to see what it is for and what you need first."
      >
        <div className="mt-5">
          <SearchField id="app-search" value={search} onChange={setSearch} label="Search all apps" />
        </div>
      </PageTitle>
      {query.length >= 2 ? (
        <div className="ph-no-capture">
          <Found groups={groups} query={query} noResults={t('noAppsFound')} />
        </div>
      ) : (
        <>
          <section aria-labelledby="start-with">
            <h2 id="start-with" className="text-lg font-bold">
              Start with these
            </h2>
            {APP_STAGES.map((stage) => (
              <Stage key={stage.id} stage={stage} />
            ))}
          </section>
          <section aria-labelledby="by-need" className="mt-10">
            <h2 id="by-need" className="text-lg font-bold">
              Find an app for…
            </h2>
            <ul className="panel mt-3">
              {groups.map((group) => (
                <LinkRow
                  key={group.id}
                  to={appPath(group.id)}
                  title={group.title}
                  text={group.text}
                  icon={<IconTile icon={ICONS[group.id] ?? LayoutGrid} />}
                />
              ))}
            </ul>
          </section>
        </>
      )}
    </>
  )
}

export function AppGroupPage() {
  const { groupId } = useParams()
  const { language } = useLocale()
  const t = useTranslations(language)
  const { groups, loading } = useAppGroups()
  const group = groups.find((item) => item.id === groupId)

  if (!group && !loading) return <Navigate to="/apps" replace />
  return (
    <>
      <PageTitle parent={{ to: '/apps', label: 'Dutch apps' }} title={group?.title ?? ''} intro={group?.intro} />
      {group ? (
        <ul className="panel">
          {group.items.map((app) => (
            <Entry key={app.id} {...appEntry(app)} />
          ))}
        </ul>
      ) : null}
      {loading ? (
        <p className="py-6 text-gray-600" role="status">
          {t('loading')}
        </p>
      ) : null}
    </>
  )
}
