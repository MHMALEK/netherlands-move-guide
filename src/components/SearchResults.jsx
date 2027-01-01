import { useId, useState } from 'react'
import { firstGroups, repeatsLast, searchInfo } from '../content/infoSearch'
import { plansFor } from '../content/matchTimeline'
import { RESULT_PICTURES } from '../content/pictograms'
import { useLocale } from '../contexts/LocaleContext'
import { TYPES, useSearchEntries } from '../hooks/useSearchEntries'
import { useTranslations } from '../utils/translations'
import PersianOffer from './PersianOffer'
import AskAi from './AskAi'
import { ExternalRow } from './Directory'
import { GroupHeading, LinkRow } from './InfoSections'

/** The plan that fits a sentence such as "my parents want to visit", followed by the plans and checks that have all its words. */
function withPlans(groups, entries, query) {
  const plans = plansFor(query).map((id) => entries.find((entry) => entry.id === `plans-${id}`)).filter(Boolean)
  if (!plans.length) return groups
  const others = groups.filter((group) => group.type !== 'plans')
  const named = groups.find((group) => group.type === 'plans' && !group.partial)?.items ?? []
  const items = [...new Set([...plans, ...named])]
  const at = others.findIndex((group) => TYPES.indexOf(group.type) > TYPES.indexOf('plans'))
  const before = at < 0 ? others.length : at
  return [...others.slice(0, before), { type: 'plans', items, total: items.length }, ...others.slice(before)]
}

/** Few at first, so that the best ones are seen. The rest is one tap away. */
const FIRST_GROUPS = 5
const FIRST_ITEMS = 3

const MORE = 'min-h-11 touch-manipulation text-sm font-semibold text-sign underline-offset-4 hover:underline'

function Found({ id, group }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [all, setAll] = useState(false)
  const found = repeatsLast(group.items)
  const items = all ? found : found.slice(0, FIRST_ITEMS)
  const more = group.items.length - items.length
  return (
    <section aria-labelledby={id} className="mt-8">
      <GroupHeading id={id} picture={RESULT_PICTURES[group.type]}>
        {t(`found_${group.type}`)}
      </GroupHeading>
      <ul className="panel mt-3">
        {items.map((item) =>
          item.external ? (
            <ExternalRow key={item.id} href={item.href} title={item.title} text={item.text} />
          ) : (
            <LinkRow key={item.id} to={item.href} title={item.title} text={item.text} />
          ),
        )}
      </ul>
      {more ? (
        <button type="button" onClick={() => setAll(true)} className={`${MORE} mt-1 px-4`}>
          {t('foundMore').replace('{count}', more.toLocaleString(language))}
        </button>
      ) : null}
    </section>
  )
}

/** What a search over the whole site finds, on Home and in the panel of the header. */
function SearchResults({ query }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const id = useId()
  const entries = useSearchEntries()
  const found = searchInfo(entries, query, TYPES, Infinity)
  const groups = withPlans(found, entries, query)
  const { first, rest } = firstGroups(groups, FIRST_GROUPS)
  // A new question starts with the best ones again.
  const [wideFor, setWideFor] = useState('')
  const wide = wideFor === query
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
      {(wide ? groups : first).map((group) => (
        <Found key={`${query} ${group.type}`} id={`${id}-${group.type}`} group={group} />
      ))}
      {rest.length && !wide ? (
        <button
          type="button"
          onClick={() => setWideFor(query)}
          className="press mt-8 min-h-12 w-full py-2.5 touch-manipulation rounded-xl border border-gray-300 bg-white px-4 font-semibold text-sign hover:border-sign"
        >
          {t('foundAlsoIn').replace('{places}', rest.map(({ type }) => t(`found_${type}`)).join(language === 'fa' ? '، ' : ', '))}
        </button>
      ) : null}
      <AskAi key={query} query={query} entries={entries} />
    </>
  )
}

export default SearchResults
