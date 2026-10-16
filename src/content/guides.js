import { TIMELINES } from './timelines.js'

/** Every stored page the header can open. The chooser stays first. */
export const GUIDE_NAV = [
  { id: 'start', title: 'What do you need?', href: '/start' },
  ...TIMELINES.filter((timeline) => timeline.stored && timeline.href).map((timeline) => ({
    id: timeline.id,
    title: timeline.title,
    href: timeline.href,
  })),
  { id: 'words', title: 'Words on letters', href: '/words' },
  { id: 'urgent-help', title: 'Urgent help', href: '/urgent-help' },
  { id: 'scams', title: 'Common scams', href: '/scams' },
  { id: 'apps', title: 'Dutch apps', href: '/apps' },
  { id: 'websites', title: 'Websites', href: '/websites' },
  { id: 'government', title: 'Government pages', href: '/government' },
  { id: 'articles', title: 'Articles', href: '/articles' },
  { id: 'guidelines', title: 'Guidelines', href: '/guides' },
]
