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
    id: 'work',
    title: 'Moving for work',
    summary: 'The plan for a highly skilled migrant, or anyone who comes for a job.',
    stored: true,
    href: '/work',
  },
  {
    id: 'study',
    title: 'Moving to study',
    summary: 'The plan for a student: permit, room, insurance, and working next to your study.',
    stored: true,
    href: '/study',
  },
  {
    id: 'partner',
    title: 'With or to my partner or family',
    summary: 'The plan for the person who comes along with, or joins, a partner or family.',
    stored: true,
    href: '/partner',
  },
  {
    id: 'asylum',
    title: 'Asylum',
    summary: 'The order of the procedure, the time limits, and who helps you for free.',
    stored: true,
    href: '/asylum',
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

/** The first question on the first page. Choosing is never needed: the last one is the plan for everyone. */
export const REASONS = [
  { id: 'work', href: '/work', option: { en: 'Work', fa: 'کار' } },
  { id: 'study', href: '/study', option: { en: 'Study', fa: 'تحصیل' } },
  { id: 'partner', href: '/partner', option: { en: 'With or to my partner or family', fa: 'با همسر یا خانواده' } },
  { id: 'asylum', href: '/asylum', option: { en: 'Asylum', fa: 'پناهندگی' } },
  { id: 'settle-in', href: '/global', option: { en: 'Another reason, or not sure', fa: 'دلیل دیگر، یا مطمئن نیستم' } },
]

/** The other plans on the first page. `stage` opens the plan on what matters then. */
export const START_OPTIONS = [
  {
    option: 'I just arrived',
    summary: 'Registration, bank, insurance, and your deadlines',
    href: '/global',
    stage: 'arrived',
  },
  {
    option: 'Residence permit',
    summary: 'The order of the steps at IND',
    href: '/ind',
  },
  {
    option: 'Family or friends visit me',
    summary: 'A short stay with someone who lives here',
    href: '/family-visit',
  },
  {
    option: 'I bring my partner or family',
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
