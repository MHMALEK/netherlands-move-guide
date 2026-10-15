/** Stored choices the chooser is allowed to return. Steps for three of them come later. */
export const TIMELINES = [
  {
    id: 'settle-in',
    title: 'Settle in',
    suggestion: 'How do I settle in?',
    summary: 'Before you arrive, and the first weeks after.',
    stored: true,
    href: '/global',
  },
  {
    id: 'family-visit',
    title: 'Family or friends visiting',
    suggestion: 'Family or friends are visiting',
    summary: 'A short stay with someone who lives here.',
    stored: false,
    href: null,
  },
  {
    id: 'bring-family',
    title: 'Bring a partner or family',
    suggestion: 'I want to bring my partner or family',
    summary: 'The steps for them to live here.',
    stored: false,
    href: null,
  },
  {
    id: 'ind',
    title: 'IND residence permit',
    suggestion: 'What is the residence-permit path?',
    summary: 'The residence-permit order, with each step pointing at IND.',
    stored: false,
    href: null,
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
