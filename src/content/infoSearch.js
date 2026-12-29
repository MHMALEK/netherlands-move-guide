/** Search over everything the site has stored. An entry: { type, id, title, text, href }. */
const MAX_PER_TYPE = 6

function plain(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function score(entry, words) {
  const title = plain(entry.title)
  const text = plain(`${entry.text ?? ''} ${entry.also ?? ''}`)
  if (!words.every((word) => title.includes(word) || text.includes(word))) return 0
  if (title.startsWith(words[0])) return 3
  return words.some((word) => title.includes(word)) ? 2 : 1
}

/** Results per type, best match first. Types with nothing are left out. */
export function searchInfo(entries, query, types) {
  const words = plain(query).split(/\s+/).filter(Boolean)
  if (!words.length || plain(query).trim().length < 2) return []
  const found = entries
    .map((entry) => ({ entry, rank: score(entry, words) }))
    .filter(({ rank }) => rank > 0)
    .sort((a, b) => b.rank - a.rank)
  return types
    .map((type) => {
      const all = found.filter(({ entry }) => entry.type === type).map(({ entry }) => entry)
      return { type, items: all.slice(0, MAX_PER_TYPE), total: all.length }
    })
    .filter((group) => group.total > 0)
}
