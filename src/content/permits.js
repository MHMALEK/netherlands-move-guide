/**
 * Visas and residence permits: which one could fit someone, what each one asks and gives, and how long the way to a passport is.
 * For someone who is still thinking about moving as much as for someone who is here. General information: IND decides.
 *
 * All text is `{ en, fa }`. Each permit has its own page at `/permits/<id>`: `facts` and `needs` are open, `more` is closed.
 * `search` is what people type for it, for the title in search engines, when the title on the page would not be clear there.
 * Check again:
 * - each 1 January: FEES and INCOME. IND publishes them on the two pages below before it updates the page of each permit.
 * - each 1 July: the amounts of INCOME that follow the minimum wage (`partner`, `gvva`, `freelance`, `researcher`).
 * Asylum is only linked: its plan is at `/asylum`. Permanent residence and naturalisation are at `/stay`.
 * Permits for victims of violence and for medical treatment get no page of their own, because the address alone would tell
 * the visit statistics something private. They are links to IND.
 */
export const PERMITS_CHECKED = '2027-01-01'

const IND = 'https://ind.nl/en'
const P = `${IND}/residence-permits`
export const FEES_PAGE = `${IND}/fees-costs-of-an-application`
export const INCOME_PAGE = `${IND}/required-amounts-income-requirements`

/** What IND asks for an application in 2027, in euros. */
const FEES = {
  work: 438,
  family: 263,
  child: 88,
  study: 263,
  orientation: 263,
  researcher: 263,
  seasonal: 263,
  exchange: 438,
  workingHoliday: 88,
  euFamily: 88,
  euFamilyChild: 48,
  euPermanent: 88,
  permanent: 263,
  naturalisation: 1180,
}

/** Gross per month without holiday allowance. The first four are for all of 2027, the others until 30 June 2027. */
const INCOME = {
  skilled: 6168,
  skilledUnder30: 4523,
  skilledReduced: 3241,
  blueCardReduced: 4935,
  gvva: 2385,
  partner: 2385,
  singleParent: 1669.5,
  freelance: 1803.06,
  study: 1167.64,
}

const money = (amount, language) => {
  const text = new Intl.NumberFormat(language === 'fa' ? 'fa' : 'en', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    useGrouping: language !== 'fa',
  }).format(amount)
  return language === 'fa' ? `${text} یورو` : `€${text}`
}
const en = (amount) => money(amount, 'en')
const fa = (amount) => money(amount, 'fa')

/** Steps that are the same for most permits. */
const MVV = {
  when: { en: 'Within 3 months of a yes', fa: 'تا ۳ ماه بعد از جواب مثبت' },
  text: {
    en: 'Collect your entry visa (MVV) at the Dutch embassy and travel within its 90 days. Some nationalities do not need an MVV.',
    fa: 'ویزای ورود (MVV) را از سفارت هلند بگیرید و در ۹۰ روز اعتبار آن سفر کنید. بعضی ملیت‌ها MVV لازم ندارند.',
  },
}
const ARRIVE = {
  when: { en: 'First weeks here', fa: 'هفته‌های اول در هلند' },
  text: {
    en: 'Collect your residence card at IND and register with your gemeente. Did IND ask for a TB test? Do it within 3 months.',
    fa: 'کارت اقامت را از IND بگیرید و در شهرداری (gemeente) ثبت‌نام کنید. اگر IND آزمایش سل خواسته، تا ۳ ماه انجامش دهید.',
  },
}
const EXTEND = {
  when: { en: 'From 3 months before the end date', fa: 'از ۳ ماه قبل از تاریخ پایان' },
  text: {
    en: 'Extend, or apply for another permit, while the card is still valid. A gap can cost you years.',
    fa: 'تا کارت معتبر است تمدید کنید یا برای اقامت دیگری درخواست بدهید. فاصله ممکن است سال‌ها عقبتان بیندازد.',
  },
}
const FIVE_YEARS = {
  when: { en: 'After 5 years', fa: 'بعد از ۵ سال' },
  text: {
    en: 'You can ask for permanent residence or Dutch nationality, and for a card that lets you do any work.',
    fa: 'می‌توانید اقامت دائم یا تابعیت هلند بخواهید، و کارتی که با آن هر کاری مجاز است.',
  },
}

/** Lost your job: the same for the three work permits. */
const SEARCH = {
  en: 'You have up to 3 months to find a new job, counted from the last day of your contract. It is up to 6 months if you have had this permit for 2 years or more. It is never longer than your card is valid.',
  fa: 'از آخرین روز قرارداد تا ۳ ماه وقت دارید کار تازه پیدا کنید. اگر ۲ سال یا بیشتر این اقامت را داشته‌اید، تا ۶ ماه. این مدت هیچ‌وقت از اعتبار کارت بیشتر نمی‌شود.',
}

const MORE = {
  change: { en: 'Changing jobs', fa: 'عوض کردن کار' },
  lose: { en: 'Losing your job', fa: 'از دست دادن کار' },
  work: { en: 'What work you may do', fa: 'چه کاری مجاز است' },
  family: { en: 'Your family', fa: 'خانوادهٔ شما' },
  next: { en: 'What comes after', fa: 'بعد از این چه می‌شود' },
  watch: { en: 'Where it often goes wrong', fa: 'کجا معمولاً مشکل پیش می‌آید' },
  ends: { en: 'If the relationship ends', fa: 'اگر رابطه تمام شود' },
  europe: { en: 'Other countries in Europe', fa: 'کشورهای دیگر اروپا' },
}
const more = (id, english, persian) => ({ id, title: MORE[id], text: { en: english, fa: persian } })

const STAY = { href: '/stay', title: { en: 'Permanent residence and passport, step by step', fa: 'اقامت دائم و پاسپورت، قدم به قدم' } }
const COMPARE_LINK = { href: '/permits/compare', title: { en: 'Compare the three work permits', fa: 'مقایسهٔ سه اقامت کاری' } }
const WORK_PLAN = { href: '/work', title: { en: 'My plan: moving for work', fa: 'برنامهٔ مهاجرت کاری' } }
const STUDY_PLAN = { href: '/study', title: { en: 'My plan: moving to study', fa: 'برنامهٔ مهاجرت تحصیلی' } }
const PARTNER_PLAN = { href: '/partner', title: { en: 'My plan: with or to my partner', fa: 'برنامهٔ زندگی پیش همسر یا خانواده' } }
const BRING = { href: '/bring-family', title: { en: 'You already live here: bring your family', fa: 'خودتان اینجایید: آوردن خانواده' } }
const BUSINESS = { href: '/articles/start-business', title: { en: 'Starting a business here', fa: 'شروع کسب‌وکار در هلند' } }

/** What someone would say about their own situation. `permits` in the order of how often they are needed. */
export const PERMIT_GROUPS = [
  {
    id: 'job',
    picture: 'work',
    title: { en: 'I have a job offer, or I am looking for one', fa: 'پیشنهاد کار دارم یا دنبال کارم' },
    note: {
      en: 'For a work permit you first need an employer. Only recent graduates can get a permit to look for a job.',
      fa: 'برای اقامت کاری اول کارفرما لازم است. فقط کسانی که تازه فارغ‌التحصیل شده‌اند می‌توانند برای جستجوی کار اقامت بگیرند.',
    },
    permits: ['highly-skilled-migrant', 'eu-blue-card', 'work-permit', 'orientation-year'],
  },
  {
    id: 'study',
    picture: 'study',
    title: { en: 'I want to study', fa: 'می‌خواهم درس بخوانم' },
    permits: ['student'],
  },
  {
    id: 'family',
    picture: 'family',
    title: { en: 'My partner or family lives there', fa: 'همسر یا خانواده‌ام آنجاست' },
    permits: ['partner', 'child', 'eu-family', 'dutch-child'],
  },
  {
    id: 'business',
    picture: 'tax',
    title: { en: 'I want to work for myself', fa: 'می‌خواهم برای خودم کار کنم' },
    permits: ['self-employed', 'start-up'],
  },
  {
    id: 'eu',
    picture: 'passport',
    title: { en: 'I have a passport from an EU country', fa: 'پاسپورت یکی از کشورهای اتحادیهٔ اروپا را دارم' },
    permits: ['eu-citizen'],
  },
  {
    id: 'visit',
    picture: 'visit',
    title: { en: 'I only want to visit', fa: 'فقط برای سفر می‌آیم' },
    permits: ['short-visit'],
  },
]

/** Behind a closed row on the first page. */
export const LESS_COMMON = ['researcher', 'company-transfer', 'seasonal-work', 'au-pair', 'working-holiday']

/** Not pages of ours. */
export const OTHER_PERMITS = [
  {
    href: '/asylum',
    title: { en: 'Asylum: the procedure in order', fa: 'پناهندگی: مراحل به ترتیب' },
  },
  {
    url: `${P}/other-residence-permits/residence-permit-medical-treatment`,
    title: { en: 'IND: medical treatment', fa: 'IND: درمان پزشکی (به انگلیسی)' },
  },
  {
    url: `${P}/other-residence-permits/residence-permit-honour-based-or-domestic-violence`,
    title: { en: 'IND: victims of violence at home', fa: 'IND: قربانیان خشونت خانگی (به انگلیسی)' },
  },
]

export const PERMITS = [
  {
    id: 'highly-skilled-migrant',
    dutch: 'kennismigrant',
    title: { en: 'Highly skilled migrant', fa: 'نیروی متخصص (هایلی اسکیلد)' },
    fits: {
      en: 'You have a well-paid job offer from an employer that IND recognises.',
      fa: 'از کارفرمایی که IND تأیید کرده پیشنهاد کار با حقوق بالا دارید.',
    },
    also: 'kennismigrant HSM highly skilled visa work sponsor هایلی اسکیل هایلی اسکیلد ویزای کار متخصص کندیس میخرانت',
    facts: {
      fee: { en: `${en(FEES.work)}. Your employer pays IND`, fa: `${fa(FEES.work)}. کارفرما به IND می‌پردازد` },
      decision: { en: 'Usually about 2 weeks, 90 days by law', fa: 'معمولاً حدود ۲ هفته، طبق قانون تا ۹۰ روز' },
      valid: { en: 'As long as your contract, 5 years at most', fa: 'به اندازهٔ قرارداد، حداکثر ۵ سال' },
      work: { en: 'This job, and your own business beside it', fa: 'همین کار، و کار آزاد در کنار آن' },
    },
    needs: [
      {
        en: 'A contract with an employer in IND’s public register of recognised sponsors (erkend referent).',
        fa: 'قرارداد با کارفرمایی که در فهرست عمومی IND به عنوان اسپانسر تأییدشده (erkend referent) ثبت است.',
      },
      {
        en: `In 2027 a salary of at least ${en(INCOME.skilled)} gross per month, or ${en(INCOME.skilledUnder30)} if you are under 30.`,
        fa: `در ۲۰۲۷ حقوق ناخالص دست‌کم ${fa(INCOME.skilled)} در ماه، یا ${fa(INCOME.skilledUnder30)} اگر زیر ۳۰ سال هستید.`,
      },
      {
        en: `${en(INCOME.skilledReduced)} is enough after an orientation year, or if you could have had one: you graduated or did research in the last 3 years.`,
        fa: `بعد از سال جستجوی کار ${fa(INCOME.skilledReduced)} کافی است، یا اگر شرط‌های آن را دارید: در ۳ سال گذشته فارغ‌التحصیل شده‌اید یا پژوهش کرده‌اید.`,
      },
      {
        en: 'A salary that is normal for the job. IND asks for no diploma, but some professions in health care need a BIG registration.',
        fa: 'حقوقی که برای آن شغل عادی است. IND مدرک تحصیلی نمی‌خواهد، ولی بعضی شغل‌های درمانی ثبت BIG لازم دارند.',
      },
    ],
    steps: [
      {
        when: { en: 'Before you move', fa: 'قبل از آمدن' },
        text: {
          en: 'Sign your contract. Your employer applies for the entry visa and the permit together, and can do it for your family too.',
          fa: 'قرارداد را امضا کنید. کارفرما ویزای ورود و اقامت را با هم درخواست می‌دهد و می‌تواند برای خانواده‌تان هم بدهد.',
        },
      },
      MVV,
      {
        when: { en: 'After a yes', fa: 'بعد از جواب مثبت' },
        text: {
          en: 'You may often start before you have the card, if the letter to your employer says so. Make your IND appointment within 2 weeks.',
          fa: 'اگر در نامهٔ کارفرما نوشته شده باشد، اغلب می‌توانید قبل از گرفتن کارت شروع کنید. تا ۲ هفته از IND وقت بگیرید.',
        },
      },
      ARRIVE,
      EXTEND,
      FIVE_YEARS,
    ],
    more: [
      more(
        'change',
        'Possible without a new permit, if the new employer is recognised too and your salary meets the limit on your first day there. Did you turn 30? Then a new employer must pay the higher limit. The new employer reports you to IND within 4 weeks. IND has 45 days to check it.',
        'بدون اقامت تازه ممکن است، اگر کارفرمای تازه هم تأییدشده باشد و حقوق شما در روز شروع به حد لازم برسد. ۳۰ ساله شده‌اید؟ پس کارفرمای تازه باید حد بالاتر را بدهد. او تا ۴ هفته به IND خبر می‌دهد و IND برای بررسی ۴۵ روز وقت دارد.',
      ),
      more('lose', SEARCH.en, SEARCH.fa),
      more(
        'family',
        'Your partner and children under 18 can come at the same time. Your partner may do any work, without a work permit.',
        'همسر و بچه‌های زیر ۱۸ سال می‌توانند همزمان بیایند. همسرتان بدون اجازهٔ کار هر شغلی می‌تواند داشته باشد.',
      ),
      more(
        'watch',
        'Check the register yourself before you sign: with an employer that is not in it, this permit is not possible. The salary limit is without holiday allowance. And do not live abroad for more than 8 of any 12 months.',
        'قبل از امضا خودتان فهرست را نگاه کنید: با کارفرمایی که در آن نیست این اقامت ممکن نیست. حد حقوق بدون پول تعطیلات (vakantiegeld) حساب می‌شود. و در هر ۱۲ ماه بیشتر از ۸ ماه خارج از هلند نمانید.',
      ),
    ],
    links: [
      { url: `${P}/work/highly-skilled-migrant`, title: { en: 'IND: highly skilled migrant', fa: 'IND: نیروی متخصص (به انگلیسی)' } },
      { url: `${IND}/public-register-recognised-sponsors`, title: { en: 'IND: register of recognised employers', fa: 'IND: فهرست کارفرماهای تأییدشده' } },
      { url: INCOME_PAGE, title: { en: 'IND: salary limits', fa: 'IND: حد حقوق' } },
    ],
    see: [COMPARE_LINK, WORK_PLAN],
  },
  {
    id: 'eu-blue-card',
    dutch: 'Europese blauwe kaart',
    title: { en: 'EU Blue Card', fa: 'بلوکارت اروپا' },
    fits: {
      en: 'You have a degree or long experience and a well-paid job offer. Your employer does not have to be recognised by IND.',
      fa: 'مدرک دانشگاهی یا سابقهٔ زیاد و پیشنهاد کار با حقوق بالا دارید. لازم نیست IND کارفرما را تأیید کرده باشد.',
    },
    also: 'blauwe kaart bluecard europe work visa بلو کارت بلوکارت ویزای کار اروپا',
    facts: {
      fee: { en: en(FEES.work), fa: fa(FEES.work) },
      decision: { en: '30 days with a recognised employer, otherwise up to 90', fa: '۳۰ روز با کارفرمای تأییدشده، وگرنه تا ۹۰ روز' },
      valid: { en: 'Your contract plus 3 months, 5 years at most', fa: 'مدت قرارداد به‌علاوهٔ ۳ ماه، حداکثر ۵ سال' },
      work: { en: 'This job, and your own business beside it', fa: 'همین کار، و کار آزاد در کنار آن' },
    },
    needs: [
      {
        en: 'A higher-education diploma of at least 3 years that fits the job. A foreign one must be evaluated by Nuffic.',
        fa: 'مدرک آموزش عالی دست‌کم ۳ ساله که به کار بخورد. مدرک خارجی را باید Nuffic ارزیابی کند.',
      },
      {
        en: 'No diploma? Then 5 years of experience at that level. In IT 3 years is enough, gained in the last 7.',
        fa: 'مدرک ندارید؟ پس ۵ سال سابقه در همان سطح. در IT سه سال سابقه در ۷ سال گذشته کافی است.',
      },
      {
        en: `In 2027 at least ${en(INCOME.skilled)} gross per month, or ${en(INCOME.blueCardReduced)} if you graduated in the last 3 years.`,
        fa: `در ۲۰۲۷ حقوق ناخالص دست‌کم ${fa(INCOME.skilled)} در ماه، یا ${fa(INCOME.blueCardReduced)} اگر در ۳ سال گذشته فارغ‌التحصیل شده‌اید.`,
      },
      {
        en: 'A contract of at least 6 months, with an employer that was not fined under labour or tax law in the last 5 years.',
        fa: 'قرارداد دست‌کم ۶ ماهه، با کارفرمایی که در ۵ سال گذشته به خاطر قانون کار یا مالیات جریمه نشده باشد.',
      },
    ],
    steps: [
      {
        when: { en: 'Before you move', fa: 'قبل از آمدن' },
        text: {
          en: 'Have your diploma evaluated first: that takes time. Then your employer applies, or you do it yourself at the embassy.',
          fa: 'اول مدرکتان را ارزیابی کنید، چون زمان می‌برد. بعد کارفرما درخواست می‌دهد، یا خودتان در سفارت.',
        },
      },
      MVV,
      ARRIVE,
      {
        when: { en: 'After 12 months', fa: 'بعد از ۱۲ ماه' },
        text: {
          en: 'Moving to a job in another Blue Card country becomes easier.',
          fa: 'رفتن به کاری در یک کشور دیگرِ عضو طرح بلوکارت آسان‌تر می‌شود.',
        },
      },
      EXTEND,
      FIVE_YEARS,
    ],
    more: [
      more(
        'change',
        'Possible, also to an employer that IND does not recognise. The change must be reported to IND. It has 30 days to check it, or 45 if the new employer is not recognised. You must still meet the salary limit.',
        'ممکن است، حتی با کارفرمایی که IND تأیید نکرده. تغییر باید به IND گزارش شود. IND برای بررسی ۳۰ روز وقت دارد، یا ۴۵ روز اگر کارفرمای تازه تأییدشده نباشد. حقوق هنوز باید به حد لازم برسد.',
      ),
      more('lose', SEARCH.en, SEARCH.fa),
      more(
        'family',
        'Your partner and children under 18 can come at the same time, and your partner may do any work. If you apply together, IND decides about them as fast as about you.',
        'همسر و بچه‌های زیر ۱۸ سال می‌توانند همزمان بیایند و همسرتان هر کاری می‌تواند بکند. اگر با هم درخواست بدهید، جواب آن‌ها هم به همان سرعت می‌آید.',
      ),
      more(
        'europe',
        'For work trips of up to 90 days in 180 you need no extra permit in the other Blue Card countries. Years with a Blue Card elsewhere can also count: sometimes you can ask for EU long-term residence after 2 years here, if you have 5 years in the EU in total.',
        'برای سفر کاری تا ۹۰ روز در هر ۱۸۰ روز در کشورهای دیگر بلوکارت اجازهٔ دیگری لازم نیست. سال‌های بلوکارت در کشور دیگر هم می‌تواند حساب شود: گاهی بعد از ۲ سال زندگی اینجا می‌توانید اقامت بلندمدت اتحادیه بخواهید، اگر روی هم ۵ سال در اتحادیه بوده‌اید.',
      ),
    ],
    links: [
      { url: `${P}/work/european-blue-card-residence-permit`, title: { en: 'IND: European Blue Card', fa: 'IND: بلوکارت اروپا (به انگلیسی)' } },
      { url: 'https://www.idw.nl/en', title: { en: 'Have your diploma evaluated', fa: 'ارزیابی مدرک تحصیلی (به انگلیسی)' } },
    ],
    see: [COMPARE_LINK, WORK_PLAN],
  },
  {
    id: 'work-permit',
    dutch: 'GVVA',
    title: { en: 'Ordinary work permit (GVVA)', fa: 'اقامت کاری معمولی (GVVA)' },
    fits: {
      en: 'You have a job offer with a normal salary, for work that the employer cannot find anyone for in Europe.',
      fa: 'پیشنهاد کار با حقوق معمولی دارید، برای کاری که کارفرما در اروپا کسی برایش پیدا نمی‌کند.',
    },
    also: 'GVVA TWV single permit paid employment gecombineerde vergunning work visa ویزای کار معمولی اجازه کار تی دبلیو وی',
    facts: {
      fee: { en: en(FEES.work), fa: fa(FEES.work) },
      decision: { en: 'Up to 90 days', fa: 'تا ۹۰ روز' },
      valid: { en: '3 years at most', fa: 'حداکثر ۳ سال' },
      work: { en: 'Only the job and employer on your document', fa: 'فقط کار و کارفرمایی که در مدرک نوشته شده' },
    },
    needs: [
      {
        en: 'Your employer first looked for someone in the Netherlands and the EU, and registered the vacancy with UWV.',
        fa: 'کارفرما اول در هلند و اتحادیهٔ اروپا دنبال نیرو گشته و آگهی کار را در UWV ثبت کرده باشد.',
      },
      {
        en: `The normal salary for the job (cao), and at least ${en(INCOME.gvva)} gross per month in the first half of 2027.`,
        fa: `حقوق عادی آن شغل (cao)، و دست‌کم ${fa(INCOME.gvva)} ناخالص در ماه در نیمهٔ اول ۲۰۲۷.`,
      },
      {
        en: 'Your employer arranges proper housing for you.',
        fa: 'کارفرما برای شما خانهٔ مناسب فراهم کند.',
      },
      {
        en: 'The employer does not have to be recognised by IND.',
        fa: 'لازم نیست IND کارفرما را تأیید کرده باشد.',
      },
    ],
    steps: [
      {
        when: { en: 'Months before', fa: 'چند ماه قبل' },
        text: {
          en: 'Your employer looks in Europe first and then applies. UWV advises IND about the job.',
          fa: 'کارفرما اول در اروپا دنبال نیرو می‌گردد و بعد درخواست می‌دهد. UWV دربارهٔ آن کار به IND نظر می‌دهد.',
        },
      },
      MVV,
      {
        when: { en: 'Before your first working day', fa: 'قبل از اولین روز کار' },
        text: {
          en: 'You need both the card and the extra document (aanvullend document). Do not start without them.',
          fa: 'هم کارت و هم مدرک همراه آن (aanvullend document) لازم است. بدون آن‌ها شروع نکنید.',
        },
      },
      ARRIVE,
      EXTEND,
      FIVE_YEARS,
    ],
    more: [
      more(
        'change',
        'Your new employer must make a new application. IND has 45 days to decide, sometimes 15 more. If it is late, you may start with the new employer.',
        'کارفرمای تازه باید درخواست تازه بدهد. IND برای جواب ۴۵ روز وقت دارد، گاهی ۱۵ روز بیشتر. اگر دیر کند، می‌توانید کار پیش کارفرمای تازه را شروع کنید.',
      ),
      more('lose', SEARCH.en, SEARCH.fa),
      more(
        'family',
        'Your partner and children under 18 can come. Your partner may only work if their employer gets a work permit (TWV) for them.',
        'همسر و بچه‌های زیر ۱۸ سال می‌توانند بیایند. همسرتان فقط وقتی می‌تواند کار کند که کارفرمایش برای او اجازهٔ کار (TWV) بگیرد.',
      ),
      more(
        'watch',
        'The step at UWV is where most depends on your employer, so ask whether they have done this before. An employer who paid the fee may not ask you to pay it back.',
        'مرحلهٔ UWV بیشتر از همه به کارفرما بستگی دارد، پس بپرسید قبلاً این کار را کرده است یا نه. کارفرمایی که هزینهٔ درخواست را داده اجازه ندارد آن را از شما بگیرد.',
      ),
    ],
    links: [
      { url: `${P}/work/single-permit-gvva`, title: { en: 'IND: single permit (GVVA)', fa: 'IND: اجازهٔ ترکیبی GVVA (به انگلیسی)' } },
      { url: INCOME_PAGE, title: { en: 'IND: income limits', fa: 'IND: حد درآمد' } },
    ],
    see: [COMPARE_LINK, WORK_PLAN],
  },
  {
    id: 'orientation-year',
    dutch: 'zoekjaar',
    title: { en: 'Orientation year after graduating', fa: 'سال جستجوی کار بعد از دانشگاه' },
    fits: {
      en: 'You graduated less than 3 years ago, in the Netherlands or at a top university abroad, and want to find a job here.',
      fa: 'کمتر از ۳ سال پیش در هلند یا در یکی از دانشگاه‌های برتر جهان فارغ‌التحصیل شده‌اید و می‌خواهید اینجا کار پیدا کنید.',
    },
    also: 'zoekjaar orientation year search year job seeker graduate top 200 سرچ یر جاب سیکر ویزای جستجوی کار زوک یار',
    facts: {
      fee: { en: en(FEES.orientation), fa: fa(FEES.orientation) },
      decision: { en: 'Up to 90 days', fa: 'تا ۹۰ روز' },
      valid: { en: '1 year. You cannot extend it', fa: '۱ سال. تمدید نمی‌شود' },
      work: { en: 'Any work, also for yourself', fa: 'هر کاری، کار آزاد هم' },
    },
    needs: [
      {
        en: 'A bachelor’s, master’s or PhD from the Netherlands, or research done here, in the last 3 years.',
        fa: 'لیسانس، فوق‌لیسانس یا دکترا از هلند، یا پژوهش در هلند، در ۳ سال گذشته.',
      },
      {
        en: 'Or a master’s or PhD from a university abroad that was in the top 200 of at least 2 of the 3 rankings IND uses, when you graduated.',
        fa: 'یا فوق‌لیسانس یا دکترا از دانشگاهی در خارج که موقع فارغ‌التحصیلی شما در دست‌کم ۲ رتبه‌بندی از ۳ رتبه‌بندی IND جزو ۲۰۰ تای اول بوده است.',
      },
      {
        en: 'For a degree from abroad: an evaluation by Nuffic, and IELTS 6.0 or the like, unless the programme was in English or Dutch.',
        fa: 'برای مدرک خارجی: ارزیابی Nuffic و آیلتس ۶ یا مشابه آن، مگر اینکه دوره به انگلیسی یا هلندی بوده باشد.',
      },
    ],
    steps: [
      {
        when: { en: 'Within 3 years of graduating', fa: 'تا ۳ سال بعد از فارغ‌التحصیلی' },
        text: {
          en: 'You apply yourself: from here with IND, from abroad at the Dutch embassy.',
          fa: 'خودتان درخواست می‌دهید: از داخل هلند به IND و از خارج در سفارت هلند.',
        },
      },
      {
        when: { en: 'While you wait', fa: 'تا جواب بیاید' },
        text: {
          en: 'Did you already live here? Ask IND for a sticker in your passport. Once it says that you may work, you can start.',
          fa: 'از قبل اینجا زندگی می‌کردید؟ از IND برچسب پاسپورت بخواهید. وقتی روی آن نوشته شده که کار مجاز است، می‌توانید شروع کنید.',
        },
      },
      {
        when: { en: 'During the year', fa: 'در طول سال' },
        text: {
          en: 'Look for a job with an employer that IND recognises. For you a lower salary limit applies.',
          fa: 'دنبال کار پیش کارفرمای تأییدشدهٔ IND بگردید. برای شما حد حقوق پایین‌تر است.',
        },
      },
      {
        when: { en: 'Before the year ends', fa: 'قبل از پایان سال' },
        text: {
          en: 'Change to a work permit or a start-up permit, while this one is still valid.',
          fa: 'تا این اقامت معتبر است آن را به اقامت کاری یا استارتاپ تبدیل کنید.',
        },
      },
    ],
    more: [
      more(
        'next',
        `As a highly skilled migrant you need ${en(INCOME.skilledReduced)} gross per month in 2027 instead of ${en(INCOME.skilled)}. This lower limit stays when you change employer.`,
        `در ۲۰۲۷ برای نیروی متخصص به‌جای ${fa(INCOME.skilled)} حقوق ${fa(INCOME.skilledReduced)} ناخالص در ماه کافی است. این حد پایین‌تر با عوض کردن کارفرما هم برایتان می‌ماند.`,
      ),
      more(
        'family',
        'Your partner and children can come. Your partner has the same right to work as you.',
        'همسر و بچه‌هایتان می‌توانند بیایند. همسرتان همان حق کار شما را دارد.',
      ),
      more(
        'watch',
        'You get this once per study programme. The year counts as a temporary purpose, so change to another permit before you ask for permanent residence.',
        'برای هر دورهٔ تحصیلی فقط یک بار می‌گیرید. این سال هدف موقت حساب می‌شود، پس قبل از اقامت دائم باید اقامت دیگری داشته باشید.',
      ),
    ],
    links: [{ url: `${P}/work/residence-permit-for-orientation-year`, title: { en: 'IND: orientation year', fa: 'IND: سال جستجوی کار (به انگلیسی)' } }],
    see: [{ href: '/permits/highly-skilled-migrant', title: { en: 'Highly skilled migrant', fa: 'نیروی متخصص' } }, STUDY_PLAN],
  },
  {
    id: 'student',
    dutch: 'verblijfsvergunning studie',
    title: { en: 'Student at a university or hbo', fa: 'دانشجوی دانشگاه یا hbo' },
    fits: {
      en: 'A recognised Dutch university or hbo has admitted you to a full-time programme.',
      fa: 'یک دانشگاه یا hbo تأییدشده در هلند شما را برای دورهٔ تمام‌وقت پذیرفته است.',
    },
    also: 'student study visa university hbo ویزای تحصیلی دانشجویی دانشگاه پذیرش',
    facts: {
      fee: { en: en(FEES.study), fa: fa(FEES.study) },
      decision: { en: 'Usually about 2 weeks, 60 days by law', fa: 'معمولاً حدود ۲ هفته، طبق قانون تا ۶۰ روز' },
      valid: { en: 'Your study plus 3 months, 5 years at most', fa: 'مدت تحصیل به‌علاوهٔ ۳ ماه، حداکثر ۵ سال' },
      work: { en: '16 hours a week, or full time in June, July and August', fa: '۱۶ ساعت در هفته، یا تمام‌وقت در ژوئن، ژوئیه و اوت' },
    },
    needs: [
      {
        en: 'Admission to an accredited full-time programme, at a school that IND recognises.',
        fa: 'پذیرش در یک دورهٔ تمام‌وقت معتبر، در دانشگاهی که IND تأیید کرده است.',
      },
      {
        en: `Money to live on: ${en(INCOME.study)} per month in the first half of 2027. Your school tells you how to show it.`,
        fa: `پول زندگی: ${fa(INCOME.study)} در ماه در نیمهٔ اول ۲۰۲۷. دانشگاه می‌گوید چطور آن را نشان دهید.`,
      },
      {
        en: 'At least half of the credits every year.',
        fa: 'هر سال دست‌کم نصف واحدها را پاس کنید.',
      },
    ],
    steps: [
      {
        when: { en: 'Months before the start', fa: 'چند ماه قبل از شروع' },
        text: {
          en: 'The school applies for your visa and permit, and collects the fee. Start looking for a room as soon as you are admitted.',
          fa: 'دانشگاه برای ویزا و اقامت شما درخواست می‌دهد و هزینه را می‌گیرد. همین که پذیرش گرفتید دنبال اتاق بگردید.',
        },
      },
      MVV,
      ARRIVE,
      {
        when: { en: 'Every year', fa: 'هر سال' },
        text: {
          en: 'The school checks your credits. Are you ill or is something wrong at home? Tell the student adviser early.',
          fa: 'دانشگاه واحدهای شما را بررسی می‌کند. مریض شده‌اید یا مشکلی دارید؟ زود به مشاور دانشجویی بگویید.',
        },
      },
      {
        when: { en: 'After you graduate', fa: 'بعد از فارغ‌التحصیلی' },
        text: {
          en: 'Apply for the orientation year, or for a work permit if you have a job. Do it while your card is valid.',
          fa: 'تا کارت معتبر است برای سال جستجوی کار درخواست بدهید، یا اگر کار دارید برای اقامت کاری.',
        },
      },
    ],
    more: [
      more(
        'work',
        'Your employer needs a work permit (TWV) for you, also for a few hours. You do not need one to work for yourself, or for an internship that is part of your programme.',
        'کارفرما برای شما اجازهٔ کار (TWV) لازم دارد، حتی برای چند ساعت. برای کار آزاد یا کارآموزی که بخشی از دوره است لازم نیست.',
      ),
      more(
        'family',
        'Your partner and children can come with you, but your partner may not work here.',
        'همسر و بچه‌هایتان می‌توانند با شما بیایند، ولی همسرتان اینجا اجازهٔ کار ندارد.',
      ),
      more(
        'watch',
        'Too few credits without a good reason is what most often ends this permit: the school must then tell IND. Study is a temporary purpose, so for permanent residence you first change to another permit.',
        'واحد کم بدون دلیل خوب می‌تواند به پایان این اقامت برسد، چون دانشگاه باید به IND خبر بدهد. تحصیل هدف موقت است، پس برای اقامت دائم اول باید اقامت دیگری بگیرید.',
      ),
    ],
    links: [
      {
        url: `${P}/study/student-residence-permit-for-university-or-higher-professional-education`,
        title: { en: 'IND: student permit', fa: 'IND: اقامت دانشجویی (به انگلیسی)' },
      },
      { url: 'https://www.studyinnl.org', title: { en: 'Study in NL: programmes and scholarships', fa: 'Study in NL: رشته‌ها و بورسیه‌ها (به انگلیسی)' } },
    ],
    see: [STUDY_PLAN, { href: '/permits/orientation-year', title: { en: 'After graduating: the orientation year', fa: 'بعد از دانشگاه: سال جستجوی کار' } }],
  },
  {
    id: 'partner',
    dutch: 'verblijf bij partner',
    title: { en: 'To my husband, wife or partner', fa: 'پیش همسر یا شریک زندگی' },
    search: { en: 'Partner visa', fa: 'ویزای همسر' },
    fits: {
      en: 'Your partner is Dutch, or lives there with a residence permit.',
      fa: 'همسر یا شریک شما هلندی است یا با اجازهٔ اقامت آنجا زندگی می‌کند.',
    },
    also: 'partner spouse marriage family reunification gezinshereniging ازدواج همسر پارتنر شریک زندگی نامزد پیوند خانواده ویزای همسر',
    facts: {
      fee: { en: en(FEES.family), fa: fa(FEES.family) },
      decision: { en: 'Up to 90 days', fa: 'تا ۹۰ روز' },
      valid: { en: '5 years at most, never longer than your partner’s', fa: 'حداکثر ۵ سال، نه بیشتر از اقامت همسرتان' },
      work: { en: 'Any work if your partner is Dutch. Otherwise see below', fa: 'هر کاری، اگر همسرتان هلندی است. وگرنه پایین را ببینید' },
    },
    needs: [
      {
        en: 'You are both 21 or older, have a real relationship, and will live at the same address.',
        fa: 'هر دو ۲۱ سال یا بیشتر دارید، رابطه‌تان واقعی است و در یک آدرس زندگی می‌کنید.',
      },
      {
        en: `Your partner has enough steady income: ${en(INCOME.partner)} gross per month in the first half of 2027. Your own income does not count.`,
        fa: `همسرتان درآمد کافی و پایدار دارد: ${fa(INCOME.partner)} ناخالص در ماه در نیمهٔ اول ۲۰۲۷. درآمد خود شما حساب نمی‌شود.`,
      },
      {
        en: 'You passed the basic exam in Dutch at an embassy. Some nationalities, and partners of people with certain work or study permits, do not need it.',
        fa: 'امتحان پایهٔ هلندی را در سفارت قبول شده‌اید. بعضی ملیت‌ها و همسر کسانی که اقامت کاری یا تحصیلی خاصی دارند معاف‌اند.',
      },
      {
        en: 'Does your partner have a duty to integrate? Then they must have lived there for a year first.',
        fa: 'همسرتان موظف به دورهٔ ادغام (inburgering) است؟ پس باید اول یک سال آنجا زندگی کرده باشد.',
      },
    ],
    steps: [
      {
        when: { en: 'Half a year before, or more', fa: 'شش ماه قبل یا زودتر' },
        text: {
          en: 'Learn for the exam and have your marriage or birth certificate legalised. These two take the most time.',
          fa: 'برای امتحان بخوانید و سند ازدواج یا تولد را تأیید (legalisation) کنید. این دو بیشتر از همه وقت می‌گیرند.',
        },
      },
      {
        when: { en: 'Within 1 year of the exam', fa: 'تا ۱ سال بعد از امتحان' },
        text: {
          en: 'Your partner applies in the Netherlands for the visa and the permit together. The result of the exam is valid for 1 year.',
          fa: 'همسرتان در هلند ویزا و اقامت را با هم درخواست می‌دهد. نتیجهٔ امتحان ۱ سال اعتبار دارد.',
        },
      },
      MVV,
      ARRIVE,
      {
        when: { en: 'The first years', fa: 'سال‌های اول' },
        text: {
          en: 'You may get a letter from DUO about civic integration. From the date in it you have 3 years.',
          fa: 'شاید از DUO نامهٔ دورهٔ ادغام بگیرید. از تاریخ آن نامه ۳ سال وقت دارید.',
        },
      },
      {
        when: { en: 'After 3 or 5 years', fa: 'بعد از ۳ یا ۵ سال' },
        text: {
          en: 'With a Dutch partner you can often ask for Dutch nationality after 3 years of living together. Otherwise, and for permanent residence, it is 5.',
          fa: 'با همسر هلندی اغلب بعد از ۳ سال زندگی مشترک می‌توانید تابعیت بخواهید. در حالت‌های دیگر و برای اقامت دائم ۵ سال است.',
        },
      },
    ],
    more: [
      more(
        'work',
        'Partner Dutch, with permanent residence, a highly skilled migrant, a Blue Card holder, a researcher or self-employed: any work. Partner with an ordinary work permit: only with a work permit (TWV). Partner a student: no work.',
        'همسر هلندی، با اقامت دائم، نیروی متخصص، بلوکارت، پژوهشگر یا کار آزاد: هر کاری. همسر با اقامت کاری معمولی: فقط با اجازهٔ کار (TWV). همسر دانشجو: کار ممنوع.',
      ),
      more(
        'ends',
        'Tell IND within 4 weeks. After 5 years you can often get a permit of your own. Before that it can be possible too, for example after violence or when your partner has died. Get free legal advice before you leave the home, if you can do so safely.',
        'تا ۴ هفته به IND خبر بدهید. بعد از ۵ سال اغلب می‌توانید اقامت مستقل بگیرید. زودتر هم گاهی ممکن است، مثلاً بعد از خشونت یا فوت همسر. اگر امن است، قبل از ترک خانه مشاورهٔ حقوقی رایگان بگیرید.',
      ),
      more(
        'watch',
        'The most common problems are a contract of your partner that ends within a year, papers without legalisation, and an exam result that has expired. Is your partner in the Netherlands with an au pair, exchange or seasonal permit? Then it is not possible.',
        'مشکل‌های معمول این‌هاست: قرارداد همسر که کمتر از یک سال دیگر تمام می‌شود، مدارک بدون تأیید، و نتیجهٔ امتحان که اعتبارش گذشته. همسرتان با اقامت او‌پر، تبادل فرهنگی یا کار فصلی در هلند است؟ پس ممکن نیست.',
      ),
    ],
    links: [
      { url: `${P}/family-and-partner/residence-permit-for-partner`, title: { en: 'IND: permit for your partner', fa: 'IND: اقامت برای همسر (به انگلیسی)' } },
      { url: INCOME_PAGE, title: { en: 'IND: income limits', fa: 'IND: حد درآمد' } },
    ],
    see: [PARTNER_PLAN, BRING, { href: '/help', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
  },
  {
    id: 'child',
    dutch: 'verblijf bij ouder',
    title: { en: 'Child under 18 with a parent', fa: 'بچهٔ زیر ۱۸ سال پیش پدر یا مادر' },
    search: { en: 'Residence permit for a child', fa: 'اقامت برای بچه' },
    fits: {
      en: 'Your child comes to live with you in the Netherlands, or is born there.',
      fa: 'بچه‌تان برای زندگی پیش شما به هلند می‌آید، یا آنجا به دنیا آمده است.',
    },
    also: 'child children baby born parent kind بچه فرزند نوزاد تولد کودک',
    facts: {
      fee: { en: en(FEES.child), fa: fa(FEES.child) },
      decision: { en: 'Up to 90 days', fa: 'تا ۹۰ روز' },
      valid: { en: '5 years at most, never longer than yours', fa: 'حداکثر ۵ سال، نه بیشتر از اقامت شما' },
      work: { en: 'The same rules as for the parent', fa: 'همان قانون پدر یا مادر' },
    },
    needs: [
      {
        en: 'The child is under 18, belongs to your family, and will live with you.',
        fa: 'بچه زیر ۱۸ سال است، عضو خانوادهٔ شماست و با شما زندگی می‌کند.',
      },
      {
        en: 'You have custody. Does the other parent stay behind and have custody too? Then you need their written consent.',
        fa: 'حضانت با شماست. اگر پدر یا مادر دیگر که می‌ماند هم حضانت دارد، رضایت کتبی او لازم است.',
      },
      {
        en: `Enough income: ${en(INCOME.partner)} gross per month for a couple, ${en(INCOME.singleParent)} for a single parent, in the first half of 2027.`,
        fa: `درآمد کافی: برای زوج ${fa(INCOME.partner)} و برای پدر یا مادر تنها ${fa(INCOME.singleParent)} ناخالص در ماه، در نیمهٔ اول ۲۰۲۷.`,
      },
    ],
    steps: [
      {
        when: { en: 'Months before', fa: 'چند ماه قبل' },
        text: {
          en: 'Have the birth certificate and the custody papers legalised and translated. You apply as the sponsor.',
          fa: 'سند تولد و مدارک حضانت را تأیید و ترجمه کنید. شما به عنوان اسپانسر درخواست می‌دهید.',
        },
      },
      MVV,
      ARRIVE,
      {
        when: { en: 'Born in the Netherlands', fa: 'تولد در هلند' },
        text: {
          en: 'Report the birth to the gemeente within 3 days, then apply to IND for the baby. No visa is needed.',
          fa: 'تا ۳ روز تولد را به شهرداری خبر بدهید و بعد برای نوزاد از IND اقامت بخواهید. ویزا لازم نیست.',
        },
      },
      EXTEND,
    ],
    more: [
      more(
        'next',
        'After a year with this permit a child can sometimes get a permit of their own. When you become Dutch, a child under 18 can often be included in your application.',
        'بعد از یک سال با این اقامت، بچه گاهی می‌تواند اقامت مستقل بگیرد. وقتی شما هلندی می‌شوید، بچهٔ زیر ۱۸ سال را اغلب می‌توان در همان درخواست آورد.',
      ),
      more(
        'watch',
        'Being born in the Netherlands does not make a child Dutch. And do not wait until just before the 18th birthday: after that much stricter rules apply.',
        'تولد در هلند به‌تنهایی بچه را هلندی نمی‌کند. و تا نزدیک تولد ۱۸ سالگی صبر نکنید: بعد از آن قانون خیلی سخت‌تر است.',
      ),
    ],
    links: [
      {
        url: `${P}/family-and-partner/residence-permit-for-minor-child-to-stay-with-parent`,
        title: { en: 'IND: child to stay with a parent', fa: 'IND: اقامت بچه پیش پدر یا مادر (به انگلیسی)' },
      },
      {
        url: `${P}/family-and-partner/residence-permit-for-child-born-in-the-netherlands`,
        title: { en: 'IND: child born in the Netherlands', fa: 'IND: بچهٔ متولد هلند (به انگلیسی)' },
      },
    ],
    see: [BRING, { href: '/articles/dutch-passport-and-nationality', title: { en: 'When is a child Dutch?', fa: 'بچه چه وقت هلندی است؟' } }],
  },
  {
    id: 'eu-family',
    dutch: 'toetsing aan het EU-recht',
    title: { en: 'Family of an EU citizen', fa: 'خانوادهٔ شهروند اتحادیهٔ اروپا' },
    fits: {
      en: 'Your partner, child or parent has a passport of another EU country and lives in the Netherlands.',
      fa: 'همسر، فرزند یا پدر و مادر شما پاسپورت یک کشور دیگر اتحادیه را دارد و در هلند زندگی می‌کند.',
    },
    also: 'EU family member verification facilitation visa toetsing europe route خانواده اروپایی ویزای تسهیلاتی',
    facts: {
      fee: { en: `${en(FEES.euFamily)}, ${en(FEES.euFamilyChild)} for a child`, fa: `${fa(FEES.euFamily)}، برای بچه ${fa(FEES.euFamilyChild)}` },
      decision: { en: 'Up to 6 months. You may wait here', fa: 'تا ۶ ماه. می‌توانید اینجا منتظر بمانید' },
      valid: { en: '5 years', fa: '۵ سال' },
      work: { en: 'Any work', fa: 'هر کاری' },
    },
    needs: [
      {
        en: 'You are the husband, wife or registered partner, or you have had a lasting relationship or lived together for at least 6 months.',
        fa: 'همسر یا شریک ثبت‌شده هستید، یا دست‌کم ۶ ماه رابطهٔ پایدار یا زندگی مشترک داشته‌اید.',
      },
      {
        en: 'Or a child under 21. Older children and parents can come if they already depended on the family’s money.',
        fa: 'یا فرزند زیر ۲۱ سال. فرزند بزرگ‌تر و پدر و مادر هم می‌توانند، اگر از قبل به پول خانواده وابسته بوده‌اند.',
      },
      {
        en: 'The EU citizen lives here legally: with a job or enough money, and health insurance.',
        fa: 'شهروند اتحادیه قانونی اینجا زندگی می‌کند: با کار یا پول کافی، و بیمهٔ درمانی.',
      },
      {
        en: 'No exam in Dutch, and no MVV.',
        fa: 'امتحان هلندی و MVV لازم نیست.',
      },
    ],
    steps: [
      {
        when: { en: 'Before you travel', fa: 'قبل از سفر' },
        text: {
          en: 'Do you need a visa? Ask the embassy for the free facilitation visa, and show the family tie.',
          fa: 'ویزا لازم دارید؟ از سفارت ویزای رایگان تسهیلاتی (facilitation visa) بخواهید و نسبت خانوادگی را نشان دهید.',
        },
      },
      {
        when: { en: 'After you arrive', fa: 'بعد از رسیدن' },
        text: {
          en: 'You apply yourself, from inside the Netherlands. IND puts a sticker in your passport that says whether you may work while you wait.',
          fa: 'خودتان از داخل هلند درخواست می‌دهید. IND برچسبی در پاسپورت می‌زند که می‌گوید تا آمدن جواب کار مجاز است یا نه.',
        },
      },
      {
        when: { en: 'After 5 years', fa: 'بعد از ۵ سال' },
        text: {
          en: 'Ask for the document for permanent residence. The first document cannot be extended.',
          fa: 'مدرک اقامت دائم را بخواهید. مدرک اول تمدید نمی‌شود.',
        },
      },
    ],
    more: [
      more(
        'ends',
        'You can sometimes stay after a divorce, or when the EU citizen dies or leaves. Ask for advice before you sign anything.',
        'بعد از طلاق، یا وقتی شهروند اتحادیه فوت کند یا برود، گاهی می‌توانید بمانید. قبل از امضای هر چیزی مشورت بگیرید.',
      ),
      more(
        'watch',
        'Is your partner Dutch? Then this way is only open if you two lived together in another EU country for at least 3 months, or if your partner lived here as an EU citizen before becoming Dutch.',
        'همسرتان هلندی است؟ پس این راه فقط وقتی باز است که دست‌کم ۳ ماه با هم در یک کشور دیگر اتحادیه زندگی کرده باشید، یا همسرتان قبل از هلندی شدن به عنوان شهروند اتحادیه اینجا بوده باشد.',
      ),
    ],
    links: [
      {
        url: `${P}/family-and-partner/verification-against-eu-law-for-union-citizen-family-members`,
        title: { en: 'IND: family of an EU citizen', fa: 'IND: خانوادهٔ شهروند اتحادیه (به انگلیسی)' },
      },
      {
        url: `${P}/eu-eea-or-swiss-citizens/returning-with-a-dutch-national-from-another-eueea-country-or-switzerland`,
        title: { en: 'IND: returning with a Dutch partner', fa: 'IND: برگشتن با همسر هلندی (به انگلیسی)' },
      },
    ],
    see: [{ href: '/permits/partner', title: { en: 'Your partner is Dutch', fa: 'همسرتان هلندی است' } }, { href: '/help', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
  },
  {
    id: 'dutch-child',
    dutch: 'Chavez-Vilchez',
    title: { en: 'Parent of a Dutch child', fa: 'پدر یا مادر بچهٔ هلندی' },
    fits: {
      en: 'You take care of a child under 18 who is Dutch and who depends on you.',
      fa: 'از بچهٔ زیر ۱۸ سالی مراقبت می‌کنید که هلندی است و به شما وابسته است.',
    },
    also: 'chavez vilchez dutch child parent مادر پدر بچه هلندی چاوز',
    facts: {
      fee: { en: en(88), fa: fa(88) },
      decision: { en: 'Up to 6 months. You may wait here', fa: 'تا ۶ ماه. می‌توانید اینجا منتظر بمانید' },
      valid: { en: 'Usually 5 years', fa: 'معمولاً ۵ سال' },
      work: { en: 'Any work', fa: 'هر کاری' },
    },
    needs: [
      {
        en: 'The child is under 18, Dutch, and lives in the Netherlands or comes with you.',
        fa: 'بچه زیر ۱۸ سال و هلندی است و در هلند زندگی می‌کند یا با شما می‌آید.',
      },
      {
        en: 'You really take care of the child, and the child would have to leave the EU if you could not stay.',
        fa: 'واقعاً از بچه مراقبت می‌کنید و اگر شما نتوانید بمانید، بچه هم مجبور به ترک اتحادیه می‌شود.',
      },
    ],
    steps: [
      {
        when: { en: 'Before', fa: 'قبل از درخواست' },
        text: {
          en: 'Collect proof of your daily care: school, doctor, photos, letters. Free legal advice helps a lot here.',
          fa: 'مدرک مراقبت روزانه جمع کنید: مدرسه، پزشک، عکس، نامه. مشاورهٔ حقوقی رایگان اینجا خیلی کمک می‌کند.',
        },
      },
      {
        when: { en: 'In the Netherlands', fa: 'در هلند' },
        text: {
          en: 'You can only apply from here. IND puts a sticker in your passport for the time you wait.',
          fa: 'فقط از داخل هلند می‌شود درخواست داد. IND برای مدت انتظار برچسبی در پاسپورت می‌زند.',
        },
      },
      {
        when: { en: 'Before the child turns 18', fa: 'قبل از ۱۸ سالگی بچه' },
        text: {
          en: 'This right usually ends then. After 5 years you can ask for permanent residence, so look in time.',
          fa: 'این حق معمولاً همان وقت تمام می‌شود. بعد از ۵ سال می‌توانید اقامت دائم بخواهید، پس به‌موقع نگاه کنید.',
        },
      },
    ],
    more: [],
    links: [
      {
        url: `${P}/family-and-partner/residence-with-your-minor-dutch-child-chavez`,
        title: { en: 'IND: with your Dutch child (Chavez)', fa: 'IND: پیش بچهٔ هلندی (به انگلیسی)' },
      },
    ],
    see: [{ href: '/help', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }, STAY],
  },
  {
    id: 'self-employed',
    dutch: 'arbeid als zelfstandige',
    title: { en: 'Self-employed or freelancer', fa: 'کار آزاد یا فریلنسر' },
    fits: {
      en: 'You have a business or clients, and a plan that is good for the Dutch economy. Much easier with a US or Japanese passport.',
      fa: 'کسب‌وکار یا مشتری دارید و برنامه‌ای که برای اقتصاد هلند مفید است. با پاسپورت آمریکا یا ژاپن خیلی آسان‌تر است.',
    },
    also: 'zzp freelancer freelance self employed DAFT treaty entrepreneur فریلنسر کارآفرین خوداشتغالی کسب و کار',
    facts: {
      fee: { en: en(FEES.work), fa: fa(FEES.work) },
      decision: { en: '90 days, often up to 6 months more for advice', fa: '۹۰ روز، اغلب برای کارشناسی تا ۶ ماه بیشتر' },
      valid: { en: '2 years at most, then you can extend', fa: 'حداکثر ۲ سال، بعد می‌شود تمدید کرد' },
      work: { en: 'Your own business. A job only with a TWV', fa: 'کسب‌وکار خودتان. کارمندی فقط با TWV' },
    },
    needs: [
      {
        en: 'RVO gives points for your experience, your business plan and what you add for the Netherlands. You need at least 30 for each, or 45 for both of the first two.',
        fa: 'RVO به تجربه، طرح کسب‌وکار و فایدهٔ شما برای هلند امتیاز می‌دهد. از هر کدام دست‌کم ۳۰ امتیاز لازم است، یا ۴۵ امتیاز از هر یک از دو مورد اول.',
      },
      {
        en: 'A freelancer needs at least one assignment in the Netherlands.',
        fa: 'فریلنسر دست‌کم یک سفارش کار در هلند لازم دارد.',
      },
      {
        en: `Registration with KVK, and a profit of at least ${en(INCOME.freelance)} gross per month in the first half of 2027.`,
        fa: `ثبت در KVK، و سود ناخالص دست‌کم ${fa(INCOME.freelance)} در ماه در نیمهٔ اول ۲۰۲۷.`,
      },
      {
        en: 'From the US or Japan? Because of a treaty you need no points. Usually an investment of €4,500 is enough.',
        fa: 'آمریکایی یا ژاپنی هستید؟ به خاطر یک پیمان امتیاز لازم ندارید. معمولاً ۴۵۰۰ یورو سرمایه کافی است.',
      },
    ],
    steps: [
      {
        when: { en: 'Before you apply', fa: 'قبل از درخواست' },
        text: {
          en: 'Write the business plan with numbers and proof: contracts, diplomas, clients. Count your points yourself first.',
          fa: 'طرح کسب‌وکار را با عدد و مدرک بنویسید: قرارداد، مدرک تحصیلی، مشتری. اول خودتان امتیازها را بشمارید.',
        },
      },
      {
        when: { en: 'Applying', fa: 'درخواست' },
        text: {
          en: 'You apply yourself: at the embassy, or with IND if you are here legally. IND asks RVO for advice.',
          fa: 'خودتان درخواست می‌دهید: در سفارت، یا در IND اگر قانونی در هلند هستید. IND از RVO نظر می‌خواهد.',
        },
      },
      MVV,
      ARRIVE,
      {
        when: { en: 'Within 6 months, with the treaty', fa: 'تا ۶ ماه، با پیمان' },
        text: {
          en: 'Register with KVK and make the investment. Otherwise IND can take the permit back.',
          fa: 'در KVK ثبت کنید و سرمایه را بگذارید. وگرنه IND می‌تواند اقامت را پس بگیرد.',
        },
      },
      EXTEND,
      FIVE_YEARS,
    ],
    more: [
      more(
        'family',
        'Your partner and children under 18 can come. Your partner may do any work, also for themselves.',
        'همسر و بچه‌های زیر ۱۸ سال می‌توانند بیایند. همسرتان هر کاری می‌تواند بکند، کار آزاد هم.',
      ),
      more(
        'watch',
        'Most people do not get enough points with a plan that only says what they can do. Show who pays you and what is new about it for the Netherlands. Do you have a job as a highly skilled migrant or with a Blue Card? Then you may already freelance beside it.',
        'با طرحی که فقط می‌گوید چه بلدید معمولاً امتیاز کافی نمی‌گیرید. نشان دهید چه کسی به شما پول می‌دهد و چه چیزش برای هلند تازه است. کار با اقامت متخصص یا بلوکارت دارید؟ پس همین حالا هم می‌توانید در کنارش کار آزاد داشته باشید.',
      ),
    ],
    links: [
      { url: `${P}/work/residence-permit-self-employed-person`, title: { en: 'IND: self-employed', fa: 'IND: کار آزاد (به انگلیسی)' } },
      { url: `${P}/work/international-trade-regulation`, title: { en: 'IND: international trade regulation', fa: 'IND: مقررات تجارت بین‌المللی (به انگلیسی)' } },
    ],
    see: [BUSINESS, { href: '/permits/start-up', title: { en: 'A new idea? See the start-up permit', fa: 'ایدهٔ تازه دارید؟ اقامت استارتاپ' } }],
  },
  {
    id: 'start-up',
    dutch: 'start-up',
    title: { en: 'Start-up', fa: 'استارتاپ' },
    fits: {
      en: 'You have a new idea for a business, and an experienced Dutch guide (facilitator) who wants to help you.',
      fa: 'ایدهٔ تازه‌ای برای کسب‌وکار دارید و یک راهنمای باتجربه در هلند (facilitator) که می‌خواهد کمک کند.',
    },
    also: 'startup facilitator innovative founder استارت آپ استارتاپ ویزای استارتاپ شتاب دهنده',
    facts: {
      fee: { en: en(FEES.work), fa: fa(FEES.work) },
      decision: { en: 'Up to 90 days, longer if IND asks for advice', fa: 'تا ۹۰ روز، بیشتر اگر IND نظر کارشناسی بخواهد' },
      valid: { en: '1 year. You cannot extend it', fa: '۱ سال. تمدید نمی‌شود' },
      work: { en: 'Your own start-up. A job only with a TWV', fa: 'استارتاپ خودتان. کارمندی فقط با TWV' },
    },
    needs: [
      {
        en: 'A signed agreement with a facilitator on the list of RVO.',
        fa: 'قرارداد امضاشده با یک facilitator از فهرست RVO.',
      },
      {
        en: 'Something new: a product, service or way of working. And a plan with the steps from idea to company.',
        fa: 'چیزی تازه: محصول، خدمت یا روش کار. و برنامه‌ای با قدم‌ها از ایده تا شرکت.',
      },
      {
        en: 'Enough money to live on for the year, yours or from the facilitator.',
        fa: 'پول کافی برای زندگی در آن سال، از خودتان یا از facilitator.',
      },
    ],
    steps: [
      {
        when: { en: 'Months before', fa: 'چند ماه قبل' },
        text: {
          en: 'Find a facilitator. That is the hardest part, so start here. Some come with a programme or office space.',
          fa: 'یک facilitator پیدا کنید. این سخت‌ترین قسمت است، پس از همین شروع کنید. بعضی‌ها دوره یا دفتر کار هم دارند.',
        },
      },
      {
        when: { en: 'Applying', fa: 'درخواست' },
        text: {
          en: 'You apply yourself, at the embassy or with IND if you are here legally.',
          fa: 'خودتان درخواست می‌دهید، در سفارت یا در IND اگر قانونی در هلند هستید.',
        },
      },
      MVV,
      ARRIVE,
      {
        when: { en: 'Before the year ends', fa: 'قبل از پایان سال' },
        text: {
          en: 'Change to the permit for self-employed people, with a statement from your facilitator.',
          fa: 'با تأییدیهٔ facilitator اقامت را به کار آزاد تبدیل کنید.',
        },
      },
    ],
    more: [
      more(
        'next',
        'With the statement from your facilitator, the change to self-employed is easier. Those years count towards permanent residence.',
        'با تأییدیهٔ facilitator تبدیل به اقامت کار آزاد آسان‌تر است. این سال‌ها برای اقامت دائم حساب می‌شوند.',
      ),
    ],
    links: [
      { url: `${P}/work/start-up`, title: { en: 'IND: start-up', fa: 'IND: استارتاپ (به انگلیسی)' } },
      { url: 'https://english.rvo.nl/topics/residence-permit-foreign-startups', title: { en: 'RVO: start-ups and facilitators', fa: 'RVO: استارتاپ و facilitator (به انگلیسی)' } },
    ],
    see: [BUSINESS, { href: '/permits/self-employed', title: { en: 'After the year: self-employed', fa: 'بعد از آن سال: کار آزاد' } }],
  },
  {
    id: 'eu-citizen',
    dutch: 'EU-burger',
    title: { en: 'EU, EEA or Swiss citizen', fa: 'شهروند اتحادیهٔ اروپا، EEA یا سوئیس' },
    fits: {
      en: 'You need no visa and no permit. You may live and work there straight away.',
      fa: 'نه ویزا لازم دارید نه اجازهٔ اقامت. از همان اول می‌توانید زندگی و کار کنید.',
    },
    also: 'EU citizen european passport EEA switzerland شهروند اروپا پاسپورت اروپایی',
    facts: {
      fee: { en: 'Nothing', fa: 'هیچ' },
      decision: { en: 'No application', fa: 'درخواست لازم نیست' },
      valid: { en: 'As long as you work, study or have enough money', fa: 'تا وقتی کار یا تحصیل می‌کنید یا پول کافی دارید' },
      work: { en: 'Any work', fa: 'هر کاری' },
    },
    needs: [
      {
        en: 'A valid passport or identity card.',
        fa: 'پاسپورت یا کارت شناسایی معتبر.',
      },
      {
        en: 'After 3 months you need work, a study, or enough money and health insurance. Looking for work? You get up to 6 months for it.',
        fa: 'بعد از ۳ ماه باید کار یا تحصیل داشته باشید، یا پول کافی و بیمهٔ درمانی. دنبال کارید؟ برایش تا ۶ ماه وقت دارید.',
      },
    ],
    steps: [
      {
        when: { en: 'First weeks', fa: 'هفته‌های اول' },
        text: {
          en: 'Register with your gemeente if you stay longer than 4 months. You get your BSN there.',
          fa: 'اگر بیشتر از ۴ ماه می‌مانید در شهرداری ثبت‌نام کنید. شمارهٔ BSN را همان‌جا می‌گیرید.',
        },
      },
      {
        when: { en: 'Within 4 months', fa: 'تا ۴ ماه' },
        text: {
          en: 'Take out Dutch health insurance if you live or work here.',
          fa: 'اگر اینجا زندگی یا کار می‌کنید بیمهٔ درمانی هلندی بگیرید.',
        },
      },
      {
        when: { en: 'After 5 years', fa: 'بعد از ۵ سال' },
        text: {
          en: `You have the right to stay for good. A document that proves it costs ${en(FEES.euPermanent)} and is useful, not required.`,
          fa: `حق اقامت دائم دارید. مدرک آن ${fa(FEES.euPermanent)} هزینه دارد. مفید است، ولی اجباری نیست.`,
        },
      },
    ],
    more: [
      more(
        'family',
        'Your partner, children and sometimes your parents can come too, also if they have no EU passport. They follow an easier way than others.',
        'همسر، بچه‌ها و گاهی پدر و مادرتان هم می‌توانند بیایند، حتی بدون پاسپورت اتحادیه. راه آن‌ها از دیگران آسان‌تر است.',
      ),
      more(
        'watch',
        'Asking for social assistance (bijstand) in the first years can affect your right to stay. Ask for advice first.',
        'درخواست کمک معیشت (bijstand) در سال‌های اول می‌تواند روی حق اقامت اثر بگذارد. اول مشورت بگیرید.',
      ),
    ],
    links: [
      {
        url: `${P}/eu-eea-or-swiss-citizens/staying-in-the-netherlands-as-an-eu-eea-or-swiss-citizen`,
        title: { en: 'IND: staying as an EU citizen', fa: 'IND: اقامت شهروندان اتحادیه (به انگلیسی)' },
      },
    ],
    see: [
      { href: '/permits/eu-family', title: { en: 'For your family', fa: 'برای خانوادهٔ شما' } },
      { href: '/global', title: { en: 'My plan: the first months', fa: 'برنامهٔ ماه‌های اول' } },
    ],
  },
  {
    id: 'short-visit',
    dutch: 'Schengenvisum',
    title: { en: 'Short visit (Schengen visa)', fa: 'سفر کوتاه (ویزای شنگن)' },
    fits: {
      en: 'For family, holiday or business, 90 days at most. You may not work or stay to live.',
      fa: 'برای دیدن خانواده، گردش یا کار تجاری، حداکثر ۹۰ روز. با آن نمی‌شود کار کرد یا ماند.',
    },
    also: 'schengen tourist visitor visa invitation garantstelling 90 days توریستی شینگن شنگن دعوتنامه ویزای توریستی',
    facts: {
      fee: { en: 'See the embassy’s list. Children under 6 pay nothing', fa: 'در فهرست سفارت. بچهٔ زیر ۶ سال رایگان است' },
      decision: { en: 'On average 18 to 21 days, sometimes 45', fa: 'به طور میانگین ۱۸ تا ۲۱ روز، گاهی ۴۵ روز' },
      valid: { en: '90 days in any 180 days at most', fa: 'حداکثر ۹۰ روز در هر ۱۸۰ روز' },
      work: { en: 'Not allowed', fa: 'مجاز نیست' },
    },
    needs: [
      {
        en: 'A passport that is less than 10 years old, and valid for 3 months after you leave.',
        fa: 'پاسپورتی که کمتر از ۱۰ سال از صدورش گذشته و تا ۳ ماه بعد از خروج معتبر است.',
      },
      {
        en: 'At least €55 per person per day, or someone in the Netherlands with enough income who guarantees for you.',
        fa: 'دست‌کم ۵۵ یورو برای هر نفر در روز، یا کسی در هلند با درآمد کافی که ضمانت شما را بکند.',
      },
      {
        en: 'Travel insurance that covers at least €30,000 of medical costs.',
        fa: 'بیمهٔ سفر با پوشش دست‌کم ۳۰ هزار یورو هزینهٔ درمان.',
      },
      {
        en: 'Good reasons to go back: a job, children at school, a house. A return ticket is not enough.',
        fa: 'دلیل خوب برای برگشتن: کار، بچهٔ مدرسه‌ای، خانه. بلیت برگشت به‌تنهایی کافی نیست.',
      },
    ],
    steps: [
      {
        when: { en: '6 months to 15 days before', fa: 'از ۶ ماه تا ۱۵ روز قبل از سفر' },
        text: {
          en: 'Apply in the country where you live, at the embassy or visa centre. Appointments can be full, so start early.',
          fa: 'در کشوری که زندگی می‌کنید، در سفارت یا مرکز ویزا درخواست بدهید. وقت‌ها پر می‌شود، پس زود شروع کنید.',
        },
      },
      {
        when: { en: 'At the border', fa: 'در مرز' },
        text: {
          en: 'Keep the invitation, insurance and return ticket with you. Your entry and exit are registered digitally (EES).',
          fa: 'دعوت‌نامه، بیمه و بلیت برگشت همراهتان باشد. ورود و خروج شما دیجیتالی ثبت می‌شود (EES).',
        },
      },
      {
        when: { en: 'Before your last day', fa: 'قبل از آخرین روز' },
        text: {
          en: 'Leave in time. Longer is only possible in special, unexpected situations, and you ask IND before the visa ends.',
          fa: 'به‌موقع خارج شوید. ماندن بیشتر فقط در وضعیت‌های خاص و پیش‌بینی‌نشده ممکن است و باید قبل از پایان ویزا از IND بخواهید.',
        },
      },
    ],
    more: [
      more(
        'watch',
        'Refused? The letter says why, and until which day you can object. Often a new and better application is faster. A visitor’s visa is not a way to come and live here: for that you usually need an MVV from abroad.',
        'رد شد؟ نامه می‌گوید چرا و تا چه روزی می‌توانید اعتراض کنید. اغلب یک درخواست تازه و کامل‌تر سریع‌تر است. ویزای سفر راه آمدن برای زندگی نیست: برای آن معمولاً باید از خارج MVV بگیرید.',
      ),
    ],
    links: [
      {
        url: 'https://www.netherlandsworldwide.nl/visa-the-netherlands/step-by-step-schengen-visa',
        title: { en: 'NetherlandsWorldwide: the steps', fa: 'NetherlandsWorldwide: قدم‌ها (به انگلیسی)' },
      },
      { url: 'https://www.netherlandsworldwide.nl/visa-the-netherlands/visa-costs', title: { en: 'What the visa costs', fa: 'هزینهٔ ویزا (به انگلیسی)' } },
    ],
    see: [{ href: '/family-visit', title: { en: 'Inviting family: step by step', fa: 'دعوت خانواده، قدم به قدم' } }],
  },
  {
    id: 'researcher',
    dutch: 'onderzoeker (EU) 2016/801',
    title: { en: 'Researcher or PhD', fa: 'پژوهشگر یا دانشجوی دکترا' },
    fits: {
      en: 'A recognised research institute in the Netherlands hosts or employs you.',
      fa: 'یک مؤسسهٔ پژوهشی تأییدشده در هلند شما را استخدام یا دعوت کرده است.',
    },
    also: 'phd postdoc research scientist دکترا پست داک پژوهش محقق',
    facts: {
      fee: { en: en(FEES.researcher), fa: fa(FEES.researcher) },
      decision: { en: 'Usually about 2 weeks, 60 days by law', fa: 'معمولاً حدود ۲ هفته، طبق قانون تا ۶۰ روز' },
      valid: { en: 'As long as your contract, 5 years at most', fa: 'به اندازهٔ قرارداد، حداکثر ۵ سال' },
      work: { en: 'Any work', fa: 'هر کاری' },
    },
    needs: [
      {
        en: 'A degree that gives access to a PhD.',
        fa: 'مدرکی که با آن بتوان وارد دورهٔ دکترا شد.',
      },
      {
        en: 'A contract or a hosting agreement with the institute. It applies for you.',
        fa: 'قرارداد کار یا توافق میزبانی با مؤسسه. خود مؤسسه درخواست می‌دهد.',
      },
    ],
    steps: [
      {
        when: { en: 'Before you move', fa: 'قبل از آمدن' },
        text: {
          en: 'The institute applies. Ask whether it uses this permit or the one for highly skilled migrants.',
          fa: 'مؤسسه درخواست می‌دهد. بپرسید از این اقامت استفاده می‌کند یا از اقامت نیروی متخصص.',
        },
      },
      MVV,
      ARRIVE,
      EXTEND,
      FIVE_YEARS,
    ],
    more: [
      more('lose', SEARCH.en, SEARCH.fa),
      more(
        'family',
        'Your partner and children can come, and your partner may do any work.',
        'همسر و بچه‌هایتان می‌توانند بیایند و همسرتان هر کاری می‌تواند بکند.',
      ),
      more(
        'next',
        'After your research you can ask for an orientation year to look for a job.',
        'بعد از پژوهش می‌توانید برای سال جستجوی کار درخواست بدهید.',
      ),
    ],
    links: [
      { url: `${P}/work/residence-permit-researcher-directive-eu-2016801`, title: { en: 'IND: researcher', fa: 'IND: پژوهشگر (به انگلیسی)' } },
      { url: 'https://www.euraxess.nl', title: { en: 'Euraxess: for researchers', fa: 'Euraxess: برای پژوهشگرها (به انگلیسی)' } },
    ],
    see: [{ href: '/permits/highly-skilled-migrant', title: { en: 'Highly skilled migrant', fa: 'نیروی متخصص' } }, WORK_PLAN],
  },
  {
    id: 'company-transfer',
    dutch: 'overplaatsing binnen een onderneming',
    title: { en: 'Transfer within your company (ICT)', fa: 'انتقال داخل شرکت (ICT)' },
    fits: {
      en: 'Your employer outside the EU sends you to its Dutch office as a manager, specialist or trainee.',
      fa: 'کارفرمای شما در خارج از اتحادیه شما را به عنوان مدیر، متخصص یا کارآموز به دفتر هلند می‌فرستد.',
    },
    also: 'intra corporate transferee ICT expat transfer انتقال شرکت مامور',
    facts: {
      fee: { en: en(FEES.work), fa: fa(FEES.work) },
      decision: { en: 'Up to 90 days', fa: 'تا ۹۰ روز' },
      valid: { en: '3 years at most, 1 year for a trainee', fa: 'حداکثر ۳ سال، برای کارآموز ۱ سال' },
      work: { en: 'This job', fa: 'همین کار' },
    },
    needs: [
      {
        en: 'You have worked for the company for at least 3 months, and your contract is with the office outside the EU.',
        fa: 'دست‌کم ۳ ماه در شرکت کار کرده‌اید و قراردادتان با دفتر خارج از اتحادیه است.',
      },
      {
        en: 'A salary at the level of a highly skilled migrant.',
        fa: 'حقوق در سطح نیروی متخصص.',
      },
    ],
    steps: [
      {
        when: { en: 'Before you move', fa: 'قبل از آمدن' },
        text: {
          en: 'The Dutch office applies. Ask whether a local contract is possible: that gives you a better permit.',
          fa: 'دفتر هلند درخواست می‌دهد. بپرسید قرارداد هلندی ممکن است یا نه: با آن اقامت بهتری می‌گیرید.',
        },
      },
      MVV,
      ARRIVE,
      {
        when: { en: 'Before the 3 years end', fa: 'قبل از پایان ۳ سال' },
        text: {
          en: 'Do you want to stay? Change to a permit as a highly skilled migrant or a Blue Card.',
          fa: 'می‌خواهید بمانید؟ اقامت را به نیروی متخصص یا بلوکارت تبدیل کنید.',
        },
      },
    ],
    more: [
      more(
        'family',
        'Your partner and children can come, and your partner may do any work.',
        'همسر و بچه‌هایتان می‌توانند بیایند و همسرتان هر کاری می‌تواند بکند.',
      ),
      more(
        'watch',
        'This permit counts as temporary. With it you cannot ask for permanent residence or Dutch nationality.',
        'این اقامت موقت حساب می‌شود. با آن نمی‌توانید اقامت دائم یا تابعیت بخواهید.',
      ),
    ],
    links: [
      {
        url: `${P}/work/intra-corporate-transferee-residence-permit-directive-201466eu`,
        title: { en: 'IND: intra-corporate transfer', fa: 'IND: انتقال داخل شرکت (به انگلیسی)' },
      },
    ],
    see: [COMPARE_LINK],
  },
  {
    id: 'seasonal-work',
    dutch: 'seizoenarbeid',
    title: { en: 'Seasonal work', fa: 'کار فصلی' },
    fits: {
      en: 'An employer in farming or greenhouses hires you for a season, 24 weeks at most.',
      fa: 'کارفرمایی در کشاورزی یا گلخانه شما را برای یک فصل استخدام می‌کند، حداکثر ۲۴ هفته.',
    },
    also: 'seasonal agriculture horticulture greenhouse farm کشاورزی گلخانه کارگر فصلی',
    facts: {
      fee: { en: en(FEES.seasonal), fa: fa(FEES.seasonal) },
      decision: { en: 'Up to 90 days', fa: 'تا ۹۰ روز' },
      valid: { en: '24 weeks at most', fa: 'حداکثر ۲۴ هفته' },
      work: { en: 'This job', fa: 'همین کار' },
    },
    needs: [
      {
        en: 'The employer could not find anyone in Europe, pays the normal wage (cao) and arranges proper housing.',
        fa: 'کارفرما در اروپا کسی پیدا نکرده، حقوق عادی (cao) می‌دهد و خانهٔ مناسب فراهم می‌کند.',
      },
      {
        en: 'You did not stay illegally in the Netherlands in the last 3 years.',
        fa: 'در ۳ سال گذشته غیرقانونی در هلند نمانده باشید.',
      },
    ],
    steps: [
      {
        when: { en: 'Before you travel', fa: 'قبل از سفر' },
        text: {
          en: 'The employer applies. Read the contract: wage, hours, rent. Never give your passport to anyone.',
          fa: 'کارفرما درخواست می‌دهد. قرارداد را بخوانید: حقوق، ساعت کار، اجاره. پاسپورتتان را به هیچ‌کس ندهید.',
        },
      },
      {
        when: { en: 'After the season', fa: 'بعد از فصل' },
        text: {
          en: 'You go back. Your family cannot come along, and this does not lead to permanent residence.',
          fa: 'برمی‌گردید. خانواده نمی‌تواند همراه بیاید و این راه به اقامت دائم نمی‌رسد.',
        },
      },
    ],
    more: [],
    links: [
      { url: `${P}/work/residence-permit-for-seasonal-work`, title: { en: 'IND: seasonal work', fa: 'IND: کار فصلی (به انگلیسی)' } },
      { url: 'https://www.fairwork.nu/en/', title: { en: 'FairWork: free help against exploitation', fa: 'FairWork: کمک رایگان در برابر بهره‌کشی (به انگلیسی)' } },
    ],
    see: [{ href: '/help', title: { en: 'Free help', fa: 'کمک رایگان' } }],
  },
  {
    id: 'au-pair',
    dutch: 'au pair',
    title: { en: 'Au pair', fa: 'او‌پر (au pair)' },
    fits: {
      en: 'You are 18 to 25 and want to live with a Dutch family for a year and help with the children.',
      fa: '۱۸ تا ۲۵ سال دارید و می‌خواهید یک سال با خانوادهٔ هلندی زندگی و در کار بچه‌ها کمک کنید.',
    },
    also: 'aupair host family nanny exchange اوپر پرستار بچه خانواده میزبان',
    facts: {
      fee: { en: en(FEES.exchange), fa: fa(FEES.exchange) },
      decision: { en: 'Up to 90 days', fa: 'تا ۹۰ روز' },
      valid: { en: '1 year. You cannot extend it', fa: '۱ سال. تمدید نمی‌شود' },
      work: { en: 'Light help in the home, 30 hours a week at most', fa: 'کمک سبک در خانه، حداکثر ۳۰ ساعت در هفته' },
    },
    needs: [
      {
        en: 'You are not married, have no children, and have not had a residence permit here before.',
        fa: 'ازدواج نکرده‌اید، بچه ندارید و قبلاً اقامت هلند نداشته‌اید.',
      },
      {
        en: 'An agency that IND recognises. It applies for you.',
        fa: 'آژانسی که IND تأیید کرده است. همان آژانس درخواست می‌دهد.',
      },
      {
        en: 'You work 8 hours a day at most and have 2 days off each week.',
        fa: 'روزی حداکثر ۸ ساعت کار می‌کنید و هفته‌ای ۲ روز تعطیل هستید.',
      },
    ],
    steps: [
      {
        when: { en: 'Before you travel', fa: 'قبل از سفر' },
        text: {
          en: 'Check the agency in IND’s register. It may not ask you more than €34 to prepare your stay.',
          fa: 'آژانس را در فهرست IND ببینید. برای آماده کردن سفر نباید بیشتر از ۳۴ یورو از شما بگیرد.',
        },
      },
      MVV,
      ARRIVE,
      {
        when: { en: 'After the year', fa: 'بعد از یک سال' },
        text: {
          en: 'You go back, or apply in time for another permit, for example to study.',
          fa: 'برمی‌گردید، یا به‌موقع برای اقامت دیگری درخواست می‌دهید، مثلاً تحصیل.',
        },
      },
    ],
    more: [
      more(
        'watch',
        'Too many hours, no days off, or your passport taken away? That is not allowed. Call the au pair line of IND: 06 10 82 35 94.',
        'ساعت کار زیاد، نداشتن روز تعطیل یا گرفتن پاسپورت؟ این‌ها مجاز نیست. با خط او‌پر IND تماس بگیرید: \u206606 10 82 35 94\u2069.',
      ),
    ],
    links: [{ url: `${P}/au-pair-and-exchange/residence-permit-au-pair`, title: { en: 'IND: au pair', fa: 'IND: او‌پر (به انگلیسی)' } }],
    see: [{ href: '/help', title: { en: 'Free help', fa: 'کمک رایگان' } }],
  },
  {
    id: 'working-holiday',
    dutch: 'Working Holiday',
    title: { en: 'Working holiday', fa: 'سفر همراه با کار (working holiday)' },
    fits: {
      en: 'You are 18 to 30 with a passport from Argentina, Australia, Canada, Hong Kong, Japan, New Zealand, South Korea, Taiwan or Uruguay.',
      fa: '۱۸ تا ۳۰ سال دارید با پاسپورت آرژانتین، استرالیا، کانادا، هنگ‌کنگ، ژاپن، نیوزیلند، کرهٔ جنوبی، تایوان یا اروگوئه.',
    },
    also: 'working holiday scheme WHP WHS exchange australia canada korea japan تبادل فرهنگی سفر کاری',
    facts: {
      fee: { en: en(FEES.workingHoliday), fa: fa(FEES.workingHoliday) },
      decision: { en: 'Up to 90 days', fa: 'تا ۹۰ روز' },
      valid: { en: '1 year. You cannot extend it', fa: '۱ سال. تمدید نمی‌شود' },
      work: { en: 'Now and then, to pay for the trip', fa: 'گاه‌به‌گاه، برای خرج سفر' },
    },
    needs: [
      {
        en: 'You have not had a residence permit here before, and you have money for your stay and a return ticket.',
        fa: 'قبلاً اقامت هلند نداشته‌اید و برای ماندن و بلیت برگشت پول دارید.',
      },
      {
        en: 'For some countries there are only 100 or 200 places a year. IND’s page says when they open.',
        fa: 'برای بعضی کشورها فقط ۱۰۰ یا ۲۰۰ جا در سال هست. صفحهٔ IND می‌گوید کی باز می‌شود.',
      },
    ],
    steps: [
      {
        when: { en: 'When the places open', fa: 'وقتی جاها باز می‌شود' },
        text: {
          en: 'You apply yourself, at most 90 days before you travel. The places for some countries go quickly.',
          fa: 'خودتان درخواست می‌دهید، حداکثر ۹۰ روز قبل از سفر. جاهای بعضی کشورها زود پر می‌شود.',
        },
      },
      {
        when: { en: 'During the year', fa: 'در طول سال' },
        text: {
          en: 'The goal is to get to know the country. You may not start your own business.',
          fa: 'هدف آشنا شدن با کشور است. کسب‌وکار شخصی مجاز نیست.',
        },
      },
      {
        when: { en: 'Before it ends', fa: 'قبل از پایان' },
        text: {
          en: 'You go back, or apply in time for another permit, for example with an employer that IND recognises.',
          fa: 'برمی‌گردید، یا به‌موقع اقامت دیگری می‌خواهید، مثلاً با کارفرمای تأییدشدهٔ IND.',
        },
      },
    ],
    more: [],
    links: [
      { url: `${P}/au-pair-and-exchange/residence-permit-working-holiday`, title: { en: 'IND: working holiday', fa: 'IND: working holiday (به انگلیسی)' } },
    ],
    see: [{ href: '/permits/highly-skilled-migrant', title: { en: 'Highly skilled migrant', fa: 'نیروی متخصص' } }],
  },
]

/** The page here that explains the permit behind a plan, for a link at the top of that plan. */
export const PLAN_PERMITS = {
  work: { href: '/permits/compare', title: { en: 'Highly skilled, Blue Card or ordinary permit?', fa: 'هایلی اسکیلد، بلوکارت یا اقامت معمولی؟' }, text: { en: 'The three work permits next to each other', fa: 'سه اقامت کاری کنار هم' } },
  study: { href: '/permits/student', title: { en: 'The student permit', fa: 'اقامت دانشجویی' }, text: { en: 'Conditions, cost, time and what work you may do', fa: 'شرط‌ها، هزینه، زمان و کاری که مجاز است' } },
  partner: { href: '/permits/partner', title: { en: 'The permit for a partner', fa: 'اقامت برای همسر' }, text: { en: 'Conditions, cost, time and what work you may do', fa: 'شرط‌ها، هزینه، زمان و کاری که مجاز است' } },
  ind: { href: '/permits', title: { en: 'Which permit fits you?', fa: 'کدام اقامت به شما می‌خورد؟' }, text: { en: 'All visas and permits, with conditions, cost and time', fa: 'همهٔ ویزاها و اقامت‌ها، با شرط‌ها، هزینه و زمان' } },
  'bring-family': { href: '/permits/partner', title: { en: 'The permit for a partner', fa: 'اقامت برای همسر' }, text: { en: 'Conditions, cost, time and what work they may do', fa: 'شرط‌ها، هزینه، زمان و کاری که مجاز است' } },
  'family-visit': { href: '/permits/short-visit', title: { en: 'The visa for a short visit', fa: 'ویزای سفر کوتاه' }, text: { en: 'Conditions, time and how long they may stay', fa: 'شرط‌ها، زمان و مدتی که می‌توانند بمانند' } },
}

export const permitPath = (id) => `/permits/${id}`
export const findPermit = (id) => PERMITS.find((permit) => permit.id === id)

/** The three work permits next to each other. Every `cells` is in the order of `COMPARED`. */
export const COMPARE_PATH = permitPath('compare')
export const COMPARED = [
  {
    id: 'highly-skilled-migrant',
    short: { en: 'Highly skilled migrant', fa: 'هایلی اسکیلد (نیروی متخصص)' },
    best: {
      en: 'Fastest and simplest, if your employer is recognised by IND. No diploma needed, and a lower salary limit under 30 or after graduating.',
      fa: 'سریع‌ترین و ساده‌ترین، اگر IND کارفرما را تأیید کرده باشد. مدرک لازم نیست، و حد حقوق زیر ۳۰ سال یا بعد از فارغ‌التحصیلی پایین‌تر است.',
    },
  },
  {
    id: 'eu-blue-card',
    short: { en: 'EU Blue Card', fa: 'بلوکارت اروپا' },
    best: {
      en: 'Best if your employer is not recognised, or if you may want to move to another EU country later. You need a degree or long experience.',
      fa: 'بهترین انتخاب اگر کارفرما تأییدشده نیست، یا شاید بعداً بخواهید به کشور دیگری در اتحادیه بروید. مدرک یا سابقهٔ زیاد لازم است.',
    },
  },
  {
    id: 'work-permit',
    short: { en: 'Ordinary permit (GVVA)', fa: 'اقامت معمولی (GVVA)' },
    best: {
      en: 'For a job with a normal salary. Slower and with less freedom, because the employer must first look for someone in Europe.',
      fa: 'برای کار با حقوق معمولی. کندتر و با آزادی کمتر، چون کارفرما باید اول در اروپا دنبال نیرو بگردد.',
    },
  },
]

const FREE_PARTNER = { en: 'Your partner may do any work.', fa: 'همسرتان هر کاری می‌تواند بکند.' }
const SAME_SEARCH = {
  en: 'Up to 3 months to find a new job, 6 if you have had the permit for 2 years.',
  fa: 'تا ۳ ماه وقت برای پیدا کردن کار تازه، و ۶ ماه اگر ۲ سال این اقامت را داشته‌اید.',
}

/** A row with `same` has one answer for all three. */
export const COMPARE_ROWS = [
  {
    id: 'salary',
    title: { en: 'Salary in 2027, gross per month', fa: 'حقوق ناخالص ماهانه در ۲۰۲۷' },
    note: { en: 'Without holiday allowance', fa: 'بدون پول تعطیلات (vakantiegeld)' },
    cells: [
      {
        en: `${en(INCOME.skilled)}. Under 30: ${en(INCOME.skilledUnder30)}. After an orientation year or a recent degree: ${en(INCOME.skilledReduced)}.`,
        fa: `${fa(INCOME.skilled)}. زیر ۳۰ سال: ${fa(INCOME.skilledUnder30)}. بعد از سال جستجوی کار یا مدرک تازه: ${fa(INCOME.skilledReduced)}.`,
      },
      {
        en: `${en(INCOME.skilled)}. Graduated in the last 3 years: ${en(INCOME.blueCardReduced)}.`,
        fa: `${fa(INCOME.skilled)}. فارغ‌التحصیل ۳ سال گذشته: ${fa(INCOME.blueCardReduced)}.`,
      },
      {
        en: `The normal wage for the job, and at least ${en(INCOME.gvva)} until 1 July.`,
        fa: `حقوق عادی آن شغل، و تا ۱ ژوئیه دست‌کم ${fa(INCOME.gvva)}.`,
      },
    ],
  },
  {
    id: 'employer',
    title: { en: 'Your employer', fa: 'کارفرما' },
    cells: [
      { en: 'Must be recognised by IND.', fa: 'باید IND تأییدش کرده باشد.' },
      { en: 'Does not have to be recognised.', fa: 'لازم نیست تأییدشده باشد.' },
      { en: 'Does not have to be recognised, but must first look for someone in Europe.', fa: 'لازم نیست تأییدشده باشد، ولی باید اول در اروپا دنبال نیرو بگردد.' },
    ],
  },
  {
    id: 'diploma',
    title: { en: 'Diploma', fa: 'مدرک تحصیلی' },
    cells: [
      { en: 'Not asked.', fa: 'نمی‌خواهند.' },
      { en: 'Higher education of 3 years or more, or 5 years of experience (3 in IT).', fa: 'آموزش عالی دست‌کم ۳ ساله، یا ۵ سال سابقه (در IT سه سال).' },
      { en: 'No general rule. It depends on the job.', fa: 'قانون کلی ندارد. به شغل بستگی دارد.' },
    ],
  },
  {
    id: 'decision',
    title: { en: 'Waiting for the decision', fa: 'زمان انتظار برای جواب' },
    cells: [
      { en: 'Usually about 2 weeks. By law 90 days.', fa: 'معمولاً حدود ۲ هفته. طبق قانون ۹۰ روز.' },
      { en: '30 days if the employer is recognised, otherwise up to 90.', fa: '۳۰ روز اگر کارفرما تأییدشده باشد، وگرنه تا ۹۰ روز.' },
      { en: 'Up to 90 days, with advice from UWV.', fa: 'تا ۹۰ روز، با نظر UWV.' },
    ],
  },
  {
    id: 'valid',
    title: { en: 'How long it is valid', fa: 'مدت اعتبار' },
    cells: [
      { en: 'Your contract, 5 years at most.', fa: 'مدت قرارداد، حداکثر ۵ سال.' },
      { en: 'Your contract plus 3 months, 5 years at most.', fa: 'مدت قرارداد به‌علاوهٔ ۳ ماه، حداکثر ۵ سال.' },
      { en: '3 years at most.', fa: 'حداکثر ۳ سال.' },
    ],
  },
  {
    id: 'change',
    title: { en: 'Changing jobs', fa: 'عوض کردن کار' },
    cells: [
      { en: 'Only to another recognised employer. They report you, no new permit.', fa: 'فقط به کارفرمای تأییدشدهٔ دیگر. او خبر می‌دهد و اقامت تازه لازم نیست.' },
      { en: 'To any employer that meets the conditions. Report it to IND.', fa: 'به هر کارفرمایی که شرط‌ها را دارد. به IND خبر داده می‌شود.' },
      { en: 'The new employer must apply again.', fa: 'کارفرمای تازه باید دوباره درخواست بدهد.' },
    ],
  },
  { id: 'lose', title: { en: 'Losing your job', fa: 'از دست دادن کار' }, same: SAME_SEARCH },
  {
    id: 'own',
    title: { en: 'Your own business beside the job', fa: 'کار آزاد در کنار شغل' },
    cells: [
      { en: 'Allowed.', fa: 'مجاز است.' },
      { en: 'Allowed.', fa: 'مجاز است.' },
      { en: 'Normally not. You may only do the work in your document.', fa: 'معمولاً نه. فقط کاری مجاز است که در مدرک شما نوشته شده.' },
    ],
  },
  {
    id: 'family',
    title: { en: 'Partner and children', fa: 'همسر و بچه‌ها' },
    note: { en: 'They can come along with all three', fa: 'با هر سه می‌توانند همراه بیایند' },
    cells: [FREE_PARTNER, FREE_PARTNER, { en: 'Your partner may only work with a work permit (TWV).', fa: 'همسرتان فقط با اجازهٔ کار (TWV) می‌تواند کار کند.' }],
  },
  {
    id: 'europe',
    title: { en: 'Moving to another EU country', fa: 'رفتن به کشور دیگری در اتحادیه' },
    cells: [
      { en: 'You start again there.', fa: 'آنجا از اول شروع می‌کنید.' },
      { en: 'Easier after 12 months, and your years can count.', fa: 'بعد از ۱۲ ماه آسان‌تر است و سال‌هایتان می‌تواند حساب شود.' },
      { en: 'You start again there.', fa: 'آنجا از اول شروع می‌کنید.' },
    ],
  },
  {
    id: 'permanent',
    title: { en: 'Permanent residence and passport', fa: 'اقامت دائم و پاسپورت' },
    cells: [
      { en: 'After 5 years.', fa: 'بعد از ۵ سال.' },
      {
        en: 'After 5 years, sometimes sooner if you had a Blue Card elsewhere. For the EU permit you may be abroad longer.',
        fa: 'بعد از ۵ سال، گاهی زودتر اگر در کشور دیگری بلوکارت داشته‌اید. برای اقامت بلندمدت اتحادیه می‌توانید بیشتر خارج از هلند باشید.',
      },
      { en: 'After 5 years.', fa: 'بعد از ۵ سال.' },
    ],
  },
  {
    id: 'fee',
    title: { en: 'IND fee in 2027', fa: 'هزینهٔ IND در ۲۰۲۷' },
    same: { en: `${en(FEES.work)} for each of the three.`, fa: `برای هر سه ${fa(FEES.work)}.` },
  },
]

const PASSPORT_STOP = {
  when: { en: 'About a year later', fa: 'حدود یک سال بعد' },
  text: {
    en: 'IND decides about Dutch nationality within a year, sometimes two. After the ceremony you order a passport at your gemeente.',
    fa: 'IND تا یک سال، و گاهی تا دو سال، دربارهٔ تابعیت تصمیم می‌گیرد. بعد از مراسم پاسپورت را از شهرداری می‌گیرید.',
  },
}
const CHOICE_STOP = {
  when: { en: 'After 5 years', fa: 'بعد از ۵ سال' },
  text: {
    en: `Permanent residence (${en(FEES.permanent)}), or straight on to Dutch nationality (${en(FEES.naturalisation)}). For both you need the integration exam in Dutch.`,
    fa: `اقامت دائم (${fa(FEES.permanent)})، یا مستقیم تابعیت هلند (${fa(FEES.naturalisation)}). برای هر دو امتحان ادغام (inburgering) لازم است.`,
  },
}

/** From the first day to a passport, for the usual ways in. The years are the shortest usual ones. */
export const PERMIT_ROUTES = [
  {
    id: 'work',
    title: { en: 'With a job', fa: 'با کار' },
    total: { en: 'about 6 years', fa: 'حدود ۶ سال' },
    stops: [
      {
        when: { en: '1 to 3 months before', fa: '۱ تا ۳ ماه قبل' },
        text: { en: 'Your employer applies for your permit.', fa: 'کارفرما برای اقامت شما درخواست می‌دهد.' },
      },
      {
        when: { en: 'Years 1 to 5', fa: 'سال ۱ تا ۵' },
        text: {
          en: 'Keep a valid permit without gaps, and report a new job within 4 weeks. Learn Dutch beside your work.',
          fa: 'اقامت را بدون فاصله معتبر نگه دارید و کار تازه را تا ۴ هفته خبر بدهید. در کنار کار هلندی یاد بگیرید.',
        },
      },
      CHOICE_STOP,
      PASSPORT_STOP,
    ],
  },
  {
    id: 'study',
    title: { en: 'With a study first', fa: 'اول با تحصیل' },
    total: { en: 'about 6 years, if you find a job in time', fa: 'حدود ۶ سال، اگر به‌موقع کار پیدا کنید' },
    stops: [
      {
        when: { en: 'Years 1 and 2', fa: 'سال ۱ و ۲' },
        text: { en: 'A master’s of 1 or 2 years, or a bachelor’s of 3 or 4.', fa: 'فوق‌لیسانس ۱ یا ۲ ساله، یا لیسانس ۳ یا ۴ ساله.' },
      },
      {
        when: { en: 'The year after', fa: 'سال بعد' },
        text: { en: 'The orientation year: you look for a job and may do any work.', fa: 'سال جستجوی کار: دنبال کار می‌گردید و هر کاری مجاز است.' },
      },
      {
        when: { en: 'Then', fa: 'بعد' },
        text: {
          en: 'Change to a work permit. This matters: study and the orientation year are temporary, and with them you cannot ask for more.',
          fa: 'اقامت را به کاری تبدیل کنید. این مهم است: تحصیل و سال جستجوی کار موقت‌اند و با آن‌ها نمی‌شود بیشتر خواست.',
        },
      },
      {
        when: { en: 'After 5 years in total', fa: 'بعد از ۵ سال در مجموع' },
        text: {
          en: 'For the EU long-term permit years of study count for half. For the Dutch permit and nationality IND looks at all your years. Ask IND to check yours.',
          fa: 'برای اقامت بلندمدت اتحادیه سال‌های تحصیل نصف حساب می‌شوند. برای اقامت دائم هلند و تابعیت، IND همهٔ سال‌ها را نگاه می‌کند. از IND بخواهید سال‌های شما را بررسی کند.',
        },
      },
      PASSPORT_STOP,
    ],
  },
  {
    id: 'dutch-partner',
    title: { en: 'With a Dutch partner', fa: 'با همسر هلندی' },
    total: { en: 'about 4 years', fa: 'حدود ۴ سال' },
    stops: [
      {
        when: { en: 'Half a year before', fa: 'شش ماه قبل' },
        text: { en: 'The basic exam in Dutch, papers, and the application.', fa: 'امتحان پایهٔ هلندی، مدارک و درخواست.' },
      },
      {
        when: { en: 'Years 1 to 3', fa: 'سال ۱ تا ۳' },
        text: { en: 'Civic integration (inburgering), if DUO writes that you must. You may do any work.', fa: 'دورهٔ ادغام (inburgering)، اگر DUO بنویسد که باید. هر کاری مجاز است.' },
      },
      {
        when: { en: 'After 3 years together', fa: 'بعد از ۳ سال زندگی مشترک' },
        text: {
          en: 'You can often ask for Dutch nationality. If you are married or registered, you may keep your own. Permanent residence takes 5 years.',
          fa: 'اغلب می‌توانید تابعیت هلند بخواهید. اگر ازدواج یا ثبت رسمی کرده‌اید، تابعیت خودتان هم می‌ماند. اقامت دائم ۵ سال طول می‌کشد.',
        },
      },
      PASSPORT_STOP,
    ],
  },
  {
    id: 'business',
    title: { en: 'With your own business', fa: 'با کسب‌وکار خودتان' },
    total: { en: 'about 6 years', fa: 'حدود ۶ سال' },
    stops: [
      {
        when: { en: 'Year 1', fa: 'سال ۱' },
        text: { en: 'The start-up permit, with a facilitator. Or directly as self-employed.', fa: 'اقامت استارتاپ با یک facilitator. یا مستقیم کار آزاد.' },
      },
      {
        when: { en: 'Years 2 to 5', fa: 'سال ۲ تا ۵' },
        text: { en: 'The permit for self-employed people, 2 years at a time. Keep your books in order: IND looks at your profit.', fa: 'اقامت کار آزاد، هر بار ۲ سال. حساب و کتاب را مرتب نگه دارید: IND سود شما را نگاه می‌کند.' },
      },
      CHOICE_STOP,
      PASSPORT_STOP,
    ],
  },
  {
    id: 'eu',
    title: { en: 'With an EU passport, or an EU partner', fa: 'با پاسپورت اتحادیه یا همسر اروپایی' },
    total: { en: '5 years, a Dutch passport is a choice', fa: '۵ سال، پاسپورت هلندی اختیاری است' },
    stops: [
      {
        when: { en: 'First weeks', fa: 'هفته‌های اول' },
        text: { en: 'Register with your gemeente. Family without an EU passport applies to IND.', fa: 'در شهرداری ثبت‌نام کنید. خانوادهٔ بدون پاسپورت اتحادیه از IND درخواست می‌کند.' },
      },
      {
        when: { en: 'After 5 years', fa: 'بعد از ۵ سال' },
        text: { en: 'You may stay for good. Dutch nationality is possible too, but you may have to give up your own.', fa: 'می‌توانید برای همیشه بمانید. تابعیت هلند هم ممکن است، ولی شاید لازم باشد از تابعیت خودتان بگذرید.' },
      },
    ],
  },
]
