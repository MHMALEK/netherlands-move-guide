/**
 * Permanent residence and Dutch nationality. A plan of its own, because it counts from years of legal stay and not
 * from the day someone arrived. General information only: IND decides, so no dates are calculated here.
 * All text is `{ en, fa }`. What is law and what is only a plan of the government never stand in the same list.
 * About Iranian nationality the page says only what government.nl says, and nothing about Iranian law.
 * Check again: the fees each 1 January (those of 2027 come from the Staatscourant), and STAY_PROPOSALS. The 10 years were
 * voted down by the House on 8 December 2026; some websites say they passed. Income amounts are only linked.
 */
import { stepIn } from './paths.js'

export const STAY_STORAGE_KEY = 'hometo.checklist.v1.stay'

export const STAY_CHECKED = '2026-12-31'
const CHECKED = STAY_CHECKED

const PERMANENT = 'https://ind.nl/en/replace-extend-renew-and-change/permanent-residency/permanent-residence-permit'
const EU_LONG_TERM = 'https://ind.nl/en/residence-permits/long-term-eu-residency/apply-for-a-residence-permit-for-long-term-eu-residents'
const NATURALISATION = 'https://ind.nl/en/dutch-citizenship/becoming-a-dutch-national-through-naturalisation'
const PURPOSES = 'https://ind.nl/en/temporary-and-non-temporary-purposes-of-residence'

/** The two goals next to each other. */
export const STAY_CHOICES = [
  {
    id: 'permanent',
    title: { en: 'Permanent residence', fa: 'اقامت دائم' },
    points: [
      { en: 'Usually possible after 5 years in a row', fa: 'معمولاً بعد از ۵ سال پیاپی' },
      { en: 'You keep your own nationality', fa: 'تابعیت خودتان را نگه می‌دارید' },
      { en: 'No end date, and you may do any work', fa: 'تاریخ پایان ندارد و هر کاری مجاز است' },
      { en: '€263 for an adult, from 1 January 2027', fa: '۲۶۳ یورو برای بزرگسال، از ۱ ژانویهٔ ۲۰۲۷' },
    ],
  },
  {
    id: 'dutch',
    title: { en: 'Dutch nationality', fa: 'تابعیت هلند' },
    points: [
      { en: 'Usually after 5 years, sometimes 3', fa: 'معمولاً بعد از ۵ سال، گاهی ۳ سال' },
      { en: 'You may have to give up your nationality. There are exceptions', fa: 'شاید باید از تابعیت فعلی بگذرید. استثنا هم دارد' },
      { en: 'A Dutch passport, and a vote in national elections', fa: 'پاسپورت هلندی و حق رأی در انتخابات سراسری' },
      { en: '€1,180 for one adult, from 1 January 2027', fa: '۱۱۸۰ یورو برای یک بزرگسال، از ۱ ژانویهٔ ۲۰۲۷' },
    ],
  },
]

/** What is different per reason for being here. Read, not ticked. */
export const STAY_SITUATIONS = [
  {
    id: 'work',
    title: { en: 'You came for work', fa: 'برای کار آمده‌اید' },
    text: {
      en: 'Paid work, highly skilled migrant, EU Blue Card, researcher and self-employed are “non-temporary” purposes. You can use both routes. For Blue Card holders some rules on time abroad are softer.',
      fa: 'کار با حقوق، نیروی متخصص، بلوکارت اروپا، پژوهشگر و کار آزاد هدف «غیرموقت» حساب می‌شوند. هر دو راه برایتان باز است. برای دارندگان بلوکارت بعضی قانون‌های مربوط به زمان خارج از هلند آسان‌تر است.',
    },
    link: { url: PURPOSES, title: { en: 'IND: temporary and non-temporary', fa: 'صفحهٔ IND: هدف موقت و غیرموقت' } },
  },
  {
    id: 'study',
    title: { en: 'You came to study, or have an orientation year', fa: 'برای تحصیل آمده‌اید یا سال جستجوی کار دارید' },
    text: {
      en: 'These are “temporary” purposes. You first need a permit with a non-temporary purpose, for example for work. For EU long-term residence, years of study count for half.',
      fa: 'این‌ها هدف «موقت» هستند. اول به اقامتی با هدف غیرموقت نیاز دارید، مثلاً برای کار. برای اقامت بلندمدت اتحادیهٔ اروپا، سال‌های تحصیل نصف حساب می‌شوند.',
    },
    link: { url: EU_LONG_TERM, title: { en: 'IND: EU long-term resident', fa: 'صفحهٔ IND: اقامت بلندمدت اتحادیهٔ اروپا' } },
  },
  {
    id: 'partner',
    title: { en: 'Your partner is Dutch', fa: 'همسر یا شریک زندگی شما هلندی است' },
    text: {
      en: 'You can often ask for Dutch nationality after 3 years of living together with the same Dutch partner, instead of 5. For permanent residence it stays 5 years.',
      fa: 'اغلب می‌توانید به‌جای ۵ سال، بعد از ۳ سال زندگی مشترک با همان شریک هلندی درخواست تابعیت بدهید. برای اقامت دائم همان ۵ سال است.',
    },
    link: {
      url: 'https://ind.nl/en/exceptions-to-the-5-year-term-for-naturalisation-in-the-netherlands',
      title: { en: 'IND: exceptions to the 5 years', fa: 'صفحهٔ IND: استثناهای ۵ سال' },
    },
  },
  {
    id: 'asylum',
    title: { en: 'You have an asylum permit', fa: 'اقامت پناهندگی دارید' },
    text: {
      en: 'Since 12 June 2026 you can no longer ask for the permanent asylum permit. If you already have it, you keep it. After 5 years you can apply for EU long-term residence. An asylum permit now counts as temporary, so for Dutch nationality you usually need that step first. Ask your lawyer or VluchtelingenWerk what counts for you.',
      fa: 'از ۱۲ ژوئن ۲۰۲۶ دیگر نمی‌شود برای اقامت دائم پناهندگی درخواست داد. اگر از قبل آن را دارید، برایتان می‌ماند. بعد از ۵ سال می‌توانید برای اقامت بلندمدت اتحادیهٔ اروپا درخواست بدهید. اقامت پناهندگی حالا موقت حساب می‌شود، پس برای تابعیت هلند معمولاً اول به همان قدم نیاز دارید. از وکیل یا VluchtelingenWerk بپرسید برای شما کدام قانون است.',
    },
    link: {
      url: 'https://ind.nl/en/residence-permits/asylum/permanent-asylum-residency',
      title: { en: 'IND: permanent asylum residence', fa: 'صفحهٔ IND: اقامت دائم پناهندگی' },
    },
  },
  {
    id: 'eu',
    title: { en: 'You are a citizen of an EU country', fa: 'شهروند یکی از کشورهای اتحادیهٔ اروپا هستید' },
    text: {
      en: 'After 5 years of living here you can ask IND for a document that shows your permanent right to stay. Family members have a page there too.',
      fa: 'بعد از ۵ سال زندگی در هلند می‌توانید از IND مدرکی بگیرید که حق اقامت دائم شما را نشان می‌دهد. اعضای خانواده هم در همان صفحه راهنما دارند.',
    },
    link: {
      url: 'https://ind.nl/en/residence-permits/eu-eea-or-swiss-citizens/permanent-residency-for-union-citizens-and-their-family',
      title: { en: 'IND: permanent residence for EU citizens', fa: 'صفحهٔ IND: اقامت دائم شهروندان اتحادیه' },
    },
  },
]

/** Not law on STAY_CHECKED. Nobody has to act on these. */
export const STAY_PROPOSALS = [
  {
    id: 'language',
    title: { en: 'Dutch at level B1 instead of A2', fa: 'زبان هلندی در سطح B1 به‌جای A2' },
    text: {
      en: 'For Dutch nationality only. The minister wrote in November 2026 that the work has started. There is no start date.',
      fa: 'فقط برای تابعیت هلند. وزیر در نوامبر ۲۰۲۶ نوشت که کار روی آن شروع شده است. تاریخ شروع ندارد.',
    },
    link: {
      url: 'https://zoek.officielebekendmakingen.nl/ah-tk-20262027-542.html',
      title: { en: 'The minister’s answer (Dutch)', fa: 'پاسخ وزیر (به هلندی)' },
    },
  },
  {
    id: 'six-years',
    title: { en: 'Dutch nationality after 6 years with temporary permits', fa: 'تابعیت هلند بعد از ۶ سال با اقامت موقت' },
    text: {
      en: 'For people who have had two temporary permits in a row. The government says it will work on this law in 2027.',
      fa: 'برای کسانی که دو اقامت موقت پشت سر هم داشته‌اند. دولت می‌گوید در سال ۲۰۲۷ روی این قانون کار می‌کند.',
    },
    link: {
      url: 'https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XX',
      title: { en: 'Budget for 2027 (Dutch)', fa: 'بودجهٔ ۲۰۲۷ (به هلندی)' },
    },
  },
  {
    id: 'ten-years',
    title: { en: 'Waiting 10 years instead of 5', fa: '۱۰ سال انتظار به‌جای ۵ سال' },
    text: {
      en: 'The previous government announced this in 2025. That bill is still being prepared. On 8 December 2026 the House of Representatives voted against another proposal for 10 years. The rule is still 5 years.',
      fa: 'دولت قبلی در ۲۰۲۵ این را اعلام کرد. آن لایحه هنوز در مرحلهٔ آماده‌سازی است. در ۸ دسامبر ۲۰۲۶ مجلس نمایندگان به پیشنهاد دیگری برای ۱۰ سال رأی منفی داد. قانون هنوز ۵ سال است.',
    },
    link: {
      url: 'https://wetgevingskalender.overheid.nl/Regeling/WGK027351',
      title: { en: 'Where the bill stands (Dutch)', fa: 'وضعیت لایحه (به هلندی)' },
    },
  },
]

export const STAY_STAGES = [
  {
    id: 'count',
    title: { en: 'Keep your years counting', fa: 'سال‌هایتان را حفظ کنید' },
    note: { en: 'from your first day', fa: 'از روز اول' },
    steps: [
      {
        id: 'stay-extend',
        title: { en: 'Extend your permit on time, every time', fa: 'هر بار اقامت را به‌موقع تمدید کنید' },
        summary: {
          en: 'Both routes ask for years in a row. A gap can make the count start again.',
          fa: 'هر دو راه سال‌های پیاپی می‌خواهند. با یک فاصله ممکن است شمارش از اول شروع شود.',
        },
        rule: { en: 'Before the end date on your card', fa: 'قبل از تاریخ پایان روی کارت' },
        howTo: {
          en: 'You can apply from 3 months before the end date. Does your employer or school apply for you? Ask them in time.\n\nKeep every permit and every letter from IND.',
          fa: 'از ۳ ماه قبل از تاریخ پایان می‌توانید درخواست بدهید. کارفرما یا دانشگاه برای شما درخواست می‌دهد؟ به‌موقع از آن‌ها بپرسید.\n\nهمهٔ کارت‌ها و نامه‌های IND را نگه دارید.',
        },
        officialLink: {
          url: 'https://ind.nl/en/replace-extend-renew-and-change/extend-and-renew/regular-temporary-residence-permit-extension',
          title: { en: 'IND: extend a temporary permit', fa: 'صفحهٔ IND: تمدید اقامت موقت' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-purpose',
        title: { en: 'See whether your permit is “temporary”', fa: 'ببینید اقامت شما «موقت» حساب می‌شود یا نه' },
        summary: {
          en: 'What counts is the purpose of your stay, not the end date on the card.',
          fa: 'هدف اقامت شما مهم است، نه تاریخ پایان روی کارت.',
        },
        howTo: {
          en: 'Look up the purpose on your card in IND’s list. Work and living with a Dutch partner are non-temporary. Study, an orientation year and au pair are temporary.\n\nYou need a non-temporary purpose on the day you apply, for both routes. Is yours temporary? Find out in time which other permit fits you.',
          fa: 'هدفی را که روی کارت نوشته شده در فهرست IND ببینید. کار و زندگی با شریک هلندی غیرموقت است. تحصیل، سال جستجوی کار و او‌پر (au pair) موقت است.\n\nروز درخواست باید هدف غیرموقت داشته باشید، برای هر دو راه. مال شما موقت است؟ به‌موقع ببینید کدام اقامت دیگر مناسب شماست.',
        },
        officialLink: { url: PURPOSES, title: { en: 'IND: the list of purposes', fa: 'صفحهٔ IND: فهرست هدف‌ها' } },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-live-here',
        title: { en: 'Keep living here, and stay registered', fa: 'در هلند زندگی کنید و ثبت‌نامتان را نگه دارید' },
        summary: {
          en: 'Your main home must be in the Netherlands all those years. Long trips can cost you.',
          fa: 'در همهٔ این سال‌ها خانهٔ اصلی شما باید در هلند باشد. سفرهای طولانی می‌تواند مشکل بسازد.',
        },
        howTo: {
          en: 'Stay registered at your gemeente. For the EU long-term permit: not more than 6 months in a row outside the Netherlands, and not more than 10 months in total in the 5 years.\n\nKeep a list of your trips. Do you have to go away for long? Ask IND first.',
          fa: 'ثبت‌نام در شهرداری را نگه دارید. برای اقامت بلندمدت اتحادیهٔ اروپا: نه بیشتر از ۶ ماه پیاپی خارج از هلند، و نه بیشتر از ۱۰ ماه در مجموع در آن ۵ سال.\n\nفهرست سفرهایتان را نگه دارید. باید مدت زیادی بروید؟ اول از IND بپرسید.',
        },
        officialLink: { url: EU_LONG_TERM, title: { en: 'IND: EU long-term resident', fa: 'صفحهٔ IND: اقامت بلندمدت اتحادیهٔ اروپا' } },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-dutch',
        title: { en: 'Start learning Dutch early', fa: 'یاد گرفتن هلندی را زود شروع کنید' },
        summary: {
          en: 'You need the civic integration exam at level A2 for both routes, unless you are exempt.',
          fa: 'برای هر دو راه امتحان ادغام (inburgering) در سطح A2 لازم است، مگر اینکه معاف باشید.',
        },
        howTo: {
          en: 'This is also for people who never had to do civic integration, such as many highly skilled migrants.',
          fa: 'این برای کسانی هم هست که هیچ‌وقت مجبور به دورهٔ ادغام نبوده‌اند، مثل خیلی از نیروهای متخصص.',
        },
        officialLink: {
          url: 'https://ind.nl/en/dutch-citizenship/civic-integration-for-naturalisation',
          title: { en: 'IND: civic integration for naturalisation', fa: 'صفحهٔ IND: ادغام برای تابعیت' },
        },
        see: { href: '/dutch', title: { en: 'Plan: Dutch, up to the exam', fa: 'برنامه: هلندی، تا امتحان' } },
        checkedOn: CHECKED,
      },
    ],
  },
  {
    id: 'prepare',
    title: { en: 'Get ready', fa: 'آماده شوید' },
    note: { en: 'about a year before. This is our suggestion, not a rule', fa: 'حدود یک سال قبل. این پیشنهاد ماست، نه قانون' },
    steps: [
      {
        id: 'stay-exam',
        title: { en: 'Pass the exam, or prove that you are exempt', fa: 'امتحان را قبول شوید یا معافیت را ثابت کنید' },
        summary: {
          en: 'You need the diploma or the proof before you apply.',
          fa: 'قبل از درخواست باید دیپلم یا مدرک معافیت را داشته باشید.',
        },
        howTo: {
          en: 'Some diplomas, 8 years here at school age, or a medical reason can exempt you. The Z-route counts for permanent residence, but by itself not for Dutch nationality.\n\nFor permanent residence the exemptions are on another page: https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/civic-integration-for-more-secure-residence-permit',
          fa: 'بعضی مدرک‌ها، ۸ سال زندگی اینجا در سن مدرسه یا دلیل پزشکی می‌تواند شما را معاف کند. مسیر Z-route برای اقامت دائم قبول است، ولی به‌تنهایی برای تابعیت نه.\n\nمعافیت‌های اقامت دائم در صفحهٔ دیگری است: https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/civic-integration-for-more-secure-residence-permit',
        },
        officialLink: {
          url: 'https://ind.nl/en/dutch-citizenship/civic-integration-for-naturalisation',
          title: { en: 'IND: exam and exemptions', fa: 'صفحهٔ IND: امتحان و معافیت‌ها' },
        },
        see: { href: '/articles/integration-exam', title: { en: 'The parts, the cost and the results', fa: 'بخش‌ها، هزینه و نتیجه' } },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-income',
        title: { en: 'Check your income for permanent residence', fa: 'درآمدتان را برای اقامت دائم بررسی کنید' },
        summary: {
          en: 'It must be enough and secure for longer. The amounts change on 1 January and 1 July.',
          fa: 'باید کافی باشد و برای مدت بیشتری ادامه داشته باشد. مبلغ‌ها ۱ ژانویه و ۱ ژوئیه عوض می‌شوند.',
        },
        howTo: {
          en: 'Easiest with a contract that runs for at least 12 more months. IND’s page says what counts for a shorter contract, self-employed work and a partner’s income.\n\nToday’s amounts: https://ind.nl/en/required-amounts-income-requirements',
          fa: 'ساده‌ترین حالت قراردادی است که هنوز دست‌کم ۱۲ ماه ادامه دارد. شرط‌های قرارداد کوتاه‌تر، کار آزاد و درآمد همسر در صفحهٔ IND هست.\n\nمبلغ‌های امروز: https://ind.nl/en/required-amounts-income-requirements',
        },
        officialLink: {
          url: 'https://ind.nl/en/independent-sustainable-and-sufficient-income',
          title: { en: 'IND: the income rules', fa: 'صفحهٔ IND: قانون‌های درآمد' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-papers',
        title: { en: 'Collect your papers for Dutch nationality', fa: 'مدارک تابعیت را جمع کنید' },
        summary: {
          en: 'A valid passport and your birth certificate. Papers from abroad take the most time.',
          fa: 'پاسپورت معتبر و سند تولد. مدارک خارج از کشور بیشتر از همه وقت می‌گیرند.',
        },
        howTo: {
          en: 'Ask your gemeente what it already has. You usually do not have to show a birth certificate again if it is in their register.\n\nIf it is not, see how to legalise and translate it for your country: https://www.netherlandsworldwide.nl/legalisation/foreign-documents',
          fa: 'از شهرداری بپرسید چه مدارکی را از قبل دارد. اگر سند تولد شما در سیستم آن‌ها باشد، معمولاً لازم نیست دوباره نشان بدهید.\n\nاگر نیست، روش تأیید (legalisation) و ترجمه برای کشور خودتان را ببینید: https://www.netherlandsworldwide.nl/legalisation/foreign-documents',
        },
        officialLink: { url: NATURALISATION, title: { en: 'IND: naturalisation', fa: 'صفحهٔ IND: گرفتن تابعیت' } },
        checkedOn: CHECKED,
      },
    ],
  },
  {
    id: 'permanent',
    title: { en: 'Permanent residence', fa: 'اقامت دائم' },
    note: { en: 'after 5 years. You can skip this and go for Dutch nationality', fa: 'بعد از ۵ سال. می‌توانید از این بگذرید و سراغ تابعیت بروید' },
    steps: [
      {
        id: 'stay-permanent-check',
        title: { en: 'Check the conditions', fa: 'شرط‌ها را بررسی کنید' },
        summary: {
          en: 'There are two kinds: the EU long-term permit and the Dutch permanent permit. One application covers both.',
          fa: 'دو نوع هست: اقامت بلندمدت اتحادیهٔ اروپا و اقامت دائم هلند. یک درخواست برای هر دو کافی است.',
        },
        howTo: {
          en: 'IND looks first at the EU permit, then at the Dutch permanent permit, and then at extending the one you have. So you do not have to choose.\n\nThe EU permit is stricter about time abroad and years with a temporary purpose. Its conditions: https://ind.nl/en/residence-permits/long-term-eu-residency/apply-for-a-residence-permit-for-long-term-eu-residents',
          fa: 'IND اول اقامت اتحادیه را بررسی می‌کند، بعد اقامت دائم هلند و بعد تمدید اقامت فعلی شما را. پس لازم نیست انتخاب کنید.\n\nاقامت اتحادیه دربارهٔ زمان خارج از هلند و سال‌های با هدف موقت سخت‌گیرتر است. شرط‌هایش: https://ind.nl/en/residence-permits/long-term-eu-residency/apply-for-a-residence-permit-for-long-term-eu-residents',
        },
        officialLink: { url: PERMANENT, title: { en: 'IND: permanent residence permit', fa: 'صفحهٔ IND: اقامت دائم' } },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-permanent-apply',
        title: { en: 'Apply to IND while your permit is valid', fa: 'تا اقامت معتبر است از IND درخواست کنید' },
        summary: {
          en: 'Online with DigiD. IND decides within 6 months.',
          fa: 'اینترنتی با DigiD. IND تا ۶ ماه تصمیم می‌گیرد.',
        },
        rule: { en: 'Before your current permit ends', fa: 'قبل از پایان اقامت فعلی' },
        howTo: {
          en: 'From 3 months before your permit ends. Already more than 5 years here? Then you choose the moment.\n\nYou do not get the money back if IND says no. Today’s fees: https://ind.nl/en/fees-costs-of-an-application\n\nAfter a yes, only the card is renewed, every 5 years.',
          fa: 'از ۳ ماه قبل از پایان اقامت. همین حالا بیشتر از ۵ سال دارید؟ پس زمانش را خودتان انتخاب می‌کنید.\n\nاگر جواب منفی باشد پول برنمی‌گردد. هزینه‌های امروز: https://ind.nl/en/fees-costs-of-an-application\n\nبعد از جواب مثبت فقط خود کارت هر ۵ سال عوض می‌شود.',
        },
        officialLink: { url: PERMANENT, title: { en: 'IND: apply for permanent residence', fa: 'صفحهٔ IND: درخواست اقامت دائم' } },
        checkedOn: CHECKED,
      },
    ],
  },
  {
    id: 'dutch',
    title: { en: 'Dutch nationality and passport', fa: 'تابعیت و پاسپورت هلندی' },
    note: { en: 'after 5 years, sometimes sooner', fa: 'بعد از ۵ سال، گاهی زودتر' },
    steps: [
      {
        id: 'stay-dutch-when',
        title: { en: 'See when and how you can become Dutch', fa: 'ببینید کی و از چه راهی می‌توانید هلندی شوید' },
        summary: {
          en: 'Most people use naturalisation after 5 years. Some can do it sooner, or in a simpler way.',
          fa: 'بیشتر مردم بعد از ۵ سال از راه naturalisatie می‌روند. بعضی‌ها زودتر یا از راه ساده‌تر می‌توانند.',
        },
        howTo: {
          en: 'You do not need permanent residence first, but your purpose of stay must be non-temporary.\n\nSooner, for example after 3 years with a Dutch partner: https://ind.nl/en/exceptions-to-the-5-year-term-for-naturalisation-in-the-netherlands\n\nSimpler and cheaper, for example if you were born here or have lived here since you were 4. This is the option procedure (optie): https://ind.nl/en/dutch-citizenship/becoming-a-dutch-national-through-option',
          fa: 'لازم نیست اول اقامت دائم بگیرید، ولی هدف اقامت شما باید غیرموقت باشد.\n\nزودتر، مثلاً بعد از ۳ سال با شریک هلندی: https://ind.nl/en/exceptions-to-the-5-year-term-for-naturalisation-in-the-netherlands\n\nساده‌تر و ارزان‌تر، مثلاً اگر اینجا به دنیا آمده‌اید یا از ۴ سالگی اینجا بوده‌اید. اسم این راه optie است: https://ind.nl/en/dutch-citizenship/becoming-a-dutch-national-through-option',
        },
        officialLink: { url: NATURALISATION, title: { en: 'IND: all conditions', fa: 'صفحهٔ IND: همهٔ شرط‌ها' } },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-nationality',
        title: { en: 'Find out what happens to your nationality now', fa: 'ببینید تابعیت فعلی شما چه می‌شود' },
        summary: {
          en: 'The rule is that you give it up. There are many exceptions, so look before you apply.',
          fa: 'قانون این است که از آن بگذرید. استثنا زیاد است، پس قبل از درخواست نگاه کنید.',
        },
        howTo: {
          en: 'You can keep it, for example, if your husband, wife or registered partner is Dutch, or if your country does not let people give it up. Look up your country in IND’s list.\n\nIran: the Dutch government writes that Iranian citizens cannot give up their citizenship, because it is not legally possible: https://www.government.nl/themes/migration-and-travel/dutch-citizenship/dual-citizenship\n\nWould it cost you a lot, such as an inheritance? You can ask for an exception, but only when you apply.',
          fa: 'مثلاً اگر همسر یا شریک ثبت‌شدهٔ شما هلندی است، یا کشور شما اجازهٔ ترک تابعیت نمی‌دهد، می‌توانید آن را نگه دارید. کشور خودتان را در فهرست IND ببینید.\n\nایران: دولت هلند می‌نویسد که شهروندان ایران نمی‌توانند از تابعیت خود بگذرند، چون از نظر قانونی ممکن نیست: https://www.government.nl/themes/migration-and-travel/dutch-citizenship/dual-citizenship\n\nبرایتان خیلی گران تمام می‌شود، مثلاً ارث را از دست می‌دهید؟ می‌توانید استثنا بخواهید، ولی فقط موقع درخواست.',
        },
        officialLink: {
          url: 'https://ind.nl/en/renouncing-your-nationality',
          title: { en: 'IND: giving up your nationality', fa: 'صفحهٔ IND: ترک تابعیت و فهرست کشورها' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-naturalise',
        title: { en: 'Apply at your gemeente', fa: 'در شهرداری درخواست بدهید' },
        summary: {
          en: 'You make an appointment and pay there. The gemeente sends it to IND.',
          fa: 'وقت می‌گیرید و همان‌جا پرداخت می‌کنید. شهرداری آن را به IND می‌فرستد.',
        },
        whatToBring: {
          en: 'Your passport, your residence permit, your birth certificate if they do not have it, and your exam diploma or exemption. Ask your gemeente for its own list.',
          fa: 'پاسپورت، کارت اقامت، سند تولد اگر شهرداری آن را ندارد، و دیپلم امتحان یا مدرک معافیت. فهرست شهرداری خودتان را بپرسید.',
        },
        howTo: {
          en: 'A couple who apply together pay €1,506 from 1 January 2027, and a child who applies with you €174. Some people pay less. You do not get the money back after a no: https://ind.nl/en/fees-costs-of-an-application\n\nA fine of €900 or more, community service, a prison sentence or an open case can stop your application: https://ind.nl/en/public-order-policy-naturalisation-and-option',
          fa: 'از ۱ ژانویهٔ ۲۰۲۷ زوجی که با هم درخواست می‌دهند ۱۵۰۶ یورو می‌پردازند و بچه‌ای که با شما درخواست می‌دهد ۱۷۴ یورو. بعضی‌ها کمتر می‌پردازند. بعد از جواب منفی پول برنمی‌گردد: https://ind.nl/en/fees-costs-of-an-application\n\nجریمهٔ ۹۰۰ یورو یا بیشتر، خدمات اجباری (taakstraf)، حکم زندان یا پروندهٔ باز می‌تواند جلوی درخواست را بگیرد: https://ind.nl/en/public-order-policy-naturalisation-and-option',
        },
        officialLink: { url: NATURALISATION, title: { en: 'IND: how to apply', fa: 'صفحهٔ IND: روش درخواست' } },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-wait',
        title: { en: 'Keep your permit valid while you wait', fa: 'تا جواب بیاید اقامتتان را معتبر نگه دارید' },
        summary: {
          en: 'IND decides within 12 months, and can take longer. You must meet the conditions until the ceremony.',
          fa: 'IND تا ۱۲ ماه تصمیم می‌گیرد و ممکن است بیشتر طول بکشد. تا روز مراسم باید شرط‌ها را داشته باشید.',
        },
        howTo: {
          en: 'Does your permit end while you wait? Extend it as usual.',
          fa: 'اقامتتان در این مدت تمام می‌شود؟ مثل همیشه تمدیدش کنید.',
        },
        officialLink: { url: NATURALISATION, title: { en: 'IND: after you apply', fa: 'صفحهٔ IND: بعد از درخواست' } },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-ceremony',
        title: { en: 'Go to the ceremony, then ask for your passport', fa: 'به مراسم بروید، بعد پاسپورت بگیرید' },
        summary: {
          en: 'You are Dutch only after the ceremony, not when the letter comes.',
          fa: 'فقط بعد از مراسم هلندی می‌شوید، نه وقتی نامه می‌رسد.',
        },
        rule: { en: 'Within 1 year after the positive decision', fa: 'تا ۱ سال بعد از جواب مثبت' },
        howTo: {
          en: 'Your gemeente invites you. You make the declaration of solidarity there, in person.\n\nAfter that you make an appointment at the gemeente for a Dutch passport or ID card.',
          fa: 'شهرداری شما را دعوت می‌کند. آنجا حضوری «اعلام همبستگی» را می‌گویید.\n\nبعد از آن از شهرداری برای پاسپورت یا کارت شناسایی هلندی وقت می‌گیرید.',
        },
        officialLink: { url: NATURALISATION, title: { en: 'IND: the ceremony', fa: 'صفحهٔ IND: مراسم' } },
        checkedOn: CHECKED,
      },
    ],
  },
  {
    id: 'after',
    title: { en: 'After you become Dutch', fa: 'بعد از هلندی شدن' },
    note: { en: 'two things people forget', fa: 'دو چیزی که فراموش می‌شود' },
    steps: [
      {
        id: 'stay-renounce',
        title: { en: 'Give up your old nationality, if you must', fa: 'اگر لازم است، از تابعیت قبلی بگذرید' },
        summary: {
          en: 'Only if no exception applies to you. IND sends you a letter about it.',
          fa: 'فقط اگر هیچ استثنایی برای شما نیست. IND در این باره نامه می‌فرستد.',
        },
        rule: { en: 'Usually 3 months to send proof that you asked for it', fa: 'معمولاً ۳ ماه برای فرستادن مدرک درخواست' },
        howTo: {
          en: 'You ask the authorities of your old country, and send IND the proof.\n\nDo not leave the letter unanswered: IND can take your Dutch nationality away if you do nothing.',
          fa: 'از مقام‌های کشور قبلی درخواست می‌کنید و مدرک آن را برای IND می‌فرستید.\n\nنامه را بی‌جواب نگذارید: اگر کاری نکنید، IND می‌تواند تابعیت هلند را پس بگیرد.',
        },
        officialLink: {
          url: 'https://ind.nl/en/renouncing-your-nationality',
          title: { en: 'IND: giving up your nationality', fa: 'صفحهٔ IND: ترک تابعیت' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'stay-keep',
        title: { en: 'Do not lose your Dutch nationality abroad', fa: 'تابعیت هلند را در خارج از دست ندهید' },
        summary: {
          en: 'With two nationalities you can lose it after 13 years in a row outside the Kingdom and the EU.',
          fa: 'با دو تابعیت ممکن است بعد از ۱۳ سال پیاپی زندگی خارج از پادشاهی هلند و اتحادیهٔ اروپا آن را از دست بدهید.',
        },
        rule: { en: 'A new passport or ID card within 13 years', fa: 'پاسپورت یا کارت شناسایی تازه تا قبل از ۱۳ سال' },
        howTo: {
          en: 'A new Dutch passport, ID card or certificate of Dutch nationality starts the 13 years again.\n\nTaking another nationality yourself later usually ends the Dutch one. Look at the exceptions first.',
          fa: 'پاسپورت، کارت شناسایی یا گواهی تابعیت هلندی تازه، این ۱۳ سال را از اول شروع می‌کند.\n\nاگر بعداً خودتان تابعیت دیگری بگیرید، معمولاً تابعیت هلند تمام می‌شود. اول استثناها را ببینید.',
        },
        officialLink: {
          url: 'https://ind.nl/en/dutch-citizenship/losing-dutch-nationality',
          title: { en: 'IND: losing Dutch nationality', fa: 'صفحهٔ IND: از دست دادن تابعیت هلند' },
        },
        checkedOn: CHECKED,
      },
    ],
  },
]

export const STAY_STEPS = STAY_STAGES.flatMap((stage) => stage.steps)

export const stayStages = (language) =>
  STAY_STAGES.map((stage) => ({ ...stage, steps: stage.steps.map((step) => stepIn(step, language)) }))
