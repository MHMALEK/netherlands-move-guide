import { useId } from 'react'
import { searchInfo } from '../content/infoSearch'
import { useLocale } from '../contexts/LocaleContext'
import { TYPES, useSearchEntries } from '../hooks/useSearchEntries'
import { useTranslations } from '../utils/translations'
import { ExternalRow } from './Directory'
import { LinkRow } from './InfoSections'

/** What a search over the whole site finds, on Home and in the panel of the header. */
function SearchResults({ query }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const id = useId()
  const groups = searchInfo(useSearchEntries(), query, TYPES)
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
    <section key={group.type} aria-labelledby={`${id}-${group.type}`} className="mt-8">
      <h2 id={`${id}-${group.type}`} className="text-lg font-bold">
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

export default SearchResults
