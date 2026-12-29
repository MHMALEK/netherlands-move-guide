import { TASK_NAMES } from './taskNames.js'

/** What newcomers look up most often, as they would say it. Each one is a step with its own page. */
export const TOPICS = [
  { slug: 'municipality', label: 'Register your address' },
  { slug: 'bsn', label: 'Get a BSN' },
  { slug: 'digid', label: 'Apply for DigiD' },
  { slug: 'health-insurance', label: 'Health insurance' },
  { slug: 'doctor', label: 'Find a doctor (GP)' },
  { slug: 'bank', label: 'Open a bank account' },
  { slug: 'housing', label: 'Find a home' },
  { slug: 'transport', label: 'Public transport' },
]

export const topicPath = (slug) => `/topic/${slug}`

export function isTopic(slug) {
  return Object.values(TASK_NAMES).some((entry) => entry.slug === slug)
}
