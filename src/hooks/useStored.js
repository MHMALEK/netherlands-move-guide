import { useEffect, useState } from 'react'
import { noteStored } from '../server/renderNotes'
import { useOnline } from '../utils/webApp'

const loaded = new Map()
/** What the build put in the page. It shows at once, and is asked again because it can be older than Sanity. */
const fromBuild = new Set()

/** `entries` are `[key, data]`. */
export function fillStored(entries) {
  for (const [key, data] of entries) {
    loaded.set(key, data)
    fromBuild.add(key)
  }
}

const keep = (key, data) => {
  // The fetchers answer a failed request with nothing. Do not hold on to that: the next page tries again.
  const count = Array.isArray(data) ? data.length : Object.keys(data ?? {}).length
  if (count) {
    loaded.set(key, data)
    fromBuild.delete(key)
  }
  return data
}

/** Sanity data for the page, kept while the site is open so a page someone returns to is there at once. */
export function useStored(key, load) {
  const [result, setResult] = useState({ key: '', data: null })
  // Internet that comes back is a reason to try again what did not load.
  const online = useOnline()
  if (import.meta.env.SSR) noteStored(key)

  useEffect(() => {
    if (loaded.has(key) && !fromBuild.has(key)) return undefined
    let cancelled = false
    load().then(
      (data) => {
        keep(key, data)
        if (!cancelled) setResult({ key, data })
      },
      () => {
        if (!cancelled) setResult({ key, data: null })
      },
    )
    return () => {
      cancelled = true
    }
    // `key` stands for everything `load` depends on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, online])

  const data = loaded.get(key) ?? (result.key === key ? result.data : null)
  return { data, loading: !data && result.key !== key }
}
