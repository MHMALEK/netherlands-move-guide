/**
 * Puts the Persian texts of `src/content/fa/` over the stored English ones.
 * Without a Persian text the English one stays, marked as English so that the page can show it left to right.
 */
import { buildAppGroups } from './appGuide.js'
import { URGENCY } from './letters.js'

let texts = {}

/** Before the first Persian page. English readers never load these texts. */
export async function loadPersian() {
  texts = await import('./fa/index.js')
}

const textFor = (table, key) => texts[table]?.[key]

const titled = (link, title) => (link && title ? { ...link, title } : link)

function translated(item, text, language) {
  if (language !== 'fa' || !text) return { ...item, language: 'en' }
  const { linkTitle, ...fields } = text
  return { ...item, ...fields, language: 'fa', officialLink: titled(item.officialLink, linkTitle) }
}

/** `title` stays the Sanity title: names, dates and links are looked up with it. */
export function settleInStepIn(step, language) {
  const text = textFor('SETTLE_IN_FA', String(step?.title ?? '').trim())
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
  steps.map((step) => ({ ...translated(step, textFor('STORED_STEPS_FA', step.id), language), englishTitle: step.title }))

export const deadlineIn = (deadline, language) => {
  const text = textFor('DEADLINES_FA', deadline.id)
  const result = translated(deadline, text, language)
  return { ...result, exceptionLink: titled(deadline.exceptionLink, result.exceptionLinkTitle) }
}

export const urgentHelpIn = (items, language) => items.map((item) => translated(item, textFor('URGENT_HELP_FA', item.id), language))

export function articleIn(article, language) {
  const slug = article?.slug?.current ?? article?.slug
  const text = language === 'fa' ? textFor('ARTICLES_FA', slug) : null
  return text ? { ...article, title: text.title, excerpt: '', shortDesc: '', paragraphs: text.text } : article
}

/** An entry of the words, tips, scams or apps. Its English stays findable, for someone who searches in English. */
function entryIn(item, text, language) {
  if (language !== 'fa' || !text) return { ...item, language: 'en' }
  const { linkTitle, seeTitle, ...fields } = text
  return {
    ...item,
    ...fields,
    language: 'fa',
    also: [item.also, item.term ?? item.title, item.meaning ?? item.text].filter(Boolean).join(' '),
    officialLink: titled(item.officialLink, linkTitle),
    source: titled(item.source, linkTitle),
    see: titled(item.see, seeTitle),
  }
}

const entriesWith = (table) => (items, language) => items.map((item) => entryIn(item, textFor(table, item.id), language))
const groupsWith = (table) => (groups, language) =>
  language === 'fa' ? groups.map((group) => ({ ...group, title: textFor(table, group.id) ?? group.title })) : groups

export const wordsIn = entriesWith('WORDS_FA')
export const tipsIn = entriesWith('TIPS_FA')
export const scamsIn = entriesWith('SCAMS_FA')
export const wordGroupsIn = groupsWith('WORD_GROUPS_FA')
export const tipGroupsIn = groupsWith('TIP_GROUPS_FA')

const fieldsIn = (item, text, language) => (language === 'fa' && text ? { ...item, ...text } : item)

export const afterAScamIn = (steps, language) => steps.map((step) => fieldsIn(step, textFor('AFTER_A_SCAM_FA', step.id), language))

/** Apps that are explained in the app have an id of their own. The others are known by the title they show. */
export function appIn(app, language) {
  const stored = textFor('STORED_APPS_FA', String(app.title ?? '').trim())
  return entryIn(app, textFor('APPS_FA', app.id) ?? (typeof stored === 'string' ? { text: stored } : stored), language)
}

export const appGroupsIn = (stored, language) =>
  buildAppGroups(stored).map((group) => ({
    ...fieldsIn(group, textFor('APP_GROUPS_FA', group.id), language),
    items: group.items.map((app) => appIn(app, language)),
  }))

export function appStageIn(stage, language) {
  const text = textFor('APP_STAGES_FA', stage.id)
  const result = fieldsIn(stage, text, language)
  return stage.group ? { ...result, group: fieldsIn(stage.group, text?.group, language) } : result
}

export function installStepsIn(kind, guide, language) {
  const text = textFor('INSTALL_FA', kind)
  if (language !== 'fa' || !text) return guide
  return { ...guide, ...text, steps: guide.steps.map((step, index) => ({ ...step, text: text.steps[index] ?? step.text })) }
}

const letterLinks = (item, text) => ({ link: titled(item.link, text.link), more: titled(item.more, text.more) })

export function senderIn(sender, language) {
  const text = textFor('SENDERS_FA', sender?.id)
  if (language !== 'fa' || !text) return sender
  return {
    ...sender,
    name: text.name,
    hint: text.hint,
    real: { ...sender.real, checks: text.real.checks, ...letterLinks(sender.real, text.real) },
    letters: sender.letters.map((letter) => {
      const letterText = text.letters[letter.id]
      return letterText ? { ...letter, ...letterText, ...letterLinks(letter, letterText) } : letter
    }),
  }
}

export const senderGroupsIn = groupsWith('SENDER_GROUPS_FA')
export const urgencyIn = (urgency, language) => ((language === 'fa' && textFor('URGENCY_FA', urgency)) || URGENCY[urgency])
export const letterHelpIn = (places, language) => places.map((place) => fieldsIn(place, textFor('LETTER_HELP_FA', place.id), language))

export function anyLetterIn(letter, language) {
  const text = texts.ANY_LETTER_FA
  if (language !== 'fa' || !text) return letter
  return {
    look: letter.look.map((item, index) => ({ ...item, meaning: text.look[index] ?? item.meaning })),
    steps: text.steps,
    link: titled(letter.link, text.link),
  }
}
