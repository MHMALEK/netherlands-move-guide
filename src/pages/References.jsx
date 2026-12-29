import Directory from '../components/Directory'
import PageTitle, { ParentLink } from '../components/PageTitle'
import { OFFICIAL_LINKS } from '../content/officialLinks'
import { inLanguage } from '../content/usefulPages'
import { WEB_LINKS } from '../content/webLinks'
import { useLocale } from '../contexts/LocaleContext'
import { useStored } from '../hooks/useStored'
import { fetchUsefulApps } from '../services/api'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'

const OFFICIAL_TOPICS = ['guides', 'immigration', 'moneyWork', 'digitalTransport']
const WEB_TOPICS = ['community', 'guides', 'news']

function linkGroups(links, topics, titleOf, language) {
  return topics.map((id) => ({
    id,
    title: titleOf(id),
    items: links
      .filter((link) => link.category === id)
      .map((link) => ({
        id: link.id,
        href: link.href,
        title: inLanguage(link.title, language),
        text: inLanguage(link.description, language),
      })),
  }))
}

export function AppsPage() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { data, loading } = useStored(`apps.${language}`, () => fetchUsefulApps(language, null))
  const groups = Object.entries(data ?? {}).map(([id, group]) => ({
    id,
    title: group.category?.title ?? '',
    items: group.apps.map((app) => ({
      id: app._id,
      href: app.websiteLink,
      title: app.title,
      text: app.description,
      also: (app.tags ?? []).join(' '),
    })),
  }))

  return (
    <>
      <ParentLink to="/info">{t('navInfo')}</ParentLink>
      <PageTitle title="Dutch apps" intro="The apps people here use. Each one opens on its own website." />
      {loading ? (
        <p className="py-12 text-gray-600" role="status">
          {t('loading')}
        </p>
      ) : (
        <Directory groups={groups} searchLabel={t('searchApps')} noResults={t('noAppsFound')} />
      )}
    </>
  )
}

export function WebsitesPage() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <>
      <ParentLink to="/info">{t('navInfo')}</ParentLink>
      <PageTitle title="Websites" intro={t('usefulWebIntro')} />
      <Directory
        groups={linkGroups(WEB_LINKS, WEB_TOPICS, (id) => t(`usefulWebFilter_${id}`), language)}
        searchLabel="Search websites"
        noResults={t('noResults')}
        onOpen={(item, group) => trackEvent('useful_web_link_click', { link_id: item.id, category: group.id })}
      />
      <p className="mt-8 text-sm leading-relaxed text-gray-600">{t('usefulWebDisclaimer')}</p>
    </>
  )
}

export function GovernmentPage() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <>
      <ParentLink to="/info">{t('navInfo')}</ParentLink>
      <PageTitle title="Government pages" intro={t('officialSourcesIntro')} />
      <Directory
        groups={linkGroups(OFFICIAL_LINKS, OFFICIAL_TOPICS, (id) => t(`officialFilter_${id}`), language)}
        searchLabel="Search government pages"
        noResults={t('noResults')}
      />
      <p className="mt-8 text-sm leading-relaxed text-gray-600">{t('officialSourcesDisclaimer')}</p>
    </>
  )
}
