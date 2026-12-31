import { useId } from 'react'
import { searchInfo } from '../content/infoSearch'
import { plansFor } from '../content/matchTimeline'
import { RESULT_PICTURES } from '../content/pictograms'
import { useLocale } from '../contexts/LocaleContext'
import { TYPES, useSearchEntries } from '../hooks/useSearchEntries'
import { useTranslations } from '../utils/translations'
import PersianOffer from './PersianOffer'
import AskAi from './AskAi'
import { ExternalRow } from './Directory'
import { GroupHeading, LinkRow } from './InfoSections'

/** The plan that fits a sentence such as "my parents want to visit", besides the plans that have its words. */
function withPlans(groups, entries, query) {
  const plans = plansFor(query).map((id) => entries.find((entry) => entry.id === `plans-${id}`)).filter(Boolean)
  if (!plans.length) return groups
  const others = groups.filter((group) => group.type !== 'plans')
  const at = others.findIndex((group) => TYPES.indexOf(group.type) > TYPES.indexOf('plans'))
  const before = at < 0 ? others.length : at
  return [...others.slice(0, before), { type: 'plans', items: plans, total: plans.length }, ...others.slice(before)]
}

/** What a search over the whole site finds, on Home and in the panel of the header. */
function SearchResults({ query }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const id = useId()
  const entries = useSearchEntries()
  const found = searchInfo(entries, query, TYPES)
  const groups = withPlans(found, entries, query)
  return (
    <>
      <PersianOffer query={query} />
      {groups.length ? null : (
        <p className="pt-8 text-gray-700">
          {t('homeNothingFound').split('{query}')[0]}
          <bdi>{query}</bdi>
          {t('homeNothingFound').split('{query}')[1]}
        </p>
      )}
      {found[0]?.partial ? <p className="pt-6 text-gray-700">{t('foundClosest')}</p> : null}
      {groups.map((group) => (
        <section key={group.type} aria-labelledby={`${id}-${group.type}`} className="mt-8">
          <GroupHeading id={`${id}-${group.type}`} picture={RESULT_PICTURES[group.type]}>
            {t(`found_${group.type}`)}
          </GroupHeading>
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
      ))}
      <AskAi key={query} query={query} entries={entries} />
    </>
  )
}

export default SearchResults
