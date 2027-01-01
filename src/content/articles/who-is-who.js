/** Which organisation does what. Each page was read on the day in `checked`. */
export default {
  slug: 'who-is-who',
  checked: '2026-12-31',
  title: { en: 'Who is who: UWV, SVB, CAK, DUO and the others', fa: 'هر سازمان چه کار می‌کند؟ UWV، SVB، CAK، DUO و بقیه' },
  summary: {
    en: 'The Dutch organisations that write to you, what each one does, and where to go when something goes wrong.',
    fa: 'سازمان‌های هلندی که برایتان نامه می‌فرستند، کار هر کدام، و جایی که در صورت مشکل باید بروید.',
  },
  short: {
    en: [
      'Start at your gemeente for your address, BSN, bijstand and most local help.',
      'UWV is about losing work and illness, SVB about child benefit and state pension, DUO about study and integration.',
      'A letter from CAK usually means: take out health insurance now. CJIB sends traffic fines.',
      'A real organisation never asks for your DigiD password.',
    ],
    fa: [
      'برای آدرس، BSN، bijstand و بیشتر کمک‌های محلی از شهرداری شروع کنید.',
      'UWV برای بیکاری و بیماری است، SVB برای کمک‌هزینهٔ فرزند و بازنشستگی دولتی، و DUO برای تحصیل و دورهٔ ادغام (inburgering).',
      'نامهٔ CAK معمولاً یعنی: همین حالا بیمهٔ درمانی بگیرید. CJIB جریمهٔ رانندگی می‌فرستد.',
      'سازمان واقعی هیچ‌وقت رمز DigiD شما را نمی‌خواهد.',
    ],
  },
  also: 'organisation organisations abbreviations uwv svb cak cjib duo rdw ggd ind kvk belastingdienst toeslagen huurcommissie ombudsman government who does what letter from سازمان سازمان‌ها اداره نامه از یو دبلیو وی مخفف بازنشستگی بیکاری اینبرخرینگ ادغام شکایت',
  sections: [
    {
      id: 'money-work',
      title: { en: 'Work, benefits and tax', fa: 'کار، کمک‌هزینه و مالیات' },
      points: {
        en: [
          'UWV: unemployment benefit (WW), sickness benefit if you have no employer, maternity leave, and work permits for employers.',
          'SVB: child benefit (kinderbijslag), the state pension (AOW), and whether you are covered by Dutch social insurance.',
          'Belastingdienst: tax. Dienst Toeslagen: money towards health insurance, rent and childcare.',
          'KVK: the register for businesses.',
        ],
        fa: [
          'UWV: بیمهٔ بیکاری (WW)، حقوق بیماری اگر کارفرما ندارید، مرخصی زایمان، و مجوز کار برای کارفرماها.',
          'SVB: کمک‌هزینهٔ فرزند (kinderbijslag)، بازنشستگی دولتی (AOW)، و اینکه بیمهٔ اجتماعی هلند شامل شما می‌شود یا نه.',
          'Belastingdienst: مالیات. Dienst Toeslagen: کمک‌هزینهٔ بیمهٔ درمانی، اجاره و مهدکودک.',
          'KVK: ثبت شرکت و کسب‌وکار.',
        ],
      },
      links: [
        { url: 'https://www.uwv.nl/en', title: { en: 'UWV in English', fa: 'UWV (به انگلیسی)' } },
        { url: 'https://www.svb.nl/en/', title: { en: 'SVB in English', fa: 'SVB (به انگلیسی)' } },
      ],
      see: [
        { href: '/articles/which-allowances', title: { en: 'Which allowances can I get?', fa: 'چه کمک‌هزینه‌ای می‌گیرم؟' } },
        { href: '/articles/taxes', title: { en: 'Tax in plain words', fa: 'مالیات به زبان ساده' } },
      ],
    },
    {
      id: 'study-stay',
      title: { en: 'Study, integration and your stay', fa: 'تحصیل، دورهٔ ادغام و اقامت' },
      points: {
        en: [
          'IND: your residence permit and Dutch nationality.',
          'DUO: student finance, and the letter that says you have to integrate (inburgeren). You usually have 3 years. The gemeente makes the plan with you.',
        ],
        fa: [
          'IND: اقامت و تابعیت هلندی.',
          'DUO: کمک‌هزینهٔ تحصیلی، و نامه‌ای که می‌گوید باید دورهٔ ادغام (inburgering) را بگذرانید. معمولاً ۳ سال وقت دارید. برنامه را شهرداری با شما می‌نویسد.',
        ],
      },
      links: [
        {
          url: 'https://www.inburgeren.nl/en/integration-in-the-netherlands/',
          title: { en: 'DUO: integration, step by step', fa: 'DUO: مراحل ادغام (به انگلیسی)' },
        },
      ],
      see: [
        { href: '/words#ind', title: { en: 'More about IND', fa: 'بیشتر دربارهٔ IND' } },
        { href: '/letters', title: { en: 'I got a Dutch letter', fa: 'نامهٔ هلندی گرفتم' } },
      ],
    },
    {
      id: 'health',
      title: { en: 'Health', fa: 'سلامت' },
      points: {
        en: [
          'CAK: writes to you if you have no Dutch health insurance. Take it out within 3 months, or you get a fine. Do you think you do not need it, for example as a student without a job? Ask SVB for a Wlz assessment.',
          'GGD: the public health service in your region: check-ups and vaccinations for children, travel vaccinations, and tests for tuberculosis and STIs.',
        ],
        fa: [
          'CAK: اگر بیمهٔ درمانی هلندی نداشته باشید برایتان نامه می‌فرستد. تا ۳ ماه بیمه بگیرید، وگرنه جریمه می‌شوید. فکر می‌کنید لازم ندارید، مثلاً دانشجوی بدون کار هستید؟ از SVB بررسی Wlz بخواهید.',
          'GGD: ادارهٔ بهداشت منطقهٔ شما: معاینه و واکسن بچه‌ها، واکسن سفر، و آزمایش سل و بیماری‌های جنسی.',
        ],
      },
      links: [
        {
          url: 'https://www.svb.nl/en/the-wlz-scheme/a-letter-from-the-cak/if-you-have-received-a-letter-from-the-cak',
          title: { en: 'SVB: you got a letter from CAK', fa: 'SVB: نامه‌ای از CAK گرفته‌اید (به انگلیسی)' },
        },
        {
          url: 'https://www.iamexpat.nl/expat-info/organisations-agencies/public-health-service-netherlands-ggd',
          title: { en: 'What the GGD does (IamExpat)', fa: 'GGD چه کار می‌کند، از IamExpat (به انگلیسی)' },
        },
      ],
      see: [{ href: '/how#health-insurance', title: { en: 'How do I get health insurance?', fa: 'چطور بیمهٔ درمانی بگیرم؟' } }],
    },
    {
      id: 'car-fines-rent',
      title: { en: 'Car, fines and rent', fa: 'ماشین، جریمه و اجاره' },
      points: {
        en: [
          'RDW: number plates, car papers and exchanging a driving licence. CBR: driving tests.',
          'CJIB: collects fines, such as traffic fines. It never sends them by email.',
          'Huurcommissie: decides when you and your landlord disagree about the rent or service costs.',
        ],
        fa: [
          'RDW: پلاک، مدارک ماشین و تعویض گواهینامه. CBR: امتحان رانندگی.',
          'CJIB: جریمه‌ها را می‌گیرد، مثل جریمهٔ رانندگی. هیچ‌وقت جریمه را با ایمیل نمی‌فرستد.',
          'Huurcommissie: وقتی با صاحبخانه سر اجاره یا هزینهٔ خدمات اختلاف دارید، تصمیم می‌گیرد.',
        ],
      },
      links: [
        { url: 'https://www.cjib.nl/en/what-cjib', title: { en: 'What is the CJIB?', fa: 'CJIB چیست؟ (به انگلیسی)' } },
        {
          url: 'https://www.huurcommissie.nl/support/rent-check',
          title: { en: 'Huurcommissie: check your rent', fa: 'Huurcommissie: بررسی اجاره (به انگلیسی)' },
        },
      ],
      see: [{ href: '/articles/driving', title: { en: 'Driving, buying a car and accidents', fa: 'رانندگی، خرید ماشین و تصادف' } }],
    },
    {
      id: 'complaint',
      title: { en: 'Something went wrong', fa: 'مشکلی پیش آمده' },
      steps: {
        en: [
          'You do not agree with a decision: object (bezwaar) before the date in the letter.',
          'You were treated badly or get no answer: complain to the organisation itself.',
          'That did not help? The National Ombudsman can look at it, up to a year after the problem.',
        ],
        fa: [
          'با تصمیم موافق نیستید: قبل از تاریخ داخل نامه اعتراض (bezwaar) کنید.',
          'با شما بد رفتار کرده‌اند یا جواب نمی‌دهند: اول به خود سازمان شکایت کنید.',
          'فایده نداشت؟ Nationale ombudsman می‌تواند بررسی کند، تا یک سال بعد از مشکل.',
        ],
      },
      links: [
        {
          url: 'https://www.nationaleombudsman.nl/english/how-do-i-file-a-complaint',
          title: { en: 'National Ombudsman: how to complain', fa: 'Nationale ombudsman: چطور شکایت کنید (به انگلیسی)' },
        },
      ],
      see: [
        { href: '/articles/dutch-rules', title: { en: 'Your rights and free legal help', fa: 'حقوق شما و کمک حقوقی رایگان' } },
        { href: '/scams', title: { en: 'Is this letter or message fake?', fa: 'این نامه یا پیام جعلی است؟' } },
      ],
    },
  ],
}
