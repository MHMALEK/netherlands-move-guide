import { TIMELINES } from './timelines.js'

/** The guides in the header menu. The chooser stays first. The other pages are in usefulPages.js. */
export const GUIDE_NAV = [
  { id: 'start', title: 'What do you need?', href: '/start' },
  ...TIMELINES.filter((timeline) => timeline.stored && timeline.href).map((timeline) => ({
    id: timeline.id,
    title: timeline.title,
    href: timeline.href,
  })),
]
