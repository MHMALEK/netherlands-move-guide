import TurndownService from 'turndown'

const HEADING = /^H[1-6]$/
const hasClass = (node, name) => (node.getAttribute?.('class') ?? '').split(' ').includes(name)
const inside = (node, test) => {
  for (let parent = node.parentNode; parent; parent = parent.parentNode) if (test(parent)) return true
  return false
}

/** Buttons, fields and pictures say nothing in a text. A button that is a heading does. */
const isControl = (node) =>
  ['SVG', 'INPUT', 'LABEL', 'SELECT', 'FORM', 'DIALOG', 'SCRIPT'].includes(node.nodeName.toUpperCase()) ||
  node.getAttribute?.('aria-hidden') === 'true' ||
  node.getAttribute?.('role') === 'group' ||
  hasClass(node, 'no-print') ||
  // How much this reader has ticked.
  (node.nodeName === 'SPAN' && hasClass(node, 'ph-no-capture')) ||
  (node.nodeName === 'BUTTON' && !inside(node, (parent) => HEADING.test(parent.nodeName)))

/** The text of one page, as Markdown with full addresses. `base` is the address of the site in this language. */
export function toMarkdown(html, page) {
  const main = html.match(/<main[^>]*>(.*)<\/main>/s)?.[1]
  if (!main) throw new Error(`${page} has no <main>`)
  const service = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' })
  // A row is a title and a line below it. In a heading, only the title is the heading.
  service.addRule('row line', {
    filter: (node) => node.nodeName === 'SPAN' && hasClass(node, 'block'),
    replacement: (content, node) => {
      const text = content.trim()
      if (!text) return ''
      if (inside(node, (parent) => HEADING.test(parent.nodeName))) return `${text}\u0000`
      return node.previousElementSibling ? `: ${text}` : text
    },
  })
  service.addRule('heading with lines', {
    filter: (node) => HEADING.test(node.nodeName),
    replacement: (content, node) => {
      const [title, ...rest] = content.split('\u0000').map((line) => line.trim()).filter(Boolean)
      return title ? `\n\n${'#'.repeat(Number(node.nodeName[1]))} ${title}\n\n${rest.join('\n\n')}\n\n` : ''
    },
  })
  // A card is a part of the page, not a point in a list.
  service.addRule('card', {
    filter: (node) => node.nodeName === 'LI' && /<h[1-6]/i.test(node.innerHTML),
    replacement: (content) => `\n\n${content.trim()}\n\n`,
  })
  service.addRule('link', {
    filter: (node) => node.nodeName === 'A' && Boolean(node.getAttribute('href')),
    replacement: (content, node) => {
      const text = content.replace(/\s+/g, ' ').trim()
      const { href } = new URL(node.getAttribute('href'), page)
      return text ? `[${text}](${href})${node.nextElementSibling?.nodeName === 'A' ? ' · ' : ''}` : ''
    },
  })
  // The rule that is added last is asked first.
  service.addRule('controls', { filter: isControl, replacement: () => '' })
  return service.turndown(main).replace(/\n{3,}/g, '\n\n').trim()
}
