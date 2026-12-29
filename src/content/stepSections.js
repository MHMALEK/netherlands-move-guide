/**
 * Splits a stored how-to into what to do now, and the background behind it.
 * The stored text is not rewritten. Notes the authors left for themselves are left out.
 */

const TO_DO_HEADING = /^(what to (do|confirm|think about)|things to confirm|recommended checklist|priority items)/i

/** Lines about building this website, not about moving. They are still in the stored text. */
const AUTHOR_NOTE =
  /\b(on )?your (web)?site\b|\byour platform\b|\bon the website\b|^encourage\b|^present this section\b|^this section should\b|^use examples and plain language\b|^include a short sentence for each app\b|^focus on usefulness, not quantity\b/i

export function blockText(block) {
  return (block?.children ?? []).map((child) => child?.text ?? '').join('').trim()
}

function isHeading(block) {
  return /^h[1-6]$/.test(block?.style ?? '')
}

function withoutAuthorNotes(blocks) {
  const kept = []
  let droppingList = false
  for (const block of blocks) {
    const text = blockText(block)
    if (AUTHOR_NOTE.test(text)) {
      droppingList = text.endsWith(':')
      continue
    }
    // Entries of a dropped "…:" line are short and have no full stop.
    if (droppingList && block.listItem && !/[.:]$/.test(text)) continue
    droppingList = false
    kept.push(block)
  }
  return kept
}

/** "Start with these:" followed by lowercase entries is stored flat. Show the entries one level in. */
function withNestedEntries(blocks) {
  let nesting = false
  return blocks.map((block) => {
    if (!block.listItem) {
      nesting = false
      return block
    }
    const text = blockText(block)
    if (nesting && /^[a-z]/.test(text)) return { ...block, level: 2 }
    nesting = text.endsWith(':')
    return block
  })
}

function withoutEmptyEnd(blocks) {
  const kept = [...blocks]
  while (kept.length) {
    const last = kept[kept.length - 1]
    if (last._type && last._type !== 'block') break
    const text = blockText(last)
    if (text && !text.endsWith(':')) break
    kept.pop()
  }
  return kept
}

export function splitHowTo(blocks, { hasDeadline = false } = {}) {
  const sections = [{ heading: null, blocks: [] }]
  for (const block of withNestedEntries(withoutAuthorNotes(blocks ?? []))) {
    if (isHeading(block)) sections.push({ heading: block, blocks: [] })
    else sections[sections.length - 1].blocks.push(block)
  }

  if (sections.length === 1) return { toDo: withoutEmptyEnd(sections[0].blocks), background: [] }

  const toDoSection = sections.find((section) => section.heading && TO_DO_HEADING.test(blockText(section.heading)))
  const toDo = toDoSection ? [toDoSection.heading, ...toDoSection.blocks] : sections[0].blocks
  const background = []
  for (const section of sections) {
    if (section === toDoSection || (!toDoSection && section === sections[0])) continue
    let own = section.blocks
    let { heading } = section
    if (hasDeadline && heading && /^deadline$/i.test(blockText(heading))) {
      // The step already shows its deadline. Anything after that first line is still worth reading.
      own = own.slice(1)
      heading = null
    }
    if (own.length) background.push(...(heading ? [heading] : []), ...own)
  }
  return { toDo, background }
}

/** Tips and warnings are stored as one text with a line per point. */
export function readLines(text) {
  return String(text ?? '')
    .split('\n')
    .map((line) => line.trim().replace(' in v1 of the move', ' at first'))
    .filter(Boolean)
}
