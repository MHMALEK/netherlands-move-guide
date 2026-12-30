import { BRING_FAMILY_STEPS, BRING_FAMILY_STORAGE_KEY } from './bringFamily.js'
import { FAMILY_VISIT_STEPS, FAMILY_VISIT_STORAGE_KEY } from './familyVisit.js'
import { IND_STEPS, IND_STORAGE_KEY } from './ind.js'
import { PATH_IDS, PATHS } from './paths.js'
import { readSavedChoice } from './returnVisit.js'
import { timelineById } from './timelines.js'

/** The lists whose steps are stored in this repository. Settle-in comes from Sanity. */
export const STORED_LISTS = {
  ind: {
    title: 'Residence permit (IND)',
    intro: 'The order of the steps, each with its IND page. Amounts, nationalities, and document lists stay there.',
    steps: IND_STEPS,
    storageKey: IND_STORAGE_KEY,
  },
  'family-visit': {
    title: 'Family or friends visiting',
    intro: 'A short stay with someone who lives here. Amounts and document lists stay on the official pages.',
    steps: FAMILY_VISIT_STEPS,
    storageKey: FAMILY_VISIT_STORAGE_KEY,
  },
  'bring-family': {
    title: 'Bring a partner or family',
    intro: 'They come to live here. Amounts, ages, and document lists stay on IND’s pages.',
    steps: BRING_FAMILY_STEPS,
    storageKey: BRING_FAMILY_STORAGE_KEY,
  },
}

const pathList = (id) => ({ id, href: `/${id}`, title: PATHS[id].title })

/** The lists in the menu. The first is the plan for everyone, then one per reason for coming. */
export const LISTS = [
  { id: 'settle-in', href: '/global', title: { en: 'Moving to the Netherlands', fa: 'مهاجرت به هلند', fr: 'S’installer aux Pays-Bas' } },
  ...PATH_IDS.map(pathList),
  { id: 'asylum', href: '/asylum', title: { en: 'Asylum', fa: 'پناهندگی', fr: 'Asile' } },
  { id: 'ind', href: '/ind', title: { en: 'Residence permit', fa: 'اجازهٔ اقامت', fr: 'Permis de séjour' } },
  { id: 'family-visit', href: '/family-visit', title: { en: 'Family visit', fa: 'دیدار خانواده', fr: 'Visite de proches' } },
  { id: 'bring-family', href: '/bring-family', title: { en: 'Bring partner or family', fa: 'آوردن همسر یا خانواده', fr: 'Faire venir sa famille' } },
]

export const SETTLE_IN_PATHS = ['/global', '/ir', '/fr', '/en', '/de', '/nl']

/** The plans that count from an arrival date. */
export const DATED_PATHS = [...SETTLE_IN_PATHS, ...PATH_IDS.map((id) => `/${id}`)]

export function isListPath(path) {
  return SETTLE_IN_PATHS.includes(path) || LISTS.some((list) => list.href === path)
}

const LAST_LIST_KEY = 'hometo.last-list.v1'

export function writeLastList(path) {
  try {
    if (isListPath(path)) localStorage.setItem(LAST_LIST_KEY, path)
  } catch {
    /* private mode */
  }
}

/** Where "My tasks" goes for someone who already has a list, or '' for someone new. */
export function readLastList() {
  try {
    const path = localStorage.getItem(LAST_LIST_KEY)
    if (isListPath(path)) return path
  } catch {
    return ''
  }
  const saved = readSavedChoice()
  return saved?.type === 'timeline' ? timelineById(saved.id).href : ''
}

const STAGE_KEY = 'hometo.stage.v1'

/** 'before' or 'arrived', from the first page. A real arrival date replaces it. */
export function writeStage(stage) {
  try {
    localStorage.setItem(STAGE_KEY, stage)
  } catch {
    /* private mode */
  }
}

export function readStage() {
  try {
    return localStorage.getItem(STAGE_KEY) ?? ''
  } catch {
    return ''
  }
}
