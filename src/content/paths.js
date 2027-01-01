/**
 * The plan per reason for coming: work, study, or a partner or family. Each one is the settle-in plan
 * with other first steps, and without the steps that are not for that person. `/global` stays the plan for everyone.
 *
 * All text is `{ en, fa }`. A step has a `window` (see suggestedTimes.js) or stands under "no fixed time".
 * `rule` is an official time limit that does not count from arrival, so it never gets a date.
 * Every claim follows the linked page. `checkedOn` is the day someone last compared them.
 */
import { inLanguage } from './usefulPages.js'

const CHECKED = '2026-12-29'

const MVV_STEP = {
  id: 'path-mvv',
  window: 'early',
  title: { en: 'Collect your entry visa (MVV)', fa: 'ویزای ورود (MVV) را بگیرید' },
  summary: {
    en: 'Only if your nationality needs one. The IND page has the check.',
    fa: 'فقط اگر برای ملیت شما لازم باشد. در صفحهٔ IND می‌توانید ببینید.',
  },
  rule: { en: 'Within 3 months of the IND decision', fa: 'تا ۳ ماه بعد از تصمیم IND' },
  deadline: {
    en: 'Within 3 months of the decision. After that you have to apply and pay again.',
    fa: 'تا ۳ ماه بعد از تصمیم. بعد از آن باید دوباره درخواست بدهید و دوباره هزینه بپردازید.',
  },
  howTo: {
    en: 'When the decision is positive, make an appointment at the Dutch embassy or consulate that you named in the application.\n\nThe MVV is valid for 90 days. Travel to the Netherlands within those days, so book your flight after you have it.',
    fa: 'وقتی جواب مثبت شد، از سفارت یا کنسولگری هلند که در درخواست نوشته‌اید وقت بگیرید.\n\nاعتبار MVV ۹۰ روز است و باید در همین مدت به هلند سفر کنید. پس بلیت را بعد از گرفتن آن بخرید.',
  },
  officialLink: {
    url: 'https://ind.nl/en/provisional-residence-permit-mvv',
    title: { en: 'IND: entry visa (MVV)', fa: 'صفحهٔ IND دربارهٔ MVV' },
  },
  checkedOn: CHECKED,
}

const WORK_STEPS = [
  {
    id: 'work-permit',
    window: 'early',
    title: { en: 'Check which permit your job needs', fa: 'ببینید کار شما چه اجازه‌ای لازم دارد' },
    summary: {
      en: 'Citizens of the EU, EEA and Switzerland are free to work and need no permit. Everyone else needs the permit that fits the job.',
      fa: 'شهروندان اتحادیهٔ اروپا، EEA و سوئیس آزادند کار کنند و اجازهٔ اقامت لازم ندارند. بقیه باید اجازه‌ای بگیرند که به کارشان می‌خورد.',
    },
    deadline: { en: 'Before you sign or resign from your job now.', fa: 'قبل از امضای قرارداد یا استعفا از کار فعلی.' },
    howTo: {
      en: 'Ask your employer which permit they will apply for.\n\nFor a highly skilled migrant (kennismigrant), only an employer that IND recognises as a sponsor can apply. You can look the company up yourself: https://ind.nl/en/public-register-recognised-sponsors\n\nIs your employer not in that register, or does your salary not reach the amount IND asks? IND lists the other work permits here: https://ind.nl/en/residence-permits/work',
      fa: 'از کارفرما بپرسید برای کدام اجازه درخواست می‌دهد.\n\nبرای «نیروی متخصص» (kennismigrant) فقط کارفرمایی می‌تواند درخواست بدهد که IND آن را به‌عنوان اسپانسر قبول کرده باشد. نام شرکت را خودتان هم می‌توانید در این فهرست پیدا کنید: https://ind.nl/en/public-register-recognised-sponsors\n\nاگر شرکت در فهرست نیست یا حقوق شما به مبلغ لازم نمی‌رسد، اجازه‌های کاری دیگر اینجاست: https://ind.nl/en/residence-permits/work',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
      title: { en: 'IND: highly skilled migrant', fa: 'صفحهٔ IND: نیروی متخصص' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'work-apply',
    window: 'early',
    title: { en: 'Give your employer what the application needs', fa: 'مدارک درخواست را به کارفرما بدهید' },
    summary: {
      en: 'Your employer applies for the entry visa and the residence permit in one go. You send the documents.',
      fa: 'کارفرما برای ویزای ورود و اجازهٔ اقامت یک‌جا درخواست می‌دهد. شما مدارک را می‌فرستید.',
    },
    deadline: {
      en: 'IND decides within 90 days, so start as soon as you have the contract.',
      fa: 'IND تا ۹۰ روز وقت دارد تصمیم بگیرد. پس همین که قرارداد را گرفتید شروع کنید.',
    },
    howTo: {
      en: 'Ask your employer for the list of documents, and who pays the fee.\n\nCheck your passport: it has to be valid for at least 6 more months.\n\nDo not end your rent or book a flight before the decision.',
      fa: 'فهرست مدارک را از کارفرما بگیرید و بپرسید هزینه را چه کسی می‌پردازد.\n\nپاسپورت را نگاه کنید: باید دست‌کم ۶ ماه دیگر اعتبار داشته باشد.\n\nتا جواب نیامده، خانه را پس ندهید و بلیت نخرید.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
      title: { en: 'IND: highly skilled migrant', fa: 'صفحهٔ IND: نیروی متخصص' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'work-family',
    window: 'early',
    title: { en: 'Is your partner or child coming too?', fa: 'همسر یا فرزندتان هم می‌آید؟' },
    summary: {
      en: 'Each of them needs a residence permit of their own, unless they are an EU, EEA or Swiss citizen.',
      fa: 'هر کدام اجازهٔ اقامت جدا لازم دارند، مگر این‌که شهروند اتحادیهٔ اروپا، EEA یا سوئیس باشند.',
    },
    deadline: {
      en: 'Ask before your employer sends your own application.',
      fa: 'قبل از این‌که کارفرما درخواست شما را بفرستد بپرسید.',
    },
    howTo: {
      en: 'Ask your employer whether they also apply for your family. A recognised sponsor can do that. If not, you apply yourself.\n\nYour partner is usually allowed to work if you are allowed to work.\n\nStart early with marriage and birth certificates: they often have to be legalised and translated.\n\nYour partner can follow the plan “With or to my partner or family” on this site.',
      fa: 'از کارفرما بپرسید آیا برای خانواده هم درخواست می‌دهد. اسپانسر تأییدشده می‌تواند این کار را بکند. اگر نکند، خودتان درخواست می‌دهید.\n\nمعمولاً اگر شما اجازهٔ کار داشته باشید، همسرتان هم اجازهٔ کار دارد.\n\nسند ازدواج و شناسنامهٔ بچه‌ها را زود آماده کنید، چون اغلب باید تأیید (legalisation) و ترجمه شوند.\n\nهمسرتان می‌تواند مسیر «با همسر یا خانواده» را در همین سایت دنبال کند.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/family-and-partner',
      title: { en: 'IND: family and partner', fa: 'صفحهٔ IND: خانواده و همسر' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'work-start',
    window: 'firstDays',
    title: { en: 'Check that you may start working', fa: 'مطمئن شوید که اجازهٔ شروع کار دارید' },
    summary: {
      en: 'You can often start before you have the card, if the positive decision says so.',
      fa: 'اگر در جواب مثبت نوشته شده باشد، اغلب قبل از گرفتن کارت هم می‌توانید کار را شروع کنید.',
    },
    deadline: {
      en: 'Make the IND appointment within 2 weeks after your employer received the positive decision.',
      fa: 'تا ۲ هفته بعد از این‌که جواب مثبت به کارفرما رسید، از IND وقت بگیرید.',
    },
    howTo: {
      en: 'Ask your employer for a copy of the positive decision and keep it with you.\n\nMake an appointment with IND to collect the card, or to have your fingerprints and photo taken if that still has to be done.',
      fa: 'یک کپی از جواب مثبت را از کارفرما بگیرید و همراه خود داشته باشید.\n\nاز IND برای گرفتن کارت وقت بگیرید. اگر هنوز اثر انگشت و عکس نداده‌اید، برای آن وقت بگیرید.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
      title: { en: 'IND: highly skilled migrant', fa: 'صفحهٔ IND: نیروی متخصص' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'work-expat-scheme',
    window: 'firstMonth',
    title: { en: 'Ask about the Expat Scheme (30% facility)', fa: 'دربارهٔ تخفیف مالیاتی ۳۰٪ (Expat Scheme) بپرسید' },
    summary: {
      en: 'Part of your salary can be free of tax, if you were hired from abroad and meet the conditions.',
      fa: 'اگر از خارج استخدام شده باشید و شرایط را داشته باشید، بخشی از حقوق شما می‌تواند بدون مالیات باشد.',
    },
    deadline: {
      en: 'Ask before you agree on the salary, and apply soon after you start.',
      fa: 'قبل از توافق سر حقوق بپرسید و کمی بعد از شروع کار درخواست بدهید.',
    },
    howTo: {
      en: 'You and your employer apply together at the Tax Administration (Belastingdienst). Your employer does not have to agree to it, so ask and get it in writing.\n\nThere are conditions, such as a minimum salary. In general the highest rate goes from 30% to 27% on 1 January 2027. The page says what applies to you.',
      fa: 'شما و کارفرما با هم از ادارهٔ مالیات (Belastingdienst) درخواست می‌کنید. کارفرما مجبور نیست قبول کند. پس بپرسید و جواب را کتبی بگیرید.\n\nاین طرح شرط‌هایی دارد، مثل حداقل حقوق. به‌طور کلی سقف آن از ۱ ژانویهٔ ۲۰۲۷ از ۳۰٪ به ۲۷٪ می‌رسد. در صفحهٔ رسمی ببینید برای شما کدام است.',
    },
    officialLink: {
      url: 'https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/coming-to-work-in-the-netherlands-30-percent-facility',
      title: { en: 'Tax Administration: the 30% facility', fa: 'صفحهٔ ادارهٔ مالیات دربارهٔ طرح ۳۰٪' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'work-job-change',
    title: { en: 'If you lose or change your job', fa: 'اگر کارتان را از دست دادید یا عوض کردید' },
    summary: {
      en: 'Your permit depends on your job, so IND has to know. You get time to find a new one.',
      fa: 'اقامت شما به کارتان وابسته است، پس IND باید خبر داشته باشد. برای پیدا کردن کار تازه وقت دارید.',
    },
    rule: { en: 'Tell IND within 4 weeks of the change', fa: 'تا ۴ هفته بعد از تغییر به IND خبر بدهید' },
    deadline: {
      en: 'Tell IND within 4 weeks: https://ind.nl/en/report-changes-in-situation',
      fa: 'تا ۴ هفته به IND خبر بدهید.',
    },
    howTo: {
      en: 'As a highly skilled migrant you have up to 3 months to find a new job. It counts from the day your contract ends. If you became unemployed on or after 22 May 2026 and have had the permit for at least 2 years, it is up to 6 months. It is never longer than your permit is valid.\n\nThe new employer has to be a sponsor that IND recognises too.\n\nReport the change here: https://ind.nl/en/report-changes-in-situation\n\nDo not sign a dismissal agreement before you have had advice. The Legal Desk (Juridisch Loket) is free to ask: https://www.juridischloket.nl',
      fa: 'نیروی متخصص تا ۳ ماه وقت دارد کار تازه پیدا کند. این مدت از روز پایان قرارداد حساب می‌شود. اگر از ۲۲ مهٔ ۲۰۲۶ به بعد بیکار شده باشید و دست‌کم ۲ سال این اقامت را داشته باشید، تا ۶ ماه وقت دارید. این مدت هیچ‌وقت از اعتبار کارت اقامت بیشتر نمی‌شود.\n\nکارفرمای تازه هم باید اسپانسر تأییدشدهٔ IND باشد.\n\nتغییر را اینجا گزارش کنید: https://ind.nl/en/report-changes-in-situation\n\nقبل از مشورت، توافق‌نامهٔ پایان کار را امضا نکنید. پرسیدن از Juridisch Loket رایگان است: https://www.juridischloket.nl',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
      title: { en: 'IND: highly skilled migrant', fa: 'صفحهٔ IND: نیروی متخصص' },
    },
    checkedOn: CHECKED,
  },
]

const STUDY_STEPS = [
  {
    id: 'study-permit',
    window: 'early',
    title: { en: 'Let your school apply for your residence permit', fa: 'از دانشگاه بخواهید برای اقامت شما درخواست بدهد' },
    summary: {
      en: 'You cannot apply yourself. Citizens of the EU, EEA and Switzerland need no permit.',
      fa: 'خودتان نمی‌توانید درخواست بدهید. شهروندان اتحادیهٔ اروپا، EEA و سوئیس اجازهٔ اقامت لازم ندارند.',
    },
    deadline: {
      en: 'IND decides within 60 days. Your school has its own, earlier date for your documents.',
      fa: 'IND تا ۶۰ روز وقت دارد تصمیم بگیرد. دانشگاه برای مدارک شما تاریخ زودتری دارد.',
    },
    howTo: {
      en: 'Only a school that IND recognises can apply. It applies for the entry visa (MVV) and the residence permit together.\n\nAfter you are admitted, ask the international office: which documents, how much money you have to show, and the last day to send it all.',
      fa: 'فقط دانشگاهی که IND آن را تأیید کرده می‌تواند درخواست بدهد. دانشگاه برای ویزای ورود (MVV) و اجازهٔ اقامت با هم درخواست می‌دهد.\n\nبعد از پذیرش، از دفتر بین‌الملل (international office) بپرسید چه مدارکی لازم است، چقدر پول باید نشان بدهید و آخرین روز فرستادن مدارک کی است.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
      title: { en: 'IND: student residence permit', fa: 'صفحهٔ IND: اقامت دانشجویی' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'study-room',
    window: 'early',
    title: { en: 'Find a room before you travel', fa: 'قبل از سفر اتاق پیدا کنید' },
    summary: {
      en: 'Student rooms are hard to find. Start as soon as you know your city.',
      fa: 'پیدا کردن اتاق دانشجویی سخت است. همین که شهرتان معلوم شد شروع کنید.',
    },
    howTo: {
      en: 'Ask your school first. Some have rooms for new international students, and those go fast.\n\nNever sign or pay for a room you have not seen. If you are still abroad, ask for a live video tour.\n\nAsk whether you can register at the address with the municipality. You need that for your BSN.',
      fa: 'اول از دانشگاه بپرسید. بعضی دانشگاه‌ها برای دانشجوهای خارجی تازه‌وارد اتاق دارند و زود پر می‌شود.\n\nبرای اتاقی که ندیده‌اید قرارداد امضا نکنید و پول ندهید. اگر هنوز خارج هستید، بخواهید اتاق را در تماس تصویری زنده نشان بدهند.\n\nبپرسید آیا می‌توانید با آن آدرس در شهرداری (gemeente) ثبت‌نام کنید. برای گرفتن BSN لازم است.',
    },
    officialLink: {
      url: 'https://www.studyinnl.org/life-in-nl/finding-a-place-to-live',
      title: { en: 'Study in NL: finding a place to live', fa: 'Study in NL: پیدا کردن خانه' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'study-school',
    window: 'beforeTravel',
    title: { en: 'Ask your school what it arranges for you', fa: 'از دانشگاه بپرسید چه کارهایی را انجام می‌دهد' },
    summary: {
      en: 'Many schools arrange days when new students register with the municipality together.',
      fa: 'خیلی از دانشگاه‌ها روزهایی دارند که دانشجوهای تازه با هم در شهرداری ثبت‌نام می‌کنند.',
    },
    howTo: {
      en: 'Ask about: registering with the municipality, collecting your residence permit, the introduction week, and who to call when something goes wrong.',
      fa: 'دربارهٔ این‌ها بپرسید: ثبت‌نام در شهرداری، گرفتن کارت اقامت، هفتهٔ معرفی (introduction week) و این‌که اگر مشکلی پیش آمد به چه کسی زنگ بزنید.',
    },
    officialLink: {
      url: 'https://www.studyinnl.org/life-in-nl/to-do-after-arrival',
      title: { en: 'Study in NL: after you arrive', fa: 'Study in NL: بعد از ورود' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'study-insurance',
    window: 'firstWeek',
    title: { en: 'Get the right health insurance for students', fa: 'بیمهٔ درمانی مناسب دانشجو بگیرید' },
    summary: {
      en: 'Which insurance you need depends on whether you also have a job.',
      fa: 'این‌که چه بیمه‌ای لازم دارید به این بستگی دارد که کار هم می‌کنید یا نه.',
    },
    deadline: {
      en: 'Be insured from your first day. Look at it again the day you take a job.',
      fa: 'از روز اول بیمه داشته باشید. روزی که کار پیدا کردید دوباره بررسی کنید.',
    },
    howTo: {
      en: 'You only study: you usually cannot take the Dutch basic insurance (basisverzekering). You need private or foreign insurance that covers you in the Netherlands.\n\nYou also have a job, even a small one: you have to take out Dutch insurance. For an internship the rules differ.\n\nYou get a letter from the CAK that says you are not insured: do not ignore it. You have 3 months to act, or you can get a fine. If you only study, ask the SVB to check your situation (Wlz assessment).',
      fa: 'فقط درس می‌خوانید: معمولاً نمی‌توانید بیمهٔ پایهٔ هلند (basisverzekering) را بگیرید. بیمهٔ خصوصی یا خارجی لازم دارید که در هلند هم معتبر باشد.\n\nکار هم می‌کنید، حتی کم: باید بیمهٔ هلندی بگیرید. برای کارآموزی قانون‌ها فرق دارد.\n\nاگر از CAK نامه آمد که بیمه ندارید، آن را نادیده نگیرید. ۳ ماه وقت دارید کاری بکنید، وگرنه ممکن است جریمه شوید. اگر فقط درس می‌خوانید، از SVB بخواهید وضعیت شما را بررسی کند (Wlz assessment).',
    },
    officialLink: {
      url: 'https://www.studyinnl.org/plan-your-stay/health-insurance',
      title: { en: 'Study in NL: health insurance', fa: 'Study in NL: بیمهٔ درمانی' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'study-work',
    window: 'firstMonth',
    title: { en: 'Know the rules before you take a job', fa: 'قبل از کار کردن قانون‌ها را بدانید' },
    summary: {
      en: 'With a student permit there is a limit, and your employer needs a work permit for you.',
      fa: 'با اقامت دانشجویی ساعت کار محدود است و کارفرما باید برای شما اجازهٔ کار بگیرد.',
    },
    howTo: {
      en: 'You may work up to 16 hours a week, or full-time in June, July and August. Not both.\n\nYour employer has to have a work permit (TWV) for you before you start. Ask to see it.\n\nWorking for yourself is allowed without a TWV.\n\nAs soon as you have a job, you need Dutch health insurance.\n\nCitizens of the EU, EEA and Switzerland do not have these limits.',
      fa: 'می‌توانید تا ۱۶ ساعت در هفته کار کنید، یا در ژوئن، ژوئیه و اوت تمام‌وقت. هر دو با هم نمی‌شود.\n\nکارفرما باید قبل از شروع، برای شما اجازهٔ کار (TWV) داشته باشد. بخواهید آن را ببینید.\n\nکار آزاد (zzp) بدون TWV مجاز است.\n\nهمین که کار پیدا کردید، بیمهٔ درمانی هلندی لازم دارید.\n\nاین محدودیت‌ها برای شهروندان اتحادیهٔ اروپا، EEA و سوئیس نیست.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
      title: { en: 'IND: student residence permit', fa: 'صفحهٔ IND: اقامت دانشجویی' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'study-progress',
    title: { en: 'Keep your permit while you study', fa: 'در طول تحصیل اقامت خود را حفظ کنید' },
    summary: {
      en: 'You need at least half of the credits every study year.',
      fa: 'هر سال تحصیلی باید دست‌کم نصف واحدها را بگیرید.',
    },
    howTo: {
      en: 'Are you falling behind, or are you ill? Tell your study adviser early, so that the school knows your reason.\n\nLook at the end date on your card. The permit is given for your study plus 3 months. If your study takes longer, ask your school to extend it before that date.',
      fa: 'اگر عقب افتاده‌اید یا مریض هستید، زود به مشاور تحصیلی (study adviser) بگویید تا دانشگاه دلیل شما را بداند.\n\nتاریخ پایان روی کارت را نگاه کنید. اقامت برای مدت تحصیل به‌اضافهٔ ۳ ماه است. اگر درستان طول کشید، قبل از آن تاریخ از دانشگاه بخواهید تمدیدش کند.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
      title: { en: 'IND: student residence permit', fa: 'صفحهٔ IND: اقامت دانشجویی' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'study-after',
    title: { en: 'Stay after you graduate (orientation year)', fa: 'ماندن بعد از فارغ‌التحصیلی (سال جست‌وجوی کار)' },
    summary: {
      en: 'A residence permit to look for work after your study.',
      fa: 'اجازهٔ اقامتی برای این‌که بعد از تحصیل دنبال کار بگردید.',
    },
    rule: { en: 'Within 3 years of finishing your study', fa: 'تا ۳ سال بعد از پایان تحصیل' },
    deadline: {
      en: 'You can apply up to 3 years after you finish. If you want to stay without a gap, apply before your student permit ends.',
      fa: 'تا ۳ سال بعد از پایان تحصیل می‌توانید درخواست بدهید. اگر می‌خواهید بدون فاصله بمانید، قبل از تمام شدن اقامت دانشجویی درخواست بدهید.',
    },
    howTo: {
      en: 'You apply yourself, not through your school. The IND page says which diplomas count.\n\nFound a job with a recognised sponsor already? Then your employer can apply for a work permit instead.',
      fa: 'این بار خودتان درخواست می‌دهید، نه دانشگاه. در صفحهٔ IND نوشته کدام مدرک‌ها قبول است.\n\nاگر همین حالا پیش یک اسپانسر تأییدشده کار پیدا کرده‌اید، کارفرما می‌تواند به‌جای آن برای اقامت کاری درخواست بدهد.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year',
      title: { en: 'IND: orientation year', fa: 'صفحهٔ IND: سال جست‌وجوی کار' },
    },
    checkedOn: CHECKED,
  },
]

const PARTNER_STEPS = [
  {
    id: 'partner-route',
    window: 'early',
    title: { en: 'Find out which rules apply to you', fa: 'ببینید کدام قانون برای شماست' },
    summary: {
      en: 'It depends on the person you join: their nationality and the permit they have.',
      fa: 'بستگی دارد پیش چه کسی می‌آیید: ملیت او و نوع اقامتش.',
    },
    howTo: {
      en: 'You are an EU, EEA or Swiss citizen yourself: you need no residence permit.\n\nYour partner is Dutch, or has a residence permit for work, study or family: you usually need the partner permit. The next steps are about that one.\n\nYour partner is an EU, EEA or Swiss citizen, but not Dutch: there is another procedure, verification against EU law. You apply for it in the Netherlands: https://ind.nl/en/residence-permits/family-and-partner/verification-against-eu-law-for-union-citizen-family-members\n\nYour partner or parent has an asylum permit: that is family reunification, with its own and sometimes short time limits. They can read about it under “Asylum” on this site.\n\nNot sure which one is yours? Ask before you pay for an application. The Legal Desk (Juridisch Loket) is free to ask: https://www.juridischloket.nl',
      fa: 'خودتان شهروند اتحادیهٔ اروپا، EEA یا سوئیس هستید: اجازهٔ اقامت لازم ندارید.\n\nهمسرتان هلندی است یا اقامت کاری، تحصیلی یا خانوادگی دارد: معمولاً «اقامت همسر» لازم دارید. قدم‌های بعدی دربارهٔ همین است.\n\nهمسرتان شهروند اتحادیهٔ اروپا، EEA یا سوئیس است ولی هلندی نیست: روش دیگری هست به نام «بررسی بر اساس قانون اتحادیهٔ اروپا». درخواستش را داخل هلند می‌دهید: https://ind.nl/en/residence-permits/family-and-partner/verification-against-eu-law-for-union-citizen-family-members\n\nهمسر یا پدر و مادرتان اقامت پناهندگی دارد: اسم آن «پیوستن خانواده» (gezinshereniging) است و مهلت‌های خودش را دارد که گاهی کوتاه است. می‌توانند در همین سایت بخش «پناهندگی» را بخوانند.\n\nمطمئن نیستید؟ قبل از پرداخت هزینهٔ درخواست بپرسید. پرسیدن از Juridisch Loket رایگان است: https://www.juridischloket.nl',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner',
      title: { en: 'IND: questions that show your situation', fa: 'صفحهٔ IND: چند سؤال برای پیدا کردن وضعیت شما' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'partner-requirements',
    window: 'early',
    title: { en: 'Check the requirements together', fa: 'شرایط را با هم بررسی کنید' },
    summary: {
      en: 'Your partner in the Netherlands is your sponsor and has to show enough income.',
      fa: 'همسرتان در هلند اسپانسر شماست و باید درآمد کافی نشان بدهد.',
    },
    howTo: {
      en: 'You do not have to be married, but you have to live together at the same address, and there is a minimum age.\n\nThe income has to be enough, and certain for long enough. IND explains it here: https://ind.nl/en/independent-sustainable-and-sufficient-income\n\nThere are exemptions. Look at that page before you decide that it is not possible.',
      fa: 'لازم نیست ازدواج کرده باشید، ولی باید در یک آدرس با هم زندگی کنید و حداقل سن هم هست.\n\nدرآمد باید کافی باشد و تا مدتی هم ادامه داشته باشد. توضیح IND اینجاست: https://ind.nl/en/independent-sustainable-and-sufficient-income\n\nمعافیت هم وجود دارد. قبل از این‌که نتیجه بگیرید نمی‌شود، آن صفحه را ببینید.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner/check-the-requirements',
      title: { en: 'IND: requirements for the partner permit', fa: 'صفحهٔ IND: شرایط اقامت همسر' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'partner-exam',
    window: 'early',
    title: { en: 'Take the basic Dutch exam abroad, if you need it', fa: 'اگر لازم است، امتحان پایهٔ هلندی را در خارج بدهید' },
    summary: {
      en: 'Many partners have to pass it before they can apply. Many others are exempt.',
      fa: 'خیلی از همسرها باید قبل از درخواست در این امتحان قبول شوند. خیلی‌ها هم معاف‌اند.',
    },
    rule: { en: 'Before you apply for the MVV', fa: 'قبل از درخواست MVV' },
    deadline: {
      en: 'Before the application. The result is valid for 1 year, so apply within that year.',
      fa: 'قبل از درخواست. نتیجه ۱ سال اعتبار دارد، پس در همان یک سال درخواست بدهید.',
    },
    howTo: {
      en: 'First check whether you are exempt. You are, for example, with some nationalities, or when your partner has an asylum permit or a temporary permit such as for study. The IND page has the full list.\n\nNot exempt? Register with DUO and take the exam at a Dutch embassy or consulate. The result comes within 8 weeks.\n\nOfficial study material: https://english.naarnederland.nl/self-study-package',
      fa: 'اول ببینید معاف هستید یا نه. مثلاً بعضی ملیت‌ها معاف‌اند، یا وقتی همسرتان اقامت پناهندگی یا اقامت موقت (مثل تحصیل) دارد. فهرست کامل در صفحهٔ IND است.\n\nمعاف نیستید؟ در DUO ثبت‌نام کنید و امتحان را در سفارت یا کنسولگری هلند بدهید. جواب تا ۸ هفته می‌آید.\n\nکتاب و تمرین رسمی: https://english.naarnederland.nl/self-study-package',
    },
    officialLink: {
      url: 'https://ind.nl/en/civic-integration-exam-abroad',
      title: { en: 'IND: civic integration exam abroad', fa: 'صفحهٔ IND: امتحان در خارج از هلند' },
    },
    see: { href: '/articles/integration-exam-abroad', title: { en: 'The exam abroad: who, what and how', fa: 'امتحان خارج: چه کسی، چه چیزی و چطور' } },
    checkedOn: CHECKED,
  },
  {
    id: 'partner-apply',
    window: 'early',
    title: { en: 'Collect the documents and apply', fa: 'مدارک را جمع کنید و درخواست بدهید' },
    summary: {
      en: 'Your partner can apply in the Netherlands, or you apply through a Dutch embassy.',
      fa: 'یا همسرتان در هلند درخواست می‌دهد، یا خودتان از راه سفارت هلند.',
    },
    deadline: {
      en: 'If you apply through the embassy, send everything to IND and pay within 3 weeks of that appointment.',
      fa: 'اگر از راه سفارت درخواست می‌دهید، تا ۳ هفته بعد از وقت سفارت مدارک را به IND بفرستید و هزینه را بپردازید.',
    },
    howTo: {
      en: 'IND asks a few questions and then gives the document list for your situation.\n\nStart with marriage and birth certificates. They often have to be translated and legalised in the country they come from, and that takes time. The order differs per country, so check it before you start. You need them again for the municipality.\n\nIND advises not to stay in the Netherlands while you wait for the MVV.',
      fa: 'IND چند سؤال می‌پرسد و بعد فهرست مدارک مناسب وضعیت شما را می‌دهد.\n\nاز سند ازدواج و شناسنامه شروع کنید. اغلب باید در همان کشور ترجمه و تأیید (legalisation) شوند و این کار زمان می‌برد. ترتیب کار در هر کشور فرق می‌کند، پس قبل از شروع آن را ببینید. در شهرداری هم دوباره لازمشان دارید.\n\nIND توصیه می‌کند تا وقتی منتظر MVV هستید در هلند نمانید.',
    },
    officialLink: {
      url: 'https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad',
      title: { en: 'IND: apply from abroad', fa: 'صفحهٔ IND: درخواست از خارج' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'partner-work',
    window: 'firstMonth',
    title: { en: 'Check whether you may work', fa: 'ببینید اجازهٔ کار دارید یا نه' },
    summary: {
      en: 'You are usually allowed to work if your partner is.',
      fa: 'معمولاً اگر همسرتان اجازهٔ کار داشته باشد، شما هم دارید.',
    },
    howTo: {
      en: 'Look at the back of your residence card. “Arbeid vrij toegestaan” means you are free to work, and your employer needs no work permit.\n\nDoes it say something else? Show it to the employer before you start.',
      fa: 'پشت کارت اقامت را نگاه کنید. عبارت «Arbeid vrij toegestaan» یعنی آزادید کار کنید و کارفرما اجازهٔ جدا لازم ندارد.\n\nاگر چیز دیگری نوشته، قبل از شروع کار آن را به کارفرما نشان بدهید.',
    },
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner/residence-permit-rights-and-obligations',
      title: { en: 'IND: your rights and obligations', fa: 'صفحهٔ IND: حقوق و وظایف شما' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'partner-children',
    window: 'firstWeeks',
    title: { en: 'Find a school, if you have children', fa: 'اگر بچه دارید، مدرسه پیدا کنید' },
    summary: {
      en: 'Children from 5 to 16 have to go to school in the Netherlands.',
      fa: 'در هلند بچه‌های ۵ تا ۱۶ ساله باید به مدرسه بروند.',
    },
    howTo: {
      en: 'Ask the municipality which schools have classes for children who are new to Dutch.\n\nEach child needs a residence permit of their own, unless they are an EU, EEA or Swiss citizen.',
      fa: 'از شهرداری (gemeente) بپرسید کدام مدرسه‌ها برای بچه‌هایی که هلندی بلد نیستند کلاس دارند.\n\nهر بچه اجازهٔ اقامت جدا لازم دارد، مگر این‌که شهروند اتحادیهٔ اروپا، EEA یا سوئیس باشد.',
    },
    officialLink: {
      url: 'https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/living-in-the-netherlands',
      title: { en: 'IND: living in the Netherlands', fa: 'صفحهٔ IND: زندگی در هلند' },
    },
    checkedOn: CHECKED,
  },
  {
    id: 'partner-integration',
    title: { en: 'Civic integration (inburgering)', fa: 'دورهٔ ادغام (inburgering)' },
    summary: {
      en: 'Learning Dutch and how things work here. DUO tells you by letter if you have to do it.',
      fa: 'یاد گرفتن زبان هلندی و آشنایی با جامعه. اگر برای شما اجباری باشد، DUO با نامه خبر می‌دهد.',
    },
    rule: { en: '3 years, from the date in the DUO letter', fa: '۳ سال، از تاریخی که در نامهٔ DUO نوشته' },
    deadline: {
      en: 'You have 3 years. The second letter from DUO gives the start date.',
      fa: '۳ سال وقت دارید. تاریخ شروع در نامهٔ دوم DUO نوشته شده است.',
    },
    howTo: {
      en: 'The letter can take up to 8 weeks after you have your BSN, your permit and your registration. Then the municipality invites you for a talk and makes a plan with you.\n\nYou do not have to do it if you are an EU, EEA or Swiss citizen, or if your stay is temporary, such as for study.\n\nYou can start with Dutch before the letter comes.',
      fa: 'نامه ممکن است تا ۸ هفته بعد از گرفتن BSN، کارت اقامت و ثبت‌نام در شهرداری طول بکشد. بعد شهرداری شما را برای گفت‌وگو دعوت می‌کند و با شما برنامه می‌چیند.\n\nاگر شهروند اتحادیهٔ اروپا، EEA یا سوئیس هستید، یا اقامت شما موقت است (مثل تحصیل)، اجباری نیست.\n\nلازم نیست برای شروع هلندی منتظر نامه بمانید.',
    },
    officialLink: {
      url: 'https://www.inburgeren.nl/en/integration-in-the-netherlands/',
      title: { en: 'DUO: civic integration', fa: 'صفحهٔ DUO: inburgering' },
    },
    see: { href: '/articles/do-i-have-to-integrate', title: { en: 'Who has to, the routes and extra time', fa: 'چه کسی باید، مسیرها و وقت اضافه' } },
    checkedOn: CHECKED,
  },
  {
    id: 'partner-changes',
    title: { en: 'If your relationship ends or is not safe', fa: 'اگر رابطه تمام شد یا امن نیست' },
    summary: {
      en: 'Your permit depends on living with your partner. There are ways to keep a permit, also when there is violence.',
      fa: 'اقامت شما به زندگی با همسرتان وابسته است. راه‌هایی برای حفظ اقامت هست، به‌خصوص وقتی خشونت در میان باشد.',
    },
    rule: { en: 'Tell IND within 4 weeks of the change', fa: 'تا ۴ هفته بعد از تغییر به IND خبر بدهید' },
    deadline: {
      en: 'Tell IND within 4 weeks when you no longer live together. Talk to a lawyer first if you can.',
      fa: 'وقتی دیگر با هم زندگی نمی‌کنید، تا ۴ هفته به IND خبر بدهید. اگر می‌توانید، اول با وکیل صحبت کنید.',
    },
    howTo: {
      en: 'In danger now: call 112.\n\nViolence, threats or control at home: call Veilig Thuis on 0800-2000. It is free, day and night, and you can stay anonymous.\n\nYou do not have to stay with a violent partner to keep your permit. If you have a permit to live with your partner and there is violence, you can apply for a residence permit of your own: https://ind.nl/en/residence-permits/other-residence-permits/residence-permit-honour-based-or-domestic-violence\n\nWhether you can stay depends on your case, so get legal advice early. The Legal Desk (Juridisch Loket) is free to ask: https://www.juridischloket.nl',
      fa: 'همین حالا در خطر هستید: به ۱۱۲ زنگ بزنید.\n\nخشونت، تهدید یا کنترل در خانه: به Veilig Thuis زنگ بزنید، شمارهٔ 0800-2000. رایگان و شبانه‌روزی است و می‌توانید اسمتان را نگویید.\n\nبرای حفظ اقامت مجبور نیستید با همسر خشن بمانید. اگر اقامت همسر دارید و خشونت هست، می‌توانید برای اقامت مستقل درخواست بدهید: https://ind.nl/en/residence-permits/other-residence-permits/residence-permit-honour-based-or-domestic-violence\n\nاین‌که بتوانید بمانید به وضعیت شما بستگی دارد. پس زود مشورت حقوقی بگیرید. پرسیدن از Juridisch Loket رایگان است: https://www.juridischloket.nl',
    },
    officialLink: {
      url: 'https://ind.nl/en/report-changes-in-situation',
      title: { en: 'IND: report a change', fa: 'صفحهٔ IND: گزارش تغییر' },
    },
    checkedOn: CHECKED,
  },
]

/**
 * `hide` holds Sanity titles that this person does not need, or that a step above says better.
 * `hideDeadlines` holds ids of official deadlines that count differently for them.
 */
export const PATHS = {
  work: {
    title: { en: 'Moving for work', fa: 'مهاجرت برای کار' },
    intro: {
      en: 'For highly skilled migrants and others who come for a job.',
      fa: 'برای نیروی متخصص و هر کسی که برای کار می‌آید.',
    },
    steps: [WORK_STEPS[0], WORK_STEPS[1], WORK_STEPS[2], MVV_STEP, ...WORK_STEPS.slice(3)],
    hide: ['Visa / permit status'],
    hideDeadlines: [],
  },
  study: {
    title: { en: 'Moving to study', fa: 'مهاجرت برای تحصیل' },
    intro: {
      en: 'For students at a Dutch university or university of applied sciences.',
      fa: 'برای دانشجوهای دانشگاه (universiteit) و دانشگاه کاربردی (hogeschool).',
    },
    steps: [STUDY_STEPS[0], STUDY_STEPS[1], MVV_STEP, ...STUDY_STEPS.slice(2)],
    hide: [
      'Visa / permit status',
      'Temporary accommodation',
      'Find long-term housing',
      'Employer support checklist',
      'Salary and tax basics',
      'Get Dutch health insurance',
    ],
    hideDeadlines: ['health-insurance'],
  },
  partner: {
    title: { en: 'With or to my partner or family', fa: 'با همسر یا خانواده' },
    intro: {
      en: 'You come together with your partner, or join someone who already lives here.',
      fa: 'همراه همسرتان می‌آیید، یا پیش کسی می‌آیید که همین حالا در هلند زندگی می‌کند.',
    },
    steps: [...PARTNER_STEPS.slice(0, 4), MVV_STEP, ...PARTNER_STEPS.slice(4)],
    hide: ['Visa / permit status', 'Employer support checklist'],
    hideDeadlines: [],
  },
}

export const PATH_IDS = Object.keys(PATHS)

/** A stored `{ en, fa }` step as the plain step that the cards read. */
export function stepIn(step, language) {
  const text = (value) => (value ? inLanguage(value, language) : undefined)
  return {
    ...step,
    language: language === 'fa' ? 'fa' : 'en',
    title: text(step.title),
    summary: text(step.summary),
    deadline: text(step.deadline),
    howTo: text(step.howTo),
    whatToBring: text(step.whatToBring),
    officialLink: { url: step.officialLink.url, title: text(step.officialLink.title) },
  }
}

/** The steps of one path: its own first, then the settle-in steps that still count. */
export function pathSteps(id, settleIn, language) {
  const path = PATHS[id]
  if (!path) return settleIn
  return [
    ...path.steps.map((step) => stepIn(step, language)),
    ...settleIn.filter((step) => !path.hide.includes(String(step.title ?? '').trim())),
  ]
}
