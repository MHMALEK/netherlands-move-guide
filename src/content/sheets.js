import { findQuestion } from './howTo.js'
import { isTopic } from './topics.js'

/**
 * Which addresses open as a sheet over the page: the short answers. Everything else is a page of its own.
 * Gives `{ kind, id, page }`, where `page` is the address of the same answer on its own page.
 */
export function sheetFor(href) {
  const [, kind, id] = /^\/(how|topic)[/#]([\w-]+)$/.exec(href ?? '') ?? []
  if (kind === 'how' && findQuestion(id)) return { kind, id, page: `/how/${id}` }
  if (kind === 'topic' && href.startsWith('/topic/') && isTopic(id)) return { kind, id, page: href }
  return null
}
