export const TICKS_FIELD = 'hometoTicks'

const KEY_PATTERN = /^hometo\.checklist\.v1\.[a-z0-9-]{1,40}$/

export function isStorageKey(key) {
  return typeof key === 'string' && KEY_PATTERN.test(key)
}

/** A tick list the API will store. Anything else is rejected. */
export function normalizeIds(ids) {
  if (!Array.isArray(ids) || ids.length > 200) return null
  const clean = []
  for (const id of ids) {
    if (typeof id !== 'string' || id.length < 1 || id.length > 80) return null
    clean.push(id)
  }
  return [...new Set(clean)]
}

export function readTickMap(metadata) {
  const raw = metadata?.[TICKS_FIELD]
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const ticks = {}
  for (const [key, ids] of Object.entries(raw)) {
    const clean = normalizeIds(ids)
    if (isStorageKey(key) && clean) ticks[key] = clean
  }
  return ticks
}

export function nextTickMap(metadata, storageKey, ids) {
  if (!isStorageKey(storageKey)) return null
  const clean = normalizeIds(ids)
  if (!clean) return null
  return { ...readTickMap(metadata), [storageKey]: clean }
}
