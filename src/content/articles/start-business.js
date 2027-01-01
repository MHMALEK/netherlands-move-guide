import { refugeeHelp } from '../refugeeHelp.js'

/** Short summary with the best pages to read. Each page was read on the day in `checked`. */
export default {
  slug: 'start-business',
  checked: '2027-01-01',
  title: { en: 'Freelancing or your own company: what to know', fa: 'فریلنسری یا شرکت خودتان: چه باید بدانید' },
  summary: {
    en: 'Whether it suits you, which legal form fits, what to ask per hour, and what to do when a client does not pay.',
    fa: 'به درد شما می‌خورد یا نه، کدام شکل حقوقی مناسب است، ساعتی چقدر بگیرید و اگر مشتری پول نداد چه کنید.',
  },
  short: {
    en: [
      'Check first that your residence permit allows you to work for yourself.',
      'Most people who start alone choose an eenmanszaak and register it themselves at KVK.',
      'With an eenmanszaak you pay business debts from your own money. With a BV usually not.',
      'You have no sick pay and usually no unemployment benefit. Ask a price per hour that covers this.',
      'KVK never sends an invoice for a yearly contribution. That is a scam.',
    ],
    fa: [
      'اول ببینید کارت اقامت شما اجازهٔ کار آزاد می‌دهد یا نه.',
      'بیشتر کسانی که تنها شروع می‌کنند eenmanszaak را انتخاب می‌کنند و خودشان در KVK ثبت می‌کنند.',
      'در eenmanszaak بدهی کسب‌وکار از پول شخصی شما پرداخت می‌شود. در BV معمولاً نه.',
      'حقوق بیماری و معمولاً حقوق بیکاری ندارید. قیمت ساعتی شما باید این را هم بپوشاند.',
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
      id: 'choose',
      title: { en: 'Freelancer or employee?', fa: 'فریلنسر یا کارمند؟' },
      text: {
        en: [
          'As an employee you get paid holiday, pay when you are ill, often a pension, and unemployment benefit. As a freelancer you arrange and pay all of this yourself, so your price per hour has to be a lot higher.',
          'You do not choose freely: what happens in practice decides, not what the contract is called. These things point to a normal job:',
        ],
        fa: [
          'کارمند مرخصی با حقوق، حقوق زمان بیماری، اغلب بازنشستگی و حقوق بیکاری دارد. فریلنسر همهٔ این‌ها را خودش جور می‌کند و پولش را می‌دهد، پس قیمت ساعتی‌اش باید خیلی بیشتر باشد.',
          'انتخاب کاملاً آزاد نیست: آنچه در عمل اتفاق می‌افتد مهم است، نه اسم قرارداد. این‌ها نشانهٔ استخدام معمولی است:',
        ],
      },
      points: {
        en: [
          'The client decides how and when you work.',
          'You do the same work as the employees there, and may not send someone else.',
          'You have one client and carry no risk yourself.',
          'You work for a low price per hour. Since 1 January 2027 the law then supposes that you are an employee, and the client has to prove that you are not.',
        ],
        fa: [
          'مشتری تعیین می‌کند چطور و کی کار کنید.',
          'همان کار کارمندان آنجا را می‌کنید و اجازه ندارید کس دیگری را بفرستید.',
          'فقط یک مشتری دارید و خودتان هیچ ریسکی ندارید.',
          'قیمت ساعتی شما پایین است. از ۱ ژانویهٔ ۲۰۲۷ قانون در این حالت شما را کارمند فرض می‌کند و مشتری باید ثابت کند که نیستید.',
        ],
      },
      links: [
        {
          url: 'https://business.gov.nl/starting-your-business/starting-as-a-self-employed-professional/avoid-false-self-employment/',
          title: { en: 'Self-employed or employee?', fa: 'کار آزاد یا کارمند؟ (به انگلیسی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/themas/werk/zelfstandigen-zonder-personeel-zzp/rechtsvermoeden-arbeidsovereenkomst-op-basis-van-uurtarief',
          title: { en: 'The rule for a low price, with the amount (Dutch)', fa: 'قانون قیمت پایین، با مبلغ آن (به هلندی)' },
        },
      ],
      see: [{ href: '/articles/work-contracts', title: { en: 'All kinds of work contracts', fa: 'همهٔ انواع قرارداد کار' } }],
    },
    {
      id: 'next-to-job',
      title: { en: 'Can I do it next to my job?', fa: 'کنار شغلم می‌شود؟' },
      points: {
        en: [
          'Read your contract: some forbid a second job or work for a competitor. Ask your employer in writing.',
          'You register at KVK and file VAT and income tax like everyone else.',
          'More income can lower your allowances (toeslagen). Change your expected income at Dienst Toeslagen at once.',
          'Some tax deductions only count if you work at least 1,225 hours a year for your business. Not every deduction has this rule.',
        ],
        fa: [
          'قراردادتان را بخوانید: بعضی‌ها کار دوم یا کار برای رقیب را ممنوع می‌کنند. کتبی از کارفرما بپرسید.',
          'مثل بقیه در KVK ثبت می‌کنید و برای btw و مالیات بر درآمد اظهارنامه می‌دهید.',
          'درآمد بیشتر ممکن است کمک‌هزینه‌ها (toeslagen) را کم کند. درآمد پیش‌بینی‌شده را فوری در Dienst Toeslagen عوض کنید.',
          'بعضی تخفیف‌های مالیاتی فقط وقتی است که سالی دست‌کم ۱۲۲۵ ساعت برای کسب‌وکارتان کار کنید. همهٔ تخفیف‌ها این شرط را ندارند.',
        ],
      },
      links: [
        {
          url: 'https://business.gov.nl/starting-your-business/starting-situations/starting-a-part-time-business-alongside-your-permanent-job/',
          title: { en: 'A business next to your job', fa: 'کسب‌وکار کنار شغل (به انگلیسی)' },
        },
        {
          url: 'https://www.kvk.nl/en/starting/the-dutch-hours-criterion-for-self-employed-professionals/',
          title: { en: 'KVK: the hours rule', fa: 'KVK: شرط ساعت (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'legal-form',
      title: { en: 'Which legal form, and how do I register?', fa: 'کدام شکل حقوقی، و چطور ثبت کنم؟' },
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
      steps: {
        en: [
          'Register from 1 week before you start until 1 week after. For a BV the notary does it.',
          'Have your BSN, DigiD and a Dutch address ready. Your own home is usually fine.',
          'Fill in the form on kvk.nl and book an appointment early.',
          'Bring valid ID and pay the one-time fee. You get your KVK number straight away.',
        ],
        fa: [
          'از ۱ هفته قبل از شروع کار تا ۱ هفته بعد از آن ثبت کنید. BV را دفترخانه ثبت می‌کند.',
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
        refugeeHelp(100725, 'Types of companies explained', 'انواع شرکت در هلند، با توضیح'),
        {
          url: 'https://business.gov.nl/running-your-business/legal-forms-and-governance/choose-a-legal-structure/',
          title: { en: 'Choose a legal structure, with a tool', fa: 'انتخاب شکل حقوقی، با ابزار کمکی (به انگلیسی)' },
        },
      ],
      see: [{ href: '/how#digid', title: { en: 'How do I get a DigiD?', fa: 'چطور DigiD بگیرم؟' } }],
    },
    {
      id: 'price',
      title: { en: 'What do I ask per hour?', fa: 'ساعتی چقدر بگیرم؟' },
      steps: {
        en: [
          'Add up what you need in a year: living costs, tax, insurance, pension, business costs, holiday and days when you are ill.',
          'Count the hours you can really send a bill for. A starter often gets to only 50 to 60% of the working hours. The rest goes to finding clients and paperwork.',
          'Divide the first by the second. Then compare it with what others in your field ask.',
          'Put a part of every payment aside for tax at once.',
        ],
        fa: [
          'حساب کنید در سال چقدر لازم دارید: خرج زندگی، مالیات، بیمه، بازنشستگی، هزینهٔ کار، تعطیلات و روزهای بیماری.',
          'ساعت‌هایی را بشمارید که واقعاً می‌توانید فاکتور کنید. برای تازه‌کار اغلب فقط ۵۰ تا ۶۰٪ ساعت‌های کار است. بقیه صرف پیدا کردن مشتری و کارهای اداری می‌شود.',
          'اولی را بر دومی تقسیم کنید. بعد با قیمت دیگران در رشتهٔ خودتان مقایسه کنید.',
          'از هر پولی که می‌آید همان موقع بخشی را برای مالیات کنار بگذارید.',
        ],
      },
      links: [{ url: 'https://www.kvk.nl/en/finance/determine-your-hourly-rate/', title: { en: 'KVK: work out your price', fa: 'KVK: قیمت خود را حساب کنید (به انگلیسی)' } }],
    },
    {
      id: 'agreement',
      title: { en: 'Agreement, invoice, and a client who does not pay', fa: 'قرارداد، فاکتور و مشتری‌ای که پول نمی‌دهد' },
      steps: {
        en: [
          'Before you start, put in writing: the work, the price without VAT, the date, when you are paid, how each of you can stop, and who owns what you make.',
          'Send the invoice soon, with everything the law asks for, such as your KVK and VAT numbers.',
          'Is nothing agreed? Then the client has to pay within 30 days.',
          'Too late? Call, then send a reminder, then a formal notice (aanmaning) that gives 14 days.',
          'Still nothing? You can add costs and interest, and use a collection agency or a bailiff (deurwaarder).',
        ],
        fa: [
          'قبل از شروع بنویسید: کار، قیمت بدون btw، تاریخ، زمان پرداخت، هر طرف چطور می‌تواند تمام کند، و چیزی که می‌سازید مال کیست.',
          'فاکتور را زود بفرستید، با همهٔ چیزهایی که قانون می‌خواهد، مثل شمارهٔ KVK و شمارهٔ btw.',
          'قراری نگذاشته‌اید؟ پس مشتری باید تا ۳۰ روز پرداخت کند.',
          'دیر شد؟ زنگ بزنید، بعد یادآوری بفرستید و بعد اخطار رسمی (aanmaning) با ۱۴ روز مهلت.',
          'باز هم هیچ؟ می‌توانید هزینه و بهره اضافه کنید و از شرکت وصول طلب یا مأمور اجرا (deurwaarder) کمک بگیرید.',
        ],
      },
      links: [
        {
          url: 'https://business.gov.nl/regulations/invoice-requirements/',
          title: { en: 'What an invoice must show', fa: 'فاکتور چه چیزهایی باید داشته باشد (به انگلیسی)' },
        },
        {
          url: 'https://business.gov.nl/finance-and-taxes/cashflow/step-by-step-plan-customer-does-not-pay-invoice/',
          title: { en: 'Customer does not pay: step by step', fa: 'مشتری پول نمی‌دهد: قدم به قدم (به انگلیسی)' },
        },
        {
          url: 'https://business.gov.nl/running-your-business/business-management/legal-matters/drafting-general-terms-and-conditions/',
          title: { en: 'General terms and conditions', fa: 'شرایط عمومی قرارداد (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'tax',
      title: { en: 'VAT and income tax', fa: 'مالیات' },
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
      ],
      see: [{ href: '/articles/taxes', title: { en: 'Taxes in the Netherlands', fa: 'مالیات در هلند' } }],
    },
    {
      id: 'protection',
      title: { en: 'Protect yourself', fa: 'مراقب خودتان باشید' },
      points: {
        en: [
          'Insurance for when you cannot work is your own choice. Did you have a job until now? The UWV has a voluntary insurance: apply within 13 weeks after that job ends.',
          'You build up your own pension. Start with a small amount each month.',
          'Do you get a benefit now? Talk to UWV or your gemeente before you register.',
          'After registering you may get fake invoices and emails. Not sure? Check it on the KVK page.',
        ],
        fa: [
          'بیمهٔ زمانی که نمی‌توانید کار کنید انتخاب خودتان است. تا حالا کارمند بودید؟ UWV بیمهٔ داوطلبانه دارد: تا ۱۳ هفته بعد از پایان آن کار درخواست بدهید.',
          'بازنشستگی را خودتان جمع می‌کنید. با مبلغ کمی در ماه شروع کنید.',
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
          url: 'https://www.uwv.nl/en/individuals/voluntary-insurance/when-needed',
          title: { en: 'UWV: voluntary insurance', fa: 'UWV: بیمهٔ داوطلبانه (به انگلیسی)' },
        },
        {
          url: 'https://www.kvk.nl/en/help-and-contact/did-kvk-really-send-this-email/',
          title: { en: 'Did KVK really send this?', fa: 'این پیام واقعاً از KVK است؟ (به انگلیسی)' },
        },
      ],
    },
  ],
}
