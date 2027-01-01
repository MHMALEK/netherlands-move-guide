/**
 * The guide at `/steps`: nine steps that almost everyone who moves here has to do, one on a screen.
 * It says what is due, why, and what to bring. Everything longer is behind `action`, `also` and `help`.
 *
 * `tasks` are slugs from taskNames.js: a step and its task on the full plan share one tick, the first task decides.
 * `deadline` is an id from personalDeadlines.js, the dates are counted there. `when` is for a step without one.
 * `window` is a name from suggestedTimes.js: the date we suggest, never called late. The steps stand in the order of these dates.
 * `help` are at most 3 pages that someone may need for this step: a question, an app, an article (helpLinks.js).
 * Ten steps is one too many. A task that is not for everyone goes in `ONLY_FOR_SOME`.
 */
export const GUIDE_PATH = '/steps'
export const guidePath = (slug) => `${GUIDE_PATH}/${slug}`

export const GUIDE_STAGES = [
  { id: 'before', title: { en: 'Before the trip', fa: 'قبل از سفر' } },
  { id: 'week', title: { en: 'First week', fa: 'هفتهٔ اول' } },
  { id: 'month', title: { en: 'First month', fa: 'ماه اول' } },
  { id: 'later', title: { en: 'First 4 months', fa: 'تا ۴ ماه' } },
]

const BRING = { en: 'Bring with you', fa: 'با خودتان ببرید' }
const PREPARE = { en: 'Have ready', fa: 'آماده کنید' }
const REMEMBER = { en: 'Good to know', fa: 'یادتان باشد' }

export const GUIDE_STEPS = [
  {
    slug: 'documents',
    stage: 'before',
    tasks: ['documents'],
    short: { en: 'Documents', fa: 'جمع کردن مدارک' },
    title: { en: 'Collect your documents', fa: 'مدارکتان را جمع کنید' },
    when: { en: 'Before the trip', fa: 'قبل از سفر' },
    window: 'weekBefore',
    why: { en: 'The town hall, the bank and a landlord all ask for these.', fa: 'شهرداری، بانک و صاحب‌خانه همین‌ها را می‌خواهند.' },
    label: PREPARE,
    items: {
      en: ['Passport and residence document', 'Birth certificate, and marriage certificate if you have one', 'Work contract or proof from your university'],
      fa: ['پاسپورت و مدرک اقامت', 'سند تولد، و سند ازدواج اگر دارید', 'قرارداد کار یا گواهی دانشگاه'],
    },
    action: { to: '/what-to-bring', title: { en: 'Make my own list', fa: 'فهرست کامل من' } },
    help: ['/how/legalise', '/how/bring-medicines', '/how/bring-things'],
  },
  {
    slug: 'first-stay',
    stage: 'before',
    tasks: ['first-stay'],
    short: { en: 'A place for the first weeks', fa: 'جای موقت' },
    title: { en: 'Arrange a place for the first weeks', fa: 'برای هفته‌های اول جا بگیرید' },
    when: { en: 'Before the trip', fa: 'قبل از سفر' },
    window: 'beforeTravel',
    why: { en: 'You register from there, and look for a home from there.', fa: 'از همان‌جا ثبت‌نام می‌کنید و دنبال خانه می‌گردید.' },
    label: { en: 'Ask this first', fa: 'این‌ها را بپرسید' },
    items: {
      en: ['Can I register with the municipality at this address?', 'Until when can I stay?', 'What do the rent and the deposit come to?'],
      fa: ['با این آدرس می‌شود در شهرداری ثبت‌نام کرد؟', 'تا کِی می‌توانم بمانم؟', 'هزینهٔ کل و ودیعه چقدر است؟'],
    },
    action: { to: '/topic/first-stay', title: { en: 'Where to look', fa: 'کجا دنبال جا بگردم' } },
    help: ['/how/no-address', '/articles/finding-first-home-netherlands', '/scams'],
  },
  {
    slug: 'municipality',
    stage: 'week',
    tasks: ['municipality', 'bsn'],
    deadline: 'municipality',
    short: { en: 'Municipality and BSN', fa: 'ثبت‌نام در شهرداری و BSN' },
    title: { en: 'Register with the municipality', fa: 'در شهرداری ثبت‌نام کنید' },
    why: { en: 'You get your BSN there, and most of the next steps need it.', fa: 'شمارهٔ BSN را همان‌جا می‌گیرید و بیشتر کارهای بعدی به آن نیاز دارد.' },
    label: BRING,
    items: {
      en: ['Passport and residence document', 'Rental contract or other proof of your address', 'Birth certificate'],
      fa: ['پاسپورت و مدرک اقامت', 'قرارداد اجاره یا مدرک دیگر آدرس', 'سند تولد'],
    },
    action: { to: '/how/register', title: { en: 'How to get an appointment', fa: 'چطور وقت بگیرم' } },
    also: { to: '/say/municipality', title: { en: 'Ready email and sentences in Dutch', fa: 'ایمیل و جملهٔ آماده به هلندی' } },
    help: ['/how/landlord-registration', '/apps/official#gemeente', '/articles/who-is-who'],
  },
  {
    slug: 'sim',
    stage: 'week',
    tasks: ['sim'],
    short: { en: 'Phone number', fa: 'شمارهٔ موبایل' },
    title: { en: 'Get a Dutch phone number', fa: 'شمارهٔ هلندی بگیرید' },
    when: { en: 'First week', fa: 'هفتهٔ اول' },
    window: 'firstWeek',
    why: { en: 'The town hall, your employer and the doctor reach you more easily.', fa: 'شهرداری، کارفرما و پزشک راحت‌تر به شما زنگ می‌زنند.' },
    label: REMEMBER,
    items: {
      en: ['A prepaid SIM card needs no contract', 'Keep your old SIM card for now'],
      fa: ['سیم‌کارت اعتباری (prepaid) قرارداد نمی‌خواهد', 'سیم‌کارت قبلی را فعلاً نگه دارید'],
    },
    action: { to: '/how/phone-number', title: { en: 'How to get one', fa: 'چطور بگیرم' } },
    help: ['/how/before-bsn', '/apps/safety-language#google-translate', '/apps/energy-internet'],
  },
  {
    slug: 'bank',
    stage: 'month',
    tasks: ['bank'],
    short: { en: 'Bank account', fa: 'حساب بانکی' },
    title: { en: 'Open a bank account', fa: 'حساب بانکی باز کنید' },
    when: { en: 'First month', fa: 'ماه اول' },
    window: 'twoWeeks',
    why: { en: 'For your salary, the rent and daily shopping.', fa: 'برای حقوق، اجاره و خرید روزمره لازم است.' },
    label: PREPARE,
    items: {
      en: ['Passport', 'Residence card or letter from IND', 'Proof of your address'],
      fa: ['پاسپورت', 'کارت اقامت یا نامهٔ IND', 'مدرک آدرس'],
    },
    action: { to: '/apps/money', title: { en: 'See the banks and their apps', fa: 'دیدن بانک‌ها و اپ‌هایشان' } },
    help: ['/how/bank-account', '/apps/money#tikkie', '/how/send-money'],
  },
  {
    slug: 'digid',
    stage: 'month',
    tasks: ['digid'],
    short: { en: 'DigiD', fa: 'DigiD' },
    title: { en: 'Get a DigiD', fa: 'DigiD بگیرید' },
    when: { en: 'First month, after your BSN', fa: 'ماه اول، بعد از BSN' },
    window: 'firstMonth',
    why: { en: 'It is your login for the government, tax and health insurance.', fa: 'با آن وارد سایت‌های دولت، مالیات و بیمه می‌شوید.' },
    label: PREPARE,
    items: {
      en: ['Your BSN', 'Your registered address, because the code comes by post', 'A mobile number'],
      fa: ['شمارهٔ BSN', 'آدرس ثبت‌شده، چون کد با پست می‌آید', 'شمارهٔ موبایل'],
    },
    action: { href: 'https://www.digid.nl/en/apply-and-activate/apply-digid', title: { en: 'Apply on digid.nl', fa: 'درخواست در digid.nl' } },
    help: ['/how/digid', '/apps/official#digid', '/apps/official#mijnoverheid'],
  },
  {
    slug: 'doctor',
    stage: 'month',
    tasks: ['doctor'],
    short: { en: 'Family doctor', fa: 'پزشک خانواده' },
    title: { en: 'Find a family doctor', fa: 'پزشک خانواده پیدا کنید' },
    when: { en: 'First month, before you are ill', fa: 'ماه اول، قبل از اینکه مریض شوید' },
    window: 'firstMonth',
    why: { en: 'You also see this doctor first when you need a specialist.', fa: 'برای رفتن پیش متخصص هم اول او را می‌بینید.' },
    label: PREPARE,
    items: {
      en: ['ID', 'Your BSN', 'Health insurance details, if you have them already'],
      fa: ['کارت شناسایی', 'شمارهٔ BSN', 'اطلاعات بیمهٔ درمانی، اگر دارید'],
    },
    action: { to: '/how/find-gp', title: { en: 'How to find one near me', fa: 'چطور نزدیک خودم پیدا کنم' } },
    also: { to: '/say/gp-register', title: { en: 'Ready email and sentences in Dutch', fa: 'ایمیل و جملهٔ آماده به هلندی' } },
    help: ['/how/ill-now', '/apps/health#thuisarts', '/articles/gp-not-taken-seriously'],
  },
  {
    slug: 'health-insurance',
    stage: 'later',
    tasks: ['health-insurance'],
    deadline: 'health-insurance',
    short: { en: 'Health insurance', fa: 'بیمهٔ درمانی' },
    title: { en: 'Take out health insurance', fa: 'بیمهٔ درمانی بگیرید' },
    why: { en: 'Care you get before the insurance starts is not paid back.', fa: 'هزینهٔ درمان قبل از شروع بیمه را پس نمی‌دهند.' },
    label: REMEMBER,
    items: {
      en: ['You need your BSN', 'Here only to study? Check first whether you need it'],
      fa: ['شمارهٔ BSN لازم دارید', 'فقط برای تحصیل آمده‌اید؟ اول ببینید لازم است یا نه'],
    },
    action: { to: '/articles/health-insurance-explained', title: { en: 'How to choose one', fa: 'چطور انتخاب کنم' } },
    help: ['/how/health-insurance', '/apps/health#independer', '/allowances'],
  },
  {
    slug: 'housing',
    stage: 'later',
    tasks: ['housing'],
    short: { en: 'Long-term home', fa: 'خانهٔ بلندمدت' },
    title: { en: 'Find a long-term home', fa: 'خانهٔ بلندمدت پیدا کنید' },
    when: { en: 'Start in the first month', fa: 'از ماه اول شروع کنید' },
    why: { en: 'It takes time, and your first place ends one day.', fa: 'پیدا کردن خانه طول می‌کشد و جای موقت تمام می‌شود.' },
    label: REMEMBER,
    items: {
      en: ['Do not pay before you have seen the home', 'Ask whether you can register there', 'Report your new address to the municipality within 5 days'],
      fa: ['تا خانه را ندیده‌اید پول ندهید', 'بپرسید می‌شود آنجا ثبت‌نام کرد یا نه', 'آدرس تازه را تا ۵ روز به شهرداری خبر بدهید'],
    },
    action: { to: '/apps/home', title: { en: 'Websites with homes for rent', fa: 'سایت‌های اجاره' } },
    help: ['/articles/renting-rights-and-contracts', '/how/rent-too-high', '/scams'],
  },
]

/** Not for everyone, so not in the nine. */
export const ONLY_FOR_SOME = [
  { to: '/topic/permit-card', title: { en: 'Collect your residence card from IND', fa: 'گرفتن کارت اقامت از IND' } },
  { to: '/how/school', title: { en: 'School for your child', fa: 'مدرسهٔ بچه' } },
  { to: '/how/driving-licence', title: { en: 'Your foreign driving licence', fa: 'گواهینامهٔ خارجی' } },
  { to: '/how/bring-things', title: { en: 'Bringing your belongings', fa: 'آوردن وسایل خانه' } },
]

/** The longer plans, for who wants to see every task. */
export const FULL_PLANS = [
  { to: '/work', title: { en: 'I come to work', fa: 'برای کار می‌آیم' } },
  { to: '/study', title: { en: 'I come to study', fa: 'برای تحصیل می‌آیم' } },
  { to: '/partner', title: { en: 'I come with or to my partner', fa: 'با همسر یا پیش همسرم می‌آیم' } },
  { to: '/asylum', title: { en: 'I ask for asylum', fa: 'پناهنده‌ام' } },
  { to: '/global', title: { en: 'All tasks, with dates', fa: 'همهٔ کارها با تاریخ' } },
]

export const findGuideStep = (slug) => GUIDE_STEPS.find((step) => step.slug === slug)

/** The first step for someone who is already here. */
export const FIRST_AFTER_ARRIVAL = GUIDE_STEPS.findIndex(({ stage }) => stage !== 'before')

/**
 * The step to do now, as an index, or -1 when all are done. Someone who is here starts with the municipality,
 * and only sees an open step from before the trip when nothing else is left.
 */
export function currentGuideStep(done, arrived) {
  const next = done.findIndex((isDone, index) => !isDone && (!arrived || index >= FIRST_AFTER_ARRIVAL))
  return next >= 0 ? next : done.indexOf(false)
}

/** Where "done, next step" goes: the next open step after this one, then an open one before it, or -1. */
export function stepAfter(index, done) {
  const open = (other) => other !== index && !done[other]
  const later = done.findIndex((_, other) => other > index && open(other))
  return later >= 0 ? later : done.findIndex((_, other) => open(other))
}

/** The ticks of a step: its tasks on the full plan, and one of its own for when the plan cannot be loaded. */
export function guideTicks(step, taskIds) {
  return [...step.tasks.map((slug) => taskIds[slug]).filter(Boolean), `guide-${step.slug}`]
}

export const GUIDE_TEXT = {
  title: { en: 'Your first 9 steps in the Netherlands', fa: '۹ قدم اول در هلند' },
  count: { en: 'Step {number} of 9', fa: 'قدم {number} از ۹' },
  all: { en: 'All steps', fa: 'همهٔ قدم‌ها' },
  done: { en: 'Done, next step', fa: 'انجام دادم، قدم بعد' },
  doneLast: { en: 'Done', fa: 'انجام دادم' },
  isDone: { en: 'You have done this step', fa: 'این قدم را انجام داده‌اید' },
  undo: { en: 'Not done yet', fa: 'هنوز انجام نداده‌ام' },
  next: { en: 'Next step', fa: 'قدم بعد' },
  previous: { en: 'Previous step', fa: 'قدم قبل' },
  until: { en: 'By {date}', fa: 'تا {date}' },
  rule: { en: 'Who is this deadline for?', fa: 'این مهلت برای چه کسی است؟' },
  student: { en: 'Different for students', fa: 'برای دانشجو فرق دارد' },
  addDate: { en: 'Enter my arrival date to see my own dates', fa: 'روز ورودم را بزنم تا تاریخ خودم را ببینم' },
  some: { en: 'Only if it fits you', fa: 'فقط اگر به شما می‌خورد' },
  full: { en: 'The full plan for my reason', fa: 'برنامهٔ کامل برای دلیل آمدن من' },
  finished: { en: 'All 9 steps are done', fa: 'هر ۹ قدم تمام شد' },
  after: { en: 'What comes in the next years', fa: 'کارهای سال‌های بعد' },
  homeNew: { en: 'When do you move to the Netherlands?', fa: 'کِی به هلند می‌آیید؟' },
  homeNewText: { en: 'Choose the day, and each of the 9 steps gets its own date. Already here? Choose the day you arrived.', fa: 'روزش را انتخاب کنید تا هر ۹ قدم تاریخ خودش را بگیرد. رسیده‌اید؟ روز رسیدنتان را بزنید.' },
  makePlan: { en: 'Make my plan', fa: 'برنامه‌ام را بساز' },
  noDate: { en: 'I have no date yet', fa: 'هنوز تاریخ ندارم' },
  viewAs: { en: 'Show as', fa: 'نمایش' },
  asList: { en: 'List', fa: 'لیست' },
  asSteps: { en: 'One by one', fa: 'یکی یکی' },
  suggested: { en: 'Best by {date}', fa: 'پیشنهاد: تا {date}' },
  doNow: { en: 'Not done yet? Do it now', fa: 'اگر انجام نداده‌اید، الان وقتش است' },
  help: { en: 'You may need this', fa: 'شاید لازمتان شود' },
  yourNext: { en: 'Your next step', fa: 'قدم بعدی شما' },
  go: { en: 'Go to step {number}', fa: 'ادامه از قدم {number}' },
}
