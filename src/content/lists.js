import { noteChanges } from './accountChanges.js'
import { BRING_FAMILY_STEPS, BRING_FAMILY_STORAGE_KEY } from './bringFamily.js'
import { readDevice, writeDevice } from './deviceStore.js'
import { FAMILY_VISIT_STEPS, FAMILY_VISIT_STORAGE_KEY } from './familyVisit.js'
import { IND_STEPS, IND_STORAGE_KEY } from './ind.js'
import { PATH_IDS, PATHS } from './paths.js'
import { readSavedChoice } from './returnVisit.js'
import { timelineById } from './timelines.js'

/** The lists whose steps are stored in this repository. Settle-in comes from Sanity. */
export const STORED_LISTS = {
  ind: {
    title: { en: 'Residence permit (IND)', fa: 'اجازهٔ اقامت (IND)' },
    intro: {
      en: 'The order of the steps, each with its IND page. Amounts, nationalities, and document lists stay there.',
      fa: 'قدم‌ها به ترتیب، هر کدام با صفحهٔ خودش در سایت ادارهٔ مهاجرت (IND). مبلغ‌ها، ملیت‌ها و فهرست مدارک در همان صفحه‌هاست.',
    },
    steps: IND_STEPS,
    storageKey: IND_STORAGE_KEY,
  },
  'family-visit': {
    title: { en: 'Family or friends visiting', fa: 'دیدار خانواده یا دوستان' },
    intro: {
      en: 'A short stay with someone who lives here. Amounts and document lists stay on the official pages.',
      fa: 'سفر کوتاه پیش کسی که در هلند زندگی می‌کند. مبلغ‌ها و فهرست مدارک در صفحه‌های رسمی است.',
    },
    steps: FAMILY_VISIT_STEPS,
    storageKey: FAMILY_VISIT_STORAGE_KEY,
  },
  'bring-family': {
    title: { en: 'Bring a partner or family', fa: 'آوردن همسر یا خانواده' },
    intro: {
      en: 'They come to live here. Amounts, ages, and document lists stay on IND’s pages.',
      fa: 'برای وقتی که می‌آیند تا در هلند زندگی کنند. مبلغ‌ها، سن‌ها و فهرست مدارک در صفحه‌های IND است.',
    },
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
  { id: 'stay', href: '/stay', title: { en: 'Permanent residence and Dutch passport', fa: 'اقامت دائم و پاسپورت هلندی', fr: 'Séjour permanent et passeport' } },
  { id: 'family-visit', href: '/family-visit', title: { en: 'Family visit', fa: 'دیدار خانواده', fr: 'Visite de proches' } },
  { id: 'bring-family', href: '/bring-family', title: { en: 'Bring partner or family', fa: 'آوردن همسر یا خانواده', fr: 'Faire venir sa famille' } },
]

export const SETTLE_IN_PATHS = ['/global', '/fr', '/en', '/de', '/nl']

/** The plans that count from an arrival date. */
export const DATED_PATHS = [...SETTLE_IN_PATHS, ...PATH_IDS.map((id) => `/${id}`)]

export function isListPath(path) {
  return SETTLE_IN_PATHS.includes(path) || LISTS.some((list) => list.href === path)
}

export const LAST_LIST_KEY = 'hometo.last-list.v1'

export function writeLastList(path) {
  if (!isListPath(path) || readDevice(LAST_LIST_KEY) === path) return
  writeDevice(LAST_LIST_KEY, path)
  noteChanges([{ kind: 'setting', name: 'last-list', value: path }])
}

/** Where "My tasks" goes for someone who already has a list, or '' for someone new. */
export function readLastList() {
  const path = readDevice(LAST_LIST_KEY)
  // The Persian plan had this address before /fa.
  if (path === '/ir') return '/global'
  if (isListPath(path)) return path
  const saved = readSavedChoice()
  return saved?.type === 'timeline' ? timelineById(saved.id).href : ''
}

export const STAGE_KEY = 'hometo.stage.v1'

/** 'before' or 'arrived', from the first page. A real arrival date replaces it. */
export function writeStage(stage) {
  writeDevice(STAGE_KEY, stage)
  noteChanges([{ kind: 'setting', name: 'stage', value: stage }])
}

export const readStage = () => readDevice(STAGE_KEY) ?? ''
