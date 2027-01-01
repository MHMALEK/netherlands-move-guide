/**
 * A job in the Netherlands from the search to the end: what to do, and when. A plan of its own, because it counts from
 * a job and not from the day someone arrived. The why stands in the articles, each step links to one with `see`.
 * `rule` is a time limit from the law, never a suggestion of ours. All text is `{ en, fa }`, without amounts of money.
 * Check again: each 1 January and 1 July, and the rules for flexible work that change on 1 January 2028.
 */
import { stepIn } from './paths.js'

export const JOB_STORAGE_KEY = 'hometo.checklist.v1.job'
export const JOB_CHECKED = '2027-01-01'
export const JOB_TITLE = { en: 'Your job, step by step', fa: 'کار شما، قدم به قدم' }

const see = (path, en, fa) => ({ href: `/articles/${path}`, title: { en, fa } })

/** What is different per kind of work. Read, not ticked. */
export const JOB_KINDS = [
  {
    id: 'agency',
    title: { en: 'You work through an agency', fa: 'از طریق بنگاه کار می‌کنید' },
    text: {
      en: 'The agency is your employer: it pays you, and you tell it when you are ill. In the first 52 weeks the work can stop quickly. Ask for the CAO for agency workers.',
      fa: 'بنگاه کارفرمای شماست: حقوق را می‌دهد و بیماری را هم به آن خبر می‌دهید. در ۵۲ هفتهٔ اول کار می‌تواند سریع تمام شود. CAO کارکنان بنگاه را بخواهید.',
    },
    link: {
      url: 'https://www.workinnl.nl/en/contract-en/types/employement-agency-agreement/default.aspx',
      title: { en: 'Work in NL: agency work', fa: 'کار از طریق بنگاه، از Work in NL (به انگلیسی)' },
    },
  },
  {
    id: 'on-call',
    title: { en: 'You work by the hour or on call', fa: 'ساعتی یا با تماس کار می‌کنید' },
    text: {
      en: 'You are called at least 4 days before, and paid for at least 3 hours each time. After 12 months the employer has to offer you fixed hours. Write down when you were called and how long you worked.',
      fa: 'دست‌کم ۴ روز قبل صدایتان می‌کنند و هر بار دست‌کم پول ۳ ساعت می‌گیرید. بعد از ۱۲ ماه کارفرما باید ساعت ثابت پیشنهاد بدهد. بنویسید کی صدایتان کردند و چقدر کار کردید.',
    },
    link: {
      url: 'https://www.workinnl.nl/en/contract-en/types/zero-hours-contract/default.aspx',
      title: { en: 'Work in NL: zero-hours contracts', fa: 'قرارداد صفرساعته، از Work in NL (به انگلیسی)' },
    },
  },
  {
    id: 'freelance',
    title: { en: 'You work for yourself', fa: 'برای خودتان کار می‌کنید' },
    text: {
      en: 'Register at KVK from 1 week before until 1 week after you start. File VAT, usually every 3 months, and income tax every year. There is no sick pay and usually no unemployment benefit.',
      fa: 'از ۱ هفته قبل تا ۱ هفته بعد از شروع در KVK ثبت کنید. برای btw معمولاً هر ۳ ماه و برای مالیات بر درآمد هر سال اظهارنامه بدهید. حقوق بیماری و معمولاً حقوق بیکاری ندارید.',
    },
    link: {
      url: 'https://business.gov.nl/starting-your-business/starting-as-a-self-employed-professional/get-started-as-a-freelancer-or-zzper/',
      title: { en: 'Business.gov.nl: start as a freelancer', fa: 'شروع فریلنسری، از Business.gov.nl (به انگلیسی)' },
    },
  },
  {
    id: 'permit',
    title: { en: 'Your residence permit is for this job', fa: 'اجازهٔ اقامت شما برای همین کار است' },
    text: {
      en: 'Do not change job, hours or pay, and do not resign, before you know what it does to your permit. The IND has to hear about changes within 4 weeks.',
      fa: 'تا نمی‌دانید چه اثری بر اقامتتان دارد، کار، ساعت یا حقوق را عوض نکنید و استعفا ندهید. تغییرها را باید تا ۴ هفته به IND خبر داد.',
    },
    link: { url: 'https://ind.nl/en/report-changes-in-situation', title: { en: 'IND: reporting a change', fa: 'IND: خبر دادن تغییر (به انگلیسی)' } },
  },
]

export const JOB_STAGES = [
  {
    id: 'search',
    title: { en: 'Looking for work', fa: 'دنبال کار گشتن' },
    note: { en: 'Count on a few months.', fa: 'چند ماه وقت در نظر بگیرید.' },
    steps: [
      {
        id: 'job-allowed',
        title: { en: 'Check that you may work', fa: 'ببینید اجازهٔ کار دارید' },
        summary: { en: 'Read the back of your residence card.', fa: 'پشت کارت اقامت را بخوانید.' },
        howTo: {
          en: '“Arbeid vrij toegestaan, TWV niet vereist” means any work. Something else? Tell employers early, because they have to arrange a permit first.\n\nCitizens of the EU, EEA and Switzerland may always work.',
          fa: '«Arbeid vrij toegestaan, TWV niet vereist» یعنی هر کاری. چیز دیگری نوشته؟ زود به کارفرما بگویید، چون اول باید مجوز بگیرد.\n\nشهروندان اتحادیهٔ اروپا، EEA و سوئیس همیشه اجازهٔ کار دارند.',
        },
        officialLink: { url: 'https://ind.nl/en/residence-permits/work', title: { en: 'IND: permits for work', fa: 'IND: اجازه‌های کار (به انگلیسی)' } },
        see: see('find-a-job#allowed', 'Before you start looking', 'قبل از شروع جست‌وجو'),
      },
      {
        id: 'job-diploma',
        title: { en: 'Look up the Dutch level of your diploma', fa: 'سطح هلندی مدرکتان را پیدا کنید' },
        summary: { en: 'It is free to look up. An official evaluation is often not needed.', fa: 'جست‌وجو رایگان است. ارزیابی رسمی اغلب لازم نیست.' },
        howTo: {
          en: 'Put the level (mbo, hbo or wo) in your CV.\n\nIs your job protected, such as nurse, doctor or teacher? Then contact the authority for that job now. It can take years.',
          fa: 'سطح (mbo، hbo یا wo) را در رزومه بنویسید.\n\nشغل شما محافظت‌شده است، مثل پرستار، پزشک یا معلم؟ پس همین حالا با مرجع آن شغل تماس بگیرید. ممکن است چند سال طول بکشد.',
        },
        officialLink: { url: 'https://www.idw.nl/en/to-work', title: { en: 'IDW: working with a foreign diploma', fa: 'IDW: کار با مدرک خارجی (به انگلیسی)' } },
        see: see('foreign-diploma', 'Using a foreign diploma', 'استفاده از مدرک خارجی'),
      },
      {
        id: 'job-apply',
        title: { en: 'Make a Dutch CV and start applying', fa: 'رزومهٔ هلندی بسازید و درخواست بدهید' },
        summary: { en: 'At most 2 pages, and a letter for each job.', fa: 'حداکثر ۲ صفحه، و یک نامه برای هر کار.' },
        howTo: {
          en: 'Use job sites, agencies and people you know at the same time. Write to companies that have no advert too.\n\nNever pay for a job.',
          fa: 'هم‌زمان از سایت‌ها، بنگاه‌ها و آشناها استفاده کنید. به شرکت‌هایی که آگهی ندارند هم پیام بدهید.\n\nهیچ‌وقت برای کار گرفتن پول ندهید.',
        },
        officialLink: {
          url: 'https://www.workinnl.nl/en/employment/finding-work/default.aspx',
          title: { en: 'Work in NL: finding work', fa: 'پیدا کردن کار، از Work in NL (به انگلیسی)' },
        },
        see: see('find-a-job', 'Sites, CV, interview and fake offers', 'سایت‌ها، رزومه، مصاحبه و آگهی جعلی'),
      },
    ],
  },
  {
    id: 'sign',
    title: { en: 'Before you sign', fa: 'قبل از امضا' },
    note: { en: 'Take a few days. Nobody may rush you.', fa: 'چند روز وقت بگذارید. کسی حق ندارد عجله‌تان بدهد.' },
    steps: [
      {
        id: 'job-contract',
        title: { en: 'Read the whole contract', fa: 'کل قرارداد را بخوانید' },
        summary: { en: 'Get it in writing first, and read it at home.', fa: 'اول کتبی بگیرید و در خانه بخوانید.' },
        howTo: {
          en: 'Look at: who your employer is, how long, how many hours, the pay, the probation period, holiday and notice.\n\nRead twice: no work for a competitor, no second job, paying back training, a house through work.',
          fa: 'ببینید: کارفرما کیست، چه مدت، چند ساعت، حقوق، دورهٔ آزمایشی، مرخصی و مهلت خبر دادن.\n\nدو بار بخوانید: کار نکردن برای رقیب، نداشتن کار دوم، پس دادن هزینهٔ آموزش، خانه از طرف کار.',
        },
        officialLink: {
          url: 'https://www.juridischloket.nl/werk-en-inkomen/arbeidscontract-en-werktijden/checklist-arbeidscontract/',
          title: { en: 'Juridisch Loket: checklist (Dutch)', fa: 'Juridisch Loket: فهرست بررسی (به هلندی)' },
        },
        see: see('work-contracts#check', 'What to check before you sign', 'قبل از امضا چه چیزی را ببینم'),
      },
      {
        id: 'job-cao',
        title: { en: 'Ask which CAO and pension you get', fa: 'بپرسید کدام CAO و بازنشستگی را دارید' },
        summary: { en: 'A CAO often gives you more than the contract says.', fa: 'CAO اغلب بیشتر از قرارداد به شما می‌دهد.' },
        howTo: {
          en: 'Find your job in the pay table of the CAO and compare. Is there no pension? Ask for a higher pay instead.',
          fa: 'شغل خودتان را در جدول حقوق CAO پیدا و مقایسه کنید. بازنشستگی ندارد؟ به‌جایش حقوق بالاتر بخواهید.',
        },
        officialLink: {
          url: 'https://www.workinnl.nl/en/contract-en/cao-en/default.aspx',
          title: { en: 'Work in NL: what a CAO is', fa: 'CAO چیست، از Work in NL (به انگلیسی)' },
        },
        see: see('work-contracts#cao', 'What is a CAO, and do I have one?', 'CAO چیست و من دارم؟'),
      },
      {
        id: 'job-old',
        title: { en: 'Only now end your old job', fa: 'تازه حالا کار قبلی را تمام کنید' },
        summary: { en: 'First the new signature, then the old notice.', fa: 'اول امضای تازه، بعد خبر دادن به کار قبلی.' },
        rule: { en: 'Usually 1 month before you leave', fa: 'معمولاً ۱ ماه قبل از رفتن' },
        howTo: {
          en: 'Give notice in writing. It usually counts from the first day of the next month. A temporary contract can often not be ended early: read it first.',
          fa: 'کتبی خبر بدهید. این مدت معمولاً از اول ماه بعد حساب می‌شود. قرارداد موقت را اغلب نمی‌شود زودتر تمام کرد: اول آن را بخوانید.',
        },
        officialLink: {
          url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/what-do-i-need-to-check-if-i-want-to-leave-my-job/',
          title: { en: 'Juridisch Loket: before you leave', fa: 'Juridisch Loket: قبل از رفتن (به انگلیسی)' },
        },
        see: see('losing-your-job#leave', 'I want to leave myself', 'خودم می‌خواهم بروم'),
      },
    ],
  },
  {
    id: 'start',
    title: { en: 'The first month', fa: 'ماه اول' },
    note: { en: 'Most mistakes are found on the first payslip.', fa: 'بیشتر اشتباه‌ها در اولین فیش پیدا می‌شود.' },
    steps: [
      {
        id: 'job-first-day',
        title: { en: 'Bring your ID and BSN', fa: 'کارت شناسایی و BSN را ببرید' },
        summary: { en: 'Your employer has to see the original, and may copy it. They may never keep it.', fa: 'کارفرما باید اصل آن را ببیند و می‌تواند کپی بگیرد. هیچ‌وقت اجازه ندارد آن را نگه دارد.' },
        howTo: {
          en: 'You also fill in a form for payroll tax (loonheffingen). Say yes to the tax credit (loonheffingskorting) at one job only. At two jobs you would have to pay back later.',
          fa: 'فرم مالیات حقوق (loonheffingen) را هم پر می‌کنید. به تخفیف مالیاتی (loonheffingskorting) فقط در یک کار بله بگویید. اگر در دو کار بگویید، بعداً باید پول پس بدهید.',
        },
        officialLink: {
          url: 'https://business.gov.nl/staff/employing-staff/employing-staff-in-the-netherlands/',
          title: { en: 'Business.gov.nl: what an employer has to do', fa: 'وظیفهٔ کارفرما، از Business.gov.nl (به انگلیسی)' },
        },
        see: see('taxes#pay', 'Tax on your pay', 'مالیات حقوق شما'),
      },
      {
        id: 'job-hours',
        title: { en: 'Start a list of your hours', fa: 'فهرست ساعت‌هایتان را شروع کنید' },
        summary: { en: 'Two minutes a day. It is your best proof if something goes wrong.', fa: 'روزی دو دقیقه. اگر مشکلی پیش بیاید بهترین مدرک شماست.' },
        howTo: {
          en: 'Write the start, the end and the breaks in your phone. Keep the contract, rosters and messages in one folder that is not on a work computer.',
          fa: 'شروع، پایان و استراحت‌ها را در گوشی بنویسید. قرارداد، برنامهٔ کار و پیام‌ها را در یک پوشه نگه دارید که روی کامپیوتر شرکت نباشد.',
        },
        officialLink: {
          url: 'https://business.gov.nl/staff/terms-of-employment/working-hours-act/',
          title: { en: 'Business.gov.nl: working hours', fa: 'ساعت کار، از Business.gov.nl (به انگلیسی)' },
        },
        see: see('working-netherlands-complete-guide#hours', 'How long may I work?', 'چند ساعت می‌شود کار کرد؟'),
      },
      {
        id: 'job-payslip',
        title: { en: 'Check your first payslip', fa: 'اولین فیش حقوقی را بررسی کنید' },
        summary: { en: 'Hours, pay per hour, holiday pay, and what is taken off.', fa: 'ساعت‌ها، دستمزد ساعتی، پول تعطیلات و چیزهای کم‌شده.' },
        howTo: {
          en: 'Is something wrong? Send an email the same week. Keep every payslip.',
          fa: 'چیزی اشتباه است؟ همان هفته ایمیل بزنید. همهٔ فیش‌ها را نگه دارید.',
        },
        officialLink: {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/arbeidsovereenkomst-en-cao/wat-staat-er-op-mijn-loonstrook',
          title: { en: 'What is on a payslip (Dutch)', fa: 'روی فیش حقوقی چه نوشته است (به هلندی)' },
        },
        see: see('working-netherlands-complete-guide#pay', 'Is my pay right?', 'حقوقم درست است؟'),
      },
      {
        id: 'job-allowances',
        title: { en: 'Pass on your new income for toeslagen', fa: 'درآمد تازه را برای toeslagen خبر بدهید' },
        summary: { en: 'Do you get an allowance for rent, healthcare or childcare? Then change your income now.', fa: 'کمک‌هزینهٔ اجاره، درمان یا مهدکودک می‌گیرید؟ پس درآمد را همین حالا عوض کنید.' },
        rule: { en: 'Within 4 weeks after the change', fa: 'تا ۴ هفته بعد از تغییر' },
        howTo: {
          en: 'You do it online with your DigiD. If you wait, you may have to pay a lot back in one go.',
          fa: 'اینترنتی با DigiD انجام می‌شود. اگر صبر کنید، شاید مجبور شوید یک‌جا پول زیادی پس بدهید.',
        },
        officialLink: {
          url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/individuals/benefits/how_do_benefits_work/i_want_to_submit_a_change/what_changes_do_i_have_to_submit',
          title: { en: 'Dienst Toeslagen: changes to report', fa: 'Dienst Toeslagen: چه تغییرهایی را خبر بدهید (به انگلیسی)' },
        },
        see: { href: '/articles/which-allowances', title: { en: 'Which allowances can I get?', fa: 'چه کمک‌هزینه‌هایی می‌توانم بگیرم؟' } },
      },
    ],
  },
  {
    id: 'year',
    title: { en: 'Every year', fa: 'هر سال' },
    note: { en: 'Four short moments.', fa: 'چهار کار کوتاه.' },
    steps: [
      {
        id: 'job-minimum',
        title: { en: 'January and July: compare with the minimum wage', fa: 'ژانویه و ژوئیه: با حداقل دستمزد مقایسه کنید' },
        summary: { en: 'The minimum goes up, and your pay may never be lower.', fa: 'حداقل بالا می‌رود و حقوق شما هیچ‌وقت نباید کمتر باشد.' },
        howTo: {
          en: 'Compare your gross pay per hour, without holiday pay, with the amount for your age.',
          fa: 'حقوق ناخالص ساعتی، بدون پول تعطیلات، را با مبلغ سن خودتان مقایسه کنید.',
        },
        officialLink: {
          url: 'https://www.government.nl/themes/work/minimum-wage/minimum-wage-amounts',
          title: { en: 'The minimum wage now', fa: 'حداقل دستمزد امروز (به انگلیسی)' },
        },
        see: see('working-netherlands-complete-guide#not-paid', 'I am not paid, or too little', 'حقوقم را نمی‌دهند یا کم می‌دهند'),
      },
      {
        id: 'job-tax',
        title: { en: 'March and April: file your tax return', fa: 'مارس و آوریل: اظهارنامهٔ مالیاتی بدهید' },
        summary: { en: 'You need the jaaropgaaf from your employer.', fa: 'به jaaropgaaf کارفرما نیاز دارید.' },
        rule: { en: 'Before 1 May, if you got a letter asking for it', fa: 'قبل از ۱ مه، اگر نامهٔ آن آمده است' },
        howTo: {
          en: 'No letter? File one anyway if you worked only part of the year. You often get money back.',
          fa: 'نامه نیامده؟ اگر فقط بخشی از سال کار کرده‌اید باز هم بدهید. اغلب پول پس می‌گیرید.',
        },
        officialLink: {
          url: 'https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/filing-an-online-tax-return-in-4-steps',
          title: { en: 'Belastingdienst: filing in 4 steps', fa: 'Belastingdienst: اظهارنامه در ۴ قدم (به انگلیسی)' },
        },
        see: see('taxes#return', 'The tax return', 'اظهارنامهٔ مالیاتی'),
      },
      {
        id: 'job-holiday',
        title: { en: 'Before summer: use last year’s holiday', fa: 'قبل از تابستان: مرخصی سال قبل را استفاده کنید' },
        summary: { en: 'The legal days of last year run out.', fa: 'روزهای قانونی سال قبل از بین می‌رود.' },
        rule: { en: 'Before 1 July', fa: 'قبل از ۱ ژوئیه' },
        howTo: {
          en: 'Ask how many you have left, and ask for the days in writing. Your employer has 2 weeks to object, and needs a serious reason.',
          fa: 'بپرسید چند روز مانده و کتبی مرخصی بخواهید. کارفرما ۲ هفته برای مخالفت وقت دارد و دلیل جدی لازم دارد.',
        },
        officialLink: {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/vakantiedagen-en-vakantiegeld/hoe-kan-ik-mijn-vakantiedagen-opnemen',
          title: { en: 'Taking your holiday (Dutch)', fa: 'استفاده از مرخصی (به هلندی)' },
        },
        see: see('working-netherlands-complete-guide#days-off', 'Holiday and public holidays', 'مرخصی و تعطیلات رسمی'),
      },
      {
        id: 'job-pension',
        title: { en: 'Once a year: look at your pension', fa: 'سالی یک بار: بازنشستگی را ببینید' },
        summary: { en: 'All pensions from all your Dutch jobs are on one site.', fa: 'بازنشستگی همهٔ کارهای شما در هلند در یک سایت است.' },
        howTo: {
          en: 'Log in with your DigiD. Did you change jobs? Ask your new pension fund whether moving the old pension is better for you.',
          fa: 'با DigiD وارد شوید. کار را عوض کرده‌اید؟ از صندوق تازه بپرسید انتقال بازنشستگی قبلی برایتان بهتر است یا نه.',
        },
        officialLink: { url: 'https://www.mijnpensioenoverzicht.nl/en', title: { en: 'See your pension', fa: 'بازنشستگی خود را ببینید (به انگلیسی)' } },
      },
    ],
  },
  {
    id: 'end',
    title: { en: 'When the job ends', fa: 'وقتی کار تمام می‌شود' },
    note: { en: 'The time limits here are short. Do these in order.', fa: 'مهلت‌ها اینجا کوتاه است. به ترتیب انجام بدهید.' },
    steps: [
      {
        id: 'job-renew',
        title: { en: 'Temporary contract: ask whether you can stay', fa: 'قرارداد موقت: بپرسید می‌مانید یا نه' },
        summary: { en: 'Ask about 2 months before the end, and start looking in any case.', fa: 'حدود ۲ ماه قبل از پایان بپرسید و به هر حال جست‌وجو را شروع کنید.' },
        rule: { en: 'The employer tells you in writing at least 1 month before the end', fa: 'کارفرما دست‌کم ۱ ماه قبل از پایان کتبی خبر می‌دهد' },
        howTo: {
          en: 'This counts for contracts of 6 months or longer. Too late or not at all? You can ask for compensation.',
          fa: 'این برای قرارداد ۶ ماهه یا بیشتر است. دیر گفت یا اصلاً نگفت؟ می‌توانید جبران بخواهید.',
        },
        officialLink: {
          url: 'https://www.juridischloket.nl/en/work-and-income/employment-contract-and-working-hours/when-do-i-have-a-right-to-a-permanent-contract/',
          title: { en: 'Juridisch Loket: permanent contract', fa: 'Juridisch Loket: قرارداد دائمی (به انگلیسی)' },
        },
        see: see('work-contracts#temporary', 'When temporary becomes permanent', 'قرارداد موقت کی دائمی می‌شود'),
      },
      {
        id: 'job-no-sign',
        title: { en: 'Do not sign at once', fa: 'فوری امضا نکنید' },
        summary: { en: 'Let someone read the agreement first. That is normal, also for your employer.', fa: 'اول بگذارید کسی توافق‌نامه را بخواند. این برای کارفرما هم عادی است.' },
        rule: { en: 'Signed already? Take it back within 2 weeks', fa: 'امضا کرده‌اید؟ تا ۲ هفته پس بگیرید' },
        howTo: {
          en: 'The Juridisch Loket helps for free. Are you ill, or does your permit depend on this job? Say that first.\n\nYou do not agree with a dismissal? You have 2 months to go to a judge.',
          fa: 'Juridisch Loket رایگان کمک می‌کند. بیمارید یا اقامتتان به این کار وصل است؟ اول همین را بگویید.\n\nاخراج را قبول ندارید؟ ۲ ماه برای رفتن پیش قاضی وقت دارید.',
        },
        officialLink: {
          url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/what-do-i-need-to-do-if-i-am-dismissed/',
          title: { en: 'Juridisch Loket: you are dismissed', fa: 'Juridisch Loket: اخراج شده‌اید (به انگلیسی)' },
        },
        see: see('losing-your-job#agreement', 'They want me to sign an agreement', 'می‌خواهند توافق‌نامه امضا کنم'),
      },
      {
        id: 'job-ww',
        title: { en: 'Ask for unemployment benefit (WW)', fa: 'حقوق بیکاری (WW) درخواست کنید' },
        summary: { en: 'At the UWV, with your DigiD.', fa: 'در UWV، با DigiD.' },
        rule: { en: 'From 1 week before until 1 week after your first day without work', fa: 'از ۱ هفته قبل تا ۱ هفته بعد از اولین روز بیکاری' },
        howTo: {
          en: 'You need to have worked in at least 26 of the last 36 weeks. Not enough? Go to your municipality at once and ask about bijstand. Does your permit allow that? Ask the IND first.',
          fa: 'باید در ۳۶ هفتهٔ آخر دست‌کم ۲۶ هفته کار کرده باشید. کافی نیست؟ فوری به شهرداری بروید و دربارهٔ bijstand بپرسید. اقامت شما آن را اجازه می‌دهد؟ اول از IND بپرسید.',
        },
        officialLink: {
          url: 'https://www.uwv.nl/en/individuals/unemployment-benefit/applying-for',
          title: { en: 'UWV: apply for WW', fa: 'UWV: درخواست WW (به انگلیسی)' },
        },
        see: see('losing-your-job#benefit', 'Unemployment benefit (WW)', 'حقوق بیکاری (WW)'),
      },
      {
        id: 'job-ind',
        title: { en: 'Permit for this job? Tell the IND', fa: 'اقامت شما برای همین کار است؟ به IND خبر بدهید' },
        summary: { en: 'A highly skilled migrant has 3 months to find a new job, or 6 after 2 years with this permit.', fa: 'مهاجر متخصص ۳ ماه برای پیدا کردن کار تازه وقت دارد، یا ۶ ماه اگر ۲ سال این اقامت را داشته است.' },
        rule: { en: 'Within 4 weeks', fa: 'تا ۴ هفته' },
        howTo: {
          en: 'Do this yourself, even if your employer reports it too. The search time starts on the day your contract ends, and is never longer than your permit.\n\nYou do not have to report it if you may do any work.',
          fa: 'خودتان خبر بدهید، حتی اگر کارفرما هم خبر می‌دهد. این مدت از روز پایان قرارداد شروع می‌شود و هیچ‌وقت بیشتر از اعتبار اقامت نیست.\n\nاگر اجازهٔ هر کاری را دارید لازم نیست خبر بدهید.',
        },
        officialLink: { url: 'https://ind.nl/en/report-changes-in-situation', title: { en: 'IND: reporting a change', fa: 'IND: خبر دادن تغییر (به انگلیسی)' } },
        see: see('losing-your-job#no-benefit', 'No WW, or my permit depends on the job', 'WW ندارم یا اقامتم به کارم وصل است'),
      },
      {
        id: 'job-last-pay',
        title: { en: 'Check your last pay', fa: 'آخرین حقوق را بررسی کنید' },
        summary: { en: 'Pay, holiday days left, holiday pay and the transition payment.', fa: 'حقوق، مرخصی‌های مانده، پول تعطیلات و transitievergoeding.' },
        rule: { en: 'For the transition payment: go to a judge within 3 months', fa: 'برای transitievergoeding: تا ۳ ماه پیش قاضی بروید' },
        howTo: {
          en: 'You usually get a transition payment when the employer ends the job, also after a temporary contract. Not there? Ask in writing.\n\nAsk for a reference (getuigschrift) as well.',
          fa: 'وقتی کارفرما کار را تمام می‌کند معمولاً transitievergoeding می‌گیرید، بعد از قرارداد موقت هم. نیامده؟ کتبی بخواهید.\n\nگواهی کار (getuigschrift) هم بخواهید.',
        },
        officialLink: {
          url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/do-i-have-a-right-to-a-transition-payment/',
          title: { en: 'Juridisch Loket: transition payment', fa: 'Juridisch Loket: پرداخت پایان کار (به انگلیسی)' },
        },
        see: see('losing-your-job#last-pay', 'What my employer still owes me', 'کارفرما هنوز چه چیزی بدهکار است'),
      },
    ],
  },
].map((stage) => ({ ...stage, steps: stage.steps.map((step) => ({ ...step, checkedOn: JOB_CHECKED })) }))

export const JOB_STEPS = JOB_STAGES.flatMap((stage) => stage.steps)

export const jobStages = (language) => JOB_STAGES.map((stage) => ({ ...stage, steps: stage.steps.map((step) => stepIn(step, language)) }))
