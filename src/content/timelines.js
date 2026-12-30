/** Stored choices the chooser is allowed to return. */
export const TIMELINES = [
  {
    id: 'settle-in',
    title: { en: 'Settle in', fa: 'جا افتادن در هلند' },
    summary: { en: 'Before you arrive, and the first weeks after.', fa: 'قبل از رسیدن و هفته‌های اول بعد از آن.' },
    stored: true,
    href: '/global',
  },
  {
    id: 'family-visit',
    title: { en: 'Family or friends visiting', fa: 'دیدار خانواده یا دوستان' },
    summary: { en: 'A short stay with someone who lives here.', fa: 'سفر کوتاه پیش کسی که اینجا زندگی می‌کند.' },
    stored: true,
    href: '/family-visit',
  },
  {
    id: 'bring-family',
    title: { en: 'Bring a partner or family', fa: 'آوردن همسر یا خانواده' },
    summary: { en: 'The steps for them to live here.', fa: 'قدم‌ها برای اینکه اینجا زندگی کنند.' },
    stored: true,
    href: '/bring-family',
  },
  {
    id: 'ind',
    title: { en: 'IND residence permit', fa: 'اجازهٔ اقامت از IND' },
    summary: { en: 'The residence-permit order, with each step pointing at IND.', fa: 'مراحل اجازهٔ اقامت به ترتیب، با لینک هر قدم به IND.' },
    stored: true,
    href: '/ind',
  },
]

/** The first page. Settle-in is asked as two moments, so the list opens on what matters then. */
export const START_OPTIONS = [
  {
    option: { en: 'I am moving here', fa: 'می‌خواهم به هلند بیایم' },
    summary: { en: 'What to arrange before you travel, and until when', fa: 'کارهای قبل از سفر و مهلت هر کدام' },
    href: '/global',
    stage: 'before',
  },
  {
    option: { en: 'I just arrived', fa: 'تازه رسیده‌ام' },
    summary: { en: 'Registration, bank, insurance, and your deadlines', fa: 'ثبت‌نام، بانک، بیمه و مهلت‌های شما' },
    href: '/global',
    stage: 'arrived',
  },
  {
    option: { en: 'Residence permit', fa: 'اجازهٔ اقامت' },
    summary: { en: 'The order of the steps at IND', fa: 'مراحل کار در IND به ترتیب' },
    href: '/ind',
  },
  {
    option: { en: 'Family or friends visit me', fa: 'خانواده یا دوستانم به دیدنم می‌آیند' },
    summary: { en: 'A short stay with someone who lives here', fa: 'سفر کوتاه پیش کسی که اینجا زندگی می‌کند' },
    href: '/family-visit',
  },
  {
    option: { en: 'I bring my partner or family', fa: 'همسر یا خانواده‌ام را می‌آورم' },
    summary: { en: 'The steps for them to live here', fa: 'قدم‌ها برای اینکه اینجا زندگی کنند' },
    href: '/bring-family',
  },
]

export const TIMELINE_IDS = TIMELINES.map((timeline) => timeline.id)

export const QUESTIONS = {
  'family-visit-or-live': {
    id: 'family-visit-or-live',
    prompt: { en: 'Is this a short visit, or are they coming to live here?', fa: 'برای یک سفر کوتاه می‌آیند یا برای زندگی؟' },
    options: [
      { id: 'family-visit', label: { en: 'A short visit', fa: 'سفر کوتاه' } },
      { id: 'bring-family', label: { en: 'They are coming to live here', fa: 'برای زندگی می‌آیند' } },
    ],
    skipId: 'family-visit',
  },
  'settle-or-ind': {
    id: 'settle-or-ind',
    prompt: { en: 'Do you want the steps to set up life here, or the residence-permit path?', fa: 'کارهای شروع زندگی را می‌خواهید یا مراحل اجازهٔ اقامت؟' },
    options: [
      { id: 'settle-in', label: { en: 'Set up life here', fa: 'شروع زندگی در هلند' } },
      { id: 'ind', label: { en: 'The residence-permit path', fa: 'مراحل اجازهٔ اقامت' } },
    ],
    skipId: 'settle-in',
  },
}

export function timelineById(id) {
  return TIMELINES.find((timeline) => timeline.id === id) || null
}
