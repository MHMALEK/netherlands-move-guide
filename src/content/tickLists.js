const KEY_PATTERN = /^hometo\.checklist\.v1\.[a-z0-9-]{1,40}$/

export function isStorageKey(key) {
  return typeof key === 'string' && KEY_PATTERN.test(key)
}

/** A tick list worth keeping. Anything else is rejected. */
export function normalizeIds(ids) {
  if (!Array.isArray(ids) || ids.length > 200) return null
  const clean = []
  for (const id of ids) {
    if (typeof id !== 'string' || id.length < 1 || id.length > 80) return null
    clean.push(id)
  }
  return [...new Set(clean)]
}
