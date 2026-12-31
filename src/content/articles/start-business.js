import { refugeeHelp } from '../refugeeHelp.js'

/** Short summary with the best pages to read. Each page was read on the day in `checked`. */
export default {
  slug: 'start-business',
  checked: '2026-12-31',
  title: { en: 'Starting a business and its legal side', fa: 'ثبت شرکت و مسائل حقوقی آن' },
  summary: {
    en: 'What to check before you register, which legal form fits, and the best pages for tax, contracts and customers who do not pay.',
    fa: 'قبل از ثبت چه چیزی را بررسی کنید، کدام شکل حقوقی مناسب است و بهترین صفحه‌ها دربارهٔ مالیات، قرارداد و مشتری‌ای که پول نمی‌دهد.',
  },
  short: {
    en: [
      'Check first that your residence permit allows you to work for yourself.',
      'Most people who start alone choose an eenmanszaak and register it themselves at KVK.',
      'With an eenmanszaak you pay business debts from your own money. With a BV usually not.',
      'KVK never sends an invoice for a yearly contribution. That is a scam.',
    ],
    fa: [
      'اول ببینید کارت اقامت شما اجازهٔ کار آزاد می‌دهد یا نه.',
      'بیشتر کسانی که تنها شروع می‌کنند eenmanszaak را انتخاب می‌کنند و خودشان در KVK ثبت می‌کنند.',
      'در eenmanszaak بدهی کسب‌وکار از پول شخصی شما پرداخت می‌شود. در BV معمولاً نه.',
      'KVK هیچ‌وقت فاکتور حق عضویت سالانه نمی‌فرستد. چنین فاکتوری کلاهبرداری است.',
    ],
  },
  read: [refugeeHelp(100428, 'Starting a business with an asylum permit', 'شرایط راه‌اندازی کسب‌وکار با اقامت پناهندگی')],
  also: 'company firm bv vof eenmanszaak zzp freelance freelancer self-employed entrepreneur kvk btw vat invoice liability terms contract شرکت ثبت شرکت فریلنس خوداشتغالی اتاق بازرگانی فاکتور مالیات قرارداد مسئولیت حقوقی کارآفرین',
  sections: [
    {
      id: 'permit',
      title: { en: 'Are you allowed to?', fa: 'اجازه دارید؟' },
      text: {
        en: ['EU citizens are free to start. For others it depends on the text on the residence card.'],
        fa: ['شهروندان اتحادیهٔ اروپا آزادند. برای بقیه به نوشتهٔ روی کارت اقامت بستگی دارد.'],
      },
      points: {
        en: [
          '“Arbeid is vrij toegestaan. TWV niet vereist”: yes, you may also work for yourself.',
          'Highly skilled migrant: only next to your job, not in place of it.',
          'Orientation year after your studies: yes, during that year.',
          'Something else? You probably need a permit for self-employed work first.',
        ],
        fa: [
          '«Arbeid is vrij toegestaan. TWV niet vereist»: بله، کار آزاد هم مجاز است.',
          'مهاجر متخصص (kennismigrant): فقط کنار شغلتان، نه به جای آن.',
          'سال جستجوی کار بعد از تحصیل (zoekjaar): بله، در همان سال.',
          'چیز دیگری نوشته؟ احتمالاً اول باید اقامت برای کار آزاد بگیرید.',
        ],
      },
      links: [
        {
          url: 'https://business.gov.nl/regulations/work-permit-self-employed-professionals/',
          title: { en: 'Who may work for themselves', fa: 'چه کسی اجازهٔ کار آزاد دارد (به انگلیسی)' },
        },
        {
          url: 'https://ind.nl/en/residence-permits/work/residence-permit-self-employed-person',
          title: { en: 'IND: permit for self-employed work', fa: 'IND: اقامت برای کار آزاد (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'legal-form',
      title: { en: 'Which legal form?', fa: 'کدام شکل حقوقی؟' },
      text: {
        en: ['Zzp’er and freelancer say how you work. They are not legal forms. The big question is who pays the debts.'],
        fa: ['zzp’er و فریلنسر فقط شیوهٔ کار را نشان می‌دهند و شکل حقوقی نیستند. سؤال اصلی این است که بدهی‌ها را چه کسی می‌دهد.'],
      },
      points: {
        en: [
          'Eenmanszaak: one owner, no notary. You are liable with your own savings and house.',
          'VOF: two or more owners, all liable with private money. Put your agreements on paper.',
          'BV: set up by a notary, no starting capital needed. Usually only the BV is liable, unless a director does the job badly or signs a loan personally.',
        ],
        fa: [
          'Eenmanszaak: یک صاحب، بدون دفترخانه. با پس‌انداز و خانهٔ خودتان مسئول بدهی هستید.',
          'VOF: دو صاحب یا بیشتر، و همه با پول شخصی مسئول‌اند. قرارهایتان را بنویسید.',
          'BV: در دفترخانه (notaris) تأسیس می‌شود و سرمایهٔ اولیه نمی‌خواهد. معمولاً فقط خود BV مسئول است، مگر اینکه مدیر کارش را بد انجام دهد یا وام را شخصاً امضا کند.',
        ],
      },
      links: [
        refugeeHelp(100725, 'Types of companies explained', 'انواع شرکت در هلند، با توضیح'),
        {
          url: 'https://business.gov.nl/running-your-business/legal-forms-and-governance/choose-a-legal-structure/',
          title: { en: 'Choose a legal structure, with a tool', fa: 'انتخاب شکل حقوقی، با ابزار کمکی (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'register',
      title: { en: 'Register at KVK', fa: 'ثبت در KVK' },
      text: {
        en: ['Register from 1 week before you start until 1 week after. For a BV the notary does it.'],
        fa: ['از ۱ هفته قبل از شروع کار تا ۱ هفته بعد از آن ثبت کنید. BV را دفترخانه ثبت می‌کند.'],
      },
      steps: {
        en: [
          'Have your BSN, DigiD and a Dutch address ready. Your own home is usually fine.',
          'Fill in the form on kvk.nl and book an appointment early.',
          'Bring valid ID and pay the one-time fee. You get your KVK number straight away.',
        ],
        fa: [
          'BSN، DigiD و یک آدرس هلندی آماده کنید. خانهٔ خودتان معمولاً قبول است.',
          'فرم را در kvk.nl پر کنید و زود وقت بگیرید.',
          'کارت شناسایی معتبر ببرید و هزینهٔ ثبت را یک بار بپردازید. شمارهٔ KVK را همان موقع می‌گیرید.',
        ],
      },
      links: [
        refugeeHelp(100117, 'Registering at KVK', 'ثبت‌نام در اتاق بازرگانی'),
        {
          url: 'https://www.kvk.nl/en/registration/registering-a-dutch-eenmanszaak-and-making-an-appointment/',
          title: { en: 'KVK: form and appointment', fa: 'KVK: فرم و گرفتن وقت (به انگلیسی)' },
        },
      ],
      see: [{ href: '/how#digid', title: { en: 'How do I get a DigiD?', fa: 'چطور DigiD بگیرم؟' } }],
    },
    {
      id: 'tax',
      title: { en: 'VAT and invoices', fa: 'مالیات و فاکتور' },
      text: {
        en: [
          'You usually file a VAT return every quarter, also when you earned nothing. No bill comes, so put it in your calendar. Keep your records for 7 years.',
        ],
        fa: [
          'معمولاً هر سه ماه اظهارنامهٔ مالیات بر ارزش افزوده (btw) می‌دهید، حتی اگر درآمدی نبوده. قبضی نمی‌آید، پس در تقویمتان بنویسید. مدارک مالی را ۷ سال نگه دارید.',
        ],
      },
      links: [
        {
          url: 'https://business.gov.nl/finance-and-taxes/filing-tax-returns/filing-your-vat-return-in-the-netherlands/',
          title: { en: 'Filing your VAT return', fa: 'اظهارنامهٔ btw (به انگلیسی)' },
        },
        {
          url: 'https://business.gov.nl/regulations/invoice-requirements/',
          title: { en: 'What an invoice must show', fa: 'فاکتور چه چیزهایی باید داشته باشد (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'legal',
      title: { en: 'Contracts and unpaid invoices', fa: 'قرارداد و فاکتور پرداخت‌نشده' },
      text: {
        en: [
          'Write down the work, the price and the date before you start. A customer does not pay? Call, send a reminder, then a formal notice (aanmaning) that gives 14 days.',
          'Does one client decide when and how you work? Then the law may see you as an employee, and the tax office checks this.',
        ],
        fa: [
          'قبل از شروع، کار، قیمت و تاریخ را بنویسید. مشتری پول نمی‌دهد؟ زنگ بزنید، یادآوری بفرستید و بعد اخطار رسمی (aanmaning) با ۱۴ روز مهلت.',
          'یک مشتری تعیین می‌کند کی و چطور کار کنید؟ آن وقت قانون ممکن است شما را کارمند بداند و ادارهٔ مالیات این را بررسی می‌کند.',
        ],
      },
      links: [
        {
          url: 'https://business.gov.nl/running-your-business/business-management/legal-matters/drafting-general-terms-and-conditions/',
          title: { en: 'General terms and conditions', fa: 'شرایط عمومی قرارداد (به انگلیسی)' },
        },
        {
          url: 'https://business.gov.nl/finance-and-taxes/cashflow/step-by-step-plan-customer-does-not-pay-invoice/',
          title: { en: 'Customer does not pay: step by step', fa: 'مشتری پول نمی‌دهد: قدم به قدم (به انگلیسی)' },
        },
        {
          url: 'https://business.gov.nl/starting-your-business/starting-as-a-self-employed-professional/avoid-false-self-employment/',
          title: { en: 'Self-employed or employee?', fa: 'کار آزاد یا کارمند؟ (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'protection',
      title: { en: 'Protect yourself', fa: 'مراقب خودتان باشید' },
      points: {
        en: [
          'You get no sick pay and usually no unemployment benefit. Look at insurance before you need it.',
          'Do you get a benefit now? Talk to UWV or your gemeente before you register.',
          'After registering you may get fake invoices and emails. Not sure? Check it on the KVK page.',
        ],
        fa: [
          'حقوق ایام بیماری و معمولاً بیمهٔ بیکاری ندارید. پیش از آنکه لازم شود بیمه‌ها را ببینید.',
          'الان کمک‌هزینه می‌گیرید؟ قبل از ثبت با UWV یا شهرداری حرف بزنید.',
          'بعد از ثبت ممکن است فاکتور و ایمیل جعلی بگیرید. شک دارید؟ در صفحهٔ KVK بررسی کنید.',
        ],
      },
      text: {
        en: ['A self-employed person has fewer protections than an employee.'],
        fa: ['کسی که برای خودش کار می‌کند حمایت کمتری از کارمند دارد.'],
      },
      links: [
        {
          url: 'https://business.gov.nl/running-your-business/insurance/insurances-for-self-employed-professionals/',
          title: { en: 'Insurance for the self-employed', fa: 'بیمه برای کار آزاد (به انگلیسی)' },
        },
        {
          url: 'https://www.kvk.nl/en/help-and-contact/did-kvk-really-send-this-email/',
          title: { en: 'Did KVK really send this?', fa: 'این پیام واقعاً از KVK است؟ (به انگلیسی)' },
        },
      ],
    },
  ],
}
