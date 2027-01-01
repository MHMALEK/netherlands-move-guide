import { refugeeHelp } from '../refugeeHelp.js'

export default {
  slug: 'work-contracts',
  checked: '2027-01-01',
  title: { en: 'Work contracts: the kinds, and what to check before you sign', fa: 'قرارداد کار: انواع آن و چیزهایی که قبل از امضا باید دید' },
  summary: {
    en: 'Temporary, permanent, agency, zero-hours or freelance: what each one gives you, and the lines in a contract to read twice.',
    fa: 'موقت، دائمی، بنگاه، صفرساعته یا فریلنس: هر کدام چه چیزی به شما می‌دهد و کدام خط‌های قرارداد را باید دو بار خواند.',
  },
  short: {
    en: [
      'Get the contract in writing and read it at home. Nobody may rush you.',
      'First find out who your employer is: the company, an agency, or nobody (then you are a freelancer).',
      'Look at five things: how long, how many hours, the pay, the probation period and the CAO.',
      'An agreement by word or message counts too, but is hard to prove.',
      'A line in your contract that goes against the law does not count, even if you signed it.',
    ],
    fa: [
      'قرارداد را کتبی بگیرید و در خانه بخوانید. کسی حق ندارد شما را به عجله بیندازد.',
      'اول ببینید کارفرمای شما کیست: خود شرکت، یک بنگاه، یا هیچ‌کس (یعنی فریلنسر هستید).',
      'پنج چیز را ببینید: مدت، تعداد ساعت، حقوق، دورهٔ آزمایشی و CAO.',
      'توافق شفاهی یا با پیام هم معتبر است، ولی ثابت کردنش سخت است.',
      'خطی از قرارداد که خلاف قانون باشد حساب نیست، حتی اگر امضا کرده باشید.',
    ],
  },
  read: [
    refugeeHelp(100560, 'Kinds of contracts', 'انواع قرارداد کار'),
    { url: 'https://www.workinnl.nl/en/contract-en/types/default.aspx', title: { en: 'Kinds of contracts, by Work in NL', fa: 'انواع قرارداد، از Work in NL (به انگلیسی)' } },
    {
      url: 'https://www.juridischloket.nl/werk-en-inkomen/arbeidscontract-en-werktijden/checklist-arbeidscontract/',
      title: { en: 'Checklist for a contract, by Juridisch Loket (Dutch)', fa: 'فهرست بررسی قرارداد، از Juridisch Loket (به هلندی)' },
    },
  ],
  also: 'contract temporary permanent vast tijdelijk arbeidsovereenkomst arbeidscontract zero hours nulurencontract oproepcontract min-max uitzendbeding payroll detachering concurrentiebeding nevenwerk proeftijd fixed term قرارداد موقت دائمی ساعتی صفر ساعته پاره وقت نیمه وقت بنگاه',
  sections: [
    {
      id: 'kinds',
      title: { en: 'Which kind do I have?', fa: 'قرارداد من کدام نوع است؟' },
      points: {
        en: [
          'Permanent (vast, onbepaalde tijd): no end date. It gives you the most certainty, also for a mortgage or rental contract.',
          'Temporary (tijdelijk, bepaalde tijd): ends by itself on a date. The most usual first contract.',
          'Agency (uitzendovereenkomst): the agency employs you, you work at another company.',
          'Payroll or secondment (detachering): another company employs you and you work for a long time at one client. Ask who pays you, and when you are ill.',
          'On-call (oproepcontract, nul uren or min-max): you work and are paid when you are called.',
          'Freelance (zzp, overeenkomst van opdracht): not an employment contract. No paid holiday, no sick pay, no unemployment benefit.',
        ],
        fa: [
          'دائمی (vast, onbepaalde tijd): تاریخ پایان ندارد. بیشترین اطمینان را می‌دهد، برای وام مسکن یا اجارهٔ خانه هم.',
          'موقت (tijdelijk, bepaalde tijd): در تاریخ مشخصی خودش تمام می‌شود. رایج‌ترین قرارداد اول.',
          'بنگاه (uitzendovereenkomst): بنگاه شما را استخدام می‌کند و در شرکت دیگری کار می‌کنید.',
          'Payroll یا اعزام (detachering): شرکت دیگری استخدامتان می‌کند و مدت طولانی برای یک مشتری کار می‌کنید. بپرسید حقوق را چه کسی می‌دهد، در زمان بیماری هم.',
          'ساعتی و با تماس (oproepcontract، صفرساعته یا min-max): وقتی صدایتان کنند کار می‌کنید و پول می‌گیرید.',
          'فریلنس (zzp, overeenkomst van opdracht): قرارداد استخدام نیست. مرخصی با حقوق، حقوق بیماری و حقوق بیکاری ندارد.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/contract-en/types/default.aspx', title: { en: 'Each kind explained', fa: 'توضیح هر نوع (به انگلیسی)' } },
        {
          url: 'https://business.gov.nl/staff/hiring-and-secondment/hiring-an-employee-through-secondment/',
          title: { en: 'How secondment works', fa: 'اعزام (detachering) چطور است (به انگلیسی)' },
        },
      ],
      see: [{ href: '/articles/start-business#choose', title: { en: 'Freelancing: is it right for me?', fa: 'فریلنسری: به درد من می‌خورد؟' } }],
    },
    {
      id: 'temporary',
      title: { en: 'When does temporary become permanent?', fa: 'قرارداد موقت کی دائمی می‌شود؟' },
      points: {
        en: [
          'Normally with the fourth contract at one employer, or as soon as temporary contracts last more than 3 years together.',
          'A gap of more than 6 months starts the count again. From 1 January 2028 that gap becomes 3 years. A CAO can have other numbers.',
          'For a contract of 6 months or longer, the employer has to tell you in writing 1 month before the end whether you can stay. Too late? You can ask for compensation.',
          'You may ask for a permanent contract at any time. Ask about 2 months before the end, in writing.',
          'You keep working after the end date and nobody says anything? Then the contract normally goes on.',
        ],
        fa: [
          'معمولاً با قرارداد چهارم نزد یک کارفرما، یا وقتی قراردادهای موقت روی هم بیشتر از ۳ سال شود.',
          'فاصلهٔ بیشتر از ۶ ماه شمارش را از اول شروع می‌کند. از ۱ ژانویهٔ ۲۰۲۸ این فاصله ۳ سال می‌شود. CAO ممکن است عددهای دیگری داشته باشد.',
          'در قرارداد ۶ ماهه یا بیشتر، کارفرما باید ۱ ماه قبل از پایان کتبی بگوید می‌مانید یا نه. دیر گفت؟ می‌توانید جبران بخواهید.',
          'هر وقت خواستید می‌توانید قرارداد دائمی بخواهید. حدود ۲ ماه قبل از پایان، کتبی بپرسید.',
          'بعد از تاریخ پایان هم کار می‌کنید و کسی چیزی نمی‌گوید؟ پس قرارداد معمولاً ادامه پیدا می‌کند.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/work-and-income/employment-contract-and-working-hours/when-do-i-have-a-right-to-a-permanent-contract/',
          title: { en: 'When you have a right to a permanent contract', fa: 'کی حق قرارداد دائمی دارید (به انگلیسی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/themas/werk/hervormingen-arbeidsmarkt/meer-zekerheid-over-werk-en-inkomen-voor-flexwerkers',
          title: { en: 'What changes in 2028 (Dutch)', fa: 'چه چیزی در ۲۰۲۸ عوض می‌شود (به هلندی)' },
        },
      ],
    },
    {
      id: 'on-call',
      title: { en: 'Hourly and on-call work', fa: 'کار ساعتی و با تماس' },
      text: {
        en: ['Flexible for you and for the employer, but your income can go up and down. These rules protect you.'],
        fa: ['هم برای شما و هم برای کارفرما آزادی دارد، ولی درآمدتان ممکن است بالا و پایین برود. این قانون‌ها از شما محافظت می‌کنند.'],
      },
      points: {
        en: [
          'You have to be called at least 4 days before. Called later? You may say no. A CAO can make it 24 hours.',
          'Is the work cancelled within those 4 days? You are still paid for it.',
          'Each time you are called, you are paid for at least 3 hours, also if you work 1.',
          'After 12 months the employer has to offer you fixed hours, for the average you worked. You may refuse.',
          'Did you work about the same hours for 3 months? Then you can already claim that average if you are suddenly called less.',
          'You also get holiday days, 8% holiday pay and the minimum wage. From 1 January 2028 zero-hours contracts are only allowed for some groups, such as pupils and students.',
        ],
        fa: [
          'باید دست‌کم ۴ روز قبل صدایتان کنند. دیرتر گفتند؟ می‌توانید نه بگویید. CAO می‌تواند آن را ۲۴ ساعت کند.',
          'در همان ۴ روز کار را لغو کردند؟ باز هم پولش را می‌گیرید.',
          'هر بار که صدایتان کنند دست‌کم پول ۳ ساعت می‌گیرید، حتی اگر ۱ ساعت کار کنید.',
          'بعد از ۱۲ ماه کارفرما باید ساعت ثابت پیشنهاد بدهد، به اندازهٔ میانگین کار شما. می‌توانید قبول نکنید.',
          '۳ ماه تقریباً یک اندازه کار کرده‌اید؟ اگر ناگهان کمتر صدایتان کردند، می‌توانید همان میانگین را بخواهید.',
          'مرخصی، ۸٪ پول تعطیلات و حداقل دستمزد هم می‌گیرید. از ۱ ژانویهٔ ۲۰۲۸ قرارداد صفرساعته فقط برای بعضی گروه‌ها مجاز است، مثل دانش‌آموز و دانشجو.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/contract-en/types/zero-hours-contract/default.aspx', title: { en: 'Zero-hours contracts, by Work in NL', fa: 'قرارداد صفرساعته، از Work in NL (به انگلیسی)' } },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/arbeidsovereenkomst-en-cao/welke-contracten-zijn-er-voor-oproepkrachten',
          title: { en: 'Contracts for on-call workers (Dutch)', fa: 'قرارداد کارکنان با تماس (به هلندی)' },
        },
      ],
    },
    {
      id: 'agency',
      title: { en: 'The agency contract', fa: 'قرارداد بنگاه کاریابی' },
      text: {
        en: [
          'Your rights grow the longer you work for the same agency. In the first phase, of at most 52 weeks, the contract can stop quickly when the client does not need you any more (uitzendbeding). After that come temporary contracts, for at most 3 years. Then it is permanent.',
          'Ask for the CAO for agency workers. It says what you get when there is no work, when you are ill and for travel.',
        ],
        fa: [
          'هر چه بیشتر برای یک بنگاه کار کنید، حق شما بیشتر می‌شود. در مرحلهٔ اول، حداکثر ۵۲ هفته، اگر مشتری دیگر به شما نیاز نداشته باشد قرارداد می‌تواند سریع تمام شود (uitzendbeding). بعد قراردادهای موقت می‌آید، حداکثر ۳ سال. بعد از آن دائمی است.',
          'CAO کارکنان بنگاه را بخواهید. نوشته است وقتی کار نیست، وقتی بیمارید و برای رفت‌وآمد چه می‌گیرید.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/contract-en/types/employement-agency-agreement/default.aspx', title: { en: 'Agency contracts, by Work in NL', fa: 'قرارداد بنگاه، از Work in NL (به انگلیسی)' } },
        { url: 'https://www.juridischloket.nl/werk-en-inkomen/arbeidsvoorwaarden/rechten-uitzendkracht/', title: { en: 'Rights of agency workers (Dutch)', fa: 'حقوق کارکنان بنگاه (به هلندی)' } },
      ],
      see: [{ href: '/articles/find-a-job#agency', title: { en: 'Choosing an agency', fa: 'انتخاب بنگاه' } }],
    },
    {
      id: 'check',
      title: { en: 'What do I check before I sign?', fa: 'قبل از امضا چه چیزی را ببینم؟' },
      steps: {
        en: [
          'Names: the right company, your own name as in your passport, your job and the place of work.',
          'Start date, end date and hours per week, the notice period, and whether you may leave before the end date (tussentijds opzeggen).',
          'Pay: gross, per hour or month, with or without 8% holiday pay. And what is paid for travel, working from home and overtime.',
          'Probation (proeftijd): none in a contract of 6 months or less, at most 1 month up to 2 years, at most 2 months if longer or permanent.',
          'Holiday: 20 days a year is the legal minimum for full-time. 25 is common.',
          'The CAO and the pension. Is there none? Ask what you get instead.',
        ],
        fa: [
          'اسم‌ها: شرکت درست، اسم شما همان‌طور که در پاسپورت است، شغل و محل کار.',
          'تاریخ شروع، تاریخ پایان و ساعت کار در هفته، مهلت خبر دادن برای ترک کار، و اینکه قبل از تاریخ پایان می‌توانید بروید یا نه (tussentijds opzeggen).',
          'حقوق: ناخالص، ساعتی یا ماهانه، با ۸٪ پول تعطیلات یا بدون آن. و اینکه برای رفت‌وآمد، کار از خانه و اضافه‌کاری چه می‌دهند.',
          'دورهٔ آزمایشی (proeftijd): در قرارداد ۶ ماهه یا کمتر هیچ، تا ۲ سال حداکثر ۱ ماه، طولانی‌تر یا دائمی حداکثر ۲ ماه.',
          'مرخصی: حداقل قانونی برای تمام‌وقت سالی ۲۰ روز است. ۲۵ روز رایج است.',
          'CAO و بازنشستگی. ندارد؟ بپرسید به‌جایش چه می‌گیرید.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/werk-en-inkomen/arbeidscontract-en-werktijden/checklist-arbeidscontract/',
          title: { en: 'The full checklist (Dutch)', fa: 'فهرست کامل (به هلندی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/arbeidsovereenkomst-en-cao/hoelang-duurt-een-proeftijd',
          title: { en: 'How long probation may last (Dutch)', fa: 'دورهٔ آزمایشی چقدر است (به هلندی)' },
        },
      ],
      see: [{ href: '/job', title: { en: 'Your job, step by step, to tick off', fa: 'کار شما، قدم به قدم، با تیک زدن' } }, { href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
    },
    {
      id: 'clauses',
      title: { en: 'Which lines can hurt me later?', fa: 'کدام خط‌ها بعداً دردسر می‌شوند؟' },
      points: {
        en: [
          'No work for a competitor (concurrentiebeding). In a temporary contract it only counts if the employer writes down a strong reason. Ask to take it out or make it smaller.',
          'No contact with clients after you leave (relatiebeding). Read for how long.',
          'No second job (nevenwerk). The employer needs a good reason for this, such as your health or business secrets.',
          'Paying back training (studiekosten). Training that the law or the CAO requires has to be free for you.',
          'A fine (boete). Ask for what, and how much.',
          'A house, car or health insurance through work. Ask for a separate contract, and what happens when the job ends.',
        ],
        fa: [
          'کار نکردن برای رقیب (concurrentiebeding). در قرارداد موقت فقط وقتی معتبر است که کارفرما دلیل محکمی کتبی نوشته باشد. بخواهید حذف یا کوچک‌تر شود.',
          'ارتباط نداشتن با مشتری‌ها بعد از رفتن (relatiebeding). ببینید برای چه مدت است.',
          'نداشتن کار دوم (nevenwerk). کارفرما برای این به دلیل خوبی نیاز دارد، مثل سلامتی شما یا اسرار شرکت.',
          'پس دادن هزینهٔ آموزش (studiekosten). آموزشی که قانون یا CAO لازم می‌داند باید برای شما رایگان باشد.',
          'جریمه (boete). بپرسید برای چه و چقدر.',
          'خانه، ماشین یا بیمهٔ درمانی از طرف کار. قرارداد جدا بخواهید و بپرسید اگر کار تمام شود چه می‌شود.',
        ],
      },
      links: [
        { url: 'https://www.juridischloket.nl/werk-en-inkomen/arbeidsvoorwaarden/concurrentiebeding/', title: { en: 'Not working for a competitor (Dutch)', fa: 'کار نکردن برای رقیب (به هلندی)' } },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/arbeidsovereenkomst-en-cao/wat-is-een-concurrentiebeding',
          title: { en: 'When such a line counts (Dutch)', fa: 'این خط کی معتبر است (به هلندی)' },
        },
      ],
    },
    {
      id: 'cao',
      title: { en: 'What is a CAO, and do I have one?', fa: 'CAO چیست و من دارم؟' },
      text: {
        en: [
          'A CAO is an agreement between employers and unions for a company or a whole kind of work. It often has pay tables, extra days off and extra pay for evenings and weekends. It goes before your contract, unless the contract is better for you.',
          'Ask your employer which one applies. They have to let you see it. It often counts even if you are not a member of a union.',
          'A union (vakbond), such as FNV or CNV, checks contracts and payslips and helps with conflicts for its members. Join before there is a problem.',
        ],
        fa: [
          'CAO توافقی میان کارفرماها و اتحادیه‌ها برای یک شرکت یا یک رشتهٔ کاری است. اغلب جدول حقوق، مرخصی بیشتر و پول اضافه برای شب و آخر هفته دارد. بر قرارداد شما مقدم است، مگر اینکه قرارداد برایتان بهتر باشد.',
          'از کارفرما بپرسید کدام یکی برای شماست. باید آن را به شما نشان بدهد. اغلب حتی اگر عضو اتحادیه نباشید هم معتبر است.',
          'اتحادیه (vakbond) مثل FNV یا CNV برای اعضا قرارداد و فیش را بررسی می‌کند و در اختلاف کمک می‌کند. قبل از پیش آمدن مشکل عضو شوید.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/contract-en/cao-en/default.aspx', title: { en: 'CAO explained, by Work in NL', fa: 'توضیح CAO، از Work in NL (به انگلیسی)' } },
        { url: 'https://www.fnv.nl/cao-sector', title: { en: 'Find your CAO, by FNV (Dutch)', fa: 'CAO خود را پیدا کنید، از FNV (به هلندی)' } },
        { url: 'https://www.workinnl.nl/en/contract-en/cao-en/union/default.aspx', title: { en: 'What a union does', fa: 'اتحادیه چه کار می‌کند (به انگلیسی)' } },
      ],
      see: [{ href: '/articles/working-netherlands-complete-guide', title: { en: 'Your rights at work', fa: 'حقوق شما در محل کار' } }],
    },
  ],
}
