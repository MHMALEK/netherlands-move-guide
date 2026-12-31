import Directory from '../components/Directory'
import PageTitle from '../components/PageTitle'
import { OFFICIAL_LINKS } from '../content/officialLinks'
import { PAGE_PICTURES } from '../content/pictograms'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { WEB_LINKS } from '../content/webLinks'
import { useLocale } from '../contexts/LocaleContext'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'

const OFFICIAL_TOPICS = ['guides', 'immigration', 'moneyWork', 'digitalTransport']
const WEB_TOPICS = ['community', 'guides', 'news']

const titleOf = (id, language) => inLanguage(USEFUL_PAGES.find((page) => page.id === id).title, language)

function linkGroups(links, topics, topicTitle, language) {
  return topics.map((id) => ({
    id,
    title: topicTitle(id),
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

export function WebsitesPage() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} picture={PAGE_PICTURES.websites} title={titleOf('websites', language)} intro={t('usefulWebIntro')} />
      <Directory
        groups={linkGroups(WEB_LINKS, WEB_TOPICS, (id) => t(`usefulWebFilter_${id}`), language)}
        searchLabel={t('searchWebsites')}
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
      <PageTitle parent={{ to: '/start', label: t('navHome') }} picture={PAGE_PICTURES.government} title={titleOf('government', language)} intro={t('officialSourcesIntro')} />
      <Directory
        groups={linkGroups(OFFICIAL_LINKS, OFFICIAL_TOPICS, (id) => t(`officialFilter_${id}`), language)}
        searchLabel={t('searchGovernment')}
        noResults={t('noResults')}
      />
      <p className="mt-8 text-sm leading-relaxed text-gray-600">{t('officialSourcesDisclaimer')}</p>
    </>
  )
}
