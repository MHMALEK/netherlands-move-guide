/**
 * What search engines and shared links show of a page: its title, its description and its address in both languages.
 * The build writes it into every page (scripts/prerender.mjs), and the browser updates it on the way to the next page.
 */
import { PERSIAN_BASE } from './siteLanguage.js'
import { TOPICS } from './topics.js'
import { inLanguage } from './usefulPages.js'

export const SITE = 'https://www.hometo.nl'
const NAME = 'hometo.nl'

/** The pages with a fixed address. The title is what someone would search for, not the heading on the page. */
export const PAGE_HEADS = {
  '/start': {
    title: { en: 'Moving to the Netherlands: free step-by-step guide', fa: 'مهاجرت به هلند: راهنمای رایگان و قدم‌به‌قدم' },
    description: {
      en: 'Free guide for newcomers in the Netherlands: what to do and when, BSN, DigiD, health insurance, a doctor, a bank account and Dutch letters, with the official pages. No account needed.',
      fa: 'راهنمای رایگان فارسی برای تازه‌واردها در هلند: چه کاری را کی انجام دهید، BSN، DigiD، بیمه، پزشک، حساب بانکی و نامه‌های هلندی، با لینک صفحه‌های رسمی. بدون نیاز به حساب.',
    },
  },
  '/steps': {
    title: { en: 'First steps in the Netherlands: 9 things to do, in order', fa: '۹ قدم اول در هلند: چه کاری، تا کی، با چه مدارکی' },
    description: {
      en: 'What to do first when you move to the Netherlands, one step at a time: documents, registering, BSN, bank, DigiD, health insurance and a doctor. With your own dates.',
      fa: 'بعد از آمدن به هلند اول چه کنید، یکی یکی: مدارک، ثبت‌نام در شهرداری، BSN، بانک، DigiD، بیمه و پزشک. با تاریخ‌های خودتان.',
    },
  },
  '/global': {
    title: { en: 'Moving to the Netherlands checklist: before and after you arrive', fa: 'چک‌لیست مهاجرت به هلند: قبل و بعد از رسیدن' },
    description: {
      en: 'Every step of moving to the Netherlands in order: documents, registering, BSN, DigiD, insurance, housing and more. With the deadlines and the official page for each step.',
      fa: 'همهٔ کارهای مهاجرت به هلند به ترتیب: مدارک، ثبت‌نام در شهرداری، BSN، DigiD، بیمه، خانه و بقیه. با مهلت‌ها و صفحهٔ رسمی هر کار.',
    },
  },
  '/work': {
    title: { en: 'Moving to the Netherlands for work: checklist', fa: 'مهاجرت کاری به هلند: کارها به ترتیب' },
    description: {
      en: 'The steps for a highly skilled migrant, or anyone who comes to the Netherlands for a job: permit, employer, the 30% facility, registering and settling in.',
      fa: 'قدم‌ها برای نیروی متخصص و هر کسی که برای کار به هلند می‌آید: اقامت، کارفرما، تخفیف مالیاتی ۳۰٪، ثبت‌نام و جا افتادن.',
    },
  },
  '/study': {
    title: { en: 'Moving to the Netherlands to study: checklist for students', fa: 'مهاجرت تحصیلی به هلند: کارهای دانشجو به ترتیب' },
    description: {
      en: 'The steps for an international student in the Netherlands: residence permit, finding a room, insurance, registering, and working next to your study.',
      fa: 'قدم‌ها برای دانشجوی خارجی در هلند: اقامت، پیدا کردن اتاق، بیمه، ثبت‌نام در شهرداری و کار در کنار درس.',
    },
  },
  '/partner': {
    title: { en: 'Moving to the Netherlands with or to your partner: checklist', fa: 'مهاجرت به هلند با همسر یا پیش همسر: کارها به ترتیب' },
    description: {
      en: 'The steps for someone who comes to the Netherlands with, or to join, a partner or family member: permit, work, registering and settling in.',
      fa: 'قدم‌ها برای کسی که همراه همسر یا خانواده یا پیش آن‌ها به هلند می‌آید: اقامت، کار، ثبت‌نام و جا افتادن.',
    },
  },
  '/stay': {
    title: { en: 'Permanent residence and Dutch citizenship, step by step', fa: 'اقامت دائم و تابعیت هلند، قدم به قدم' },
    description: {
      en: 'When you can ask for permanent residence or a Dutch passport, how to keep your years counting, the exam, the costs, and what happens to your own nationality.',
      fa: 'کی می‌توانید اقامت دائم یا پاسپورت هلندی بگیرید، چطور سال‌هایتان حفظ می‌شود، امتحان، هزینه‌ها و اینکه تابعیت فعلی شما چه می‌شود.',
    },
  },
  '/permits': {
    title: { en: 'Visas and residence permits for the Netherlands: which one fits you?', fa: 'انواع ویزا و اقامت هلند: کدام به شما می‌خورد؟' },
    description: {
      en: 'Work, study, partner, own business or a visit: what each Dutch visa or residence permit asks, costs and gives you, how long it takes, and the years to a passport.',
      fa: 'کار، تحصیل، همسر، کسب‌وکار یا سفر: هر ویزا یا اقامت هلند چه می‌خواهد، چقدر هزینه دارد، چقدر طول می‌کشد، چه حقی می‌دهد و چند سال تا پاسپورت مانده است.',
    },
  },
  '/job': {
    title: { en: 'A job in the Netherlands, from search to the last day', fa: 'کار در هلند، از جست‌وجو تا روز آخر' },
    description: {
      en: 'What to do before you sign a contract, in the first month, every year and when your job ends, with the time limits and the official pages.',
      fa: 'قبل از امضای قرارداد، در ماه اول، هر سال و وقتی کار تمام می‌شود چه کنید، با مهلت‌ها و صفحه‌های رسمی.',
    },
  },
  '/dutch': {
    title: { en: 'Learning Dutch, step by step up to the integration exam', fa: 'یادگیری هلندی، قدم به قدم تا امتحان اینبورخرینگ' },
    description: {
      en: 'A plan for learning Dutch: the exam abroad, the letter from DUO, free and paid lessons, registering for the integration exams, and the diploma for a passport.',
      fa: 'برنامهٔ یادگیری هلندی: امتحان خارج از هلند، نامهٔ DUO، کلاس رایگان و پولی، ثبت‌نام امتحان‌های اینبورخرینگ و دیپلم لازم برای اقامت دائم و پاسپورت.',
    },
  },
  '/allowances': {
    title: { en: 'Which Dutch allowances (toeslagen) can I get? Check for newcomers', fa: 'کدام کمک‌هزینهٔ هلند (toeslagen) به من می‌رسد؟' },
    description: {
      en: 'A few short questions about your permit, home, children and income. See which of zorgtoeslag, huurtoeslag, kinderbijslag, kindgebonden budget and kinderopvangtoeslag may be for you, and why.',
      fa: 'چند سؤال کوتاه دربارهٔ اقامت، خانه، بچه و درآمد. ببینید zorgtoeslag، huurtoeslag، kinderbijslag، kindgebonden budget یا kinderopvangtoeslag به شما می‌رسد یا نه، و چرا.',
    },
  },
  '/what-to-bring': {
    title: { en: 'Which documents do I bring? Gemeente, IND, embassy, bank and GP', fa: 'کدام مدارک را ببرم؟ شهرداری، IND، سفارت، بانک و پزشک' },
    description: {
      en: 'Choose your appointment in the Netherlands and answer a few questions. Get your own list of documents for the gemeente (BSN), the IND, the embassy (MVV), a bank, a GP, a school or your first day at work.',
      fa: 'قرارتان در هلند را انتخاب کنید و به چند سؤال جواب بدهید. فهرست مدارک خودتان را برای شهرداری (BSN)، IND، سفارت (MVV)، بانک، پزشک، مدرسه یا اولین روز کار بگیرید.',
    },
  },
  '/housing': {
    title: { en: 'Renting or buying a home in the Netherlands: steps and sites', fa: 'اجاره و خرید خانه در هلند: قدم‌ها و سایت‌ها' },
    description: {
      en: 'How to rent a room, studio or house in the Netherlands, or buy one: the steps in order, the sites to search on, the deadlines, and the rent limits and taxes of 2027.',
      fa: 'چطور در هلند اتاق، استودیو یا خانه اجاره کنید یا خانه بخرید: قدم‌ها به ترتیب، سایت‌های جستجو، مهلت‌ها، و سقف اجاره و مالیات سال ۲۰۲۷.',
    },
  },
  '/asylum': {
    title: { en: 'Asylum in the Netherlands: the procedure step by step', fa: 'پناهندگی در هلند: مراحل به ترتیب' },
    description: {
      en: 'The asylum procedure in the Netherlands in order: applying, the interviews, waiting, a permit or a refusal, the time limits, and who helps you for free.',
      fa: 'روند پناهندگی در هلند به ترتیب: درخواست، مصاحبه‌ها، انتظار، گرفتن اقامت یا رد شدن، مهلت‌ها، و کسانی که رایگان کمک می‌کنند.',
    },
  },
  '/ind': {
    title: { en: 'Dutch residence permit (IND): the steps in order', fa: 'اجازهٔ اقامت هلند (IND): قدم‌ها به ترتیب' },
    description: {
      en: 'How to get a residence permit for the Netherlands: which permit, whether you need an MVV, applying and what comes after. Each step links to its IND page.',
      fa: 'چطور اقامت هلند بگیرید: کدام اجازه، آیا MVV لازم است، درخواست و مراحل بعد از آن. هر قدم با لینک صفحهٔ خودش در IND.',
    },
  },
  '/family-visit': {
    title: { en: 'Family or friends visiting the Netherlands: visa and steps', fa: 'دعوت خانواده یا دوستان به هلند: ویزا و قدم‌ها' },
    description: {
      en: 'What to arrange when family or friends visit you in the Netherlands for a short stay: visa, invitation, insurance and arrival, with the official pages.',
      fa: 'برای سفر کوتاه خانواده یا دوستان به هلند چه باید کرد: ویزا، دعوت‌نامه، بیمه و ورود، با صفحه‌های رسمی.',
    },
  },
  '/bring-family': {
    title: { en: 'Bring your partner or family to the Netherlands: the steps', fa: 'آوردن همسر یا خانواده به هلند: قدم‌ها' },
    description: {
      en: 'The steps to let your partner or family come and live with you in the Netherlands, each with its official IND page.',
      fa: 'قدم‌ها برای اینکه همسر یا خانواده‌تان بیایند و در هلند با شما زندگی کنند، هر کدام با صفحهٔ رسمی IND.',
    },
  },
  '/timeline': {
    title: { en: 'After moving to the Netherlands: what to do, and when', fa: 'بعد از مهاجرت به هلند: چه کاری را کی انجام دهید' },
    description: {
      en: 'One timeline from your first week to five years in the Netherlands: registering, insurance, driving licence, tax, integration and permanent residence, with the official deadlines.',
      fa: 'یک خط زمانی از هفتهٔ اول تا پنج سال زندگی در هلند: ثبت‌نام، بیمه، گواهینامه، مالیات، دورهٔ ادغام (inburgering) و اقامت دائم، با مهلت‌های رسمی.',
    },
  },
  '/how': {
    title: { en: 'How do I…? Everyday questions in the Netherlands', fa: 'چطور…؟ سؤال‌های روزمره در هلند' },
    description: {
      en: 'Register with the municipality, get a BSN or DigiD, find a doctor (GP), open a bank account, extend a permit: short answers with steps and the official page.',
      fa: 'ثبت‌نام در شهرداری، گرفتن BSN و DigiD، پیدا کردن پزشک خانواده، باز کردن حساب بانکی، تمدید اقامت: جواب کوتاه با قدم‌ها و صفحهٔ رسمی.',
    },
  },
  '/letters': {
    title: { en: 'Got a letter in Dutch? What it means and what to do', fa: 'نامهٔ هلندی گرفته‌اید؟ معنی آن و کاری که باید بکنید' },
    description: {
      en: 'Letters from the Belastingdienst, CJIB, IND, your gemeente and others explained: what it is, how urgent it is and what to do.',
      fa: 'توضیح نامه‌های Belastingdienst، CJIB، IND، شهرداری و بقیه به فارسی: نامه چیست، چقدر فوری است و چه باید کرد.',
    },
  },
  '/letters/other': {
    title: { en: 'How to understand any official Dutch letter', fa: 'چطور هر نامهٔ رسمی هلندی را بفهمیم' },
    description: {
      en: 'The Dutch words to look for on any letter: the date, the amount, the last day, and what to always do.',
      fa: 'کلمه‌هایی که باید روی هر نامهٔ هلندی پیدا کنید: تاریخ، مبلغ، آخرین روز، و کارهایی که همیشه باید بکنید.',
    },
  },
  '/say': {
    title: { en: 'Dutch email and phone examples for everyday things', fa: 'نمونهٔ ایمیل هلندی و جمله‌های تلفنی آماده' },
    description: {
      en: 'Ready Dutch emails and phone sentences with a translation: a doctor’s appointment, a repair at home, paying in parts, leave from school, cancelling a contract.',
      fa: 'ایمیل هلندی آماده با ترجمهٔ فارسی و جمله‌های تلفنی با تلفظ: وقت پزشک، خرابی خانه، قسطی کردن قبض، مرخصی مدرسه، لغو قرارداد.',
    },
  },
  '/words': {
    title: { en: 'Dutch words on letters, bills and contracts explained', fa: 'معنی کلمه‌های هلندی روی نامه، قبض و قرارداد' },
    description: {
      en: 'What aanslag, eigen risico, huurtoeslag and other Dutch official words mean, how they sound, and what to do when you see them.',
      fa: 'کلمه‌هایی مثل aanslag و eigen risico و huurtoeslag یعنی چه، چطور تلفظ می‌شوند و وقتی آن‌ها را می‌بینید چه باید بکنید.',
    },
  },
  '/tips': {
    title: { en: 'Moving to the Netherlands: 10 things to know early', fa: 'مهاجرت به هلند: ۱۰ چیزی که زود باید بدانید' },
    description: {
      en: 'A short read for newcomers and for people thinking about moving: permit, home, BSN, health insurance, doctor, letters. What goes wrong, what to do, and the official page.',
      fa: 'کوتاه، برای تازه‌واردها و کسانی که به مهاجرت فکر می‌کنند: اقامت، خانه، BSN، بیمه، پزشک و نامه‌ها. چرا مهم است، چه کار کنید، و صفحهٔ رسمی.',
    },
  },
  '/explore': {
    title: { en: 'Places to see in the Netherlands, and fun facts', fa: 'جاهای دیدنی هلند و نکات جالب' },
    description: {
      en: 'The best-known sights in the Netherlands, tips for a day out when you live here, and a few fun facts. One line each, with a link to a good page about it.',
      fa: 'معروف‌ترین جاهای دیدنی هلند، چند نکته برای گردش وقتی اینجا زندگی می‌کنید و چیزهای جالب دربارهٔ کشور. هر کدام یک خط، با لینک یک صفحهٔ خوب.',
    },
  },
  '/urgent-help': {
    title: { en: 'Emergency numbers and urgent help in the Netherlands', fa: 'شماره‌های اضطراری و کمک فوری در هلند' },
    description: {
      en: 'Who to call in the Netherlands: 112, the police, a doctor outside opening hours, or when you lose your passport.',
      fa: 'در هلند با چه کسی تماس بگیرید: ۱۱۲، پلیس، پزشک خارج از ساعت کاری، یا وقتی پاسپورت گم می‌شود.',
    },
  },
  '/scams': {
    title: { en: 'Common scams in the Netherlands and what to do', fa: 'کلاهبرداری‌های رایج در هلند و کاری که باید بکنید' },
    description: {
      en: 'Rental fraud, fake government messages and other scams that target newcomers: how they go, how to notice them, and what to do if you paid.',
      fa: 'کلاهبرداری اجارهٔ خانه، پیام‌های جعلی دولتی و موارد دیگر: چطور پیش می‌روند، از کجا بفهمید، و اگر پول داده‌اید چه کنید.',
    },
  },
  '/help': {
    title: { en: 'Free help for newcomers in the Netherlands', fa: 'کمک رایگان برای مهاجران در هلند' },
    description: {
      en: 'Free or cheap help near you: legal advice, letters and forms, refugees, learning Dutch, work and renting. Who it is for and what it costs.',
      fa: 'کمک رایگان یا ارزان نزدیک شما: مشاورهٔ حقوقی، نامه و فرم، پناهندگی، یادگیری هلندی، کار و اجارهٔ خانه. برای چه کسی است و چقدر هزینه دارد.',
    },
  },
  '/apps': {
    title: { en: 'Useful Dutch apps for newcomers: which to install first', fa: 'اپ‌های لازم در هلند: اول کدام را نصب کنید' },
    description: {
      en: 'The apps people in the Netherlands use for transport, money, government, health, homes and groceries, what each one is for, and which to get first.',
      fa: 'اپ‌هایی که در هلند برای رفت‌وآمد، پول، کارهای دولتی، سلامت، خانه و خرید لازم می‌شود، هر کدام به چه درد می‌خورد و اول کدام را بگیرید.',
    },
  },
  '/websites': {
    title: { en: 'Official and useful websites for expats in the Netherlands', fa: 'سایت‌های رسمی و مفید برای مهاجران در هلند' },
    description: {
      en: 'The official Dutch government sites for immigration, work, tax, DigiD and transport, and guides, communities and news in English, each with a short explanation.',
      fa: 'سایت‌های رسمی هلند برای مهاجرت، کار، مالیات، DigiD و رفت‌وآمد، و راهنماها، انجمن‌ها و خبر به انگلیسی، هر کدام با یک توضیح کوتاه.',
    },
  },
  '/subject/papers': {
    title: { en: 'Residence permit, BSN, DigiD and passport in the Netherlands', fa: 'اقامت، BSN، DigiD و پاسپورت هلند: همهٔ راهنماها' },
    description: {
      en: 'Which visa or permit fits, registering at the municipality, BSN and DigiD, keeping and extending your permit, permanent residence and the Dutch passport.',
      fa: 'کدام ویزا یا اقامت، ثبت‌نام در شهرداری، BSN و DigiD، تمدید و حفظ اقامت، اقامت دائم و پاسپورت هلندی.',
    },
  },
  '/subject/home': {
    title: { en: 'Finding, renting and buying a home in the Netherlands', fa: 'پیدا کردن، اجاره و خرید خانه در هلند' },
    description: {
      en: 'How to find a home, check a rental contract, pay a fair rent, move in and arrange energy, water and waste.',
      fa: 'پیدا کردن خانه، قرارداد اجاره، اجارهٔ عادلانه، اسباب‌کشی و برق و گاز و آب و زباله.',
    },
  },
  '/subject/work': {
    title: { en: 'Work, tax, allowances and money in the Netherlands', fa: 'کار، مالیات، کمک‌هزینه و پول در هلند' },
    description: {
      en: 'Finding a job, contracts and your rights, a bank account, tax, allowances and debt in the Netherlands.',
      fa: 'پیدا کردن کار، قرارداد و حقوق شما، حساب بانکی، مالیات، کمک‌هزینه و بدهی در هلند.',
    },
  },
  '/subject/health': {
    title: { en: 'Doctor, health insurance and care in the Netherlands', fa: 'پزشک، بیمه و درمان در هلند' },
    description: {
      en: 'Who to call when you are ill, finding a GP, health insurance, the dentist, medicines, pregnancy and mental health.',
      fa: 'وقتی مریض هستید به کی زنگ بزنید، پزشک خانواده، بیمهٔ درمانی، دندان‌پزشک، دارو، بارداری و سلامت روان.',
    },
  },
  '/subject/family': {
    title: { en: 'Family, childcare and school in the Netherlands', fa: 'خانواده، مهدکودک و مدرسه در هلند' },
    description: {
      en: 'Bringing family, childcare, child benefit, finding a school, marriage and divorce in the Netherlands.',
      fa: 'آوردن خانواده، مهدکودک، کمک‌هزینهٔ فرزند، مدرسه، ازدواج و طلاق در هلند.',
    },
  },
  '/subject/life': {
    title: { en: 'Learning Dutch, transport and daily life in the Netherlands', fa: 'یادگیری هلندی، رفت‌وآمد و زندگی روزمره در هلند' },
    description: {
      en: 'Learning Dutch and the integration exam, trains and driving, friends, customs, rules, apps and useful sites.',
      fa: 'یادگیری هلندی و امتحان اینبورخرینگ، قطار و رانندگی، دوست، عادت‌ها، قانون‌ها، اپ‌ها و سایت‌های مفید.',
    },
  },
  '/articles': {
    title: { en: 'Guides to living in the Netherlands, by subject', fa: 'راهنمای زندگی در هلند، بر اساس موضوع' },
    description: {
      en: 'Residence permits, renting, work, tax, school and driving in the Netherlands: the short version first, checked against official pages, with the best pages to read.',
      fa: 'اقامت، اجارهٔ خانه، کار، مالیات، مدرسه و رانندگی در هلند: اول خلاصه، بر اساس صفحه‌های رسمی و با لینک بهترین صفحه‌ها.',
    },
  },
  '/install': {
    title: { en: 'Put hometo.nl on your phone', fa: 'نصب hometo.nl روی گوشی' },
    description: {
      en: 'Add hometo.nl to your home screen on iPhone or Android. It is free, and it also opens without internet.',
      fa: 'hometo.nl را روی صفحهٔ اصلی آیفون یا اندروید بگذارید. رایگان است و بدون اینترنت هم باز می‌شود.',
    },
  },
  '/privacy': {
    title: { en: 'Privacy: what we save and how to delete it', fa: 'حریم خصوصی: چه ذخیره می‌شود و چطور پاکش کنید' },
    description: {
      en: 'What hometo.nl saves with and without an account, where it is kept, which services and cookies the site uses, and how to delete your data.',
      fa: 'hometo.nl با حساب و بدون حساب چه چیزی ذخیره می‌کند، کجا نگه داشته می‌شود، از چه سرویس‌ها و کوکی‌هایی استفاده می‌کند و چطور اطلاعاتتان را پاک کنید.',
    },
  },
}

const LONGEST = 200

/** The first sentences that fit. */
export function shorten(text, longest = LONGEST) {
  const line = String(text ?? '').replace(/\s+/g, ' ').trim()
  if (line.length <= longest) return line
  const cut = line.slice(0, longest)
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('؟ '), cut.lastIndexOf('? '))
  return end > longest / 3 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

/** `title` and `description` are what the page itself says. A page with its own words here uses those. */
export function headFor({ pathname, language, title = '', description = '' }) {
  const own = PAGE_HEADS[pathname]
  const name = own ? inLanguage(own.title, language) : title
  return {
    title: name ? `${name} | ${NAME}` : inLanguage(PAGE_HEADS['/start'].title, language),
    description: shorten(own ? inLanguage(own.description, language) : description || inLanguage(PAGE_HEADS['/start'].description, language)),
  }
}

export function topicHead(slug, name, summary, language) {
  const label = TOPICS.find((topic) => topic.slug === slug)?.label
  if (label) return { title: `${inLanguage(label, language)} ${language === 'fa' ? 'در هلند' : 'in the Netherlands'}`, description: summary }
  return { title: `${name}: ${language === 'fa' ? 'مهاجرت به هلند' : 'moving to the Netherlands'}`, description: summary }
}

/** Someone who searches types the country too. The question on the page does not need it. */
export function questionHead(question, answer, language) {
  if (/Dutch|Netherlands|هلند/.test(question)) return { title: question, description: answer }
  return { title: language === 'fa' ? `${question} (در هلند)` : question.replace(/\?$/, ' in the Netherlands?'), description: answer }
}

export function letterHead(sender, language) {
  const names = sender.letters.map((letter) => letter.dutch).join(language === 'fa' ? '، ' : ', ')
  const known = sender.name === sender.dutch ? sender.dutch : `${sender.dutch} (${sender.name})`
  return language === 'fa'
    ? { title: `نامه از ${known}: معنی و کاری که باید بکنید`, description: `این نامه یعنی چه، چقدر فوری است و چه باید کرد: ${names}.` }
    : { title: `Letter from ${known}: what it means and what to do`, description: `What the letter means, how urgent it is and what to do: ${names}.` }
}

export const dutchTextHead = (item, language) => ({
  title: language === 'fa' ? `${item.title.fa}: متن آماده به هلندی` : `${item.title.en}: Dutch email and phone example`,
  description: `${item.summary[language]}. ${item.note[language]}`,
})

export const appGroupHead = (group, language) => ({
  title: language === 'fa' ? `${group.title}: اپ‌های هلندی` : `${group.title}: Dutch apps`,
  description: group.intro,
})

export const permitHead = (permit, language) => ({
  title: language === 'fa' ? `${(permit.search ?? permit.title).fa}: شرط‌ها، هزینه و زمان اقامت هلند` : `${(permit.search ?? permit.title).en}: conditions, cost and time in the Netherlands`,
  description: inLanguage(permit.fits, language),
})

export const comparePermitsHead = (language) =>
  language === 'fa'
    ? {
        title: 'فرق هایلی اسکیلد، بلوکارت و اقامت کاری معمولی در هلند',
        description: 'مقایسهٔ سه اقامت کاری هلند: حقوق لازم، مدرک، زمان جواب، عوض کردن یا از دست دادن کار، خانواده و راه اقامت دائم.',
      }
    : {
        title: 'Highly skilled migrant or EU Blue Card in the Netherlands? Compared',
        description: 'Three Dutch work permits next to each other: salary, diploma, waiting time, changing or losing your job, family, and permanent residence.',
      }

/** The address of the page in both languages. `pathname` is the one the router gives, without /fa. */
export function pageAddresses(pathname, language) {
  const en = `${SITE}${pathname}`
  const fa = `${SITE}${PERSIAN_BASE}${pathname}`
  return { en, fa, canonical: language === 'fa' ? fa : en }
}

const INDEXED_UNDER = /^\/(steps|topic|how|letters|say|apps|articles|permits)\/[^/]+$/

/** Old addresses, the form and pages that do not exist stay out of search engines. */
export const isIndexed = (pathname) => pathname === '/shared' || Boolean(PAGE_HEADS[pathname]) || INDEXED_UNDER.test(pathname)
