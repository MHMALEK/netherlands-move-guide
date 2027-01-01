import { refugeeHelp } from '../refugeeHelp.js'

export default {
  slug: 'working-netherlands-complete-guide',
  checked: '2027-01-01',
  title: { en: 'Your rights at work: pay, hours, days off and problems', fa: 'حقوق شما در محل کار: دستمزد، ساعت کار، مرخصی و مشکلات' },
  summary: {
    en: 'What every employee has a right to, what may be taken off your pay, and what to do when it goes wrong.',
    fa: 'هر کارمند چه حقی دارد، چه چیزی می‌تواند از حقوق کم شود و وقتی مشکلی پیش آمد چه باید کرد.',
  },
  short: {
    en: [
      'These rights count for everyone who is employed: full-time, part-time, temporary and through an agency.',
      'Check every payslip: hours, pay per hour, holiday pay and what is taken off.',
      'Write down your own hours each day. That is your best proof.',
      'Not paid? Write to your employer and give 7 days. Then get help. Do not wait for months.',
      'Your employer may never keep your passport, and may not ask what illness you have.',
    ],
    fa: [
      'این حقوق برای همهٔ کارمندان است: تمام‌وقت، نیمه‌وقت، موقت و از طریق بنگاه.',
      'هر فیش حقوقی را بررسی کنید: ساعت‌ها، دستمزد ساعتی، پول تعطیلات و چیزهای کم‌شده.',
      'هر روز ساعت‌های کارتان را خودتان بنویسید. این بهترین مدرک شماست.',
      'حقوق نیامد؟ به کارفرما نامه بنویسید و ۷ روز وقت بدهید. بعد کمک بگیرید. ماه‌ها صبر نکنید.',
      'کارفرما هیچ‌وقت اجازه ندارد پاسپورت شما را نگه دارد و نباید بپرسد بیماری‌تان چیست.',
    ],
  },
  read: [
    refugeeHelp(100173, 'Working safely, and signs of exploitation', 'کار امن و نشانه‌های سوءاستفاده'),
    { url: 'https://www.workinnl.nl/en/living-in-nl/working/default.aspx', title: { en: 'Work in NL, by the government', fa: 'Work in NL، از دولت (به انگلیسی)' } },
  ],
  also: 'rights employee minimum wage payslip deductions overtime break working hours holiday vacation parental leave maternity pregnant paternity discrimination harassment bullying unpaid wages loon niet betaald labour inspection pension pensioen ouderschapsverlof zwangerschapsverlof حقوق کارمند حداقل دستمزد اضافه کاری مرخصی زایمان بارداری تبعیض آزار حقوق عقب افتاده بازنشستگی بازرسی کار',
  sections: [
    {
      id: 'pay',
      title: { en: 'Is my pay right?', fa: 'حقوقم درست است؟' },
      points: {
        en: [
          'The minimum wage is an amount per hour. It changes on 1 January and 1 July, and is lower under 21. Check the amount of today.',
          'On top comes at least 8% holiday pay (vakantiegeld), often paid in May or June.',
          'From the minimum wage the employer may only take off health insurance and the rent of a house, with limits and only if you agreed in writing. Fines may not be taken off it.',
          'Extra pay for evenings, weekends or overtime is not in the law. Look in your CAO or contract.',
          'Hired from abroad for special skills? Ask about the expat scheme (expatregeling, before called 30%-regeling). Part of your pay can then be free of tax. You apply together, within 4 months after your first day.',
          'Pension is not automatic. Look for “pensioenpremie” on your payslip, or ask. What you have built up is on mijnpensioenoverzicht.nl.',
        ],
        fa: [
          'حداقل دستمزد مبلغی برای هر ساعت است. در ۱ ژانویه و ۱ ژوئیه عوض می‌شود و زیر ۲۱ سال کمتر است. مبلغ امروز را ببینید.',
          'علاوه بر آن دست‌کم ۸٪ پول تعطیلات (vakantiegeld) می‌گیرید، اغلب در مه یا ژوئن.',
          'از حداقل دستمزد فقط بیمهٔ درمانی و اجارهٔ خانه می‌تواند کم شود، با سقف و فقط اگر کتبی قبول کرده باشید. جریمه را نمی‌شود از آن کم کرد.',
          'پول اضافه برای شب، آخر هفته یا اضافه‌کاری در قانون نیست. CAO یا قرارداد را ببینید.',
          'به خاطر مهارت خاص از خارج استخدام شده‌اید؟ دربارهٔ طرح کارکنان خارجی (expatregeling، قبلاً 30%-regeling) بپرسید. آن وقت بخشی از حقوق می‌تواند بدون مالیات باشد. با هم درخواست می‌دهید، تا ۴ ماه بعد از اولین روز کار.',
          'بازنشستگی خودکار نیست. در فیش دنبال «pensioenpremie» بگردید یا بپرسید. آنچه جمع کرده‌اید در mijnpensioenoverzicht.nl است.',
        ],
      },
      links: [
        { url: 'https://www.government.nl/themes/work/minimum-wage/minimum-wage-amounts', title: { en: 'The minimum wage now', fa: 'حداقل دستمزد امروز (به انگلیسی)' } },
        { url: 'https://workinnl.nl/en/wages/deductions/default.aspx', title: { en: 'What may be taken off your pay', fa: 'چه چیزی می‌تواند از حقوق کم شود (به انگلیسی)' } },
        {
          url: 'https://business.gov.nl/staff/employing-staff/the-expat-scheme-30-percent-ruling-in-the-netherlands/',
          title: { en: 'The expat scheme', fa: 'طرح کارکنان خارجی (به انگلیسی)' },
        },
        { url: 'https://www.mijnpensioenoverzicht.nl/en', title: { en: 'See your pension', fa: 'بازنشستگی خود را ببینید (به انگلیسی)' } },
      ],
      see: [
        { href: '/job', title: { en: 'Your job, step by step, to tick off', fa: 'کار شما، قدم به قدم، با تیک زدن' } },
        { href: '/words#loonstrook', title: { en: 'Words on your payslip', fa: 'کلمه‌های فیش حقوقی' } },
        { href: '/articles/taxes', title: { en: 'Taxes', fa: 'مالیات' } },
      ],
    },
    {
      id: 'not-paid',
      title: { en: 'I am not paid, or too little', fa: 'حقوقم را نمی‌دهند یا کم می‌دهند' },
      steps: {
        en: [
          'Collect your contract, payslips, bank statements and your own list of hours.',
          'Ask your employer in an email. Sometimes it is a mistake.',
          'No pay? Send a letter that gives 7 days to pay. Juridisch Loket has an example. The employer also owes you extra for paying late.',
          'Still nothing? Go to the Juridisch Loket, your union, FairWork or a Work in NL point. They can help you to go to court. You can go back up to 5 years.',
          'Less than the minimum wage? Report it to the Labour Authority. It does not tell your employer who reported it.',
          'Is the company out of money or bankrupt? Go to the UWV at once. It can pay up to 13 weeks of missed wages.',
        ],
        fa: [
          'قرارداد، فیش‌ها، صورت‌حساب بانکی و فهرست ساعت‌های خودتان را جمع کنید.',
          'با ایمیل از کارفرما بپرسید. گاهی فقط اشتباه است.',
          'باز هم نداد؟ نامه‌ای بفرستید و ۷ روز مهلت بدهید. Juridisch Loket نمونهٔ نامه دارد. کارفرما برای دیر پرداختن باید پول اضافه هم بدهد.',
          'هنوز هیچ؟ به Juridisch Loket، اتحادیه، FairWork یا دفتر Work in NL بروید. کمک می‌کنند به دادگاه بروید. تا ۵ سال قبل را می‌توانید بخواهید.',
          'کمتر از حداقل دستمزد است؟ به بازرسی کار گزارش بدهید. به کارفرما نمی‌گوید چه کسی گزارش داده است.',
          'شرکت پول ندارد یا ورشکست شده؟ فوری به UWV بروید. می‌تواند تا ۱۳ هفته حقوق عقب‌افتاده را بدهد.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/werk-en-inkomen/arbeidsvoorwaarden/werkgever-betaalt-loon-niet/',
          title: { en: 'What to do if you are not paid (Dutch)', fa: 'وقتی حقوق نمی‌دهند چه کنید (به هلندی)' },
        },
        { url: 'https://juridischloket.nl/voorbeeldbrieven/voorbeeldbrief-loonvordering/', title: { en: 'Example letter (Dutch)', fa: 'نمونهٔ نامه (به هلندی)' } },
        {
          url: 'https://www.uwv.nl/en/individuals/if-your-employer-is-unable-to-pay-your-wages',
          title: { en: 'UWV: your employer cannot pay', fa: 'UWV: کارفرما نمی‌تواند حقوق بدهد (به انگلیسی)' },
        },
        {
          url: 'https://www.nllabourauthority.nl/topics/i-want-to-report-something/reporting-unsafe-unhealthy-or-unfair-working-conditions',
          title: { en: 'Report to the Labour Authority', fa: 'گزارش به بازرسی کار (به انگلیسی)' },
        },
      ],
      see: [
        { href: '/help#fairwork', title: { en: 'FairWork', fa: 'FairWork' } },
        { href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } },
      ],
    },
    {
      id: 'hours',
      title: { en: 'How long may I work?', fa: 'چند ساعت می‌شود کار کرد؟' },
      points: {
        en: [
          'At most 12 hours a day and 60 a week, and not every week: on average at most 48 over 16 weeks.',
          'At least 11 hours of rest after a working day, and 36 hours in a row each week.',
          'A break of 30 minutes if you work more than 5.5 hours, and 45 minutes for more than 10 hours. Your contract says whether it is paid.',
          'You want fewer, more or other hours, or to work from home? After 26 weeks at an employer with 10 or more people you can ask in writing, 2 months before. For hours and times the employer needs a strong reason to say no.',
          'The same hours with a second job count together. Tell both employers.',
        ],
        fa: [
          'حداکثر ۱۲ ساعت در روز و ۶۰ ساعت در هفته، ولی نه هر هفته: میانگین ۱۶ هفته حداکثر ۴۸ ساعت است.',
          'بعد از هر روز کاری دست‌کم ۱۱ ساعت استراحت، و هر هفته ۳۶ ساعت پشت سر هم.',
          'اگر بیشتر از ۵٫۵ ساعت کار می‌کنید ۳۰ دقیقه استراحت، و برای بیشتر از ۱۰ ساعت ۴۵ دقیقه. در قرارداد نوشته است که با حقوق است یا نه.',
          'ساعت کمتر، بیشتر یا متفاوت می‌خواهید، یا کار از خانه؟ بعد از ۲۶ هفته، نزد کارفرمایی با ۱۰ نفر یا بیشتر، می‌توانید ۲ ماه قبل کتبی بخواهید. برای تعداد و زمان ساعت‌ها کارفرما فقط با دلیل محکم می‌تواند نه بگوید.',
          'ساعت‌های کار دوم هم با آن جمع می‌شود. به هر دو کارفرما بگویید.',
        ],
      },
      links: [
        { url: 'https://business.gov.nl/staff/terms-of-employment/working-hours-act/', title: { en: 'The rules for working hours', fa: 'قانون ساعت کار (به انگلیسی)' } },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/arbeidsovereenkomst-en-cao/wanneer-mag-ik-op-andere-tijden-werken',
          title: { en: 'Asking for other hours (Dutch)', fa: 'درخواست ساعت دیگر (به هلندی)' },
        },
      ],
    },
    {
      id: 'days-off',
      title: { en: 'Holiday and public holidays', fa: 'مرخصی و تعطیلات رسمی' },
      points: {
        en: [
          'You get at least 4 times your weekly hours per year: 20 days for full-time. Many employers give 25.',
          'Use the legal days before 1 July of the next year, or you may lose them.',
          'The employer may only refuse your dates for a serious reason, in writing and within 2 weeks.',
          'Public holidays, such as King’s Day, are not free by law. Your contract or CAO says so.',
          'You want a day off for Nowruz or Eid? Ask early. Some employers let you swap a Dutch holiday for it.',
        ],
        fa: [
          'سالی دست‌کم ۴ برابر ساعت کار هفتگی مرخصی دارید: برای تمام‌وقت ۲۰ روز. خیلی از کارفرماها ۲۵ روز می‌دهند.',
          'روزهای قانونی را قبل از ۱ ژوئیهٔ سال بعد استفاده کنید، وگرنه شاید از دست برود.',
          'کارفرما فقط با دلیل جدی می‌تواند تاریخ شما را رد کند، کتبی و تا ۲ هفته.',
          'تعطیلات رسمی مثل روز پادشاه طبق قانون مرخصی نیست. قرارداد یا CAO آن را می‌گوید.',
          'برای نوروز یا عید مرخصی می‌خواهید؟ زود بپرسید. بعضی کارفرماها اجازه می‌دهند آن را با یک تعطیلی هلندی عوض کنید.',
        ],
      },
      links: [
        { url: 'https://www.juridischloket.nl/werk-en-inkomen/arbeidsvoorwaarden/vakantiedagen/', title: { en: 'Holiday days (Dutch)', fa: 'روزهای مرخصی (به هلندی)' } },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/vakantiedagen-en-vakantiegeld/hoe-kan-ik-mijn-vakantiedagen-opnemen',
          title: { en: 'Asking for holiday (Dutch)', fa: 'درخواست مرخصی (به هلندی)' },
        },
        { url: 'https://ondernemersplein.overheid.nl/wetten-en-regels/vakantierecht/', title: { en: 'The law on holidays (Dutch)', fa: 'قانون مرخصی (به هلندی)' } },
      ],
    },
    {
      id: 'family',
      title: { en: 'Pregnant, a baby, or care for family', fa: 'بارداری، نوزاد یا مراقبت از خانواده' },
      points: {
        en: [
          'Pregnant: at least 16 weeks of leave with full pay. The employer may not dismiss you because of it.',
          'Your partner has a baby: 1 week with full pay, in the first 4 weeks. Then up to 5 weeks at 70%, in the first 6 months.',
          'Parental leave: 26 times your weekly hours for each child until it is 8. In the first year 9 weeks are paid at 70%.',
          'Someone at home is ill: short care leave, at most 2 weeks a year, at 70%.',
          'An emergency, such as a burst pipe or a child who has to be picked up: a few hours or days, paid.',
        ],
        fa: [
          'باردارید: دست‌کم ۱۶ هفته مرخصی با حقوق کامل. کارفرما اجازه ندارد به این دلیل اخراجتان کند.',
          'همسرتان بچه به دنیا آورده: ۱ هفته با حقوق کامل در ۴ هفتهٔ اول. بعد تا ۵ هفته با ۷۰٪ در ۶ ماه اول.',
          'مرخصی والدین: برای هر بچه تا ۸ سالگی ۲۶ برابر ساعت کار هفتگی. در سال اول ۹ هفتهٔ آن ۷۰٪ حقوق دارد.',
          'کسی در خانه بیمار است: مرخصی کوتاه مراقبت، حداکثر ۲ هفته در سال، با ۷۰٪ حقوق.',
          'اتفاق فوری مثل ترکیدن لوله یا آوردن بچه از مدرسه: چند ساعت یا چند روز، با حقوق.',
        ],
      },
      links: [
        {
          url: 'https://www.government.nl/documents/question-and-answer/what-types-of-leave-are-there',
          title: { en: 'All kinds of leave', fa: 'همهٔ انواع مرخصی (به انگلیسی)' },
        },
      ],
      see: [{ href: '/how#pregnant', title: { en: 'I am pregnant', fa: 'باردار هستم' } }],
    },
    {
      id: 'treated-badly',
      title: { en: 'Discrimination, bullying or unsafe work', fa: 'تبعیض، آزار یا کار ناامن' },
      text: {
        en: ['Write down what happened, when, and who saw it. Keep messages and photos. Then choose who to talk to.'],
        fa: ['بنویسید چه شد، کی بود و چه کسی دید. پیام‌ها و عکس‌ها را نگه دارید. بعد انتخاب کنید با چه کسی حرف بزنید.'],
      },
      points: {
        en: [
          'Discrimination, also in job applications: call Discriminatie.nl on \u20660800-0880\u2069. It is free, and can be anonymous.',
          'Bullying or sexual harassment: ask for the confidential adviser (vertrouwenspersoon), or talk to the company doctor or your union.',
          'Unsafe work: you may stop if there is direct serious danger. Tell your boss at once, and report it to the Labour Authority.',
          'Very long days, a debt to your employer, your passport taken, or threats: that can be exploitation. FairWork helps for free and in many languages. In danger, call 112.',
        ],
        fa: [
          'تبعیض، در درخواست کار هم: به Discriminatie.nl با شمارهٔ \u20660800-0880\u2069 زنگ بزنید. رایگان است و می‌تواند بی‌نام باشد.',
          'آزار یا مزاحمت جنسی: سراغ مشاور محرمانه (vertrouwenspersoon) را بگیرید، یا با پزشک شرکت یا اتحادیه صحبت کنید.',
          'کار ناامن: اگر خطر جدی و فوری هست می‌توانید دست از کار بکشید. فوری به رئیس بگویید و به بازرسی کار گزارش بدهید.',
          'روزهای خیلی طولانی، بدهی به کارفرما، گرفتن پاسپورت یا تهدید: این می‌تواند بهره‌کشی باشد. FairWork رایگان و به زبان‌های زیاد کمک می‌کند. در خطر به 112 زنگ بزنید.',
        ],
      },
      links: [
        { url: 'https://discriminatie.nl/discriminatie-melden/', title: { en: 'Report discrimination (Dutch)', fa: 'گزارش تبعیض (به هلندی)' } },
        {
          url: 'https://www.nllabourauthority.nl/topics/i-want-to-report-something/reporting-unsafe-unhealthy-or-unfair-working-conditions',
          title: { en: 'Report unsafe or unfair work', fa: 'گزارش کار ناامن یا ناعادلانه (به انگلیسی)' },
        },
        { url: 'https://www.workinnl.nl/en/information-points', title: { en: 'Work in NL points near you', fa: 'دفترهای Work in NL نزدیک شما (به انگلیسی)' } },
      ],
      see: [
        { href: '/help#fairwork', title: { en: 'FairWork', fa: 'FairWork' } },
        { href: '/help#discrimination', title: { en: 'Help with discrimination', fa: 'کمک در برابر تبعیض' } },
      ],
    },
  ],
}
