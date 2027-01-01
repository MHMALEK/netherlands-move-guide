/**
 * The ten things to know first, at the top of `/tips`: for someone who just arrived, or who is still thinking about it.
 * The titles and `text` are all that shows at first: a minute to read. To add one, take one out.
 *
 * `title` says what to do, `text` why, in a sentence. A tap shows `more`, `todo` (how) and `who` (for whom it is or is not).
 * `links` are official pages, `see` is our page with the steps. No amounts: they change every year.
 * Other pages link to the ids.
 */

import { getTranslation } from '../utils/translations.js'
import { inLanguage } from './usefulPages.js'

/** The day every official page below was last compared with this text. */
export const EARLY_CHECKED = '2027-01-01'

export const EARLY_GROUPS = [
  { id: 'before', title: { en: 'Before you come', fa: 'قبل از آمدن' } },
  { id: 'first-months', title: { en: 'When you are here', fa: 'وقتی رسیدید' } },
]

/** What `Entry` shows, per group. The numbers run on. */
export const earlyGroupsIn = (language) =>
  EARLY_GROUPS.map((group) => ({
    id: group.id,
    title: inLanguage(group.title, language),
    items: EARLY.filter((item) => item.group === group.id).map((item) => ({
      id: item.id,
      language,
      letter: (EARLY.indexOf(item) + 1).toLocaleString(language),
      title: inLanguage(item.title, language),
      text: inLanguage(item.text, language),
      more: inLanguage(item.more, language),
      parts: [
        { label: getTranslation(language, 'whatToDo'), body: inLanguage(item.todo, language), strong: true },
        { label: getTranslation(language, 'appliesToMe'), body: inLanguage(item.who, language) },
      ],
      links: item.links.map((link) => ({ href: link.url, title: inLanguage(link.title, language) })),
      see: { href: item.see.href, title: inLanguage(item.see.title, language) },
    })),
  }))

export const EARLY = [
  {
    id: 'permit-first',
    group: 'before',
    title: { en: 'Find out which permit you can get', fa: 'ببینید کدام اقامت را می‌توانید بگیرید' },
    text: {
      en: 'From outside the EU, you need a residence permit to stay longer than 90 days, and a reason for it.',
      fa: 'اگر از خارج از اتحادیهٔ اروپا می‌آیید، برای ماندن بیش از ۹۰ روز اجازهٔ اقامت لازم دارید و باید دلیلی برای آن داشته باشید.',
    },
    more: {
      en: 'The reason is, for example, work, study or a partner. Each one has its own conditions.',
      fa: 'دلیل مثلاً کار، تحصیل یا شریک زندگی است. هر کدام شرط‌های خودش را دارد.',
    },
    todo: {
      en: 'Read the conditions before you give up your job or home. Check if you also need an entry visa (mvv) before you travel.',
      fa: 'قبل از اینکه کار یا خانه‌تان را رها کنید، شرط‌ها را بخوانید. ببینید قبل از سفر ویزای ورود (mvv) هم لازم دارید یا نه.',
    },
    who: {
      en: 'Citizens of the EU, Iceland, Liechtenstein, Norway and Switzerland need no permit.',
      fa: 'شهروندان اتحادیهٔ اروپا، ایسلند، لیختن‌اشتاین، نروژ و سوئیس اجازهٔ اقامت لازم ندارند.',
    },
    links: [
      {
        url: 'https://www.government.nl/documents/question-and-answer/do-i-need-a-residence-permit-if-i-want-to-stay-in-the-netherlands-for-a-long-period-of-time',
        title: { en: 'Who needs a permit', fa: 'چه کسی اجازهٔ اقامت لازم دارد (به انگلیسی)' },
      },
    ],
    see: { href: '/articles/understanding-dutch-immigration-process', title: { en: 'How permits work', fa: 'اقامت چطور کار می‌کند' } },
    also: 'visa mvv residence permit ind move emigrate ویزا اقامت مهاجرت',
  },
  {
    id: 'before-you-sign',
    group: 'before',
    title: { en: 'See a home before you pay for it', fa: 'تا خانه را ندیده‌اید پول ندهید' },
    text: {
      en: 'Scammers take a deposit for homes that do not exist.',
      fa: 'کلاهبردارها برای خانه‌ای که وجود ندارد ودیعه می‌گیرند.',
    },
    more: {
      en: 'Not every landlord lets you register at the address either, while you need that for your BSN.',
      fa: 'بعضی صاحب‌خانه‌ها هم نمی‌گذارند در آن آدرس ثبت‌نام کنید، در حالی که برای BSN به آن نیاز دارید.',
    },
    todo: {
      en: 'See the home and the contract first, and ask: “Can I register here?” Still abroad? Let someone you trust go and look.',
      fa: 'اول خانه و قرارداد را ببینید و بپرسید: «می‌توانم اینجا ثبت‌نام کنم؟» هنوز نیامده‌اید؟ از کسی که به او اعتماد دارید بخواهید خانه را ببیند.',
    },
    links: [
      {
        url: 'https://www.fraudehelpdesk.nl/fraude/ik-heb-iets-gehuurd/',
        title: { en: 'Rental fraud (Dutch)', fa: 'کلاهبرداری اجاره (به هلندی)' },
      },
    ],
    see: { href: '/how#find-home', title: { en: 'How to find a home', fa: 'روش پیدا کردن خانه' } },
    also: 'house rent rental scam deposit landlord register address contract اجاره خونه مسکن ودیعه صاحبخانه',
  },
  {
    id: 'papers',
    group: 'before',
    title: { en: 'Get your certificates ready at home', fa: 'مدارکتان را قبل از سفر آماده کنید' },
    text: {
      en: 'A birth or marriage certificate often has to be legalised, usually in the country it comes from.',
      fa: 'سند تولد یا ازدواج اغلب باید رسماً تأیید شود (legalisatie)، معمولاً در همان کشوری که آن را داده است.',
    },
    todo: {
      en: 'Look up your country and do it before you travel. Ask about a translation too.',
      fa: 'کشور خود را پیدا کنید و قبل از سفر این کار را انجام دهید. دربارهٔ ترجمه هم بپرسید.',
    },
    links: [
      {
        url: 'https://www.netherlandsworldwide.nl/legalisation/foreign-documents',
        title: { en: 'Choose your country', fa: 'کشور خود را انتخاب کنید (به انگلیسی)' },
      },
    ],
    see: { href: '/how#legalise', title: { en: 'How to do it', fa: 'روش تأیید و ترجمه' } },
    also: 'documents legalise apostille translate birth marriage certificate مدارک ترجمه شناسنامه سند ازدواج',
  },
  {
    id: 'register',
    group: 'first-months',
    title: { en: 'Register your address within 5 days', fa: 'تا ۵ روز آدرستان را ثبت کنید' },
    text: {
      en: 'You get your BSN then, and work, a bank and insurance ask for it.',
      fa: 'شمارهٔ BSN را همان وقت می‌گیرید؛ کار، بانک و بیمه آن را می‌خواهند.',
    },
    todo: {
      en: 'Make an appointment with the gemeente (town hall) where you live, before you travel if you can.',
      fa: 'از شهرداری (gemeente) محل زندگی‌تان وقت بگیرید؛ اگر می‌شود، قبل از سفر.',
    },
    who: {
      en: 'For a stay longer than 4 months. Shorter? You can get a BSN as a non-resident (RNI).',
      fa: 'اگر بیشتر از ۴ ماه می‌مانید. کمتر می‌مانید؟ می‌توانید به عنوان غیرساکن (RNI) شمارهٔ BSN بگیرید.',
    },
    links: [
      {
        url: 'https://www.government.nl/faq/when-should-i-register-with-the-personal-records-database-as-a-resident',
        title: { en: 'Registering as a resident', fa: 'ثبت‌نام به عنوان ساکن (به انگلیسی)' },
      },
    ],
    see: { href: '/how#register', title: { en: 'How to register', fa: 'روش ثبت‌نام' } },
    also: 'bsn gemeente municipality registration brp ثبت نام شهرداری',
  },
  {
    id: 'insurance-early',
    group: 'first-months',
    title: { en: 'Take out health insurance within 4 months', fa: 'تا ۴ ماه بیمهٔ درمانی بگیرید' },
    text: {
      en: 'Too late, and you pay for earlier care yourself. Here only to study? Other rules.',
      fa: 'اگر دیر کنید، خرج درمان قبل از آن با خودتان است. فقط برای تحصیل آمده‌اید؟ قانون فرق دارد.',
    },
    more: {
      en: 'In time, it covers you from the day you arrived, and you pay from that day. After 4 months it only starts when you take it out, and you can get a fine.',
      fa: 'اگر به‌موقع بگیرید، از روز ورود بیمه‌اید و هزینه‌اش را هم از همان روز می‌دهید. بعد از ۴ ماه، بیمه فقط از روزی که می‌گیرید شروع می‌شود و شاید جریمه هم بشوید.',
    },
    todo: {
      en: 'Do it in your first weeks, even if you have insurance from another country.',
      fa: 'در همان هفته‌های اول بگیرید، حتی اگر از کشور دیگری بیمه دارید.',
    },
    who: {
      en: 'Only studying, without a job? Then you may not take Dutch basic insurance. Other rules also apply to asylum seekers and to people with an employer abroad.',
      fa: 'فقط درس می‌خوانید و کار نمی‌کنید؟ پس اجازه ندارید بیمهٔ پایهٔ هلندی بگیرید. برای پناهجوها و کسانی که کارفرمایشان خارج از هلند است هم قانون فرق دارد.',
    },
    links: [
      {
        url: 'https://www.government.nl/documents/question-and-answer/health-insurance/when-do-i-need-to-take-out-health-insurance-if-i-come-to-live-in-the-netherlands',
        title: { en: 'When to take out insurance', fa: 'چه وقت بیمه بگیریم (به انگلیسی)' },
      },
      {
        url: 'https://www.studyinnl.org/plan-your-stay/health-insurance',
        title: { en: 'For students', fa: 'برای دانشجوها (به انگلیسی)' },
      },
    ],
    see: { href: '/how#health-insurance', title: { en: 'How to get insured', fa: 'روش گرفتن بیمه' } },
    also: 'zorgverzekering insurer fine cak student بیمه درمان جریمه دانشجو',
  },
  {
    id: 'huisarts-first',
    group: 'first-months',
    title: { en: 'Ill? Call the huisarts, not the hospital', fa: 'مریض شدید؟ به huisarts زنگ بزنید، نه بیمارستان' },
    text: {
      en: 'The family doctor comes first. Call 112 only when a life is in danger.',
      fa: 'اول با پزشک خانواده تماس بگیرید. به 112 فقط وقتی زنگ بزنید که جان کسی در خطر است.',
    },
    more: {
      en: 'The huisarts sends you to the hospital if needed. Some practices are full, so do not wait until you are ill.',
      fa: 'اگر لازم باشد huisarts شما را به بیمارستان می‌فرستد. بعضی مطب‌ها پر هستند، پس تا وقت مریضی صبر نکنید.',
    },
    todo: {
      en: 'Register with one near you now. In the evening and at the weekend, call the huisartsen-spoedpost.',
      fa: 'همین حالا نزد یک huisarts نزدیک خانه ثبت‌نام کنید. عصر، شب و آخر هفته به huisartsen-spoedpost زنگ بزنید.',
    },
    links: [
      {
        url: 'https://www.thuisarts.nl/dutch-healthcare/in-case-of-emergency',
        title: { en: 'Who to call, and when', fa: 'چه وقت به کجا زنگ بزنیم (به انگلیسی)' },
      },
    ],
    see: { href: '/how#find-gp', title: { en: 'How to find a doctor', fa: 'روش پیدا کردن پزشک' } },
    also: 'doctor gp hospital emergency 112 huisartsenpost دکتر پزشک بیمارستان اورژانس',
  },
  {
    id: 'open-letters',
    group: 'first-months',
    title: { en: 'Open every official letter the same day', fa: 'هر نامهٔ رسمی را همان روز باز کنید' },
    text: {
      en: 'Many have a last day to act, and it can be soon.',
      fa: 'خیلی از آن‌ها مهلت دارند و شاید مهلتشان نزدیک باشد.',
    },
    more: {
      en: 'To object to a government decision, for example, you have 6 weeks.',
      fa: 'مثلاً برای اعتراض به یک تصمیم دولتی ۶ هفته وقت دارید.',
    },
    todo: {
      en: 'Look for the sender, the date and the last day. Cannot read it? Many libraries help you for free.',
      fa: 'فرستنده، تاریخ نامه و آخرین روز را پیدا کنید. نمی‌توانید بخوانید؟ خیلی از کتابخانه‌ها رایگان کمک می‌کنند.',
    },
    links: [
      {
        url: 'https://www.government.nl/themes/government-and-democracy/objections-complaints-and-appeals/objecting-to-a-decision-made-by-a-public-authority',
        title: { en: 'Objecting to a decision', fa: 'اعتراض به تصمیم دولت (به انگلیسی)' },
      },
    ],
    see: { href: '/letters', title: { en: 'I got a Dutch letter', fa: 'یک نامه برایم آمده' } },
    also: 'letter post deadline bezwaar objection brief dagtekening نامه مهلت اعتراض',
  },
  {
    id: 'permit-in-time',
    group: 'first-months',
    title: { en: 'Do not let your permit run out', fa: 'نگذارید کارت اقامتتان تمام شود' },
    text: {
      en: 'A gap makes you wait longer for permanent residence or a Dutch passport.',
      fa: 'اگر فاصله بیفتد، اقامت دائم یا پاسپورت هلندی دیرتر به شما می‌رسد.',
    },
    more: {
      en: 'A new job or a break-up can affect your permit too.',
      fa: 'عوض شدن کار یا جدایی هم می‌تواند روی اقامت اثر بگذارد.',
    },
    todo: {
      en: 'Ask for an extension while it is valid, from 3 months before the end. Report changes to the IND within 4 weeks.',
      fa: 'تا کارت معتبر است درخواست تمدید بدهید؛ از ۳ ماه قبل از پایان می‌شود. تغییرها را تا ۴ هفته به IND خبر بدهید.',
    },
    who: {
      en: 'For temporary permits. Some, such as the orientation year, cannot be extended.',
      fa: 'برای اقامت موقت. بعضی اقامت‌ها، مثل سال جستجوی کار (orientation year)، تمدید نمی‌شوند.',
    },
    links: [
      {
        url: 'https://ind.nl/en/replace-extend-renew-and-change/extend-and-renew/regular-temporary-residence-permit-extension',
        title: { en: 'IND: extending', fa: 'IND: تمدید (به انگلیسی)' },
      },
      {
        url: 'https://ind.nl/en/report-changes-in-situation',
        title: { en: 'IND: reporting a change', fa: 'IND: خبر دادن تغییر (به انگلیسی)' },
      },
    ],
    see: { href: '/how#extend-permit', title: { en: 'How to extend it', fa: 'روش تمدید' } },
    also: 'extend renew expire residence permit ind تمدید اقامت ویزا منقضی',
  },
  {
    id: 'benefits-change',
    group: 'first-months',
    title: { en: 'You get benefits? Report every change', fa: 'کمک‌هزینه می‌گیرید؟ هر تغییر را خبر بدهید' },
    text: {
      en: 'If you got too much, you have to pay it back.',
      fa: 'اگر زیادی گرفته باشید، باید پس بدهید.',
    },
    more: {
      en: 'Benefits (toeslagen) depend on your income and household.',
      fa: 'کمک‌هزینه‌ها (toeslagen) به درآمد و اعضای خانهٔ شما بستگی دارند.',
    },
    todo: {
      en: 'Report it within 4 weeks: another income, another rent, or someone moving in.',
      fa: 'تا ۴ هفته خبر بدهید: درآمد تازه، اجارهٔ تازه یا آمدن یک نفر به خانه.',
    },
    links: [
      {
        url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/individuals/benefits/how_do_benefits_work/i_want_to_submit_a_change/i_want_to_submit_a_change',
        title: { en: 'Reporting a change', fa: 'خبر دادن تغییر (به انگلیسی)' },
      },
    ],
    see: { href: '/how#benefits', title: { en: 'How to get benefits', fa: 'روش گرفتن کمک‌هزینه' } },
    also: 'toeslag huurtoeslag zorgtoeslag allowance pay back یارانه کمک هزینه پس دادن',
  },
  {
    id: 'free-legal-help',
    group: 'first-months',
    title: { en: 'Ask for help early. It can be free', fa: 'زود کمک بگیرید. ممکن است رایگان باشد' },
    text: {
      en: 'A problem with work, rent or a bill is harder to solve after the last day.',
      fa: 'مشکل کار، اجاره یا قبض وقتی مهلتش بگذرد سخت‌تر حل می‌شود.',
    },
    todo: {
      en: 'With a low income you can call the Juridisch Loket for free legal advice: 0800-8020.',
      fa: 'اگر درآمدتان کم است، برای مشاورهٔ حقوقی رایگان به Juridisch Loket زنگ بزنید: \u20660800-8020\u2069.',
    },
    links: [
      {
        url: 'https://www.juridischloket.nl/en/how-we-work/',
        title: { en: 'How they help', fa: 'چطور کمک می‌کنند (به انگلیسی)' },
      },
    ],
    see: { href: '/help', title: { en: 'Free help near you', fa: 'کمک رایگان نزدیک شما' } },
    also: 'lawyer legal aid advice juridisch loket وکیل مشاوره حقوقی کمک رایگان',
  },
]
