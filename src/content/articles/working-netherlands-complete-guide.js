export default {
  slug: 'working-netherlands-complete-guide',
  checked: '2026-12-31',
  title: { en: 'Working here: finding a job, your contract and your rights', fa: 'کار در هلند: پیدا کردن کار، قرارداد و حقوق شما' },
  summary: {
    en: 'What to check before you sign, what you must be paid, and what to do when you are ill, dismissed or treated badly.',
    fa: 'قبل از امضا چه چیزی را بررسی کنید، چه پولی باید بگیرید و وقتی بیمار شدید، اخراج شدید یا بد رفتار شد چه کنید.',
  },
  short: {
    en: [
      'Check first whether you may work: citizens of the EU, EEA and Switzerland may, others look at the back of their residence card.',
      'Sign a contract before the first day, and keep every payslip.',
      'You always get at least the minimum wage per hour, 8% holiday pay, and four weeks of paid holiday a year if you work full time.',
      'Ill? Tell your employer the same day. You keep at least 70% of your pay, for up to 2 years.',
      'Never sign that you agree to a dismissal without advice. It can cost you your unemployment benefit.',
    ],
    fa: [
      'اول ببینید اجازهٔ کار دارید: شهروندان اتحادیهٔ اروپا، EEA و سوئیس دارند، بقیه پشت کارت اقامت را نگاه کنند.',
      'قبل از روز اول قرارداد امضا کنید و همهٔ فیش‌های حقوقی را نگه دارید.',
      'همیشه دست‌کم حداقل دستمزد ساعتی، ۸٪ پول تعطیلات، و در کار تمام‌وقت سالی چهار هفته مرخصی با حقوق می‌گیرید.',
      'بیمار شدید؟ همان روز به کارفرما خبر بدهید. دست‌کم ۷۰٪ حقوق را می‌گیرید، تا ۲ سال.',
      'هیچ‌وقت بدون مشورت امضا نکنید که با اخراج موافق هستید. ممکن است حقوق بیکاری را از دست بدهید.',
    ],
  },
  read: [
    {
      url: { en: 'https://www.refugeehelp.nl/en/status-holder/article/100560', fa: 'https://www.refugeehelp.nl/fa/status-holder/article/100560' },
      title: { en: 'Kinds of contracts, by RefugeeHelp', fa: 'انواع قرارداد کار، از RefugeeHelp (به فارسی)' },
    },
    {
      url: { en: 'https://www.refugeehelp.nl/en/status-holder/article/100587', fa: 'https://www.refugeehelp.nl/fa/status-holder/article/100587' },
      title: { en: 'When an employer may dismiss you, by RefugeeHelp', fa: 'کارفرما کی می‌تواند اخراج کند، از RefugeeHelp (به فارسی)' },
    },
    {
      url: { en: 'https://www.refugeehelp.nl/en/status-holder/article/100173', fa: 'https://www.refugeehelp.nl/fa/status-holder/article/100173' },
      title: { en: 'Working safely, and signs of exploitation, by RefugeeHelp', fa: 'کار امن و نشانه‌های سوءاستفاده، از RefugeeHelp (به فارسی)' },
    },
    { url: 'https://www.workinnl.nl/en/living-in-nl/working/default.aspx', title: { en: 'Work in NL, by the government', fa: 'Work in NL، از دولت (به انگلیسی)' } },
  ],
  also: 'job work employment contract salary wage payslip minimum wage holiday sick leave dismissal fired resign unemployment ww uwv cao proeftijd ontslag loon baan arbeidscontract شغل استخدام حقوق دستمزد قرارداد کار مرخصی بیماری اخراج استعفا بیکاری فیش حقوقی',
  sections: [
    {
      id: 'allowed',
      title: { en: 'May I work here?', fa: 'اجازهٔ کار دارم؟' },
      text: {
        en: [
          'Citizens of the EU, EEA and Switzerland may work without a permit.',
          'Do you have a residence card? The back says what you may do. “Arbeid vrij toegestaan, TWV niet vereist” means any work. If it says that a TWV is required, the employer has to get a work permit for you first.',
          'You also need a BSN. Your employer has to check your passport or ID, not only a copy.',
        ],
        fa: [
          'شهروندان اتحادیهٔ اروپا، EEA و سوئیس بدون اجازه می‌توانند کار کنند.',
          'کارت اقامت دارید؟ پشت کارت نوشته چه کاری مجاز است. «Arbeid vrij toegestaan, TWV niet vereist» یعنی هر کاری. اگر نوشته TWV لازم است، کارفرما باید اول برای شما مجوز کار بگیرد.',
          'BSN هم لازم دارید. کارفرما باید خود پاسپورت یا کارت شناسایی را ببیند، نه فقط کپی آن را.',
        ],
      },
      links: [
        { url: 'https://ind.nl/en/residence-permits/work', title: { en: 'IND: permits for work', fa: 'IND: اجازه‌های کار (به انگلیسی)' } },
        {
          url: 'https://business.gov.nl/staff/employing-staff/employing-staff-in-the-netherlands/',
          title: { en: 'What an employer has to do', fa: 'کارفرما چه وظیفه‌ای دارد (به انگلیسی)' },
        },
      ],
      see: [
        { href: '/articles/understanding-dutch-immigration-process', title: { en: 'Which residence permit do I need?', fa: 'کدام اجازهٔ اقامت را لازم دارم؟' } },
        { href: '/how#bsn', title: { en: 'How to get a BSN', fa: 'چطور BSN بگیرم' } },
      ],
    },
    {
      id: 'find',
      title: { en: 'How do I find a job?', fa: 'چطور کار پیدا کنم؟' },
      steps: {
        en: [
          'Still in another EU or EEA country or Switzerland? EURES gives free advice and has vacancies.',
          'Already here? Go to the Werkcentrum in your region. It helps for free with finding work and with training.',
          'Look on werk.nl and other job sites, and ask people you know. Many jobs are found through someone.',
          'Sign up with an employment agency (uitzendbureau). It then is your employer. You never have to pay to be placed.',
          'Is your job protected, such as nurse, doctor or teacher? You first need recognition from the authority for that profession.',
          'For other jobs, an evaluation of your diploma is not required, but it can help an employer to understand it.',
        ],
        fa: [
          'هنوز در کشور دیگری در اتحادیهٔ اروپا، EEA یا سوئیس هستید؟ EURES مشاورهٔ رایگان می‌دهد و آگهی کار دارد.',
          'همین حالا اینجا هستید؟ به Werkcentrum منطقهٔ خودتان بروید. رایگان برای پیدا کردن کار و آموزش کمک می‌کند.',
          'در werk.nl و سایت‌های دیگر بگردید و از آشناها بپرسید. خیلی از کارها از طریق آشنا پیدا می‌شود.',
          'در یک بنگاه کاریابی (uitzendbureau) اسم بنویسید. آن وقت خود بنگاه کارفرمای شماست. برای پیدا شدن کار هیچ‌وقت نباید پول بدهید.',
          'شغل شما محافظت‌شده است، مثل پرستار، پزشک یا معلم؟ اول باید مرجع آن شغل شما را تأیید کند.',
          'برای شغل‌های دیگر ارزیابی مدرک لازم نیست، ولی کمک می‌کند کارفرما آن را بفهمد.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/employment/finding-work/default.aspx', title: { en: 'Finding work, by Work in NL', fa: 'پیدا کردن کار، از Work in NL (به انگلیسی)' } },
        { url: 'https://www.idw.nl/en/to-work', title: { en: 'Foreign diplomas and protected jobs', fa: 'مدرک خارجی و شغل‌های محافظت‌شده (به انگلیسی)' } },
      ],
      see: [
        { href: '/how#diploma', title: { en: 'How to have a diploma evaluated', fa: 'ارزیابی مدرک چطور است' } },
        { href: '/how#start-business', title: { en: 'Working for yourself', fa: 'کار برای خودتان' } },
      ],
    },
    {
      id: 'contract',
      title: { en: 'What do I check in the contract?', fa: 'در قرارداد چه چیزی را بررسی کنم؟' },
      text: {
        en: ['Ask for a contract on paper or by email before you start, and do not sign what you do not understand. These points matter most.'],
        fa: ['قبل از شروع، قرارداد را روی کاغذ یا با ایمیل بخواهید و چیزی را که نمی‌فهمید امضا نکنید. این نکته‌ها از همه مهم‌ترند.'],
      },
      points: {
        en: [
          'Temporary or permanent (vast). More than 3 temporary contracts with one employer, or more than 3 years of them, normally makes it permanent.',
          'The probation period (proeftijd). In it, both sides can stop from one day to the next. It is not allowed in a contract of 6 months or less. It is at most 1 month in a contract of up to 2 years, and at most 2 months in a longer or permanent one.',
          'Your hours. With a zero-hours contract the employer has to call you at least 4 days before, and offer you fixed hours after 12 months. From 1 January 2028 most zero-hours contracts are no longer allowed.',
          'The collective agreement (CAO). If one applies, it often gives you more than the law, such as higher pay or more days off. Ask for it.',
          'What you may not do later, such as work for a competitor (concurrentiebeding).',
          'A home, health insurance or transport through your employer. Ask what is taken off your pay, and what happens to your home if the job ends.',
        ],
        fa: [
          'موقت یا دائمی (vast). بیش از ۳ قرارداد موقت با یک کارفرما، یا بیش از ۳ سال کار با قرارداد موقت، معمولاً آن را دائمی می‌کند.',
          'دورهٔ آزمایشی (proeftijd). در این مدت هر دو طرف می‌توانند از امروز به فردا تمامش کنند. در قرارداد ۶ ماهه یا کوتاه‌تر مجاز نیست. در قرارداد تا ۲ سال حداکثر ۱ ماه است و در قرارداد طولانی‌تر یا دائمی حداکثر ۲ ماه.',
          'ساعت‌های کار. در قرارداد صفرساعته کارفرما باید دست‌کم ۴ روز قبل خبرتان کند و بعد از ۱۲ ماه ساعت ثابت پیشنهاد بدهد. از ۱ ژانویهٔ ۲۰۲۸ بیشتر قراردادهای صفرساعته دیگر مجاز نیست.',
          'قرارداد جمعی (CAO). اگر برای کار شما باشد، اغلب بیشتر از قانون می‌دهد، مثل حقوق بالاتر یا مرخصی بیشتر. آن را بخواهید.',
          'کارهایی که بعداً اجازه ندارید بکنید، مثل کار برای رقیب (concurrentiebeding).',
          'خانه، بیمهٔ درمانی یا رفت‌وآمد از طرف کارفرما. بپرسید چه مبلغی از حقوق کم می‌شود و اگر کار تمام شود خانه چه می‌شود.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/contract-en/default.aspx', title: { en: 'Contracts, by Work in NL', fa: 'قرارداد، از Work in NL (به انگلیسی)' } },
        {
          url: 'https://www.juridischloket.nl/en/work-and-income/employment-contract-and-working-hours/when-do-i-have-a-right-to-a-permanent-contract/',
          title: { en: 'When a contract becomes permanent', fa: 'قرارداد کی دائمی می‌شود (به انگلیسی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/arbeidsovereenkomst-en-cao/hoelang-duurt-een-proeftijd',
          title: { en: 'How long probation may last (Dutch)', fa: 'دورهٔ آزمایشی چقدر است (به هلندی)' },
        },
        { url: 'https://www.workinnl.nl/en/wages/zero-hours/default.aspx', title: { en: 'Zero-hours contracts', fa: 'قرارداد صفرساعته (به انگلیسی)' } },
        {
          url: 'https://www.rijksoverheid.nl/themas/werk/hervormingen-arbeidsmarkt/meer-zekerheid-over-werk-en-inkomen-voor-flexwerkers',
          title: { en: 'What changes in 2028 (Dutch)', fa: 'چه چیزی در ۲۰۲۸ عوض می‌شود (به هلندی)' },
        },
      ],
    },
    {
      id: 'pay',
      title: { en: 'What do I get paid?', fa: 'چقدر حقوق می‌گیرم؟' },
      text: {
        en: [
          'The amount in your contract is usually gross (bruto). Tax and premiums go off, and the rest is on your account (netto).',
          'There is a minimum wage for every hour you work. It is lower under 21, and goes up on 1 January and 1 July. On top you get 8% holiday pay (vakantiegeld), often in May or June.',
          'Check your payslip (loonstrook) every month: the hours, the pay per hour, the holiday pay and what is taken off. Tell your employer at once if something is wrong.',
          'Were you hired from abroad for special skills? Ask your employer about the expat scheme (expatregeling, before called 30%-regeling). Part of your pay can then be free of tax. You apply together, within 4 months after your first day.',
        ],
        fa: [
          'مبلغ قرارداد معمولاً ناخالص (bruto) است. مالیات و حق بیمه از آن کم می‌شود و بقیه به حسابتان می‌آید (netto).',
          'برای هر ساعت کار یک حداقل دستمزد هست. زیر ۲۱ سال کمتر است و در ۱ ژانویه و ۱ ژوئیه بالا می‌رود. علاوه بر آن ۸٪ پول تعطیلات (vakantiegeld) می‌گیرید، اغلب در مه یا ژوئن.',
          'هر ماه فیش حقوقی (loonstrook) را بررسی کنید: ساعت‌ها، دستمزد ساعتی، پول تعطیلات و چیزهایی که کم شده است. اگر چیزی اشتباه است فوری به کارفرما بگویید.',
          'به خاطر مهارت خاص از خارج استخدام شده‌اید؟ از کارفرما دربارهٔ طرح کارکنان خارجی (expatregeling، قبلاً 30%-regeling) بپرسید. آن وقت بخشی از حقوق می‌تواند بدون مالیات باشد. با هم درخواست می‌دهید، تا ۴ ماه بعد از اولین روز کار.',
        ],
      },
      links: [
        { url: 'https://www.government.nl/themes/work/minimum-wage/minimum-wage-amounts', title: { en: 'The minimum wage now', fa: 'حداقل دستمزد امروز (به انگلیسی)' } },
        { url: 'https://www.workinnl.nl/en/living-in-nl/working/default.aspx', title: { en: 'Pay and rights at work', fa: 'حقوق و حق‌های شما در کار (به انگلیسی)' } },
        {
          url: 'https://business.gov.nl/staff/employing-staff/the-expat-scheme-30-percent-ruling-in-the-netherlands/',
          title: { en: 'The expat scheme', fa: 'طرح کارکنان خارجی (به انگلیسی)' },
        },
      ],
      see: [{ href: '/how#tax-return', title: { en: 'How to file a tax return', fa: 'اظهارنامهٔ مالیاتی چطور است' } }],
    },
    {
      id: 'holiday',
      title: { en: 'How many days off do I have?', fa: 'چند روز مرخصی دارم؟' },
      text: {
        en: [
          'Each year you get at least four times the hours you work in a week. With a 40-hour week that is 160 hours, or 20 days. Many employers give more. Part-time, temporary and agency workers get them too.',
          'Take these legal days before 1 July of the next year, or you may lose them. Your employer has to warn you about this in time.',
          'If you get ill on holiday, report it. Those days then normally do not count as holiday.',
        ],
        fa: [
          'هر سال دست‌کم چهار برابر ساعت‌های کار هفتگی مرخصی دارید. با هفته‌ای ۴۰ ساعت، یعنی ۱۶۰ ساعت یا ۲۰ روز. خیلی از کارفرماها بیشتر می‌دهند. کارکنان نیمه‌وقت، موقت و بنگاه کاریابی هم این حق را دارند.',
          'این روزهای قانونی را قبل از ۱ ژوئیهٔ سال بعد استفاده کنید، وگرنه شاید از دست برود. کارفرما باید به‌موقع این را به شما یادآوری کند.',
          'اگر در مرخصی بیمار شدید، خبر بدهید. آن روزها معمولاً مرخصی حساب نمی‌شود.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/werk-en-inkomen/arbeidsvoorwaarden/vakantiedagen/',
          title: { en: 'Holiday days (Dutch)', fa: 'روزهای مرخصی (به هلندی)' },
        },
      ],
    },
    {
      id: 'ill',
      title: { en: 'I am ill and cannot work', fa: 'بیمارم و نمی‌توانم کار کنم' },
      text: {
        en: [
          'Tell your employer as soon as you can, and the agency too if you work through one. Say when you think you can come back. You do not have to say what is wrong with you.',
          'You keep at least 70% of your pay for up to 2 years, and many employers pay more in the first year. In some contracts the first day is not paid.',
          'If it takes longer than a week, you speak with the company doctor (bedrijfsarts). That doctor may not tell your employer what you have.',
          'Does your contract end while you are ill? Then you may get sickness benefit from the UWV. Do not resign and do not sign an agreement to leave while you are ill: you can lose that benefit.',
        ],
        fa: [
          'هر چه زودتر به کارفرما خبر بدهید، و اگر از طریق بنگاه کار می‌کنید به بنگاه هم. بگویید فکر می‌کنید کی برمی‌گردید. لازم نیست بگویید بیماری‌تان چیست.',
          'تا ۲ سال دست‌کم ۷۰٪ حقوق را می‌گیرید و خیلی از کارفرماها سال اول بیشتر می‌دهند. در بعضی قراردادها روز اول حقوق ندارد.',
          'اگر بیشتر از یک هفته طول بکشد، با پزشک شرکت (bedrijfsarts) صحبت می‌کنید. او اجازه ندارد به کارفرما بگوید بیماری شما چیست.',
          'قراردادتان در زمان بیماری تمام می‌شود؟ پس شاید از UWV حقوق بیماری بگیرید. وقتی بیمارید استعفا ندهید و توافق رفتن را امضا نکنید: ممکن است این حقوق را از دست بدهید.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/leave/sick/default.aspx', title: { en: 'Sick leave', fa: 'مرخصی بیماری (به انگلیسی)' } },
        { url: 'https://www.uwv.nl/en/individuals/sickness-benefit/qualifiying', title: { en: 'UWV: sickness benefit', fa: 'UWV: حقوق بیماری (به انگلیسی)' } },
      ],
      see: [{ href: '/how#find-gp', title: { en: 'How to find a family doctor', fa: 'چطور پزشک خانواده پیدا کنم' } }],
    },
    {
      id: 'resign',
      title: { en: 'I want to leave my job', fa: 'می‌خواهم از کارم بروم' },
      text: {
        en: [
          'With a permanent contract you may leave at any time. Give notice in writing, normally 1 month. It usually counts from the first day of the next month: tell them on 15 July, and you work until 31 August.',
          'With a temporary contract you may only leave early if the contract or CAO says so, in the probation period, or if your employer agrees in writing. Otherwise you may have to pay your employer.',
          'If you resign yourself, you normally get no unemployment benefit. So first have the new job in writing. If your residence permit depends on this job, first ask the IND what the change means.',
        ],
        fa: [
          'با قرارداد دائمی هر وقت بخواهید می‌توانید بروید. کتبی خبر بدهید، معمولاً ۱ ماه قبل. این مدت معمولاً از اول ماه بعد حساب می‌شود: ۱۵ ژوئیه بگویید، تا ۳۱ اوت کار می‌کنید.',
          'با قرارداد موقت فقط وقتی می‌توانید زودتر بروید که در قرارداد یا CAO نوشته باشد، در دورهٔ آزمایشی باشید، یا کارفرما کتبی قبول کند. وگرنه شاید مجبور شوید به کارفرما پول بدهید.',
          'اگر خودتان استعفا بدهید، معمولاً حقوق بیکاری نمی‌گیرید. پس اول کار تازه را کتبی داشته باشید. اگر اجازهٔ اقامت شما به این کار وصل است، اول از IND بپرسید این تغییر چه نتیجه‌ای دارد.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/what-do-i-need-to-check-if-i-want-to-leave-my-job/',
          title: { en: 'Before you leave your job', fa: 'قبل از ترک کار (به انگلیسی)' },
        },
        { url: 'https://www.uwv.nl/en/individuals/dismissal-and-redundancy/if-you-resign', title: { en: 'UWV: if you resign', fa: 'UWV: اگر استعفا بدهید (به انگلیسی)' } },
      ],
    },
    {
      id: 'dismissed',
      title: { en: 'My employer wants me to leave', fa: 'کارفرما می‌خواهد من بروم' },
      text: {
        en: [
          'An employer cannot just dismiss you. Outside the probation period it needs your agreement, or permission from the UWV or a judge. You normally may not be dismissed in the first 2 years of an illness, or while you are pregnant.',
          'Does a temporary contract of 6 months or longer end? The employer has to tell you in writing at least 1 month before whether you can stay. If not, you can ask for compensation.',
        ],
        fa: [
          'کارفرما نمی‌تواند همین‌طور شما را اخراج کند. بیرون از دورهٔ آزمایشی، یا شما باید موافق باشید یا UWV یا قاضی باید اجازه بدهد. در ۲ سال اول بیماری یا در بارداری معمولاً نمی‌توانند شما را اخراج کنند.',
          'قرارداد موقت ۶ ماهه یا طولانی‌تر تمام می‌شود؟ کارفرما باید دست‌کم ۱ ماه قبل کتبی بگوید می‌مانید یا نه. اگر نگفت، می‌توانید جبران آن را بخواهید.',
        ],
      },
      steps: {
        en: [
          'Do you get an agreement to sign (vaststellingsovereenkomst)? Take it home. Let the Juridisch Loket, your union or a lawyer read it first.',
          'Signed already? You can still change your mind within 2 weeks, or 3 weeks if the agreement does not mention this.',
          'Fired on the spot (ontslag op staande voet)? Get legal help the same day and write that you do not agree. Your pay stops at once.',
          'Check your final payslip. When the employer ends the job, you normally also get a one-off payment (transitievergoeding). If you sign an agreement you do not get it automatically: agree on an amount first.',
          'Ask for unemployment benefit (WW) at the UWV, from 1 week before until 1 week after your first day without work. You need to have worked in at least 26 of the last 36 weeks.',
          'Do you have a residence permit for this job? Tell the IND within 4 weeks.',
        ],
        fa: [
          'توافق‌نامه‌ای برای امضا دادند (vaststellingsovereenkomst)؟ ببرید خانه. اول بگذارید Juridisch Loket، اتحادیه یا یک وکیل آن را بخواند.',
          'امضا کرده‌اید؟ هنوز تا ۲ هفته می‌توانید نظرتان را عوض کنید، یا اگر این در توافق‌نامه نوشته نشده تا ۳ هفته.',
          'همان لحظه اخراجتان کردند (ontslag op staande voet)؟ همان روز کمک حقوقی بگیرید و بنویسید که قبول ندارید. حقوقتان فوری قطع می‌شود.',
          'فیش آخر را بررسی کنید. وقتی کارفرما کار را تمام می‌کند، معمولاً یک پرداخت یک‌باره هم می‌گیرید (transitievergoeding). با امضای توافق‌نامه این پول خودکار نیست: اول سر مبلغ آن توافق کنید.',
          'از UWV حقوق بیکاری (WW) بخواهید، از ۱ هفته قبل تا ۱ هفته بعد از اولین روز بیکاری. باید در ۳۶ هفتهٔ آخر دست‌کم ۲۶ هفته کار کرده باشید.',
          'اجازهٔ اقامت شما برای همین کار است؟ تا ۴ هفته به IND خبر بدهید.',
        ],
      },
      links: [
        { url: 'https://www.uwv.nl/en/individuals/dismissal-and-redundancy/your-rights', title: { en: 'UWV: your rights', fa: 'UWV: حقوق شما (به انگلیسی)' } },
        {
          url: 'https://www.uwv.nl/en/individuals/dismissal-and-redundancy/if-you-agree-to-your-dismissal-or-redundancy',
          title: { en: 'Before you sign an agreement', fa: 'قبل از امضای توافق‌نامه (به انگلیسی)' },
        },
        { url: 'https://www.uwv.nl/en/individuals/unemployment-benefit/applying-for', title: { en: 'Applying for unemployment benefit', fa: 'درخواست حقوق بیکاری (به انگلیسی)' } },
        { url: 'https://ind.nl/en/report-changes-in-situation', title: { en: 'IND: reporting a change', fa: 'IND: خبر دادن تغییر (به انگلیسی)' } },
      ],
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
    },
    {
      id: 'unfair',
      title: { en: 'I am treated badly at work', fa: 'در کار با من بد رفتار می‌شود' },
      text: {
        en: [
          'Think of too little pay, days that are far too long, unsafe work, or an employer who keeps your passport. The rules protect you even without a written contract.',
          'Write down your hours each day, and keep messages, photos and payslips. That is your proof.',
          'FairWork and the Work in NL points help for free, in many languages. You can report underpayment or unsafe work to the Labour Authority, by phone in English too. It does not tell your employer who reported it.',
        ],
        fa: [
          'مثلاً حقوق خیلی کم، روزهای کاری خیلی طولانی، کار ناامن، یا کارفرمایی که پاسپورت شما را نگه می‌دارد. قانون حتی بدون قرارداد کتبی هم از شما محافظت می‌کند.',
          'هر روز ساعت‌های کار را بنویسید و پیام‌ها، عکس‌ها و فیش‌ها را نگه دارید. این‌ها مدرک شماست.',
          'FairWork و دفترهای Work in NL رایگان و به زبان‌های زیادی کمک می‌کنند. حقوق کمتر از حداقل یا کار ناامن را می‌توانید به بازرسی کار گزارش بدهید، تلفنی و به انگلیسی هم می‌شود. بازرسی به کارفرما نمی‌گوید چه کسی گزارش داده است.',
        ],
      },
      links: [
        {
          url: 'https://www.nllabourauthority.nl/topics/i-want-to-report-something/reporting-unsafe-unhealthy-or-unfair-working-conditions',
          title: { en: 'Report to the Labour Authority', fa: 'گزارش به بازرسی کار (به انگلیسی)' },
        },
        { url: 'https://www.workinnl.nl/en/information-points', title: { en: 'Work in NL points near you', fa: 'دفترهای Work in NL نزدیک شما (به انگلیسی)' } },
      ],
      see: [
        { href: '/help#fairwork', title: { en: 'FairWork', fa: 'FairWork' } },
        { href: '/help#work-in-nl', title: { en: 'Work in NL', fa: 'Work in NL' } },
      ],
    },
  ],
}
