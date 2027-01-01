import { inLanguage } from './usefulPages.js'

/**
 * The map of the site: six subjects, and in each one every guide, question, plan, check and tool about it.
 * Everything has exactly one place here (`subjects.test.js` checks that nothing is missing or there twice),
 * and the page above a page is read from it. The rules for adding something are in docs/guides.md.
 *
 * A subject: { id, picture, title, short, text, groups }. `short` is the name on a tile.
 * A group: { id, title, items }, at most 6 items, what most people need first.
 * An item: { href, title, covers }. `covers` are pages that answer the same need: they have no row of their own,
 * because the page in `href` leads to them or says the same.
 */
export const MOST_ITEMS = 6

const row = (href, en, fa, covers = []) => ({ href, title: { en, fa }, covers })
const TOOLS = { en: 'Letters, Dutch sentences, words and apps', fa: 'نامه، جملهٔ هلندی، کلمه و اپ' }

export const SUBJECTS = [
  {
    id: 'papers',
    picture: 'permit',
    title: { en: 'Residence and official papers', fa: 'اقامت و کارهای اداری' },
    short: { en: 'Residence and papers', fa: 'اقامت و کارهای اداری' },
    text: { en: 'Visa and permit, registering, BSN, DigiD, passport', fa: 'ویزا و اقامت، ثبت‌نام، BSN، DigiD، پاسپورت' },
    groups: [
      {
        id: 'permit',
        title: { en: 'Which visa or permit, and how to get it', fa: 'کدام ویزا یا اقامت، و چطور' },
        items: [
          row('/permits', 'All visas and permits: which one fits you?', 'همهٔ ویزاها و اقامت‌ها: کدام به شما می‌خورد؟'),
          row('/permits/compare', 'Work: highly skilled, Blue Card or ordinary permit?', 'کار: هایلی اسکیلد، بلوکارت یا اقامت معمولی؟'),
          row('/ind', 'Getting the permit, step by step', 'گرفتن اقامت، قدم به قدم'),
          row('/articles/understanding-dutch-immigration-process', 'How an application goes', 'درخواست اقامت چطور پیش می‌رود'),
          row('/asylum', 'Asylum: the steps and who helps', 'پناهندگی: مراحل و کسانی که کمک می‌کنند'),
        ],
      },
      {
        id: 'before',
        title: { en: 'Before the trip: documents and belongings', fa: 'قبل از سفر: مدارک و وسایل' },
        items: [
          row('/what-to-bring', 'Which documents do I bring?', 'کدام مدارک را ببرم؟'),
          row('/how/legalise', 'Having documents legalised and translated', 'تأیید و ترجمهٔ مدارک'),
          row('/how/bring-things', 'What may I bring when I move?', 'چه وسایلی می‌توانم بیاورم؟'),
          row('/how/bring-pet', 'Bringing a dog or cat', 'آوردن سگ یا گربه'),
        ],
      },
      {
        id: 'register',
        title: { en: 'Registering, BSN and DigiD', fa: 'ثبت‌نام، BSN و DigiD' },
        items: [
          row('/how/register', 'Registering with the municipality', 'ثبت‌نام در شهرداری'),
          row('/how/no-address', 'Registering without a fixed address', 'ثبت‌نام بدون آدرس ثابت'),
          row('/how/bsn', 'Getting a BSN', 'گرفتن BSN'),
          row('/how/before-bsn', 'What can I do before I have a BSN?', 'تا قبل از BSN چه کارهایی می‌شود کرد؟'),
          row('/how/digid', 'Getting a DigiD', 'گرفتن DigiD'),
          row('/articles/who-is-who', 'Which organisation does what?', 'هر سازمان چه کار می‌کند؟'),
        ],
      },
      {
        id: 'keep',
        title: { en: 'Extending, and problems with your permit', fa: 'تمدید و مشکلات اقامت' },
        items: [
          row('/how/extend-permit', 'Extending my permit', 'تمدید کارت اقامت'),
          row('/how/permit-late', 'My new permit is late', 'کارت تازه‌ام دیر شده'),
          row('/how/lost-permit', 'I lost my residence card', 'کارت اقامتم گم شده'),
          row('/how/permit-job-lost', 'I lose my job: what about my permit?', 'کارم را از دست بدهم، اقامتم چه می‌شود؟'),
          row('/how/permit-separated', 'We separate: what about my permit?', 'از همسرم جدا شوم، اقامتم چه می‌شود؟'),
          row('/articles/problems-with-your-permit', 'Refused, or another problem', 'رد شدن درخواست و مشکلات دیگر'),
        ],
      },
      {
        id: 'stay',
        title: { en: 'Permanent residence, Dutch passport, leaving', fa: 'اقامت دائم، پاسپورت هلندی، رفتن از هلند' },
        items: [
          row('/stay', 'Permanent residence and Dutch passport, step by step', 'اقامت دائم و پاسپورت هلندی، قدم به قدم', ['/how/permanent-residence', '/how/become-dutch']),
          row('/articles/dutch-passport-and-nationality', 'Is my child Dutch? Getting the passport', 'آیا بچه‌ام هلندی است؟ گرفتن پاسپورت'),
          row('/how/leave-nl', 'I am leaving the Netherlands', 'از هلند می‌روم'),
        ],
      },
      {
        id: 'papers-tools',
        title: TOOLS,
        items: [
          row('/letters#from-government', 'Letters from the government', 'نامه‌های دولت'),
          row('/say/municipality', 'Making an appointment at the town hall, in Dutch', 'وقت گرفتن از شهرداری، به هلندی'),
          row('/words#group-government', 'Official words', 'کلمه‌های اداری'),
          row('/apps/official', 'Government apps', 'اپ‌های دولتی'),
        ],
      },
    ],
  },
  {
    id: 'home',
    picture: 'key',
    title: { en: 'Renting and buying a home', fa: 'اجاره و خرید خانه' },
    short: { en: 'Renting and buying', fa: 'اجاره و خرید خانه' },
    text: { en: 'Renting, buying, landlord, energy, moving house', fa: 'اجاره، خرید، صاحب‌خانه، برق و اینترنت، اسباب‌کشی' },
    groups: [
      {
        id: 'find',
        title: { en: 'Finding a home', fa: 'پیدا کردن خانه' },
        items: [
          row('/housing', 'Renting or buying, step by step', 'اجاره یا خرید، قدم به قدم'),
          row('/articles/finding-first-home-netherlands', 'Renting my first home', 'اجارهٔ اولین خانه', ['/how/find-home']),
          row('/articles/buying-a-home', 'Buying a home', 'خریدن خانه'),
        ],
      },
      {
        id: 'renting',
        title: { en: 'Contract and landlord', fa: 'قرارداد و صاحب‌خانه' },
        items: [
          row('/articles/renting-rights-and-contracts', 'Rental contracts and your rights', 'قرارداد اجاره و حقوق شما'),
          row('/how/rent-too-high', 'Is my rent too high?', 'آیا اجاره‌ام زیاد است؟'),
          row('/how/home-defects', 'My landlord does not repair something', 'صاحب‌خانه چیزی را تعمیر نمی‌کند'),
          row('/how/landlord-registration', 'My landlord says I cannot register', 'صاحب‌خانه نمی‌گذارد ثبت‌نام کنم'),
          row('/how/deposit-back', 'Getting my deposit back', 'پس گرفتن ودیعه'),
        ],
      },
      {
        id: 'moving',
        title: { en: 'Energy, internet, phone and moving house', fa: 'برق، اینترنت، تلفن و اسباب‌کشی' },
        items: [
          row('/how/internet-energy', 'Internet and energy at home', 'اینترنت، برق و گاز خانه'),
          row('/how/phone-number', 'A Dutch phone number', 'شمارهٔ موبایل هلندی'),
          row('/how/move-house', 'I am moving house', 'اسباب‌کشی دارم'),
        ],
      },
      {
        id: 'home-tools',
        title: TOOLS,
        items: [
          row('/letters#from-bills', 'Letters from your landlord, energy company or a collector', 'نامهٔ صاحب‌خانه، شرکت برق یا وصول طلب'),
          row('/say#say-home', 'Emails to a landlord', 'ایمیل آماده برای صاحب‌خانه'),
          row('/words#group-home', 'Words about renting', 'کلمه‌های اجاره'),
          row('/apps/home', 'Apps for finding a home', 'اپ‌های پیدا کردن خانه'),
          row('/apps/energy-internet', 'Apps for energy, internet and phone', 'اپ‌های برق، اینترنت و تلفن'),
        ],
      },
    ],
  },
  {
    id: 'work',
    picture: 'work',
    title: { en: 'Work and money', fa: 'کار و پول' },
    short: { en: 'Work and money', fa: 'کار و پول' },
    text: { en: 'A job, contract, bank, allowances, tax', fa: 'پیدا کردن کار، قرارداد، بانک، کمک‌هزینه، مالیات' },
    groups: [
      {
        id: 'job',
        title: { en: 'Finding work, or your own business', fa: 'پیدا کردن کار یا کسب‌وکار خودتان' },
        items: [
          row('/job', 'A job, from search to the last day', 'کار، از جست‌وجو تا روز آخر'),
          row('/how/find-job', 'Finding a job', 'پیدا کردن کار', ['/articles/find-a-job']),
          row('/how/diploma', 'Using my foreign diploma', 'استفاده از مدرک تحصیلی خارجی', ['/articles/foreign-diploma']),
          row('/how/start-business', 'Freelancing or my own company', 'فریلنسری یا شرکت خودم', ['/articles/start-business']),
        ],
      },
      {
        id: 'rights',
        title: { en: 'Contract and rights', fa: 'قرارداد و حقوق شما' },
        items: [
          row('/articles/work-contracts', 'Contracts: what to check before you sign', 'قرارداد: قبل از امضا چه چیزی را ببینم'),
          row('/articles/working-netherlands-complete-guide', 'Pay, hours and days off', 'دستمزد، ساعت کار و مرخصی'),
          row('/articles/losing-your-job', 'Ill, dismissed or without work', 'بیمار، اخراج‌شده یا بیکار'),
        ],
      },
      {
        id: 'money',
        title: { en: 'Bank, costs and bills', fa: 'بانک، هزینه‌ها و قبض' },
        items: [
          row('/how/bank-account', 'Opening a bank account', 'باز کردن حساب بانکی'),
          row('/articles/cost-of-living', 'What does a month here cost?', 'یک ماه زندگی چقدر خرج دارد؟'),
          row('/how/send-money', 'Sending money abroad', 'فرستادن پول به خارج'),
          row('/how/cannot-pay', 'I cannot pay a bill', 'نمی‌توانم قبضی را بپردازم', ['/articles/bills-and-debts']),
        ],
      },
      {
        id: 'allowances',
        title: { en: 'Allowances and tax', fa: 'کمک‌هزینه و مالیات' },
        items: [
          row('/allowances', 'Check: which allowances can I get?', 'بررسی: کدام کمک‌هزینه به من می‌رسد؟'),
          row('/articles/which-allowances', 'How allowances work, and applying', 'کمک‌هزینه چطور کار می‌کند و درخواستش', ['/how/benefits']),
          row('/articles/allowance-pay-back', 'I have to pay back an allowance', 'باید کمک‌هزینه را پس بدهم'),
          row('/how/tax-return', 'Filing my tax return', 'دادن اظهارنامهٔ مالیاتی'),
          row('/articles/taxes', 'Tax in plain words', 'مالیات به زبان ساده'),
        ],
      },
      {
        id: 'work-tools',
        title: TOOLS,
        items: [
          row('/letters/belastingdienst', 'Letters about tax', 'نامه‌های مالیات'),
          row('/say#say-money', 'Emails about bills and contracts', 'ایمیل آماده برای قبض و قرارداد'),
          row('/say/work-sick', 'Calling in sick, in Dutch', 'خبر دادن بیماری به محل کار، به هلندی'),
          row('/words#group-work', 'Words on your payslip', 'کلمه‌های فیش حقوقی'),
          row('/apps/money', 'Banks and payment apps', 'بانک‌ها و اپ‌های پرداخت'),
        ],
      },
    ],
  },
  {
    id: 'health',
    picture: 'health',
    title: { en: 'Health care and insurance', fa: 'درمان و بیمه' },
    short: { en: 'Health care', fa: 'درمان و بیمه' },
    text: { en: 'Doctor, insurance, dentist, pregnancy, feeling low', fa: 'پزشک، بیمه، دندان، بارداری، سلامت روان' },
    groups: [
      {
        id: 'ill',
        title: { en: 'I am ill or not doing well', fa: 'مریضم یا حالم خوب نیست' },
        items: [
          row('/how/ill-now', 'Who do I call?', 'به کی زنگ بزنم؟'),
          row('/articles/urgent-medical-help', '112, the GP or the hospital?', '۱۱۲، پزشک خانواده یا بیمارستان؟'),
          row('/articles/mental-health', 'Talking to someone when I feel low', 'حالم خوب نیست: با چه کسی حرف بزنم؟'),
        ],
      },
      {
        id: 'doctor',
        title: { en: 'Doctor, dentist and medicines', fa: 'پزشک، دندان‌پزشک و دارو' },
        items: [
          row('/how/find-gp', 'Finding a doctor (GP)', 'پیدا کردن پزشک خانواده'),
          row('/articles/gp-not-taken-seriously', 'The GP sends me home', 'پزشک خانواده جدی‌ام نمی‌گیرد'),
          row('/how/specialist', 'Seeing a specialist', 'رفتن پیش متخصص یا بیمارستان'),
          row('/how/dentist', 'Dentist, glasses and who pays', 'دندان‌پزشک و عینک، و چه کسی پول می‌دهد', ['/articles/dentist-medicines-glasses']),
          row('/how/bring-medicines', 'Bringing my medicines', 'آوردن داروهایم به هلند'),
        ],
      },
      {
        id: 'insurance',
        title: { en: 'Health insurance', fa: 'بیمهٔ درمانی' },
        items: [
          row('/how/health-insurance', 'Getting health insurance', 'گرفتن بیمهٔ درمانی'),
          row('/articles/health-insurance-explained', 'Which one, and what do I pay myself?', 'کدام بیمه، و چه چیزی را خودم می‌دهم؟'),
        ],
      },
      {
        id: 'pregnancy',
        title: { en: 'Pregnancy and birth', fa: 'بارداری و تولد' },
        items: [
          row('/how/pregnant', 'I am pregnant', 'باردارم', ['/articles/pregnancy-and-birth']),
          row('/how/register-birth', 'Registering a birth', 'ثبت تولد نوزاد'),
        ],
      },
      {
        id: 'health-tools',
        title: TOOLS,
        items: [
          row('/letters#from-health', 'Letters about health and insurance', 'نامه‌های بیمه و درمان'),
          row('/say#say-health', 'What to say to the doctor, in Dutch', 'به هلندی با پزشک: ایمیل و تلفن'),
          row('/words#group-health', 'Words about health care', 'کلمه‌های درمان'),
          row('/apps/health', 'Health apps', 'اپ‌های درمان'),
        ],
      },
    ],
  },
  {
    id: 'family',
    picture: 'family',
    title: { en: 'Family and school', fa: 'خانواده و مدرسه' },
    short: { en: 'Family and school', fa: 'خانواده و مدرسه' },
    text: { en: 'Bringing family, childcare, school, marriage', fa: 'آوردن خانواده، مهدکودک، مدرسه، ازدواج و طلاق' },
    groups: [
      {
        id: 'bring',
        title: { en: 'My family comes to me', fa: 'خانواده‌ام پیش من می‌آیند' },
        items: [
          row('/bring-family', 'They come to live here', 'برای زندگی می‌آیند', ['/how/bring-family']),
          row('/family-visit', 'They come for a visit', 'برای دیدار می‌آیند'),
        ],
      },
      {
        id: 'children',
        title: { en: 'Childcare and child benefit', fa: 'مهدکودک و کمک‌هزینهٔ فرزند' },
        items: [
          row('/how/childcare', 'Finding childcare', 'پیدا کردن مهدکودک', ['/articles/childcare-and-costs']),
          row('/how/child-benefit', 'Getting child benefit', 'گرفتن کمک‌هزینهٔ فرزند'),
        ],
      },
      {
        id: 'school',
        title: { en: 'School', fa: 'مدرسه' },
        items: [
          row('/how/school', 'Finding a school', 'پیدا کردن مدرسه'),
          row('/articles/child-new-to-dutch-school', 'My child speaks no Dutch', 'بچه‌ام هلندی بلد نیست'),
          row('/articles/dutch-education-system-explained', 'How school works, from age 4 to university', 'مدرسه از ۴ سالگی تا دانشگاه'),
          row('/articles/primary-to-secondary-school', 'To secondary school', 'رفتن به دبیرستان'),
        ],
      },
      {
        id: 'marriage',
        title: { en: 'Marriage and divorce', fa: 'ازدواج و طلاق' },
        items: [row('/articles/family-and-marriage', 'Marriage and divorce', 'ازدواج و طلاق')],
      },
      {
        id: 'family-tools',
        title: TOOLS,
        items: [
          row('/letters/svb', 'Letters about child benefit (SVB)', 'نامه‌های کمک‌هزینهٔ فرزند (SVB)'),
          row('/letters/duo', 'Letters about study and integration (DUO)', 'نامه‌های تحصیل و اینبورخرینگ (DUO)'),
          row('/say#say-family', 'Emails to school, in Dutch', 'ایمیل آماده برای مدرسه'),
        ],
      },
    ],
  },
  {
    id: 'life',
    picture: 'canal_houses',
    title: { en: 'Language and daily life', fa: 'زبان و زندگی روزمره' },
    short: { en: 'Language and daily life', fa: 'زبان و زندگی روزمره' },
    text: { en: 'Learning Dutch, trains, driving, friends, rules', fa: 'یادگیری هلندی، قطار، رانندگی، دوست، قانون‌ها' },
    groups: [
      {
        id: 'dutch',
        title: { en: 'Learning Dutch and the exam', fa: 'یادگیری هلندی و امتحان آن' },
        items: [
          row('/dutch', 'Dutch, from the first word to the diploma', 'هلندی، از اولین کلمه تا دیپلم'),
          row('/how/learn-dutch', 'Lessons: free or paid?', 'کلاس رایگان یا پولی؟', ['/articles/learn-dutch']),
          row('/articles/do-i-have-to-integrate', 'Do I have to do the integration exam?', 'آیا باید امتحان اینبورخرینگ بدهم؟'),
          row('/articles/integration-exam', 'The exam: parts, level and cost', 'امتحان: بخش‌ها، سطح و هزینه'),
          row('/articles/integration-exam-abroad', 'The exam before you join your partner', 'امتحان در خارج، قبل از آمدن پیش همسر'),
        ],
      },
      {
        id: 'getting-around',
        title: { en: 'Trains, buses and driving', fa: 'قطار، اتوبوس و رانندگی' },
        items: [
          row('/how/public-transport', 'Using trains and buses', 'استفاده از قطار و اتوبوس'),
          row('/how/driving-licence', 'Driving with my foreign licence', 'رانندگی با گواهینامهٔ خارجی', ['/articles/exchange-driving-licence']),
          row('/articles/get-dutch-driving-licence', 'Getting a Dutch licence', 'گرفتن گواهینامهٔ هلندی'),
          row('/articles/driving', 'Rules, car and accidents', 'قوانین، ماشین و تصادف'),
          row('/how/travel-europe', 'Travelling in Europe with my permit', 'سفر در اروپا با کارت اقامت'),
        ],
      },
      {
        id: 'people',
        title: { en: 'Friends, customs, rules and places to see', fa: 'دوست، عادت‌ها، قانون‌ها و دیدنی‌ها' },
        items: [
          row('/tips', '10 things to know early', '۱۰ چیزی که زود باید بدانید'),
          row('/articles/make-friends', 'Making friends', 'پیدا کردن دوست'),
          row('/articles/culture-and-daily-life', 'How people do things here', 'عادت‌ها و فرهنگ'),
          row('/articles/dutch-rules', 'Laws newcomers should know', 'قانون‌هایی که باید بدانید'),
          row('/explore', 'Places to see and fun facts', 'جاهای دیدنی و نکات جالب'),
        ],
      },
      {
        id: 'life-tools',
        title: { en: 'Words, apps and websites', fa: 'کلمه، اپ و سایت' },
        items: [
          row('/words#group-daily', 'Words for travel and shops', 'کلمه‌های سفر و خرید'),
          row('/apps/getting-around', 'Apps for getting around', 'اپ‌های رفت‌وآمد'),
          row('/apps/food', 'Apps for groceries', 'اپ‌های خرید خوراک'),
          row('/apps/shopping', 'Apps for shopping and second-hand', 'اپ‌های خرید و دست دوم'),
          row('/websites', 'Official and useful sites', 'سایت‌های رسمی و مفید'),
        ],
      },
    ],
  },
]

/** What someone needs whatever the subject is. On the page with the questions, under the subjects. */
export const TOOL_PAGES = [
  row('/letters', 'I got a Dutch letter', 'یک نامه برایم آمده'),
  row('/say', 'What do I say in Dutch?', 'به هلندی چه بگویم؟'),
  row('/words', 'What does this Dutch word mean?', 'این کلمهٔ هلندی یعنی چه؟'),
  row('/apps', 'Which apps do I need?', 'کدام اپ‌ها را لازم دارم؟'),
]

/** What belongs to the page for urgent help: people who help, and what to do after a scam. */
export const HELP_PAGES = [
  row('/help', 'Free help near you', 'کمک رایگان نزدیک شما'),
  row('/scams', 'Scams: how you notice, and what to do', 'کلاهبرداری: از کجا بفهمید و چه کار کنید'),
]

/** The plan of someone's own move, and the one timeline for everyone that its last part comes from. */
export const PLAN_PAGES = ['/global', '/work', '/study', '/partner', '/timeline']

/** The page of the menu that every subject and tool is under. */
export const GUIDES_PATH = '/how'
export const subjectPath = (id, group = '') => `/subject/${id}${group ? `#${group}` : ''}`
export const findSubject = (id) => SUBJECTS.find((subject) => subject.id === id)

/** Before 2027 there were nine subjects, each at `/articles#id`. Those links still open the right place. */
const OLD_SUBJECTS = {
  residence: subjectPath('papers'),
  dutch: subjectPath('life', 'dutch'),
  home: subjectPath('home'),
  work: subjectPath('work'),
  health: subjectPath('health'),
  money: subjectPath('work', 'money'),
  family: subjectPath('family'),
  'getting-around': subjectPath('life', 'getting-around'),
  'daily-life': subjectPath('life', 'people'),
}
export const oldSubjectPath = (hash) => OLD_SUBJECTS[hash.replace('#', '')] ?? ''

const PLACES = new Map(
  SUBJECTS.flatMap((subject) =>
    subject.groups.flatMap((group) => group.items.flatMap(({ href, covers }) => [href, ...covers].map((page) => [page, { subject, group }]))),
  ),
)
const TOOL_HREFS = TOOL_PAGES.map(({ href }) => href)
const HELP_HREFS = HELP_PAGES.map(({ href }) => href)

/** Where a page is on the map: `{ subject, group }`, or nothing. */
export const placeOfPage = (pathname) => (TOOL_HREFS.includes(pathname) ? undefined : PLACES.get(pathname))

/** The page above a page on the map: `{ to, label }`, or null for one that is not on it. */
export function parentOf(pathname, language) {
  const place = placeOfPage(pathname)
  if (place) return { to: subjectPath(place.subject.id, place.group.items.length > 1 ? place.group.id : ''), label: inLanguage(place.subject.title, language) }
  if (TOOL_HREFS.includes(pathname) || pathname === '/articles' || pathname.startsWith('/subject/')) return { to: GUIDES_PATH, label: inLanguage({ en: 'Questions', fa: 'سؤال‌ها' }, language) }
  if (HELP_HREFS.includes(pathname)) return { to: '/urgent-help', label: inLanguage({ en: 'Urgent help', fa: 'کمک فوری' }, language) }
  return null
}
