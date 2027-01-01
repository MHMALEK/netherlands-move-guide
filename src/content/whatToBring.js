/**
 * "Which documents do I bring?" at /what-to-bring: where the appointment is, a few short questions, and a list to tick.
 * It holds what an official page asks for, and says so when one office can ask for more than another.
 *
 * Look up again each 1 January. Where the lists come from, read on BRING_CHECKED:
 *   gemeente   government.nl (registering, change of address, birth), and the own lists of The Hague and Utrecht
 *   RNI        netherlandsworldwide.nl, "How can I register in the RNI": also which desks are for which nationality
 *   licence    rdw.nl, "Exchanging a foreign driving licence"
 *   IND        "What to bring to your appointment" on ind.nl, on the page of each kind of appointment
 *   embassy    ind.nl, "Apply for MVV and residence permit from abroad", and netherlandsworldwide.nl for Iran and Türkiye
 *   bank       iamsterdam.com, uva.nl and abnamro.nl: banks differ, so the text says so
 *   care       thuisarts.nl, rijksoverheid.nl (identificatieplicht in de zorg), and the lists of two hospitals
 *   school     government.nl (primary), rijksoverheid.nl (secondary)
 *   work       business.gov.nl, "Verifying employee identity"
 */
export const BRING_CHECKED = '2027-01-01'
export const BRING_PATH = '/what-to-bring'

export const BRING_TITLE = { en: 'Which documents do I bring?', fa: 'کدام مدارک را ببرم؟' }

/** The words people type when they look for this page. The search does not know endings such as «مدارکی», so they are here. */
export const BRING_ALSO = `
  document documents paper papers paperwork checklist list bring take carry show required requirements needed necessary original copy
  appointment visit gemeente municipality town city hall register registration bsn rni ind immigration biometrics fingerprints photo residence card permit
  embassy mvv visa bank account gp huisarts doctor hospital school job work first day passport id birth marriage certificate driving licence license
  documenten papieren meenemen meebrengen nodig afspraak
  مدارک مدارکی مدارکم مدرک مدرکی مدرکها ورقه کاغذ فهرست لیست ببرم ببریم ببرید بردن بیارم بیاورم آوردن همراه همراهم خودم خودمون داشته باشم
  لازم لازمه لازمست نیاز نیازه مورد می‌خواهند میخواهند میخوان می‌خواهد میخواد اصل کپی قرار قرارم نوبت وقت ملاقات روز اول
  شهرداری گمینته ثبت‌نام ثبت نام اداره مهاجرت آی‌ان‌دی انگشت نگاری عکس کارت اقامت سفارت ویزا بانک حساب افتتاح باز پزشک دکتر بیمارستان مدرسه کار
  پاسپورت گذرنامه شناسنامه سند تولد ازدواج گواهینامه
`

export const BRING_TEXT = {
  intro: {
    en: 'Choose your appointment and answer a few short questions. You get a list for your situation.',
    fa: 'قرارتان را انتخاب کنید و به چند سؤال کوتاه جواب بدهید. فهرست مدارک وضعیت خودتان را می‌گیرید.',
  },
  resultTitle: { en: 'Your list', fa: 'فهرست شما' },
  bring: { en: 'Bring this', fa: 'این‌ها را ببرید' },
  tick: { en: 'Tick what is in your bag.', fa: 'هر چه را در کیف گذاشتید تیک بزنید.' },
  handy: { en: 'Useful if you have it', fa: 'اگر دارید، به کارتان می‌آید' },
  along: { en: 'Who has to come?', fa: 'چه کسی باید بیاید؟' },
  notes: { en: 'Good to know', fa: 'خوب است بدانید' },
  instead: { en: 'What you can do', fa: 'چه کار می‌توانید بکنید' },
  next: { en: 'Before you go', fa: 'قبل از رفتن' },
  more: {
    en: 'This is what most people need. An office can ask for more. If its letter or website says something else, follow that.',
    fa: 'این‌ها مدارکی است که بیشتر افراد لازم دارند. ممکن است مدرک دیگری هم بخواهند. اگر نامه یا سایت آن‌ها چیز دیگری می‌گوید، همان را ملاک بگیرید.',
  },
}

const t = (en, fa) => ({ en, fa })
const item = (id, title, text) => ({ id, title, text })
const YES = t('Yes', 'بله')
const NO = t('No', 'نه')

const at = (place, key, ...values) => (answers) => answers.place === place && (!key || values.includes(answers[key]))
const either = (...checks) => (answers) => checks.some((check) => check(answers))

/** The questions in order. `when` says for whom, `short` is the name in the list of answers, `by` gives another wording. */
export const BRING_QUESTIONS = [
  {
    id: 'place',
    short: t('Appointment', 'قرار'),
    title: t('Where is your appointment?', 'کجا قرار دارید؟'),
    options: [
      { id: 'gemeente', title: t('At the town hall (gemeente)', 'شهرداری (gemeente)'), text: t('Registering, BSN, new address, birth, driving licence', 'ثبت‌نام، BSN، آدرس تازه، تولد نوزاد، گواهینامه') },
      { id: 'ind', title: t('At the IND', 'ادارهٔ مهاجرت (IND)'), text: t('Photo and fingerprints, residence card, sticker, return visa', 'عکس و اثر انگشت، کارت اقامت، استیکر، ویزای بازگشت') },
      { id: 'embassy', title: t('At the Dutch embassy, for my MVV', 'سفارت هلند، برای MVV'), text: t('Before you move', 'قبل از آمدن به هلند') },
      { id: 'bank', title: t('At a bank', 'بانک'), text: t('Opening an account', 'باز کردن حساب') },
      { id: 'care', title: t('At a GP or hospital', 'پزشک خانواده یا بیمارستان'), text: t('The first time', 'بار اول') },
      { id: 'school', title: t('At a school', 'مدرسه'), text: t('Registering a child', 'ثبت‌نام بچه') },
      { id: 'work', title: t('My first day at work', 'اولین روز کار') },
      { id: 'other', title: t('Somewhere else', 'جای دیگر') },
    ],
  },
  {
    id: 'gemeente',
    when: at('gemeente'),
    short: t('What for', 'برای چه کاری'),
    title: t('What do you go to the gemeente for?', 'برای چه کاری به شهرداری می‌روید؟'),
    options: [
      { id: 'register', title: t('I come from abroad and stay longer than 4 months', 'از خارج آمده‌ام و بیشتر از ۴ ماه می‌مانم'), text: t('Registering and getting a BSN', 'ثبت‌نام و گرفتن BSN') },
      { id: 'short', title: t('I stay shorter than 4 months and need a BSN', 'کمتر از ۴ ماه می‌مانم و BSN لازم دارم'), text: t('Registering as a non-resident (RNI)', 'ثبت‌نام به عنوان غیرساکن (RNI)') },
      { id: 'move', title: t('I already live here and have a new address', 'اینجا زندگی می‌کنم و آدرسم عوض شده') },
      { id: 'birth', title: t('Registering a newborn baby', 'ثبت تولد نوزاد') },
      { id: 'licence', title: t('Exchanging my foreign driving licence', 'تعویض گواهینامهٔ خارجی') },
    ],
  },
  {
    id: 'licence',
    when: at('gemeente', 'gemeente', 'licence'),
    short: t('Licence from', 'گواهینامه از'),
    title: t('Where is your driving licence from?', 'گواهینامهٔ شما مال کجاست؟'),
    options: [
      { id: 'eu', title: t('An EU country', 'یک کشور اتحادیهٔ اروپا'), text: t('Or Norway, Iceland, Liechtenstein or Switzerland', 'یا نروژ، ایسلند، لیختن‌اشتاین یا سوئیس') },
      {
        id: 'list',
        title: t('A country the RDW lets you exchange', 'کشوری که RDW تعویض آن را قبول دارد'),
        text: t('Such as Great Britain, Japan, South Korea, Taiwan, Israel or Singapore', 'مثل بریتانیا، ژاپن، کرهٔ جنوبی، تایوان، اسرائیل یا سنگاپور'),
      },
      { id: 'expat', title: t('Another country, and I have the expat scheme (30% ruling)', 'کشور دیگر، و طرح اکسپت (30% ruling) دارم') },
      { id: 'no', title: t('Another country, without that scheme', 'کشور دیگر، بدون این طرح'), text: t('Such as Iran, Afghanistan, Türkiye, India or the United States', 'مثل ایران، افغانستان، ترکیه، هند یا آمریکا') },
    ],
  },
  {
    id: 'nationality',
    when: either(
      at('gemeente', 'gemeente', 'register', 'short'),
      (answers) => at('gemeente', 'gemeente', 'licence')(answers) && answers.licence !== 'no',
      at('bank'),
      at('work'),
    ),
    short: t('Passport', 'پاسپورت'),
    title: t('Which passport do you have?', 'پاسپورت کدام کشور را دارید؟'),
    options: [
      { id: 'eu', title: t('Dutch, or from an EU country', 'هلند یا یک کشور اتحادیهٔ اروپا'), text: t('Or Norway, Iceland, Liechtenstein or Switzerland', 'یا نروژ، ایسلند، لیختن‌اشتاین یا سوئیس') },
      { id: 'other', title: t('From another country', 'کشور دیگر') },
    ],
  },
  {
    id: 'marriage',
    when: at('gemeente', 'gemeente', 'register'),
    short: t('Marriage', 'ازدواج'),
    title: t('Are you married, or have you been?', 'ازدواج کرده‌اید، یا قبلاً کرده بودید؟'),
    hint: t('A registered partnership counts too.', 'شراکت ثبت‌شده (registered partnership) هم حساب است.'),
    options: [
      { id: 'no', title: t('No, never', 'نه، هیچ‌وقت') },
      { id: 'yes', title: t('Yes, I am married', 'بله، متأهل هستم') },
      { id: 'ended', title: t('I was: divorced or widowed', 'بودم: جدا شده‌ام یا همسرم فوت کرده') },
    ],
  },
  {
    id: 'children',
    when: at('gemeente', 'gemeente', 'register', 'short'),
    short: t('Children', 'بچه'),
    by: {
      register: { title: t('Do children come to live with you?', 'بچه‌ای با شما به هلند آمده است؟') },
      short: { title: t('Do you also register a child under 16?', 'بچهٔ زیر ۱۶ سال را هم ثبت‌نام می‌کنید؟') },
    },
    wording: ({ gemeente }) => gemeente,
    options: [{ id: 'yes', title: YES }, { id: 'no', title: NO }],
  },
  {
    id: 'home',
    when: at('gemeente', 'gemeente', 'register', 'move'),
    short: t('Home', 'خانه'),
    title: t('Where do you live?', 'کجا زندگی می‌کنید؟'),
    options: [
      { id: 'contract', title: t('I rent or bought a home, with my name on the contract', 'خانه را اجاره کرده یا خریده‌ام و اسم خودم در قرارداد است') },
      { id: 'guest', title: t('I live with someone else', 'پیش کس دیگری زندگی می‌کنم'), text: t('Family, a friend, or someone who rents the home', 'فامیل، دوست، یا کسی که خانه به نام اوست') },
      { id: 'none', title: t('I have no fixed address, or may not register there', 'آدرس ثابت ندارم، یا اجازهٔ ثبت‌نام در آن را ندارم') },
    ],
  },
  {
    id: 'ind',
    when: at('ind'),
    short: t('What for', 'برای چه کاری'),
    title: t('What do you go to the IND for?', 'برای چه کاری به IND می‌روید؟'),
    options: [
      { id: 'photo', title: t('Photo, signature and fingerprints', 'عکس، امضا و اثر انگشت') },
      { id: 'collect', title: t('Collecting my residence card', 'گرفتن کارت اقامت') },
      { id: 'sticker', title: t('A sticker in my passport while I wait', 'استیکر در پاسپورت تا وقتی منتظرم'), text: t('Proof that you may wait here', 'مدرکی که نشان می‌دهد اجازه دارید اینجا منتظر بمانید') },
      { id: 'visa', title: t('A return visa', 'ویزای بازگشت'), text: t('For a trip while you have no valid card', 'برای سفر، وقتی کارت معتبر ندارید') },
    ],
  },
  {
    id: 'who',
    when: at('ind'),
    short: t('For', 'برای'),
    title: t('Who is the appointment for?', 'قرار برای چه کسی است؟'),
    options: [
      { id: 'me', title: t('Me', 'خودم') },
      { id: 'child', title: t('My child', 'بچه‌ام') },
      { id: 'both', title: t('Me and my child', 'خودم و بچه‌ام') },
    ],
  },
  {
    id: 'card',
    when: at('ind'),
    short: t('Earlier card', 'کارت قبلی'),
    by: {
      me: { title: t('Do you have a Dutch residence card, or did you have one?', 'کارت اقامت هلند دارید، یا قبلاً داشتید؟') },
      child: { title: t('Does your child have a Dutch residence card, or did they have one?', 'بچه‌تان کارت اقامت هلند دارد، یا قبلاً داشت؟') },
      both: { title: t('Does one of you have a Dutch residence card, or had one?', 'یکی از شما کارت اقامت هلند دارد، یا قبلاً داشت؟') },
    },
    wording: ({ who }) => who,
    hint: t('An expired card or a W document counts too.', 'کارت تاریخ‌گذشته و کارت W هم حساب است.'),
    options: [
      { id: 'no', title: NO },
      { id: 'yes', title: YES },
      { id: 'lost', title: t('Yes, but it is lost or stolen', 'بله، ولی گم یا دزدیده شده') },
    ],
  },
  {
    id: 'embassy',
    when: at('embassy'),
    short: t('What for', 'برای چه کاری'),
    title: t('What do you go to the embassy for?', 'برای چه کاری به سفارت می‌روید؟'),
    options: [
      {
        id: 'sponsor',
        title: t('The MVV sticker. Someone applied for me in the Netherlands', 'گرفتن MVV. کسی در هلند برایم درخواست داده'),
        text: t('An employer, school or family member', 'کارفرما، دانشگاه یا خانواده'),
      },
      { id: 'self', title: t('The MVV sticker. I applied at the embassy myself', 'گرفتن MVV. خودم در سفارت درخواست داده‌ام') },
      { id: 'apply', title: t('I still have to apply, and do it myself', 'هنوز درخواست نداده‌ام و خودم می‌دهم') },
    ],
  },
  {
    id: 'country',
    when: at('embassy', 'embassy', 'sponsor'),
    short: t('Living in your own country', 'زندگی در کشور خودتان'),
    title: t('Do you live in the country of your passport?', 'در همان کشوری زندگی می‌کنید که پاسپورتش را دارید؟'),
    options: [{ id: 'yes', title: YES }, { id: 'no', title: t('No, in another country', 'نه، در کشور دیگری') }],
  },
  {
    id: 'bsn',
    when: either(at('bank'), at('work')),
    short: t('BSN', 'BSN'),
    title: t('Do you already have a BSN?', 'BSN گرفته‌اید؟'),
    hint: t('The number you get when you register with the gemeente.', 'شماره‌ای که موقع ثبت‌نام در شهرداری می‌گیرید.'),
    options: [{ id: 'yes', title: YES }, { id: 'no', title: t('Not yet', 'هنوز نه') }],
  },
  {
    id: 'care',
    when: at('care'),
    short: t('Where', 'کجا'),
    title: t('Where do you go?', 'کجا می‌روید؟'),
    options: [
      { id: 'gp', title: t('To a GP (huisarts), to register', 'پزشک خانواده (huisarts)، برای ثبت‌نام') },
      { id: 'hospital', title: t('To a hospital', 'بیمارستان') },
    ],
  },
  {
    id: 'patient',
    when: at('care'),
    short: t('For', 'برای'),
    title: t('Who is it for?', 'برای چه کسی است؟'),
    options: [
      { id: 'me', title: t('Me', 'خودم') },
      { id: 'child', title: t('My child', 'بچه‌ام') },
    ],
  },
  {
    id: 'school',
    when: at('school'),
    short: t('School', 'مدرسه'),
    title: t('Which school is it?', 'کدام مدرسه است؟'),
    options: [
      { id: 'primary', title: t('Primary school', 'دبستان'), text: t('About 4 to 12 years', 'حدود ۴ تا ۱۲ سال') },
      { id: 'secondary', title: t('Secondary school', 'دبیرستان'), text: t('From about 12, also a language class (ISK)', 'از حدود ۱۲ سال، کلاس زبان (ISK) هم همین‌طور') },
    ],
  },
  {
    id: 'before',
    when: at('school'),
    short: t('Last school', 'مدرسهٔ قبلی'),
    title: t('Where did your child go to school before?', 'بچه‌تان قبلاً کجا مدرسه می‌رفت؟'),
    options: [
      { id: 'abroad', title: t('In another country', 'در کشور دیگری') },
      { id: 'nl', title: t('In the Netherlands', 'در هلند') },
      { id: 'none', title: t('Not at school yet', 'هنوز مدرسه نرفته') },
    ],
  },
  {
    id: 'childBsn',
    when: at('school'),
    short: t('BSN of your child', 'BSN بچه'),
    title: t('Does your child have a BSN?', 'بچه‌تان BSN دارد؟'),
    options: [{ id: 'yes', title: YES }, { id: 'no', title: t('Not yet', 'هنوز نه') }],
  },
]

/** The questions for these answers, each in the right wording, as far as the answers can tell. */
export const questionsFor = (answers) =>
  BRING_QUESTIONS.filter(({ when }) => !when || when(answers)).map(({ by, wording, ...question }) => ({ ...question, ...by?.[wording(answers)] }))

export const nextQuestion = (answers) => questionsFor(answers).find(({ id }) => !answers[id]) ?? null

const PASSPORT = t('Your valid passport', 'پاسپورت معتبر')
const PASSPORT_OR_ID = t('Your valid passport or identity card', 'پاسپورت یا کارت شناسایی معتبر')
const myPassport = (answers) => (answers.nationality === 'eu' ? PASSPORT_OR_ID : PASSPORT)

const LEGALISE = { href: '/how#legalise', title: t('Legalise and translate papers', 'تأیید و ترجمهٔ مدارک'), text: t('How it goes for your country', 'روش کار برای کشور شما') }
const ASK_GEMEENTE = { href: '/say/municipality', title: t('Ask the gemeente, in Dutch', 'پرسیدن از شهرداری، به هلندی'), text: t('A ready email and phone sentences', 'ایمیل آماده و جمله‌های تلفنی') }
const ORIGINALS = t(
  'Bring the original papers. Birth, marriage and divorce papers from abroad often have to be legalised, and translated if they are not in Dutch, English, French or German.',
  'اصل مدارک را ببرید. سند تولد، ازدواج و طلاق از کشورهای دیگر اغلب باید رسماً تأیید (legalisatie) شود، و اگر به هلندی، انگلیسی، فرانسوی یا آلمانی نیست، ترجمه هم شود.',
)

const HOME = {
  contract: item(
    'contract',
    t('Your signed rental or purchase contract', 'قرارداد امضاشدهٔ اجاره یا خرید خانه'),
    t('With your name, the address and the start date. Some gemeentes also want a copy of the ID of a private landlord.', 'با اسم شما، آدرس و تاریخ شروع. بعضی شهرداری‌ها کپی کارت شناسایی صاحب‌خانهٔ شخصی را هم می‌خواهند.'),
  ),
  guest: item(
    'permission',
    t('Written permission of the main occupant or owner', 'اجازهٔ کتبی ساکن اصلی یا صاحب خانه'),
    t('Usually a form on the website of the gemeente (toestemming hoofdbewoner), with a copy of their ID.', 'معمولاً فرمی در سایت شهرداری است (toestemming hoofdbewoner)، همراه کپی کارت شناسایی او.'),
  ),
}
const NO_ADDRESS = t(
  'Without an address of your own you can sometimes register at a correspondence address (briefadres). Ask the gemeente before you go which papers it wants for that.',
  'اگر آدرس خودتان را ندارید، گاهی می‌شود با آدرس پستی (briefadres) ثبت‌نام کرد. قبل از رفتن از شهرداری بپرسید برای آن چه مدرکی می‌خواهد.',
)
const NO_ADDRESS_LINK = { href: '/how#no-address', title: t('I cannot register at my address', 'در آدرسم نمی‌توانم ثبت‌نام کنم') }

function register(answers) {
  const { nationality, marriage, children, home } = answers
  const eu = nationality === 'eu'
  return {
    bring: [
      item(
        'passport',
        eu ? t('A valid passport or identity card of each person', 'پاسپورت یا کارت شناسایی معتبر هر نفر') : t('A valid passport of each person', 'پاسپورت معتبر هر نفر'),
        t('A driving licence is not enough here.', 'گواهینامه اینجا کافی نیست.'),
      ),
      eu
        ? null
        : item(
            'stay',
            t('Proof that you may live here, for each person', 'مدرک اجازهٔ اقامت برای هر نفر'),
            t('Your residence card, the MVV or IND sticker in your passport, or the IND letter that says you can collect your card.', 'کارت اقامت، برچسب MVV یا IND در پاسپورت، یا نامهٔ IND که می‌گوید کارت آماده است.'),
          ),
      HOME[home],
      item(
        'birth',
        children === 'yes' ? t('Your birth certificate, and those of your children', 'سند تولد خودتان و بچه‌ها') : t('Your birth certificate', 'سند تولد'),
        t('If your partner registers too: also theirs.', 'اگر همسرتان هم ثبت‌نام می‌کند، سند تولد او هم.'),
      ),
      marriage === 'yes' ? item('marriage', t('Your marriage certificate', 'سند ازدواج'), t('Or the proof of your registered partnership.', 'یا مدرک شراکت ثبت‌شده.')) : null,
      marriage === 'ended'
        ? item('ended', t('Your divorce papers, or the death certificate of your partner', 'سند طلاق، یا گواهی فوت همسر'), t('Take the marriage certificate too if you have it.', 'اگر سند ازدواج را دارید، آن را هم ببرید.'))
        : null,
    ],
    handy: [item('confirmation', t('The confirmation of your appointment', 'تأییدیهٔ نوبت'), t('It shows on which day you asked for it.', 'نشان می‌دهد چه روزی وقت گرفته‌اید.'))],
    along: t('Everyone who registers, also babies and children.', 'همهٔ کسانی که ثبت‌نام می‌شوند، حتی نوزاد و بچه‌ها.'),
    notes: [
      home === 'none' ? NO_ADDRESS : null,
      ORIGINALS,
      t(
        'A certificate not ready yet? Keep the appointment, and ask whether you can hand it in later. In The Hague for example you can.',
        'یکی از سندها هنوز آماده نیست؟ نوبت را نگه دارید و بپرسید آیا می‌شود بعداً بیاورید. مثلاً در لاهه می‌شود.',
      ),
    ],
    link: {
      url: 'https://www.government.nl/faq/when-should-i-register-with-the-personal-records-database-as-a-resident',
      title: t('Registering as a resident (government)', 'ثبت‌نام به عنوان ساکن، سایت دولت (به انگلیسی)'),
    },
    see: [LEGALISE, ASK_GEMEENTE, home === 'none' ? NO_ADDRESS_LINK : null],
  }
}

function shortStay(answers) {
  const { nationality, children } = answers
  return {
    alert:
      nationality === 'other'
        ? t('With a passport from outside the EU you can only do this in Breda or Venlo. Make your appointment there.', 'با پاسپورت خارج از اتحادیهٔ اروپا این کار فقط در شهرداری Breda یا Venlo ممکن است. همان‌جا وقت بگیرید.')
        : null,
    bring: [
      item('passport', myPassport(answers)),
      children === 'yes' ? item('child-passport', t('A valid passport or identity card of your child', 'پاسپورت یا کارت شناسایی معتبر بچه')) : null,
      children === 'yes'
        ? item('child-birth', t('The birth certificate of your child', 'سند تولد بچه'), t('It has to show that you are the parent. Ask the desk whether it has to be legalised or translated.', 'باید نشان دهد که شما پدر یا مادر او هستید. بپرسید آیا باید تأیید یا ترجمه شود.'))
        : null,
    ],
    handy: [item('qr', t('The QR code of the RNI form', 'کد QR فرم RNI'), t('Fill in the form online first. Then it goes faster at the desk.', 'فرم را از قبل اینترنتی پر کنید تا کارتان سریع‌تر انجام شود.'))],
    along: t('Everyone who needs a BSN, also children.', 'هر کسی که BSN لازم دارد، بچه‌ها هم.'),
    notes: [t('Do you not speak Dutch or English? Bring someone who can interpret.', 'هلندی یا انگلیسی بلد نیستید؟ کسی را ببرید که ترجمه کند.')],
    link: { url: 'https://www.netherlandsworldwide.nl/non-residents-records-database/register', title: t('The RNI desks and the form (government)', 'محل‌های RNI و فرم آن، سایت دولت (به انگلیسی)') },
    see: [children === 'yes' ? LEGALISE : null, { href: '/how#bsn', title: t('How do I get a BSN?', 'چطور BSN بگیرم؟') }],
  }
}

const move = ({ home }) => ({
  bring: [item('id', t('A valid ID', 'کارت شناسایی معتبر'), t('Your passport, residence card, Dutch identity card or driving licence.', 'پاسپورت، کارت اقامت، کارت شناسایی هلندی یا گواهینامه.')), HOME[home]],
  notes: [
    home === 'none' ? NO_ADDRESS : null,
    t('Look on the website of the gemeente first. Often you can report it online, and then you upload these papers.', 'اول سایت شهرداری را ببینید. اغلب می‌شود اینترنتی خبر داد و همین مدارک را آپلود کرد.'),
    t('Report it from 4 weeks before until 5 days after you move.', 'از ۴ هفته قبل تا ۵ روز بعد از اسباب‌کشی خبر بدهید.'),
  ],
  link: { url: 'https://www.government.nl/documents/question-and-answer/how-do-i-inform-the-municipality-of-a-change-of-address', title: t('Reporting a change of address (government)', 'خبر دادن آدرس تازه، سایت دولت (به انگلیسی)') },
  see: [home === 'none' ? NO_ADDRESS_LINK : null, { href: '/how#move-house', title: t('What else do I arrange when I move?', 'برای اسباب‌کشی چه کارهای دیگری بکنم؟') }],
})

const birth = () => ({
  bring: [
    item('id', t('Valid ID of the person who registers the baby', 'کارت شناسایی معتبر کسی که تولد را ثبت می‌کند'), t('A passport or identity card.', 'پاسپورت یا کارت شناسایی.')),
    item('mother', t('Valid ID of the mother', 'کارت شناسایی معتبر مادر'), t('Also if she stays at home.', 'حتی اگر خودش نمی‌آید.')),
  ],
  handy: [
    item('notification', t('The birth notification of the hospital or midwife', 'گواهی تولد از بیمارستان یا ماما'), t('With the names, the date and the time.', 'با اسم، تاریخ و ساعت تولد.')),
    item('acknowledgement', t('The act of acknowledgement (erkenning)', 'سند پذیرش فرزندی (erkenning)'), t('Only if you arranged that before the birth.', 'فقط اگر قبل از تولد انجامش داده‌اید.')),
    item('name', t('The choice of last name', 'سند انتخاب نام خانوادگی'), t('Only if you arranged that before the birth.', 'فقط اگر قبل از تولد انجامش داده‌اید.')),
  ],
  along: t('One of the parents is enough. The baby does not have to come.', 'یکی از پدر و مادر کافی است. لازم نیست نوزاد را ببرید.'),
  notes: [t('Go within 3 days of the birth, to the gemeente where the baby was born.', 'تا ۳ روز بعد از تولد بروید، به شهرداری جایی که نوزاد به دنیا آمده.')],
  link: { url: 'https://www.government.nl/themes/family-health-and-care/registering-a-birth-and-name-of-child/rules-for-registering-a-birth', title: t('Rules for registering a birth (government)', 'قانون‌های ثبت تولد، سایت دولت (به انگلیسی)') },
  see: [{ href: '/articles/pregnancy-and-birth', title: t('Care, the birth and the weeks after', 'مراقبت، زایمان و هفته‌های بعد') }, ASK_GEMEENTE],
})

const RDW = { url: 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/exchanging-a-foreign-driving-licence', title: t('Exchanging a foreign licence (RDW)', 'تعویض گواهینامهٔ خارجی، سایت RDW (به انگلیسی)') }

function licence(answers) {
  const { licence: from, nationality } = answers
  if (from === 'no') {
    return {
      alert: t('This licence can usually not be exchanged, so you do not need this appointment.', 'این گواهینامه معمولاً قابل تعویض نیست، پس به این قرار نیاز ندارید.'),
      notes: [
        t('You take the Dutch theory and driving tests at the CBR instead.', 'به‌جای آن، امتحان آیین‌نامه و رانندگی هلند را در CBR می‌دهید.'),
        t('Did you have a Dutch licence before that was valid after 30 June 1985? Then you can exchange. Look at the RDW page.', 'قبلاً گواهینامهٔ هلندی داشته‌اید که بعد از ۳۰ ژوئن ۱۹۸۵ معتبر بوده؟ پس تعویض ممکن است. صفحهٔ RDW را ببینید.'),
      ],
      link: RDW,
      see: [{ href: '/articles/get-dutch-driving-licence', title: t('How do I get a Dutch licence?', 'چطور گواهینامهٔ هلندی بگیرم؟') }],
    }
  }
  return {
    bring: [
      item(
        'licence',
        t('Your foreign driving licence', 'گواهینامهٔ خارجی'),
        t('With letters that are not used here? Then also a translation by a sworn translator, the embassy or the consulate.', 'با خطی نوشته شده که اینجا استفاده نمی‌شود؟ ترجمهٔ مترجم رسمی، سفارت یا کنسولگری را هم ببرید.'),
      ),
      item('photo', t('A colour passport photo', 'عکس رنگی پاسپورتی'), t('One that meets the Dutch rules. A photographer here knows them.', 'طبق قانون‌های هلند. عکاس‌های اینجا آن را بلدند.')),
      item('passport', myPassport(answers)),
      nationality === 'other' ? item('permit', t('Your valid residence card', 'کارت اقامت معتبر'), t('While you wait for a new permit you cannot exchange.', 'تا وقتی منتظر اقامت جدید هستید، تعویض ممکن نیست.')) : null,
      from === 'expat' ? item('scheme', t('The decision about the expat scheme', 'تأییدیهٔ طرح اکسپت'), t('From the tax office (Belastingdienst). Your employer has it too.', 'از ادارهٔ مالیات (Belastingdienst). کارفرما هم آن را دارد.')) : null,
      from === 'eu' ? null : item('health', t('The health certificate of the CBR', 'تأییدیهٔ سلامت از CBR'), t('Ask for it in time. You can hand it in later.', 'به‌موقع درخواست بدهید. می‌شود بعداً هم تحویل داد.')),
      item('pay', t('Your bank card, to pay', 'کارت بانکی برای پرداخت'), t('The price differs per gemeente.', 'هزینه در هر شهرداری فرق می‌کند.')),
    ],
    handy: [
      from === 'eu' ? item('health', t('The health certificate of the CBR', 'تأییدیهٔ سلامت از CBR'), t('With an EU licence you need it only sometimes. The CBR says when.', 'با گواهینامهٔ اتحادیهٔ اروپا فقط گاهی لازم است. CBR می‌گوید کی.')) : null,
      item('old', t('An old Dutch driving licence', 'گواهینامهٔ قبلی هلندی'), t('If you ever had one.', 'اگر قبلاً داشته‌اید.')),
    ],
    notes: [
      t('You hand in your licence and do not get it back.', 'گواهینامهٔ خارجی را تحویل می‌دهید و پس نمی‌گیرید.'),
      from === 'eu' ? null : t('An expired licence from outside the EU cannot be exchanged. Go before the end date.', 'گواهینامهٔ تاریخ‌گذشتهٔ خارج از اتحادیهٔ اروپا عوض نمی‌شود. قبل از تاریخ پایان بروید.'),
    ],
    link: RDW,
    see: [{ href: '/articles/exchange-driving-licence', title: t('Exchanging, step by step', 'تعویض، قدم به قدم') }],
  }
}

const IND_LINKS = {
  photo: { url: 'https://ind.nl/en/after-your-application/biometrics-appointment-photo-signature-and-fingerprints', title: t('Photo and fingerprints (IND)', 'عکس و اثر انگشت، سایت IND (به انگلیسی)') },
  collect: { url: 'https://ind.nl/en/appointment-to-collect-document', title: t('Collecting a document (IND)', 'گرفتن مدرک، سایت IND (به انگلیسی)') },
  sticker: { url: 'https://ind.nl/en/appointment-for-residence-endorsement-sticker', title: t('The sticker (IND)', 'استیکر، سایت IND (به انگلیسی)') },
  visa: { url: 'https://ind.nl/en/make-an-appointment-for-a-return-visa', title: t('The return visa (IND)', 'ویزای بازگشت، سایت IND (به انگلیسی)') },
}

function ind({ ind: purpose, who, card }) {
  const copyIsEnough = ['photo', 'collect'].includes(purpose)
  const child = who !== 'me'
  return {
    bring: [
      who === 'child'
        ? item('parent', t('Your own valid passport or residence card', 'پاسپورت یا کارت اقامت معتبر خودتان'), t('As the parent.', 'به عنوان پدر یا مادر.'))
        : item('passport', PASSPORT, t('Or another valid travel document.', 'یا مدرک سفر معتبر دیگر.')),
      child
        ? item(
            'child-passport',
            t('The valid passport of your child', 'پاسپورت معتبر بچه'),
            copyIsEnough
              ? t('Born here and no passport? Then a copy of the birth certificate or of the registration at the gemeente (BRP) is enough.', 'اینجا به دنیا آمده و پاسپورت ندارد؟ کپی سند تولد یا ثبت‌نام شهرداری (BRP) کافی است.')
              : null,
          )
        : null,
      item('code', t('Your appointment code', 'کد نوبت'), t('It is in the email you got when you made the appointment.', 'در ایمیلی است که موقع گرفتن وقت برایتان آمد.')),
      card === 'yes' ? item('card', t('The old or current residence card', 'کارت اقامت قبلی یا فعلی'), t('Also if it has expired, and also a W document.', 'حتی اگر تاریخش گذشته است. کارت W هم همین‌طور.')) : null,
      card === 'lost' ? item('police', t('The police report of the loss or theft', 'گزارش پلیس دربارهٔ گم شدن یا دزدی')) : null,
      purpose === 'visa' ? item('pay', t('Your bank card, to pay', 'کارت بانکی برای پرداخت'), t('Cash is possible too, a credit card is not. Sometimes the visa is free.', 'پول نقد هم می‌شود، کارت اعتباری نه. گاهی این ویزا رایگان است.')) : null,
    ],
    handy: [
      purpose === 'collect' ? item('letter', t('The IND letter', 'نامهٔ IND'), t('It says at which desk your card is.', 'نوشته کارت در کدام دفتر است.')) : null,
      purpose === 'collect' ? item('pay', t('Your bank card', 'کارت بانکی'), t('Only if you still have to pay the application fee. A credit card does not work.', 'فقط اگر هنوز هزینهٔ درخواست را نداده‌اید. با کارت اعتباری نمی‌شود.')) : null,
      purpose === 'visa' ? item('trip', t('Proof of why and when you travel', 'مدرک دلیل و تاریخ سفر'), t('You need this for a business or urgent trip.', 'برای سفر کاری یا فوری لازم است.')) : null,
    ],
    along: child
      ? t('The person the appointment is for. A child under 18 comes with a parent or legal representative.', 'خود کسی که قرار برای اوست. بچهٔ زیر ۱۸ سال با پدر، مادر یا نمایندهٔ قانونی می‌آید.')
      : t('You yourself. Nobody can go for you.', 'خودتان. کس دیگری نمی‌تواند به‌جای شما برود.'),
    notes: [
      purpose === 'photo' ? t('You do not need a passport photo: the IND takes it. Do not wear white or light grey.', 'عکس لازم نیست: IND خودش عکس می‌گیرد. لباس سفید یا خاکستری روشن نپوشید.') : null,
      purpose === 'photo' && child ? t('Is your child under 2? Then do not make an appointment. You send a passport photo by post, with the form of the IND.', 'بچه زیر ۲ سال است؟ پس وقت نگیرید. عکس پاسپورتی او را با فرم IND پست کنید.') : null,
      purpose === 'collect' ? t('You can only collect the card at the place in the letter.', 'کارت را فقط از همان جایی می‌دهند که در نامه نوشته است.') : null,
      purpose === 'collect' ? t('Does the IND still have your passport or certificates? You get them back at the same appointment.', 'پاسپورت یا سندهایتان هنوز نزد IND است؟ در همین قرار پس می‌گیرید.') : null,
      purpose === 'visa' ? t('Plan it at most 2 weeks before you leave: the visa starts on the day of the appointment.', 'حداکثر ۲ هفته قبل از سفر وقت بگیرید: ویزا از همان روز شروع می‌شود.') : null,
    ],
    link: IND_LINKS[purpose],
    see: [
      purpose === 'collect' ? { href: '/how#register', title: t('Next: register with the gemeente', 'قدم بعدی: ثبت‌نام در شهرداری') } : null,
      purpose === 'sticker' || purpose === 'visa' ? { href: '/how#permit-late', title: t('My new permit is not ready in time', 'اقامت جدیدم به‌موقع آماده نشده') } : null,
      card === 'lost' ? { href: '/how#lost-permit', title: t('I lost my residence card', 'کارت اقامتم گم شده') } : null,
    ],
  }
}

const TWO_PAGES = t('Valid for at least 6 more months, with 2 empty pages.', 'با حداقل ۶ ماه اعتبار و ۲ صفحهٔ خالی.')
const HANDS_IN = t('You hand in your passport and get it back with the sticker. In Iran and Türkiye for example that can take 10 working days.', 'پاسپورت را تحویل می‌دهید و با برچسب پس می‌گیرید. مثلاً در ایران و ترکیه تا ۱۰ روز کاری طول می‌کشد.')
const THREE_MONTHS = t('After the yes of the IND you have 3 months to ask for the sticker, and 6 months as family of a refugee.', 'بعد از جواب مثبت IND، ۳ ماه برای گرفتن برچسب وقت دارید، و اگر خانوادهٔ پناهنده هستید ۶ ماه.')
const MVV_COUNTRIES = { url: 'https://www.netherlandsworldwide.nl/visa-the-netherlands/mvv-long-stay', title: t('Choose your country for the exact list', 'کشورتان را انتخاب کنید و فهرست دقیق را ببینید (به انگلیسی)') }

function embassy({ embassy: purpose, country }) {
  if (purpose === 'apply') {
    return {
      bring: [
        item('form', t('The application form, filled in', 'فرم درخواست، پرشده'), t('The IND page has a form for each reason to come.', 'در صفحهٔ IND برای هر دلیل آمدن یک فرم هست.')),
        item('passport', PASSPORT),
        item('photo', t('A passport photo', 'عکس پاسپورتی'), t('One that meets the Dutch rules.', 'طبق قانون‌های هلند.')),
        item('extra', t('The documents the form asks for', 'مدارکی که در فرم خواسته شده')),
      ],
      along: t('You yourself: they take your fingerprints and signature. A child under 12 comes with a parent or guardian.', 'خودتان: اثر انگشت و امضا می‌گیرند. بچهٔ زیر ۱۲ سال با پدر، مادر یا سرپرست می‌آید.'),
      notes: [t('After the appointment you have 3 weeks to send the form and documents to the IND and to pay.', 'بعد از قرار، ۳ هفته وقت دارید فرم و مدارک را به IND بفرستید و هزینه را بپردازید.'), ORIGINALS],
      link: { url: 'https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad', title: t('Applying from abroad, with the forms (IND)', 'درخواست از خارج و فرم‌ها، سایت IND (به انگلیسی)') },
      see: [LEGALISE],
    }
  }
  if (purpose === 'self') return { bring: [item('passport', PASSPORT, TWO_PAGES)], notes: [HANDS_IN, THREE_MONTHS], link: MVV_COUNTRIES, see: [] }
  return {
    bring: [
      item('passport', t('Your valid passport, and a copy of the page with your photo', 'پاسپورت معتبر، و کپی صفحهٔ عکس‌دار'), TWO_PAGES),
      country === 'no' ? item('permit', t('Your residence permit of the country where you live, and a copy', 'کارت اقامت کشوری که در آن زندگی می‌کنید، و کپی آن')) : null,
      item('photo', t('A passport photo', 'عکس پاسپورتی'), t('One that meets the Dutch rules.', 'طبق قانون‌های هلند.')),
      item('letter', t('A copy of the letter with the yes of the IND', 'کپی نامهٔ جواب مثبت IND'), t('With your V-number. For a study the email of your school with that number is enough.', 'با شمارهٔ V شما. برای تحصیل، ایمیل دانشگاه با همین شماره کافی است.')),
      item('extra', t('Everything else the letter names, with a copy', 'هر مدرک دیگری که در نامه آمده، با کپی')),
    ],
    notes: [HANDS_IN, THREE_MONTHS],
    link: MVV_COUNTRIES,
    see: [],
  }
}

function bank(answers) {
  const { nationality, bsn } = answers
  const other = nationality === 'other'
  return {
    bring: [
      item('passport', myPassport(answers), other ? null : t('A passport is safest: not every bank takes every identity card.', 'پاسپورت مطمئن‌تر است: هر بانکی هر کارت شناسایی را قبول نمی‌کند.')),
      other ? item('permit', t('Your residence card', 'کارت اقامت'), t('Or the sticker or letter of the IND, if you do not have the card yet. Ask the bank whether that is enough.', 'اگر هنوز کارت ندارید، برچسب یا نامهٔ IND. از بانک بپرسید آیا کافی است.')) : null,
      bsn === 'yes' ? item('bsn', t('Your BSN', 'شمارهٔ BSN خودتان'), t('It is on the letter of the gemeente.', 'در نامهٔ شهرداری نوشته شده است.')) : null,
      item('address', t('Proof of your address', 'مدرک آدرس'), t('Your rental contract, or an extract of the gemeente (uittreksel BRP).', 'قرارداد اجاره، یا گواهی شهرداری (uittreksel BRP).')),
    ],
    handy: [
      item('income', t('Your work contract or last payslips', 'قرارداد کار یا آخرین فیش‌های حقوق'), t('Some banks ask about your income.', 'بعضی بانک‌ها دربارهٔ درآمد می‌پرسند.')),
      item('study', t('Proof of enrolment', 'گواهی ثبت‌نام دانشگاه'), t('If you study, for a student account.', 'اگر درس می‌خوانید، برای حساب دانشجویی.')),
    ],
    notes: [
      bsn === 'no' ? t('Some banks let you start without a BSN and add it later. Ask that first.', 'بعضی بانک‌ها بدون BSN هم حساب باز می‌کنند و بعداً آن را می‌گیرند. اول همین را بپرسید.') : null,
      t('Each bank has its own list. Often you can open an account in the app, without an appointment.', 'هر بانک فهرست خودش را دارد. اغلب می‌شود در اپ حساب باز کرد، بدون وقت گرفتن.'),
    ],
    link: { url: 'https://www.iamsterdam.com/en/living/settling-in/finance/opening-bank-account', title: t('Opening a bank account (I amsterdam)', 'باز کردن حساب، I amsterdam (به انگلیسی)') },
    see: [{ href: '/how#bank-account', title: t('How do I open a bank account?', 'چطور حساب بانکی باز کنم؟') }, { href: '/apps/money', title: t('Banks and payment apps', 'بانک‌ها و اپ‌های پرداخت') }],
  }
}

function care({ care: where, patient }) {
  const child = patient === 'child'
  const ids = [
    item(
      'id',
      child ? t('Valid ID of your child', 'کارت شناسایی معتبر بچه') : t('Your valid ID', 'کارت شناسایی معتبر'),
      child ? t('A passport or residence card. In care this counts from birth.', 'پاسپورت یا کارت اقامت. در درمان، این قانون از بدو تولد است.') : t('A passport, residence card or Dutch driving licence.', 'پاسپورت، کارت اقامت یا گواهینامهٔ هلندی.'),
    ),
    child ? item('parent', t('Your own ID', 'کارت شناسایی خودتان'), t('As the parent.', 'به عنوان پدر یا مادر.')) : null,
  ]
  const insurance = item('insurance', child ? t('The health insurance details of your child', 'اطلاعات بیمهٔ درمانی بچه') : t('Your health insurance details', 'اطلاعات بیمهٔ درمانی'), t('The card, or the name of the insurer and your number.', 'کارت بیمه، یا اسم شرکت و شمارهٔ بیمه.'))
  if (where === 'gp') {
    return {
      bring: [...ids, item('bsn', child ? t('The BSN of your child', 'BSN بچه') : t('Your BSN', 'شمارهٔ BSN خودتان')), insurance],
      handy: [
        item('records', t('Medical records from your country', 'پروندهٔ پزشکی از کشور قبلی'), t('For the first visit. In English if you can.', 'برای اولین ویزیت. اگر می‌شود به انگلیسی.')),
        item('medicines', t('A list of the medicines', 'فهرست داروها'), t('With the name of the substance and the dose.', 'با نام مادهٔ دارویی و مقدار مصرف.')),
      ],
      notes: [t('At some practices you can register online, without going there.', 'در بعضی مطب‌ها می‌شود اینترنتی ثبت‌نام کرد، بدون رفتن.')],
      link: { url: 'https://www.thuisarts.nl/dutch-healthcare/choosing-gp', title: t('Registering with a GP (Thuisarts)', 'ثبت‌نام نزد پزشک خانواده، Thuisarts (به انگلیسی)') },
      see: [{ href: '/say/gp-register', title: t('What do I say, in Dutch?', 'به هلندی چه بگویم؟') }, { href: '/how#find-gp', title: t('How do I find a GP?', 'چطور پزشک خانواده پیدا کنم؟') }],
    }
  }
  return {
    bring: [...ids, insurance, item('medicines', t('An up-to-date list of the medicines', 'فهرست به‌روز داروها'), t('Ask your pharmacy for the actueel medicatieoverzicht.', 'از داروخانه actueel medicatieoverzicht بخواهید.'))],
    handy: [
      item('referral', t('The referral letter of the GP', 'معرفی‌نامهٔ پزشک خانواده'), t('Only if you got it on paper. Usually it is sent digitally.', 'فقط اگر کاغذی گرفته‌اید. معمولاً دیجیتال می‌فرستند.')),
      item('names', t('The name of your GP and pharmacy', 'اسم پزشک خانواده و داروخانه')),
      item('questions', t('Your questions, on paper', 'سؤال‌هایتان روی کاغذ')),
    ],
    notes: [
      t('The sign-in screen may not read a foreign passport. Then go to the desk.', 'شاید دستگاه پذیرش پاسپورت خارجی را نخواند. در این صورت به پذیرش بروید.'),
      t('In an emergency, go without papers. You can show your ID within 14 days.', 'در وضعیت اورژانسی بدون مدرک بروید. تا ۱۴ روز بعد می‌توانید کارت شناسایی را نشان بدهید.'),
    ],
    link: { url: 'https://www.rijksoverheid.nl/vraag-en-antwoord/identificatieplicht/identificatieplicht-zorg', title: t('Showing ID in care (government, in Dutch)', 'کارت شناسایی در درمان، سایت دولت (به هلندی)') },
    see: [{ href: '/how#specialist', title: t('How do I see a specialist?', 'چطور پیش متخصص بروم؟') }],
  }
}

function school({ school: kind, before, childBsn }) {
  const secondary = kind === 'secondary'
  return {
    bring: [
      item(
        'id',
        secondary ? t('ID of your child', 'کارت شناسایی بچه') : t('ID or the birth certificate of your child', 'کارت شناسایی یا سند تولد بچه'),
        secondary ? t('A passport, identity card or residence card.', 'پاسپورت، کارت شناسایی یا کارت اقامت.') : t('With a passport, identity card or residence card you do not need the certificate.', 'با پاسپورت، کارت شناسایی یا کارت اقامت، سند تولد لازم نیست.'),
      ),
      childBsn === 'yes' ? item('bsn', t('The BSN of your child', 'BSN بچه'), t('It is on the letter of the gemeente.', 'در نامهٔ شهرداری نوشته شده است.')) : null,
      before === 'nl' ? item('left', t('Proof that the old school deregistered your child', 'گواهی خروج از مدرسهٔ قبلی'), t('In Dutch: bewijs van uitschrijving.', 'به هلندی: bewijs van uitschrijving.')) : null,
    ],
    handy: [
      before === 'abroad' ? item('reports', t('School reports and diplomas', 'کارنامه‌ها و مدرک‌ها'), t('Translated if you have that. They show what your child already knows.', 'اگر ترجمه دارید، با ترجمه. نشان می‌دهد بچه چه چیزهایی بلد است.')) : null,
      before === 'abroad' ? item('left', t('Proof that your child left the old school', 'گواهی خروج از مدرسهٔ قبلی'), t('If the school gave you one.', 'اگر مدرسه به شما داده است.')) : null,
      secondary && before === 'nl' ? item('advice', t('The advice of the primary school (schooladvies)', 'توصیهٔ دبستان (schooladvies)'), t('If your child comes from primary school.', 'اگر بچه از دبستان می‌آید.')) : null,
    ],
    notes: [
      childBsn === 'no'
        ? secondary
          ? t('Register anyway. Your child gets a temporary number until the BSN is there.', 'با این حال ثبت‌نام کنید. بچه تا گرفتن BSN یک شمارهٔ موقت می‌گیرد.')
          : t('Register anyway: your child has the right to go to school. Give the BSN to the school when you have it.', 'با این حال ثبت‌نام کنید: بچه حق مدرسه رفتن دارد. BSN را هر وقت گرفتید به مدرسه بدهید.')
        : null,
      t('Ask the school whether your child comes along to the first talk.', 'از مدرسه بپرسید آیا بچه هم باید به اولین جلسه بیاید.'),
    ],
    link: secondary
      ? { url: 'https://www.rijksoverheid.nl/vraag-en-antwoord/voortgezet-onderwijs/inschrijven-voortgezet-onderwijs', title: t('Registering at secondary school (government, in Dutch)', 'ثبت‌نام در دبیرستان، سایت دولت (به هلندی)') }
      : { url: 'https://www.government.nl/themes/education/primary-education/registering-a-child-with-a-primary-school', title: t('Registering at primary school (government)', 'ثبت‌نام در دبستان، سایت دولت (به انگلیسی)') },
    see: [{ href: '/articles/child-new-to-dutch-school', title: t('My child speaks no Dutch', 'بچه‌ام هلندی بلد نیست') }],
  }
}

function work(answers) {
  const { nationality, bsn } = answers
  return {
    bring: [
      item('passport', myPassport(answers), t('The original, not a copy. A driving licence is not enough.', 'اصل آن، نه کپی. گواهینامه کافی نیست.')),
      nationality === 'other' ? item('permit', t('Your residence card, or the sticker of the IND', 'کارت اقامت، یا برچسب IND'), t('Your employer has to check that you may work.', 'کارفرما باید ببیند اجازهٔ کار دارید.')) : null,
      bsn === 'yes' ? item('bsn', t('Your BSN', 'شمارهٔ BSN خودتان')) : null,
    ],
    handy: [item('account', t('Your bank account number (IBAN)', 'شمارهٔ حساب بانکی (IBAN)'), t('For your wages.', 'برای حقوق.')), item('contract', t('Your signed contract', 'قرارداد امضاشده'))],
    notes: [
      bsn === 'no' ? t('Tell your employer before the first day that you have no BSN yet, and when your appointment is.', 'قبل از روز اول به کارفرما بگویید هنوز BSN ندارید و نوبتتان چه روزی است.') : null,
      t('Your employer may copy your ID, but may never keep it.', 'کارفرما می‌تواند از پاسپورت کپی بگیرد، ولی هیچ‌وقت اجازه ندارد آن را نگه دارد.'),
      t('Have your ID with you on other workdays too.', 'روزهای دیگر کار هم کارت شناسایی همراهتان باشد.'),
    ],
    link: { url: 'https://business.gov.nl/regulations/verifying-identity-documents/', title: t('What an employer has to check (Business.gov.nl)', 'کارفرما چه چیزی را باید ببیند، Business.gov.nl (به انگلیسی)') },
    see: [
      bsn === 'no' ? { href: '/how#before-bsn', title: t('What can I do before I have a BSN?', 'قبل از گرفتن BSN چه کارهایی می‌شود کرد؟') } : null,
      { href: '/job', title: t('Plan: finding and starting a job', 'برنامه: پیدا کردن کار و شروع آن') },
    ],
  }
}

const other = () => ({
  bring: [
    item('id', t('Your valid passport or residence card', 'پاسپورت یا کارت اقامت معتبر'), t('The original, not a copy.', 'اصل آن، نه کپی.')),
    item('letter', t('The letter or email about the appointment', 'نامه یا ایمیل قرار'), t('It often says what to bring.', 'اغلب نوشته چه چیزی ببرید.')),
    item('bsn', t('Your BSN', 'شمارهٔ BSN خودتان'), t('Government, care, banks and employers ask for it. Nobody else needs it.', 'دولت، درمان، بانک و کارفرما آن را می‌خواهند. کس دیگری لازمش ندارد.')),
  ],
  handy: [],
  notes: [t('Not sure? Ask in Dutch: “Welke documenten moet ik meenemen?” (Which documents do I have to bring?)', 'مطمئن نیستید؟ به هلندی بپرسید: «Welke documenten moet ik meenemen?» (چه مدارکی باید بیاورم؟)')],
  link: null,
  see: [{ href: '/how', title: t('How do I…? Other everyday questions', 'چطور…؟ سؤال‌های روزمرهٔ دیگر') }, { href: '/help', title: t('Who can help me for free?', 'چه کسی رایگان کمکم می‌کند؟') }],
})

const GEMEENTE = { register, short: shortStay, move, birth, licence }
const PLACES = { gemeente: (answers) => GEMEENTE[answers.gemeente](answers), ind, embassy, bank, care, school, work, other }

/**
 * `{ alert, bring, handy, along, notes, link, see }` for someone who answered every question.
 * `bring` and `handy` are `{ id, title, text }`, `link` is the official page, `see` are pages of this site.
 */
export function documentsFor(answers) {
  const { alert = null, bring = [], handy = [], along = null, notes = [], link = null, see = [] } = PLACES[answers.place](answers)
  const [brings, handies, lines, pages] = [bring, handy, notes, see].map((list) => list.filter(Boolean))
  return { alert, bring: brings, handy: handies, along, notes: lines, link, see: pages }
}
