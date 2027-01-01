/**
 * The privacy page. Every line describes what the code really does, so change it together with the code:
 * a new service, a new thing we save, other statistics (`utils/analytics.js`, `utils/visitToCount.js`),
 * another table (`db/migrations`). Promise nothing that the code does not do.
 */
import { REPORTS_OPEN } from './pageReport.js'
import { SHARING_OPEN } from './sharing.js'

export const PRIVACY_CHANGED = '2027-01-01'

export const PRIVACY = {
  title: { en: 'Privacy', fa: 'حریم خصوصی' },
  intro: {
    en: 'What hometo.nl saves about you, where it is, and how to remove it.',
    fa: 'hometo.nl چه چیزی از شما ذخیره می‌کند، کجاست و چطور پاکش کنید.',
  },
  link: { en: 'How we handle your data', fa: 'با اطلاعات شما چه می‌کنیم' },
  changed: { en: 'Last changed: {date}', fa: 'آخرین تغییر: {date}' },
}

const SECTIONS = [
  {
    id: 'short',
    title: { en: 'In short', fa: 'خلاصه' },
    points: {
      en: [
        'You can use the whole site without an account. Your ticks, dates and own tasks then stay on your device.',
        'With an account we save them in our database, so that you see them on every device.',
        'You can delete your account and everything in it yourself, at any time.',
        'There are no advertisements on the site and no advertising trackers.',
        'We count which pages are used. The asylum page is left out of that.',
      ],
      fa: [
        'همهٔ سایت بدون حساب هم باز است. در این صورت تیک‌ها، تاریخ‌ها و کارهای خودتان روی دستگاه شما می‌ماند.',
        'اگر حساب داشته باشید، آن‌ها را در پایگاه دادهٔ خودمان ذخیره می‌کنیم تا روی همهٔ دستگاه‌ها ببینیدشان.',
        'هر وقت خواستید می‌توانید حساب و همهٔ اطلاعاتش را خودتان پاک کنید.',
        'سایت تبلیغ ندارد و هیچ ابزار ردیابی تبلیغاتی هم ندارد.',
        'می‌شماریم کدام صفحه‌ها استفاده می‌شوند. صفحهٔ پناهندگی در این شمارش نیست.',
      ],
    },
  },
  {
    id: 'device',
    title: { en: 'Without an account', fa: 'بدون حساب' },
    points: {
      en: [
        'Your browser keeps your ticks, your arrival date, your own tasks, your language and the plan you opened last. We cannot see your arrival date or your own tasks.',
        'What you fill in for a Dutch email or phone call, or answer in a check such as the one for allowances or documents, stays in that browser tab. It is not sent to us.',
        'To remove all of it, delete the data of hometo.nl in the settings of your browser.',
      ],
      fa: [
        'مرورگر شما تیک‌ها، تاریخ ورود، کارهای خودتان، زبان و آخرین برنامه‌ای را که باز کرده‌اید نگه می‌دارد. ما تاریخ ورود و کارهای خودتان را نمی‌بینیم.',
        'چیزی که برای ایمیل یا تماس هلندی وارد می‌کنید یا در بررسی کمک‌هزینه یا مدارک جواب می‌دهید در همان برگهٔ مرورگر می‌ماند و برای ما فرستاده نمی‌شود.',
        'برای پاک کردن همهٔ این‌ها، اطلاعات hometo.nl را در تنظیمات مرورگرتان پاک کنید.',
      ],
    },
  },
  {
    id: 'account',
    title: { en: 'With an account', fa: 'با حساب' },
    points: {
      en: [
        'The sign-in service Clerk keeps your e-mail address, your password and the devices you are signed in on. We do not see your password.',
        'Our database keeps your ticks, your arrival date or whether you have arrived, your own tasks and the plan you opened last, each with the time of the last change. It is at the company Neon, in Frankfurt, Germany.',
        'If you use the asylum plan with an account, its ticks are in your account too. If you do not want that, use that plan without signing in.',
        'Please do not write a BSN or a case number in your own tasks.',
      ],
      fa: [
        'سرویس ورود Clerk ایمیل، رمز عبور و دستگاه‌هایی را که با آن‌ها وارد شده‌اید نگه می‌دارد. ما رمز شما را نمی‌بینیم.',
        'پایگاه دادهٔ ما تیک‌ها، تاریخ ورود یا اینکه رسیده‌اید یا نه، کارهای خودتان و آخرین برنامه‌ای را که باز کرده‌اید نگه می‌دارد، هر کدام با زمان آخرین تغییر. این پایگاه داده نزد شرکت Neon در فرانکفورت آلمان است.',
        'اگر با حساب از برنامهٔ پناهندگی استفاده کنید، تیک‌های آن هم در حسابتان ذخیره می‌شود. اگر این را نمی‌خواهید، آن برنامه را بدون ورود به حساب استفاده کنید.',
        'لطفاً BSN یا شمارهٔ پرونده را در کارهای خودتان ننویسید.',
      ],
    },
  },
  {
    id: 'delete',
    title: { en: 'Deleting your account', fa: 'پاک کردن حساب' },
    points: {
      en: [
        'Open Account and choose “Delete my account”. That removes your data from our database and your account at Clerk.',
        'If you only sign out, your data stays in your account and goes off that device.',
      ],
      fa: [
        'صفحهٔ «حساب من» را باز کنید و «پاک کردن حساب» را بزنید. اطلاعاتتان از پایگاه دادهٔ ما و حسابتان از Clerk پاک می‌شود.',
        'اگر فقط از حساب خارج شوید، اطلاعاتتان در حساب می‌ماند و از آن دستگاه پاک می‌شود.',
      ],
    },
  },
  {
    id: 'counting',
    title: { en: 'Counting visits', fa: 'شمارش بازدیدها' },
    text: {
      en: 'Two services show us which pages are used and what does not work well. They do not get what you type, your arrival date or your e-mail address.',
      fa: 'دو سرویس به ما نشان می‌دهند کدام صفحه‌ها استفاده می‌شوند و کجا خوب کار نمی‌کند. چیزی که می‌نویسید، تاریخ ورود و ایمیلتان به آن‌ها فرستاده نمی‌شود.',
    },
    points: {
      en: [
        'Vercel Web Analytics works without cookies. It counts the page, the site you came from, the region you are in and your kind of device and browser.',
        'PostHog, on servers in the EU, gets the pages you open, what you tap, which steps you tick and your kind of device and browser. It does not record your screen.',
        'Neither gets anything about the asylum page or its ticks.',
      ],
      fa: [
        'Vercel Web Analytics بدون کوکی کار می‌کند. صفحه، سایتی که از آن آمده‌اید، منطقه‌ای که در آن هستید و نوع دستگاه و مرورگر را می‌شمارد.',
        'PostHog، روی سرورهایی در اتحادیهٔ اروپا، صفحه‌هایی را که باز می‌کنید، جاهایی را که می‌زنید، کارهایی را که تیک می‌زنید و نوع دستگاه و مرورگر را می‌گیرد. از صفحهٔ شما فیلم نمی‌گیرد.',
        'هیچ‌کدام چیزی از صفحهٔ پناهندگی یا تیک‌های آن نمی‌گیرند.',
      ],
    },
  },
  {
    id: 'cookies',
    title: { en: 'Cookies', fa: 'کوکی‌ها' },
    points: {
      en: [
        'Clerk uses cookies to know whether you are signed in. It also checks this on the other pages, so these cookies are there without an account too.',
        'PostHog puts a cookie with a random number on your device, for up to a year. It shows that the same browser came back, not who you are.',
        'You can delete or block cookies in your browser. The guides keep working without them; signing in does not.',
      ],
      fa: [
        'Clerk با کوکی می‌فهمد که وارد حساب شده‌اید یا نه. این را در صفحه‌های دیگر هم بررسی می‌کند، پس این کوکی‌ها بدون حساب هم هستند.',
        'PostHog یک کوکی با یک عدد تصادفی تا یک سال روی دستگاه شما می‌گذارد. نشان می‌دهد همان مرورگر دوباره آمده، نه اینکه شما که هستید.',
        'می‌توانید کوکی‌ها را در مرورگرتان پاک یا مسدود کنید. راهنماها بدون آن‌ها هم کار می‌کنند، ولی ورود به حساب نه.',
      ],
    },
  },
]

/** Only on the page while the feature is on, so that the page stays true. */
const ASKING_AI = {
  id: 'ai',
  title: { en: 'Asking AI', fa: 'پرسیدن از هوش مصنوعی' },
  points: {
    en: ['When you tap the AI button in the search, your question goes to an AI service that chooses pages for you. We do not keep the question. Please leave out names and numbers.'],
    fa: ['وقتی در جست‌وجو دکمهٔ هوش مصنوعی را می‌زنید، سؤالتان به یک سرویس هوش مصنوعی می‌رود که صفحه‌های مناسب را انتخاب می‌کند. ما سؤال را نگه نمی‌داریم. لطفاً اسم و شماره ننویسید.'],
  },
}
const SHARED_TEXTS = {
  id: 'sharing',
  title: { en: 'Sharing a text', fa: 'فرستادن یک متن' },
  points: {
    en: ['A text you send us is kept at Sanity. We read it first, and it only shows on the site after that.'],
    fa: ['متنی که برای ما می‌فرستید در Sanity نگه داشته می‌شود. اول آن را می‌خوانیم و فقط بعد از آن در سایت دیده می‌شود.'],
  },
}

const PAGE_REPORTS = {
  id: 'reports',
  title: { en: 'Telling us that something is wrong', fa: 'خبر دادن از یک اشتباه' },
  points: {
    en: [
      'When you use “Is something wrong on this page?”, we save the page, its language, what you chose, what you wrote and the time. We do not save who you are, also when you are signed in.',
      'This is in our database at Neon. We read it to correct the site, and it never shows on the site.',
      'We remove these messages after a year. We cannot find yours earlier, because we do not know which one is yours.',
      'Nothing about it goes to the services that count visits.',
    ],
    fa: [
      'وقتی از «چیزی در این صفحه اشتباه است؟» استفاده می‌کنید، صفحه، زبان آن، گزینه‌ای که انتخاب کرده‌اید، متنتان و زمان را ذخیره می‌کنیم. ذخیره نمی‌کنیم شما که هستید، حتی اگر وارد حساب شده باشید.',
      'این در پایگاه دادهٔ ما نزد Neon است. آن را می‌خوانیم تا سایت را درست کنیم و هیچ‌وقت در سایت نشان داده نمی‌شود.',
      'این پیام‌ها را بعد از یک سال پاک می‌کنیم. زودتر نمی‌توانیم پیام شما را پیدا کنیم، چون نمی‌دانیم کدام مال شماست.',
      'هیچ چیزی از آن به سرویس‌های شمارش بازدید فرستاده نمی‌شود.',
    ],
  },
}

export const privacySections = ({ ai = false, sharing = SHARING_OPEN, reports = REPORTS_OPEN } = {}) => [
  ...SECTIONS,
  ...(reports ? [PAGE_REPORTS] : []),
  ...(ai ? [ASKING_AI] : []),
  ...(sharing ? [SHARED_TEXTS] : []),
]

/** Name and address as the owner of the site gave them for this page. */
export const CONTACT = {
  name: 'Mehrab consultancy',
  email: 'info@mehrab-consultancy.nl',
  title: { en: 'Who runs this site', fa: 'این سایت را چه کسی اداره می‌کند' },
  text: {
    en: 'hometo.nl is run by {name}. For a question about your data, or to see, correct or delete it, send an email to:',
    fa: 'hometo.nl را {name} اداره می‌کند. برای سؤال دربارهٔ اطلاعاتتان یا برای دیدن، درست کردن یا پاک کردنشان، به این نشانی ایمیل بزنید:',
  },
}

export const SERVICES_TEXT = {
  title: { en: 'The services we use', fa: 'سرویس‌هایی که استفاده می‌کنیم' },
  intro: {
    en: 'Your browser connects to Vercel, Sanity, Clerk and PostHog, so they see your IP address, as with any website. Each has its own privacy page, in English.',
    fa: 'مرورگر شما به Vercel، Sanity، Clerk و PostHog وصل می‌شود، پس آن‌ها مثل هر سایت دیگری آدرس IP شما را می‌بینند. هر کدام صفحهٔ حریم خصوصی خودش را به انگلیسی دارد.',
  },
}

export const SERVICES = [
  {
    name: 'Vercel',
    url: 'https://vercel.com/legal/privacy-notice',
    text: { en: 'Runs the site and counts visits', fa: 'سایت روی آن اجرا می‌شود و بازدیدها را می‌شمارد' },
  },
  { name: 'Clerk', url: 'https://clerk.com/legal/privacy', text: { en: 'Signing up and signing in', fa: 'ساختن حساب و ورود' } },
  {
    name: 'Neon',
    url: 'https://neon.com/privacy-policy',
    text: { en: 'The database with what is in your account and what people say is wrong on a page', fa: 'پایگاه دادهٔ چیزهایی که در حسابتان است و اشتباه‌هایی که خبر داده می‌شود' },
  },
  { name: 'PostHog', url: 'https://posthog.com/privacy', text: { en: 'Statistics about how the site is used', fa: 'آمار استفاده از سایت' } },
  { name: 'Sanity', url: 'https://www.sanity.io/legal/privacy', text: { en: 'Keeps the texts of the guides', fa: 'متن راهنماها در آن است' } },
]
