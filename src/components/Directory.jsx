import { ExternalLink } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { plain } from '../content/infoSearch'
import { useVisitState } from '../hooks/useVisitState'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { GroupHeading } from './InfoSections'
import SearchField from './SearchField'

function matches(item, group, query) {
  return [item.title, item.text, item.also, group.title].some((text) => plain(text).includes(query))
}

export function ExternalRow({ href, title, text = '', onClick }) {
  return (
    <li className="border-b border-gray-200 last:border-b-0">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className="group flex min-h-14 items-start gap-3 py-3"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug group-hover:text-sign">{title}</span>
          {text ? <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{text}</span> : null}
        </span>
        <ExternalLink className="mt-0.5 size-[1.125rem] shrink-0 text-gray-500" aria-hidden />
      </a>
    </li>
  )
}

/** A searchable list by topic. The items are outside links, unless `renderItem` shows them another way. */
function Directory({ groups, searchLabel, noResults, onOpen, renderItem }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash, key } = useLocation()
  const visit = key + hash
  const [filter, setFilter] = useVisitState('filter', { search: '', groupId: '' })
  // A link to one entry must find it on the page, whatever was chosen here on an earlier visit.
  const { search, groupId } = hash && filter.visit !== visit ? { search: '', groupId: '' } : filter
  const setSearch = (text) => setFilter({ search: text, groupId, visit })

  const query = plain(search).trim()
  // A search looks through every topic, whichever one is open.
  const shown = groups
    .filter((group) => query || !groupId || group.id === groupId)
    .map((group) => ({ ...group, items: query ? group.items.filter((item) => matches(item, group, query)) : group.items }))
    .filter((group) => group.items.length > 0)

  const chip = (active) =>
    `press inline-flex min-h-10 shrink-0 touch-manipulation items-center rounded-full border px-3.5 text-sm font-medium ${
      active ? 'border-sign bg-sign text-white' : 'border-gray-300 bg-white text-gray-800 hover:border-sign'
    }`
  const choose = (id) => setFilter({ search: '', groupId: id, visit })

  return (
    <div>
      <SearchField id="directory-search" value={search} onChange={setSearch} label={searchLabel} />
      <div className="hide-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={t('categories')}>
        <button type="button" aria-pressed={!query && !groupId} onClick={() => choose('')} className={chip(!query && !groupId)}>
          {t('allCategories')}
        </button>
        {groups.map((group) => {
          const active = !query && groupId === group.id
          return (
            <button key={group.id} type="button" aria-pressed={active} onClick={() => choose(group.id)} className={chip(active)}>
              {group.title}
            </button>
          )
        })}
      </div>
      <div role="status">{shown.length === 0 ? <p className="py-10 text-gray-600">{noResults}</p> : null}</div>
      {shown.map((group) => (
        <section key={group.id} className="mt-8" aria-labelledby={`group-${group.id}`}>
          <GroupHeading id={`group-${group.id}`} picture={group.picture}>
            {group.title}
          </GroupHeading>
          <ul className="panel mt-3">
            {group.items.map((item) =>
              renderItem ? (
                renderItem(item)
              ) : (
                <ExternalRow
                  key={item.id}
                  href={item.href}
                  title={item.title}
                  text={item.text}
                  onClick={onOpen ? () => onOpen(item, group) : undefined}
                />
              ),
            )}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default Directory
