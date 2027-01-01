/**
 * The important moments after moving, the same for everyone whatever their reason for coming: from the first week to five years.
 * It is for reading. Ticking off and personal dates are in the plan (`/global`).
 *
 * `deadline` is the id of an official deadline in personalDeadlines.js: its words come from there, and its date once the arrival day is known.
 * `official` marks a time limit that an official page gives but that does not count from arrival. The other times are advice.
 * `who` says for whom it is, when that is not everyone. `link` is the official page and comes first; `see` is our page about it.
 * Keep `text` to a sentence or two: what the official page explains well is linked, not repeated.
 */

import { addMonths } from './personalDeadlines.js'

/** The day every official page below was last compared with this text. */
export const AFTER_MOVING_CHECKED = '2026-12-31'

export const AFTER_MOVING = [
  {
    id: 'weeks',
    title: { en: 'The first weeks', fa: 'هفته‌های اول' },
    items: [
      {
        id: 'register',
        deadline: 'municipality',
        title: { en: 'Register with your municipality', fa: 'در شهرداری (gemeente) ثبت‌نام کنید' },
        text: {
          en: 'You get your BSN here, the number that work, a bank and insurance ask for.',
          fa: 'شمارهٔ BSN را همین‌جا می‌گیرید. کار، بانک و بیمه این شماره را می‌خواهند.',
        },
        who: { en: 'If you stay longer than 4 months', fa: 'اگر بیشتر از ۴ ماه می‌مانید' },
        see: { href: '/topic/municipality', title: { en: 'How to register', fa: 'روش ثبت‌نام' } },
        link: {
          url: 'https://www.government.nl/faq/when-should-i-register-with-the-personal-records-database-as-a-resident',
          title: { en: 'Registering as a resident', fa: 'ثبت‌نام به عنوان ساکن (به انگلیسی)' },
        },
      },
      {
        id: 'digid-bank',
        when: { en: 'As soon as you have a BSN', fa: 'همین که BSN گرفتید' },
        title: { en: 'Apply for DigiD and open a bank account', fa: 'برای DigiD درخواست بدهید و حساب بانکی باز کنید' },
        text: {
          en: 'DigiD is your login for the government. The code comes by post to your registered address.',
          fa: 'با DigiD وارد سایت‌های دولتی می‌شوید. کد آن با پست به آدرس ثبت‌شدهٔ شما می‌آید.',
        },
        see: { href: '/topic/digid', title: { en: 'How to get DigiD', fa: 'روش گرفتن DigiD' } },
        link: {
          url: 'https://www.digid.nl/en/apply-and-activate/apply-digid',
          title: { en: 'Apply for DigiD', fa: 'درخواست DigiD (به انگلیسی)' },
        },
      },
      {
        id: 'doctor',
        when: { en: 'As soon as you have an address', fa: 'همین که آدرس داشتید' },
        title: { en: 'Register with a family doctor (huisarts)', fa: 'نزد پزشک خانواده (huisarts) ثبت‌نام کنید' },
        text: {
          en: 'Do it before you are ill, because some practices are full.',
          fa: 'قبل از اینکه مریض شوید این کار را بکنید، چون بعضی مطب‌ها پر هستند.',
        },
        see: { href: '/how#find-gp', title: { en: 'How to find a doctor', fa: 'روش پیدا کردن پزشک' } },
        link: {
          url: 'https://www.thuisarts.nl/dutch-healthcare/choosing-gp',
          title: { en: 'Choosing a GP', fa: 'انتخاب پزشک خانواده (به انگلیسی)' },
        },
      },
      {
        id: 'school',
        when: { en: 'As soon as you have an address', fa: 'همین که آدرس داشتید' },
        title: { en: 'Find a school for your children', fa: 'برای بچه‌ها مدرسه پیدا کنید' },
        text: {
          en: 'Children from 5 to 16 have to go to school. They may start at 4.',
          fa: 'بچه‌های ۵ تا ۱۶ ساله باید به مدرسه بروند. از ۴ سالگی هم می‌توانند شروع کنند.',
        },
        who: { en: 'If you have children', fa: 'اگر بچه دارید' },
        see: { href: '/how#school', title: { en: 'How to find a school', fa: 'روش پیدا کردن مدرسه' } },
        link: {
          url: 'https://www.government.nl/themes/education/primary-education/registering-a-child-with-a-primary-school',
          title: { en: 'Registering with a primary school', fa: 'ثبت‌نام در دبستان (به انگلیسی)' },
        },
      },
    ],
  },
  {
    id: 'months',
    title: { en: 'The first months', fa: 'ماه‌های اول' },
    items: [
      {
        id: 'tb-test',
        official: true,
        when: { en: 'Within 3 months of collecting your residence card', fa: 'تا ۳ ماه بعد از گرفتن کارت اقامت' },
        title: { en: 'Have the TB test', fa: 'آزمایش سل (tbc-test) بدهید' },
        text: {
          en: 'You make the appointment yourself, with the public health service (GGD).',
          fa: 'خودتان باید از مرکز بهداشت (GGD) وقت بگیرید.',
        },
        who: { en: 'Only if your permit application said you need it', fa: 'فقط اگر در درخواست اقامت شما نوشته شده که لازم است' },
        link: {
          url: 'https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/living-in-the-netherlands',
          title: { en: 'IND: living in the Netherlands', fa: 'IND: زندگی در هلند (به انگلیسی)' },
        },
      },
      {
        id: 'insurance',
        deadline: 'health-insurance',
        title: { en: 'Take out Dutch health insurance', fa: 'بیمهٔ درمانی هلندی بگیرید' },
        text: {
          en: 'Do not wait for the last day.',
          fa: 'تا روز آخر صبر نکنید.',
        },
        who: {
          en: 'If you live or work here. For students and people with an employer abroad it can be different.',
          fa: 'اگر اینجا زندگی یا کار می‌کنید. برای دانشجوها و کسانی که کارفرمایشان خارج از هلند است شاید فرق کند.',
        },
        see: { href: '/topic/health-insurance', title: { en: 'How to get insured', fa: 'روش گرفتن بیمه' } },
        link: {
          url: 'https://www.government.nl/documents/question-and-answer/health-insurance/when-do-i-need-to-take-out-health-insurance-if-i-come-to-live-in-the-netherlands',
          title: { en: 'When to take out health insurance', fa: 'چه وقت بیمهٔ درمانی بگیریم (به انگلیسی)' },
        },
      },
      {
        id: 'licence',
        deadline: 'driving-licence',
        title: { en: 'Switch to a Dutch driving licence', fa: 'گواهینامهٔ هلندی بگیرید' },
        text: {
          en: 'After that you may not drive on your foreign licence, so start early.',
          fa: 'بعد از آن با گواهینامهٔ خارجی اجازهٔ رانندگی ندارید، پس زود شروع کنید.',
        },
        who: { en: 'If your licence is from outside the EU and EFTA', fa: 'اگر گواهینامهٔ شما از خارج از اتحادیهٔ اروپا و EFTA است' },
        see: { href: '/how#driving-licence', title: { en: 'Exchange or take the tests', fa: 'تبدیل یا امتحان' } },
        link: {
          url: 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/driving-with-a-foreign-driving-licence',
          title: { en: 'RDW: driving with a foreign licence', fa: 'RDW: رانندگی با گواهینامهٔ خارجی (به انگلیسی)' },
        },
      },
      {
        id: 'household',
        deadline: 'household-goods',
        title: { en: 'Bring your household goods without import duty', fa: 'وسایل خانه را بدون عوارض گمرکی بیاورید' },
        text: {
          en: 'Read the conditions before you ship anything.',
          fa: 'قبل از فرستادن وسایل شرط‌های گمرک را بخوانید.',
        },
        who: { en: 'If you moved from outside the EU', fa: 'اگر از خارج از اتحادیهٔ اروپا آمده‌اید' },
        see: { href: '/topic/belongings', title: { en: 'Moving your belongings', fa: 'آوردن وسایل' } },
        link: {
          url: 'https://www.douane.nl/en/themes/moving-personal-things-to-and-from-the-netherlands/moving-things-from-a-non-eu-country/moving-to-the-netherlands/',
          title: { en: 'Customs: moving to the Netherlands', fa: 'گمرک: مهاجرت به هلند (به انگلیسی)' },
        },
      },
    ],
  },
  {
    id: 'yearly',
    title: { en: 'Every year', fa: 'هر سال' },
    items: [
      {
        id: 'tax',
        official: true,
        when: { en: 'Spring, before 1 May', fa: 'بهار، قبل از ۱ مه' },
        title: { en: 'File your tax return', fa: 'اظهارنامهٔ مالیاتی بدهید' },
        text: {
          en: 'The year in which you moved has its own form (M form) with later dates. If you get a letter, follow the date in it.',
          fa: 'سالی که به هلند آمده‌اید فرم خودش (M-biljet) را دارد و تاریخش دیرتر است. اگر نامه گرفتید، تاریخ نامه درست است.',
        },
        who: {
          en: 'If you get a letter about it. Without one you can still file, and may get money back.',
          fa: 'اگر نامه‌اش برایتان آمد. بدون نامه هم می‌توانید اظهارنامه بدهید و شاید پولی پس بگیرید.',
        },
        see: { href: '/how#tax-return', title: { en: 'How to file it', fa: 'روش پر کردن' } },
        link: {
          url: 'https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/partly-living-outside-the-netherlands-m-tax-return',
          title: { en: 'The year you moved here', fa: 'سالی که آمده‌اید (به انگلیسی)' },
        },
      },
      {
        id: 'insurance-change',
        official: true,
        when: { en: 'November and December', fa: 'نوامبر و دسامبر' },
        title: { en: 'Check your health insurance', fa: 'بیمهٔ درمانی را بررسی کنید' },
        text: {
          en: 'To change to another insurer, take out the new policy by 31 December.',
          fa: 'اگر می‌خواهید بیمه را عوض کنید، تا ۳۱ دسامبر بیمهٔ تازه را بگیرید.',
        },
        link: {
          url: 'https://www.government.nl/documents/question-and-answer/health-insurance/when-and-how-can-i-change-my-health-insurance',
          title: { en: 'Changing your health insurance', fa: 'عوض کردن بیمهٔ درمانی (به انگلیسی)' },
        },
      },
      {
        id: 'benefits',
        official: true,
        when: { en: 'Until 31 December of the next year', fa: 'تا ۳۱ دسامبر سال بعد' },
        title: { en: 'Apply for benefits you have a right to', fa: 'کمک‌هزینه‌هایی را که حق شماست بگیرید' },
        text: {
          en: 'For health insurance, rent and children. Report changes in income or home, or you may have to pay money back.',
          fa: 'برای بیمهٔ درمانی، اجاره و بچه. تغییر درآمد یا خانه را خبر بدهید، وگرنه شاید مجبور شوید پول را پس بدهید.',
        },
        who: {
          en: 'If your income is low and your permit allows it',
          fa: 'اگر درآمدتان کم است و کارت اقامت شما اجازه می‌دهد',
        },
        see: { href: '/how#benefits', title: { en: 'How to apply', fa: 'روش درخواست' } },
        link: {
          url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/individuals/benefits/how_do_benefits_work/i_want_to_apply_for_a_benefit/i_want_to_apply_for_a_benefit',
          title: { en: 'Applying for a benefit', fa: 'درخواست کمک‌هزینه (به انگلیسی)' },
        },
      },
    ],
  },
  {
    id: 'changes',
    title: { en: 'When something changes', fa: 'وقتی چیزی عوض می‌شود' },
    items: [
      {
        id: 'move-house',
        official: true,
        when: { en: 'Up to 5 days after you move house', fa: 'تا ۵ روز بعد از اسباب‌کشی' },
        title: { en: 'Report your new address', fa: 'آدرس تازه را خبر بدهید' },
        text: {
          en: 'You can do it from 4 weeks before.',
          fa: 'از ۴ هفته قبل هم می‌شود.',
        },
        see: { href: '/how#move-house', title: { en: 'What to arrange when you move', fa: 'کارهای اسباب‌کشی' } },
        link: {
          url: 'https://www.government.nl/documents/question-and-answer/how-do-i-inform-the-municipality-of-a-change-of-address',
          title: { en: 'Reporting a change of address', fa: 'خبر دادن آدرس تازه (به انگلیسی)' },
        },
      },
      {
        id: 'tell-ind',
        official: true,
        when: { en: 'Within 4 weeks of the change', fa: 'تا ۴ هفته بعد از تغییر' },
        title: { en: 'Tell IND when your work or relationship changes', fa: 'تغییر کار یا رابطه را به IND خبر بدهید' },
        text: {
          en: 'It can affect your right to stay, so get advice early.',
          fa: 'این تغییر می‌تواند روی حق اقامت شما اثر بگذارد، پس زود مشورت بگیرید.',
        },
        who: { en: 'If you have a residence permit', fa: 'اگر کارت اقامت دارید' },
        see: { href: '/help', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } },
        link: {
          url: 'https://ind.nl/en/report-changes-in-situation',
          title: { en: 'IND: report a change', fa: 'IND: گزارش تغییر (به انگلیسی)' },
        },
      },
    ],
  },
  {
    id: 'years',
    title: { en: 'The years after', fa: 'سال‌های بعد' },
    items: [
      {
        id: 'extend',
        official: true,
        when: { en: 'From 3 months before your permit ends', fa: 'از ۳ ماه قبل از پایان کارت اقامت' },
        title: { en: 'Extend your residence permit', fa: 'اقامت خود را تمدید کنید' },
        text: {
          en: 'Apply while it is still valid. A gap can delay permanent residence or a Dutch passport by years.',
          fa: 'تا کارت معتبر است درخواست بدهید. فاصله در اقامت می‌تواند اقامت دائم یا پاسپورت هلندی را سال‌ها عقب بیندازد.',
        },
        who: { en: 'If you have a temporary residence permit', fa: 'اگر اقامت موقت دارید' },
        see: { href: '/how#extend-permit', title: { en: 'How to extend it', fa: 'روش تمدید' } },
        link: {
          url: 'https://ind.nl/en/replace-extend-renew-and-change/extend-and-renew/regular-temporary-residence-permit-extension',
          title: { en: 'IND: extending a temporary permit', fa: 'IND: تمدید اقامت موقت (به انگلیسی)' },
        },
      },
      {
        id: 'integration',
        official: true,
        when: { en: 'Within 3 years of the date in your DUO letter', fa: 'تا ۳ سال بعد از تاریخ نامهٔ DUO' },
        title: { en: 'Finish civic integration (inburgering)', fa: 'دورهٔ ادغام (inburgering) را تمام کنید' },
        text: {
          en: 'You learn Dutch and take exams. You can start with Dutch before the letter comes.',
          fa: 'هلندی یاد می‌گیرید و امتحان می‌دهید. یادگیری هلندی را می‌توانید قبل از آمدن نامه شروع کنید.',
        },
        who: {
          en: 'Only if DUO sends you a letter. Not for EU citizens or a temporary stay such as study.',
          fa: 'فقط اگر DUO به شما نامه بدهد. برای شهروندان اتحادیهٔ اروپا و اقامت موقت مثل تحصیل نیست.',
        },
        see: { href: '/dutch', title: { en: 'The plan up to the exam', fa: 'برنامه تا امتحان' } },
        link: {
          url: 'https://www.inburgeren.nl/en/integration-in-the-netherlands/',
          title: { en: 'DUO: civic integration', fa: 'DUO: دورهٔ ادغام (به انگلیسی)' },
        },
      },
      {
        id: 'permanent',
        official: true,
        when: { en: 'After 5 years in a row with a valid permit', fa: 'بعد از ۵ سال پیاپی با اقامت معتبر' },
        title: { en: 'Permanent residence or Dutch nationality', fa: 'اقامت دائم یا تابعیت هلند' },
        text: {
          en: 'For both you usually have to pass the civic integration exam. Rules change, so check with IND before you count on a date.',
          fa: 'برای هر دو معمولاً باید امتحان ادغام را قبول شوید. قوانین عوض می‌شوند، پس قبل از حساب کردن روی یک تاریخ، سایت IND را ببینید.',
        },
        see: { href: '/stay', title: { en: 'The plan for both, step by step', fa: 'برنامهٔ هر دو، قدم به قدم' } },
        link: {
          url: 'https://ind.nl/en/replace-extend-renew-and-change/permanent-residency/permanent-residence-permit',
          title: { en: 'IND: permanent residence', fa: 'IND: اقامت دائم (به انگلیسی)' },
        },
      },
    ],
  },
]

/** The stage that starts open: by the arrival date if someone gave one, else the first. */
export function stageNow(arrival, today) {
  if (!arrival || today <= addMonths(arrival, 1)) return 'weeks'
  return today <= addMonths(arrival, 12) ? 'months' : 'yearly'
}

/** What comes after the tasks of the plan: every year, when something changes, and the years later. It is the last part of the plan. */
export const YEARS_AFTER = AFTER_MOVING.filter(({ id }) => ['yearly', 'changes', 'years'].includes(id)).flatMap(({ items }) => items)
