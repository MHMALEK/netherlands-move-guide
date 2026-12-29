import { useEffect, useMemo, useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { fetchUsefulApps } from '../services/api'
import { ChevronRight } from './icons'

function matches(app, category, query) {
  return [app.title, app.description, category?.title, ...(app.tags ?? [])].some((text) =>
    text?.toLowerCase().includes(query),
  )
}

function UsefulApps() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('')

  useEffect(() => {
    let cancelled = false
    fetchUsefulApps(language, null).then((apps) => {
      if (cancelled) return
      setGroups(Object.entries(apps).map(([id, group]) => ({ id, ...group })))
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [language])

  const query = search.trim().toLowerCase()
  // A search looks through every category, whichever one is open.
  const shown = useMemo(
    () =>
      groups
        .filter((group) => query || !categoryId || group.id === categoryId)
        .map((group) => ({
          ...group,
          apps: query ? group.apps.filter((app) => matches(app, group.category, query)) : group.apps,
        }))
        .filter((group) => group.apps.length > 0),
    [groups, query, categoryId],
  )

  if (loading) return <p className="py-16 text-center text-gray-600">{t('loading')}</p>

  const chip = (active) =>
    `inline-flex min-h-11 items-center rounded-full border px-3.5 text-sm font-medium ${
      active ? 'border-[#15803D] bg-[#15803D] text-white' : 'border-gray-300 bg-white text-gray-800 hover:border-[#15803D]'
    }`
  const choose = (id) => {
    setCategoryId(id)
    setSearch('')
  }

  return (
    <div>
      <label htmlFor="app-search" className="sr-only">
        {t('searchApps')}
      </label>
      <input
        id="app-search"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={t('searchApps')}
        className="block w-full rounded-xl border border-gray-400 bg-white px-4 py-3 text-base outline-none placeholder:text-gray-500 focus:ring-2 focus:ring-gray-900"
        autoComplete="off"
      />
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t('categories')}>
        <button type="button" aria-pressed={!query && !categoryId} onClick={() => choose('')} className={chip(!query && !categoryId)}>
          {t('allCategories')}
        </button>
        {groups.map((group) => {
          const active = !query && categoryId === group.id
          return (
            <button key={group.id} type="button" aria-pressed={active} onClick={() => choose(group.id)} className={chip(active)}>
              {group.category?.title}
            </button>
          )
        })}
      </div>

      <div aria-live="polite">
        {shown.length === 0 ? <p className="py-10 text-center text-gray-600">{t('noAppsFound')}</p> : null}
      </div>
      {shown.map((group) => (
        <section key={group.id} className="mt-8" aria-labelledby={`apps-${group.id}`}>
          <h2 id={`apps-${group.id}`} className="text-lg font-bold text-gray-900">
            {group.category?.title}
          </h2>
          <ul className="mt-3 divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
            {group.apps.map((app) => (
              <li key={app._id}>
                <a
                  href={app.websiteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center gap-3 px-4 py-3 hover:bg-gray-50"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug text-gray-900">{app.title}</span>
                    {app.description ? (
                      <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{app.description}</span>
                    ) : null}
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default UsefulApps
