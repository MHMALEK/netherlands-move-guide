/**
 * Reads the fields a step may already store.
 * Missing or blank fields stay missing. Nothing here is written in.
 */

function asHttpUrl(value) {
  const url = String(value ?? '').trim()
  if (!url) return ''
  try {
    const parsed = new URL(url)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') return url
  } catch {
    return ''
  }
  return ''
}

export function readHowTo(step) {
  const value = step?.howTo ?? step?.description
  if (value == null) return null

  if (typeof value === 'string') {
    const text = value.trim()
    return text ? { kind: 'text', text } : null
  }

  if (Array.isArray(value)) {
    const blocks = value.filter(Boolean)
    if (blocks.length === 0) return null
    if (blocks.some((block) => block && typeof block === 'object' && block._type)) {
      return { kind: 'blocks', value: blocks }
    }
    const text = blocks
      .map((block) => (typeof block === 'string' ? block.trim() : ''))
      .filter(Boolean)
      .join('\n\n')
    return text ? { kind: 'text', text } : null
  }

  return null
}

export function readOfficialLink(step) {
  const candidates = [step?.officialLink, step?.officialUrl, step?.moreInfoLink]
  for (const candidate of candidates) {
    if (!candidate) continue
    if (typeof candidate === 'string') {
      const url = asHttpUrl(candidate)
      if (url) return { url, title: '' }
      continue
    }
    if (typeof candidate === 'object') {
      const url = asHttpUrl(candidate.url)
      if (url) return { url, title: String(candidate.title ?? '').trim() }
    }
  }
  return null
}

export function readWhatToBring(step) {
  const value = step?.whatToBring
  if (value == null) return null

  if (typeof value === 'string') {
    const text = value.trim()
    return text || null
  }

  if (Array.isArray(value)) {
    const lines = value
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter(Boolean)
    return lines.length ? lines.join('\n') : null
  }

  return null
}
