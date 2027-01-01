/**
 * What a page is, in the words of schema.org, for search engines and AI services. Only what the page itself shows,
 * with the official page each text comes from and the day it was last checked.
 */
import { AFTER_MOVING, AFTER_MOVING_CHECKED } from '../content/afterMoving.js'
import { ALLOWANCES_CHECKED, ALLOWANCES_PATH } from '../content/allowances.js'
import { ASYLUM_STEPS, asylumStages } from '../content/asylum.js'
import { DUTCH_CHECKED } from '../content/dutchTexts.js'
import { EARLY, EARLY_CHECKED } from '../content/early.js'
import { HELP_CHECKED } from '../content/freeHelp.js'
import { GUIDE_PLANS } from '../content/guidePlans.js'
import { findQuestion, HOWTO, HOWTO_CHECKED } from '../content/howTo.js'
import { findSender, LETTERS_CHECKED } from '../content/letters.js'
import { STORED_LISTS } from '../content/lists.js'
import { PAGE_HEADS, SITE } from '../content/pageHead.js'
import { PATHS, pathSteps, stepIn } from '../content/paths.js'
import { PERMITS_CHECKED } from '../content/permits.js'
import { senderIn, storedStepsIn, wordsIn } from '../content/persian.js'
import { PERSIAN_BASE } from '../content/siteLanguage.js'
import { readOfficialLink } from '../content/stepDetails.js'
import { STAY_CHECKED, stayStages } from '../content/stay.js'
import { GUIDES_PATH, parentOf, placeOfPage, subjectPath } from '../content/subjects.js'
import { taskName, taskSlug } from '../content/taskNames.js'
import { inLanguage } from '../content/usefulPages.js'
import { BRING_CHECKED, BRING_PATH } from '../content/whatToBring.js'
import { WORDS } from '../content/words.js'
import { getTranslation } from '../utils/translations.js'

const ORGANIZATION = { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'hometo.nl', url: `${SITE}/start`, logo: `${SITE}/icon-512.png` }

const source = (link) => (link?.url ? { '@type': 'WebPage', name: inLanguage(link.title, 'en') || link.url, url: link.url } : undefined)

const checkedOn = (pathname, article) => {
  if (article) return article.checked
  if (/^\/how(\/|$)/.test(pathname)) return HOWTO_CHECKED
  if (pathname.startsWith('/letters')) return LETTERS_CHECKED
  if (/^\/say(\/|$)/.test(pathname)) return DUTCH_CHECKED
  if (pathname === '/timeline') return AFTER_MOVING_CHECKED
  if (pathname === '/tips') return EARLY_CHECKED
  if (pathname === '/stay') return STAY_CHECKED
  if (pathname === ALLOWANCES_PATH) return ALLOWANCES_CHECKED
  if (pathname === BRING_PATH) return BRING_CHECKED
  if (/^\/permits(\/|$)/.test(pathname)) return PERMITS_CHECKED
  const plan = GUIDE_PLANS.find(({ href }) => href === pathname)
  if (plan) return plan.checked
  return pathname === '/help' ? HELP_CHECKED : undefined
}

const question = (item, language) => ({
  '@type': 'Question',
  name: inLanguage(item.question, language),
  acceptedAnswer: {
    '@type': 'Answer',
    text: [inLanguage(item.answer, language), ...inLanguage(item.steps, language)].join('\n'),
    citation: source(item.link),
  },
})

function planSteps(pathname, language, settleIn) {
  const id = pathname.slice(1)
  if (id === 'global') return settleIn
  if (PATHS[id]) return pathSteps(id, settleIn, language)
  if (id === 'asylum') return asylumStages(language).flatMap((stage) => stage.steps ?? ASYLUM_STEPS)
  if (id === 'stay') return stayStages(language).flatMap((stage) => stage.steps)
  const plan = GUIDE_PLANS.find((item) => item.id === id)
  if (plan) return plan.steps.map((step) => stepIn(step, language))
  return STORED_LISTS[id] ? storedStepsIn(STORED_LISTS[id].steps, language) : null
}

const listOf = (items) => ({ '@type': 'ItemList', numberOfItems: items.length, itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })) })

/** The part that differs per kind of page. */
function mainEntity({ pathname, language, url, settleIn, article }) {
  const steps = planSteps(pathname, language, settleIn)
  if (steps) {
    return listOf(steps.map((step) => ({ name: taskName(step, language), description: step.summary, url: `${url}#step-${taskSlug(step)}` })))
  }
  if (pathname.startsWith('/how/')) return question(findQuestion(pathname.slice('/how/'.length)), language)
  if (pathname === '/timeline') {
    const moments = AFTER_MOVING.flatMap((stage) => stage.items)
    return listOf(moments.map((item) => ({ name: inLanguage(item.title, language), description: inLanguage(item.text, language), url: `${url}#${item.id}` })))
  }
  if (pathname === '/tips') {
    return listOf(EARLY.map((item) => ({ name: inLanguage(item.title, language), description: inLanguage(item.text, language), url: `${url}#${item.id}` })))
  }
  if (pathname === '/words') {
    return {
      '@type': 'DefinedTermSet',
      name: 'Dutch official words',
      hasDefinedTerm: wordsIn(WORDS, language).map((word) => ({
        '@type': 'DefinedTerm',
        '@id': `${url}#${word.id}`,
        name: word.term,
        description: [word.meaning, word.more].filter(Boolean).join(' '),
      })),
    }
  }
  if (pathname.startsWith('/letters/')) {
    const sender = senderIn(findSender(pathname.slice('/letters/'.length)), language)
    return sender ? listOf(sender.letters.map((letter) => ({ name: `${letter.dutch}: ${letter.name}`, description: letter.meaning, url: `${url}#${letter.id}` }))) : undefined
  }
  if (article) {
    return {
      '@type': 'Article',
      headline: inLanguage(article.title, language),
      dateModified: article.checked,
      citation: article.sections.flatMap(({ links = [] }) => links).map(({ url: address, title }) => source({ url: inLanguage(address, language), title })),
      author: { '@id': ORGANIZATION['@id'] },
      publisher: { '@id': ORGANIZATION['@id'] },
      mainEntityOfPage: url,
    }
  }
  return undefined
}

/** `heading` is the h1 of the page, `parent` the page above it as `{ to, label }`. */
export function pageData({ pathname, language, title, description, canonical, heading, settleIn, article = null }) {
  const home = `${SITE}${language === 'fa' ? PERSIAN_BASE : ''}`
  const isQuestions = pathname === '/how'
  const step = pathname.startsWith('/topic/') ? settleIn.find((item) => taskSlug(item) === pathname.slice('/topic/'.length)) : null
  const parents = [{ name: getTranslation(language, 'navHome'), item: `${home}/start` }]
  const above = parentOf(pathname, language)
  const subject = placeOfPage(pathname)?.subject
  if (subject || above?.to === GUIDES_PATH) parents.push({ name: getTranslation(language, 'navGuides'), item: `${home}${GUIDES_PATH}` })
  if (subject) parents.push({ name: inLanguage(subject.title, language), item: `${home}${subjectPath(subject.id)}` })
  else if (above && above.to !== GUIDES_PATH) parents.push({ name: above.label, item: `${home}${above.to}` })
  const section = above ? null : pathname.match(/^\/(letters|apps|permits|say)\/./)?.[1]
  if (section) parents.push({ name: inLanguage(PAGE_HEADS[`/${section}`].title, language), item: `${home}/${section}` })

  const page = {
    '@type': isQuestions ? 'FAQPage' : 'WebPage',
    '@id': canonical,
    url: canonical,
    name: title,
    description,
    inLanguage: language,
    isPartOf: { '@id': `${SITE}/#website` },
    publisher: { '@id': ORGANIZATION['@id'] },
    isAccessibleForFree: true,
    lastReviewed: checkedOn(pathname, article),
    citation: step ? source(readOfficialLink(step)) : undefined,
    mainEntity: isQuestions ? HOWTO.map((item) => question(item, language)) : mainEntity({ pathname, language, url: canonical, settleIn, article }),
  }
  const site = { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'hometo.nl', url: `${SITE}/start`, inLanguage: ['en', 'fa'], publisher: { '@id': ORGANIZATION['@id'] } }
  const crumbs =
    pathname === '/start'
      ? []
      : [{ '@type': 'BreadcrumbList', itemListElement: [...parents, { name: heading, item: canonical }].map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })) }]
  return { '@context': 'https://schema.org', '@graph': [ORGANIZATION, site, page, ...crumbs] }
}
