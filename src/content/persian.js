/**
 * Puts the Persian texts of `src/content/fa/` over the stored English ones.
 * Without a Persian text the English one stays, marked as English so that the page can show it left to right.
 */
import { ARTICLES_FA } from './fa/articles.js'
import { DEADLINES_FA } from './fa/deadlines.js'
import { SETTLE_IN_FA } from './fa/settleInSteps.js'
import { STORED_STEPS_FA } from './fa/storedSteps.js'
import { URGENT_HELP_FA } from './fa/urgentHelp.js'

const titled = (link, title) => (link && title ? { ...link, title } : link)

function translated(item, text, language) {
  if (language !== 'fa' || !text) return { ...item, language: 'en' }
  const { linkTitle, ...fields } = text
  return { ...item, ...fields, language: 'fa', officialLink: titled(item.officialLink, linkTitle) }
}

/** `title` stays the Sanity title: names, dates and links are looked up with it. */
export function settleInStepIn(step, language) {
  const text = SETTLE_IN_FA[String(step?.title ?? '').trim()]
  if (language !== 'fa' || !text) return step
  const { toDoTitle, toDo = [], background = [], warnings = [], tips = [], linkTitle, ...fields } = text
  return {
    ...step,
    ...fields,
    language: 'fa',
    description: undefined,
    guide: { title: toDoTitle, toDo, background },
    warning: warnings.join('\n'),
    tip: tips.join('\n'),
    officialLink: titled(step.officialLink ?? step.moreInfoLink, linkTitle),
  }
}

export const storedStepsIn = (steps, language) =>
  steps.map((step) => ({ ...translated(step, STORED_STEPS_FA[step.id], language), englishTitle: step.title }))

export const deadlineIn = (deadline, language) => {
  const text = DEADLINES_FA[deadline.id]
  const result = translated(deadline, text, language)
  return { ...result, exceptionLink: titled(deadline.exceptionLink, result.exceptionLinkTitle) }
}

export const urgentHelpIn = (items, language) => items.map((item) => translated(item, URGENT_HELP_FA[item.id], language))

export function articleIn(article, language) {
  const slug = article?.slug?.current ?? article?.slug
  const text = language === 'fa' ? ARTICLES_FA[slug] : null
  return text ? { ...article, title: text.title, excerpt: '', shortDesc: '', paragraphs: text.text } : article
}
