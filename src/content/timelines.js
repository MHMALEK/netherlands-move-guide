/** Stored choices the chooser is allowed to return. */
export const TIMELINES = [
  {
    id: 'settle-in',
    title: 'Settle in',
    summary: 'Before you arrive, and the first weeks after.',
    stored: true,
    href: '/global',
  },
  {
    id: 'family-visit',
    title: 'Family or friends visiting',
    summary: 'A short stay with someone who lives here.',
    stored: true,
    href: '/family-visit',
  },
  {
    id: 'bring-family',
    title: 'Bring a partner or family',
    summary: 'The steps for them to live here.',
    stored: true,
    href: '/bring-family',
  },
  {
    id: 'ind',
    title: 'IND residence permit',
    summary: 'The residence-permit order, with each step pointing at IND.',
    stored: true,
    href: '/ind',
  },
]

/** The first page. Settle-in is asked as two moments, so the list opens on what matters then. */
export const START_OPTIONS = [
  {
    option: 'I am moving to the Netherlands',
    summary: 'What to arrange before you travel',
    href: '/global',
    stage: 'before',
  },
  {
    option: 'I just arrived',
    summary: 'Registration, bank, insurance, and the first weeks',
    href: '/global',
    stage: 'arrived',
  },
  {
    option: 'I need a residence permit',
    summary: 'The order of the steps at IND',
    href: '/ind',
  },
  {
    option: 'Family or friends are visiting me',
    summary: 'A short stay with someone who lives here',
    href: '/family-visit',
  },
  {
    option: 'I want to bring my partner or family',
    summary: 'The steps for them to live here',
    href: '/bring-family',
  },
]

export const TIMELINE_IDS = TIMELINES.map((timeline) => timeline.id)

export const QUESTIONS = {
  'family-visit-or-live': {
    id: 'family-visit-or-live',
    prompt: 'Is this a short visit, or are they coming to live here?',
    options: [
      { id: 'family-visit', label: 'A short visit' },
      { id: 'bring-family', label: 'They are coming to live here' },
    ],
    skipId: 'family-visit',
  },
  'settle-or-ind': {
    id: 'settle-or-ind',
    prompt: 'Do you want the steps to set up life here, or the residence-permit path?',
    options: [
      { id: 'settle-in', label: 'Set up life here' },
      { id: 'ind', label: 'The residence-permit path' },
    ],
    skipId: 'settle-in',
  },
}

export function timelineById(id) {
  return TIMELINES.find((timeline) => timeline.id === id) || null
}
