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
    id: 'work',
    title: { en: 'Moving for work', fa: 'مهاجرت برای کار' },
    summary: { en: 'The plan for a highly skilled migrant, or anyone who comes for a job.', fa: 'برنامهٔ نیروی متخصص و هر کسی که برای کار می‌آید.' },
    stored: true,
    href: '/work',
  },
  {
    id: 'study',
    title: { en: 'Moving to study', fa: 'مهاجرت برای تحصیل' },
    summary: { en: 'The plan for a student: permit, room, insurance, and working next to your study.', fa: 'برنامهٔ دانشجو: اقامت، اتاق، بیمه و کار در کنار درس.' },
    stored: true,
    href: '/study',
  },
  {
    id: 'partner',
    title: { en: 'With or to my partner or family', fa: 'با همسر یا خانواده' },
    summary: { en: 'The plan for the person who comes along with, or joins, a partner or family.', fa: 'برنامهٔ کسی که همراه همسر یا خانواده یا پیش آن‌ها می‌آید.' },
    stored: true,
    href: '/partner',
  },
  {
    id: 'asylum',
    title: { en: 'Asylum', fa: 'پناهندگی' },
    summary: { en: 'The order of the procedure, the time limits, and who helps you for free.', fa: 'ترتیب مراحل، مهلت‌ها و کسانی که رایگان کمک می‌کنند.' },
    stored: true,
    href: '/asylum',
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
  {
    id: 'stay',
    title: { en: 'Permanent residence and Dutch passport', fa: 'اقامت دائم و پاسپورت هلندی' },
    summary: { en: 'What to do from the first day, and when you can apply.', fa: 'از روز اول چه کار کنید و کی می‌توانید درخواست بدهید.' },
    also: 'citizenship citizen nationality naturalisation naturalization naturalisatie permanent resident تابعیت شهروندی نچرالیزیشن اقامت دایم پاس هلندی',
    stored: true,
    href: '/stay',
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
    option: { en: 'I just arrived: tasks and deadlines', fa: 'تازه رسیده‌ام: کارها و مهلت‌ها' },
    summary: { en: 'Registration, bank and insurance, with your own dates', fa: 'ثبت‌نام، بانک و بیمه، با تاریخ‌های خودتان' },
    href: '/global',
    stage: 'arrived',
  },
  {
    option: { en: 'Visa and residence permit', fa: 'ویزا و اجازهٔ اقامت' },
    summary: { en: 'Which one fits you, what you need, the cost and the time', fa: 'کدام به شما می‌خورد، چه لازم دارید، هزینه و زمان' },
    href: '/permits',
  },
  {
    option: { en: 'I want to stay for good', fa: 'می‌خواهم برای همیشه بمانم' },
    summary: { en: 'Permanent residence and a Dutch passport', fa: 'اقامت دائم و پاسپورت هلندی' },
    href: '/stay',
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
