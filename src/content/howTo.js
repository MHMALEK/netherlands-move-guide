/**
 * "How do I…?": the questions newcomers ask most, each with a short answer, the steps, and the official page.
 * `also` holds other words people type for it. `task` leads to the page of a settle-in step, `see` to another page here.
 * No amounts: they change every year, and the official page has them.
 */
import { getTranslation } from '../utils/translations.js'
import { dutchForQuestion } from './dutchTexts.js'

/** The day every official page below was last read. Update it only after reading them all again. */
export const HOWTO_CHECKED = '2026-12-31'

export const HOWTO_GROUPS = [
  { id: 'start', title: { en: 'First weeks', fa: 'هفته‌های اول' } },
  { id: 'health', title: { en: 'Health', fa: 'سلامت' } },
  { id: 'home', title: { en: 'Home', fa: 'خانه' } },
  { id: 'money', title: { en: 'Work and money', fa: 'کار و پول' } },
  { id: 'family', title: { en: 'Children and family', fa: 'بچه و خانواده' } },
  { id: 'travel', title: { en: 'Getting around', fa: 'رفت‌وآمد' } },
  { id: 'papers', title: { en: 'Permits and papers', fa: 'اقامت و مدارک' } },
]

const TENANTS = {
  url: 'https://www.government.nl/themes/building-and-housing/housing/rented-housing/step-by-step-plan-for-tenants',
  title: { en: 'Step-by-step plan for tenants', fa: 'راهنمای مستأجر، قدم به قدم (به انگلیسی)' },
}

const BRING = { href: '/what-to-bring', title: { en: 'Which documents do I bring? Make your own list', fa: 'کدام مدارک را ببرم؟ فهرست خودتان را بسازید' } }

export const HOWTO = [
  {
    id: 'register',
    group: 'start',
    task: 'municipality',
    question: { en: 'How do I register with the municipality?', fa: 'چطور در شهرداری ثبت‌نام کنم؟' },
    answer: {
      en: 'If you stay longer than 4 months, register at the town hall (gemeente) of your address within 5 days of arriving.',
      fa: 'اگر بیشتر از ۴ ماه می‌مانید، تا ۵ روز بعد از ورود در شهرداری (gemeente) محل زندگی‌تان ثبت‌نام کنید.',
    },
    steps: {
      en: [
        'Make an appointment on the website of your gemeente. Do it before you travel if you can.',
        'Ask which documents they want, and whether a foreign document has to be legalised or translated.',
        'Go together with the partner and children who came with you.',
        'You get your BSN when you register.',
      ],
      fa: [
        'در سایت شهرداری خودتان وقت بگیرید. اگر می‌شود، قبل از سفر.',
        'بپرسید چه مدارکی می‌خواهند و آیا مدرک خارجی باید تأیید یا ترجمه شود.',
        'همسر و بچه‌هایی که با شما آمده‌اند هم باید بیایند.',
        'هنگام ثبت‌نام، شمارهٔ BSN خود را می‌گیرید.',
      ],
    },
    link: {
      url: 'https://www.government.nl/faq/when-should-i-register-with-the-personal-records-database-as-a-resident',
      title: { en: 'Registering as a resident', fa: 'ثبت‌نام به عنوان ساکن (به انگلیسی)' },
    },
    see: BRING,
    also: 'registration address town hall city hall gemeente brp inschrijven ثبت نام آدرس اسم نویسی گمینته',
  },
  {
    id: 'bsn',
    group: 'start',
    task: 'bsn',
    question: { en: 'How do I get a BSN?', fa: 'چطور BSN بگیرم؟' },
    answer: {
      en: 'You do not apply for it separately. You get your BSN when you register with the municipality.',
      fa: 'درخواست جدا ندارد. وقتی در شهرداری ثبت‌نام می‌کنید، BSN می‌گیرید.',
    },
    steps: {
      en: [
        'Staying longer than 4 months? Register with your own gemeente.',
        'Staying shorter? Register as a non-resident (RNI) with your address abroad. Only some municipalities have an RNI desk.',
        'Give the number to your employer, bank, doctor and insurer, and to nobody who does not need it.',
      ],
      fa: [
        'بیشتر از ۴ ماه می‌مانید؟ در شهرداری محل زندگی‌تان ثبت‌نام کنید.',
        'کمتر می‌مانید؟ با آدرس خارج از هلند، به عنوان غیرساکن (RNI) ثبت‌نام کنید. فقط بعضی شهرداری‌ها این کار را انجام می‌دهند.',
        'این شماره را به کارفرما، بانک، پزشک و بیمه بدهید و به کسی که لازم ندارد ندهید.',
      ],
    },
    link: {
      url: 'https://www.government.nl/themes/government-and-democracy/personal-data/citizen-service-number-bsn',
      title: { en: 'Citizen service number (BSN)', fa: 'دربارهٔ BSN (به انگلیسی)' },
    },
    also: 'citizen service number social security number burgerservicenummer sofi rni شماره ملی کد ملی بی اس ان',
  },
  {
    id: 'digid',
    group: 'start',
    task: 'digid',
    question: { en: 'How do I get a DigiD?', fa: 'چطور DigiD بگیرم؟' },
    answer: {
      en: 'Apply on digid.nl as soon as you have a BSN and a registered address. The code comes by post.',
      fa: 'وقتی BSN و آدرس ثبت‌شده داشتید، در digid.nl درخواست بدهید. کد با پست می‌آید.',
    },
    steps: {
      en: [
        'Have your BSN, your registered address and a mobile phone ready. A foreign number works too.',
        'Apply on digid.nl.',
        'The activation code comes by post within 5 working days. Use it within 21 days.',
      ],
      fa: [
        'BSN، آدرس ثبت‌شده و یک شمارهٔ موبایل آماده کنید. شمارهٔ خارجی هم قبول است.',
        'در digid.nl درخواست بدهید.',
        'کد فعال‌سازی تا ۵ روز کاری با پست می‌آید. تا ۲۱ روز وقت دارید از آن استفاده کنید.',
      ],
    },
    link: {
      url: 'https://www.digid.nl/en/apply-and-activate/apply-digid',
      title: { en: 'Apply for DigiD', fa: 'درخواست DigiD (به انگلیسی)' },
    },
    also: 'login government account password دیجی دی رمز ورود دولت',
  },
  {
    id: 'bank-account',
    group: 'start',
    task: 'bank',
    question: { en: 'How do I open a bank account?', fa: 'چطور حساب بانکی باز کنم؟' },
    answer: {
      en: 'Choose a bank and ask what it needs from newcomers. Some let you start before you have a BSN.',
      fa: 'یک بانک انتخاب کنید و بپرسید از تازه‌واردها چه می‌خواهد. بعضی بانک‌ها قبل از گرفتن BSN هم حساب باز می‌کنند.',
    },
    steps: {
      en: [
        'Compare what banks ask for: passport or ID, your address, your BSN, and sometimes your residence permit.',
        'No BSN yet? ABN AMRO and bunq say you can start without one and add it later.',
        'Give your new account number to your employer and your landlord.',
      ],
      fa: [
        'ببینید هر بانک چه می‌خواهد: پاسپورت یا کارت شناسایی، آدرس، BSN و گاهی کارت اقامت.',
        'هنوز BSN ندارید؟ ABN AMRO و bunq می‌گویند می‌شود بدون آن شروع کرد و بعداً آن را داد.',
        'شمارهٔ حساب تازه را به کارفرما و صاحب‌خانه بدهید.',
      ],
    },
    link: {
      url: 'https://www.abnamro.nl/en/personal/contact/personal-data/bsn.html',
      title: { en: 'ABN AMRO about the BSN', fa: 'ABN AMRO دربارهٔ BSN (به انگلیسی)' },
    },
    see: { href: '/apps/money', title: { en: 'Banks and payment apps', fa: 'بانک‌ها و اپ‌های پرداخت' } },
    also: 'bank banking iban debit card salary account ing rabobank revolut rekening openen افتتاح حساب کارت بانکی',
  },
  {
    id: 'phone-number',
    group: 'start',
    question: { en: 'How do I get a Dutch phone number?', fa: 'چطور شمارهٔ موبایل هلندی بگیرم؟' },
    answer: {
      en: 'Start with a prepaid SIM card. It has no contract, so you can have a number in your first days. You can keep that number when you take a contract later.',
      fa: 'با سیم‌کارت اعتباری (prepaid) شروع کنید. قرارداد ندارد و همان روزهای اول شماره دارید. بعداً که قرارداد بستید، همین شماره را نگه می‌دارید.',
    },
    steps: {
      en: [
        'Buy a prepaid SIM card or eSIM online or in a phone shop. Use it now and then: a provider can stop a number that is not used for a few months.',
        'Want a contract (abonnement)? Ask first what the provider needs. Usually that is your ID, a residence permit, a bank account and a Dutch address.',
        'A contract usually lasts 1 or 2 years. After that you can stop with at most 1 month of notice.',
        'Changing to another Dutch provider? Ask the new one to bring your number. That is free, also with prepaid.',
        'Keep your old foreign SIM card working until your bank and other accounts at home know your new number. They may send codes to the old one.',
      ],
      fa: [
        'سیم‌کارت اعتباری یا eSIM را آنلاین یا از فروشگاه موبایل بخرید. گاهی از آن استفاده کنید، چون شماره‌ای که چند ماه استفاده نشود ممکن است قطع شود.',
        'قرارداد (abonnement) می‌خواهید؟ اول بپرسید شرکت چه می‌خواهد. معمولاً مدرک شناسایی، کارت اقامت، حساب بانکی و آدرس هلند لازم است.',
        'قرارداد معمولاً ۱ یا ۲ ساله است. بعد از آن می‌توانید با حداکثر ۱ ماه اطلاع قبلی تمامش کنید.',
        'به شرکت هلندی دیگری می‌روید؟ از شرکت تازه بخواهید شماره‌تان را منتقل کند. این کار رایگان است، برای اعتباری هم.',
        'سیم‌کارت قبلی کشورتان را فعال نگه دارید تا بانک و حساب‌های دیگرتان شمارهٔ تازه را داشته باشند. شاید کدها هنوز به شمارهٔ قبلی بیایند.',
      ],
    },
    link: {
      url: 'https://www.thehagueinternationalcentre.nl/living-in-the-hague-region/daily-life/being-connected/getting-a-phone',
      title: { en: 'Getting a phone, by The Hague International Centre', fa: 'گرفتن شمارهٔ تلفن، از مرکز بین‌المللی لاهه (به انگلیسی)' },
    },
    more: {
      url: 'https://consument.acm.nl/vergelijken-en-overstappen/telecom/telefoonnummer-meenemen',
      title: { en: 'Keeping your number (in Dutch)', fa: 'نگه داشتن شماره (به هلندی)' },
    },
    also: 'sim card simcard simkaart esim prepaid mobile phone number telefoonnummer abonnement kpn odido vodafone lebara lycamobile سیم کارت سیمکارت خط موبایل شماره تلفن هلند',
  },
  {
    id: 'before-bsn',
    group: 'start',
    question: { en: 'What can I do before I have a BSN?', fa: 'قبل از گرفتن BSN چه کارهایی می‌شود کرد؟' },
    answer: {
      en: 'You can arrange a phone number, and with some banks an account. For work and most government matters you need the BSN, so book your registration early.',
      fa: 'می‌توانید شمارهٔ موبایل بگیرید و در بعضی بانک‌ها حساب باز کنید. برای کار و بیشتر کارهای دولتی BSN لازم است، پس زود وقت ثبت‌نام بگیرید.',
    },
    steps: {
      en: [
        'Make the appointment at your gemeente first. Keep the confirmation, it shows that you asked.',
        'Ask banks whether you can open an account now and give your BSN later. Some allow this, with a last date.',
        'Starting a job? Tell your employer if the gemeente is late. The employer does not have to take the high anonymous tax rate when the delay is not your fault and that can be proved.',
        'Staying shorter than 4 months? You get a BSN at an RNI desk. Without a European passport, check first which desk can help you: Utrecht and Leiden, for example, send you to Breda or Venlo.',
      ],
      fa: [
        'اول از شهرداری (gemeente) وقت بگیرید. تأیید وقت را نگه دارید؛ نشان می‌دهد که درخواست داده‌اید.',
        'از بانک‌ها بپرسید می‌شود الان حساب باز کرد و BSN را بعداً داد؟ بعضی بانک‌ها تا تاریخ مشخصی مهلت می‌دهند.',
        'کار را شروع می‌کنید؟ اگر شهرداری دیر کرده به کارفرما بگویید. اگر تأخیر تقصیر شما نباشد و بشود آن را ثابت کرد، کارفرما مجبور نیست مالیات بالای «ناشناس» کم کند.',
        'کمتر از ۴ ماه می‌مانید؟ BSN را از دفتر RNI می‌گیرید. اگر پاسپورت اروپایی ندارید، اول ببینید کدام دفتر کار شما را انجام می‌دهد. مثلاً اوترخت و لیدن شما را به بردا یا ونلو می‌فرستند.',
      ],
    },
    link: {
      url: 'https://www.workinnl.nl/en/registering/bsn-en/default.aspx',
      title: { en: 'WorkinNL about the BSN', fa: 'سایت WorkinNL دربارهٔ BSN (به انگلیسی)' },
    },
    see: { href: '/how#bank-account', title: { en: 'How do I open a bank account?', fa: 'چطور حساب بانکی باز کنم؟' } },
    also: 'without bsn no bsn yet waiting first days anonymous rate anoniementarief rni بدون بی اس ان منتظر روزهای اول',
  },
  {
    id: 'bring-things',
    group: 'start',
    question: { en: 'What may I bring when I move?', fa: 'موقع مهاجرت چه چیزهایی می‌توانم بیاورم؟' },
    answer: {
      en: 'From another EU country you can bring your own things. From outside the EU you can bring used household goods without import tax, if you meet the rules of Customs (Douane).',
      fa: 'از کشور دیگر اتحادیهٔ اروپا می‌توانید وسایل خودتان را بیاورید. از بیرون اتحادیه، وسایل استفاده‌شدهٔ خانه با شرایط گمرک (Douane) مالیات واردات ندارد.',
    },
    steps: {
      en: [
        'Bring the originals of your important papers in your hand luggage: birth and marriage certificates, diplomas, driving licence. Ask first which ones must be legalised.',
        'Sending a full household from outside the EU? You need a signed list of everything, and the removal company applies for the exemption.',
        'The main rules: you lived outside the EU for at least 12 months, you owned and used the things for at least 6 months, and you bring them within 12 months after moving.',
        'From outside the EU, do not bring meat, milk or cheese. Chocolate, biscuits and sweets are fine.',
        'There are other rules for alcohol, tobacco, cars, medicines and pets.',
      ],
      fa: [
        'اصل مدارک مهم را در کیف دستی بیاورید: شناسنامه یا گواهی تولد، سند ازدواج، مدرک تحصیلی و گواهینامه. اول بپرسید کدام‌ها باید تأیید رسمی شوند.',
        'کل وسایل خانه را از بیرون اتحادیهٔ اروپا می‌فرستید؟ فهرست امضاشدهٔ همهٔ وسایل لازم است و شرکت حمل‌ونقل درخواست معافیت می‌دهد.',
        'شرط‌های اصلی: دست‌کم ۱۲ ماه بیرون اتحادیه زندگی کرده باشید، وسایل دست‌کم ۶ ماه مال شما و در استفادهٔ شما بوده باشد و تا ۱۲ ماه بعد از آمدن آن‌ها را بیاورید.',
        'از بیرون اتحادیه گوشت، شیر و پنیر نیاورید. شکلات، بیسکویت و شیرینی اشکالی ندارد.',
        'الکل، دخانیات، ماشین، دارو و حیوان خانگی قانون‌های جدا دارند.',
      ],
    },
    link: {
      url: 'https://www.douane.nl/en/themes/moving-personal-things-to-and-from-the-netherlands/moving-things-from-a-non-eu-country/moving-to-the-netherlands/',
      title: { en: 'Dutch Customs about moving here', fa: 'گمرک هلند دربارهٔ آوردن وسایل (به انگلیسی)' },
    },
    more: {
      url: 'https://www.douane.nl/onderwerpen/reizen-en-vakantie/dit-mag-u-niet-zomaar-meenemen/dierlijke-producten-en-levensmiddelen/',
      title: { en: 'Which food you may bring (in Dutch)', fa: 'چه خوراکی‌هایی مجاز است (به هلندی)' },
    },
    see: { href: '/how#legalise', title: { en: 'Papers from another country', fa: 'مدارک کشورهای دیگر' } },
    also: 'pack packing luggage suitcase customs douane household goods moving company food import verhuizen inboedel چمدان بار گمرک وسایل اثاث خوراکی مواد غذایی آوردن',
  },
  {
    id: 'learn-dutch',
    group: 'start',
    question: { en: 'How do I learn Dutch?', fa: 'چطور هلندی یاد بگیرم؟' },
    answer: {
      en: 'Start near your home. Many libraries and language points (Taalhuis) have lessons that are free or cheap.',
      fa: 'از نزدیک خانه شروع کنید. خیلی از کتابخانه‌ها و مراکز زبان (Taalhuis) کلاس رایگان یا ارزان دارند.',
    },
    steps: {
      en: [
        'Look up lessons near you, or call the free number and someone from a place nearby contacts you.',
        'Ask first what a lesson costs.',
        'Did you get a letter that you must integrate (inburgering)? Read what it asks before you choose a course.',
      ],
      fa: [
        'کلاس‌های نزدیک خودتان را پیدا کنید یا به شمارهٔ رایگان زنگ بزنید تا از مرکزی نزدیک شما تماس بگیرند.',
        'اول بپرسید کلاس چقدر هزینه دارد.',
        'نامهٔ ادغام (inburgering) گرفته‌اید؟ قبل از انتخاب کلاس ببینید نامه چه می‌خواهد.',
      ],
    },
    link: {
      url: 'https://www.ikwilleren.nl/',
      title: { en: 'Find lessons near you (Dutch)', fa: 'کلاس نزدیک خودتان را پیدا کنید (به هلندی)' },
    },
    see: { href: '/articles/learn-dutch', title: { en: 'Free or paid, and choosing a school', fa: 'رایگان یا پولی، و انتخاب مدرسه' } },
    also: 'language course class lesson speak inburgering nt2 taal cursus زبان کلاس کورس',
  },
  {
    id: 'find-gp',
    group: 'health',
    task: 'doctor',
    question: { en: 'How do I find a doctor (GP)?', fa: 'چطور پزشک خانواده پیدا کنم؟' },
    answer: {
      en: 'Register with a GP (huisarts) near your home as soon as you have settled, before you are ill.',
      fa: 'همین که جا افتادید و قبل از اینکه مریض شوید، نزد پزشک خانواده (huisarts) نزدیک خانه ثبت‌نام کنید.',
    },
    steps: {
      en: [
        'Look for practices near your home, and call or look on their website to see if they take new patients.',
        'Have your ID, BSN and health insurance details ready.',
        'Take your medical records and a list of your medicines to the first visit.',
        'Register with a pharmacy (apotheek) nearby too.',
        'Every practice full? Ask your health insurer to help you find one.',
      ],
      fa: [
        'مطب‌های نزدیک خانه را پیدا کنید و با تلفن یا در سایتشان ببینید بیمار تازه می‌پذیرند یا نه.',
        'کارت شناسایی، BSN و اطلاعات بیمهٔ درمانی را آماده داشته باشید.',
        'در اولین ویزیت، پروندهٔ پزشکی و فهرست داروهایتان را ببرید.',
        'در یک داروخانهٔ (apotheek) نزدیک هم ثبت‌نام کنید.',
        'همهٔ مطب‌ها پر هستند؟ از بیمهٔ درمانی خود کمک بخواهید.',
      ],
    },
    link: {
      url: 'https://www.thuisarts.nl/dutch-healthcare/choosing-gp',
      title: { en: 'Choosing a GP', fa: 'انتخاب پزشک خانواده (به انگلیسی)' },
    },
    see: { href: '/articles/gp-not-taken-seriously', title: { en: 'The GP sends me home. What can I do?', fa: 'پزشک خانواده جدی‌ام نمی‌گیرد. چه کار کنم؟' } },
    also: 'huisarts family doctor general practitioner physician practice pharmacy apotheek دکتر طبیب مطب داروخانه پزشک عمومی',
  },
  {
    id: 'ill-now',
    group: 'health',
    question: { en: 'I am ill. Who do I call?', fa: 'مریض شده‌ام. به کی زنگ بزنم؟' },
    answer: {
      en: 'Call your GP on weekdays between 8:00 and 17:00. Outside those hours call the out-of-hours doctor. Life-threatening: 112.',
      fa: 'روزهای کاری از ساعت ۸ تا ۱۷ به پزشک خانواده زنگ بزنید. بیرون از این ساعت‌ها به پزشک شب و آخر هفته. اگر جان کسی در خطر است: ۱۱۲.',
    },
    steps: {
      en: [
        'Always call first. Do not go straight to the hospital.',
        'The number of the out-of-hours service (huisartsen-spoedpost) is on your GP’s website and answering machine.',
        'Have your date of birth and health insurance details at hand.',
        'A mental health crisis is a reason to call them too. With thoughts of suicide you can call 113, free and anonymous.',
      ],
      fa: [
        'همیشه اول زنگ بزنید. مستقیم به بیمارستان نروید.',
        'شمارهٔ پزشک خارج از ساعت کاری (huisartsen-spoedpost) در سایت و پیام‌گیر مطب شماست.',
        'تاریخ تولد و اطلاعات بیمه را دم دست داشته باشید.',
        'برای بحران روحی هم به همین‌ها زنگ بزنید. اگر به خودکشی فکر می‌کنید، به ۱۱۳ زنگ بزنید؛ رایگان و بدون نام.',
      ],
    },
    link: {
      url: 'https://www.thuisarts.nl/dutch-healthcare/in-case-of-emergency',
      title: { en: 'In case of emergency', fa: 'در موقعیت اضطراری (به انگلیسی)' },
    },
    see: { href: '/urgent-help', title: { en: 'Urgent help', fa: 'کمک فوری' } },
    also: 'sick doctor emergency ambulance night weekend hospital pain huisartsenpost spoed ziek دکتر بیمار اورژانس آمبولانس بیمارستان درد شب خودکشی بحران suicide crisis fever temperature cough flu cold sore throat headache stomach ache stomachache chest vomiting throwing up diarrhoea diarrhea dizzy faint bleeding blood wound injured hurt broken arm leg burn rash allergy allergic infection breathe breathing unwell koorts تب سرفه آنفولانزا سرما خوردم سرماخوردگی گلودرد گلو سردرد سر دل درد دلدرد شکم معده سینه قلب استفراغ تهوع اسهال سرگیجه غش خونریزی خون زخم زخمی شکسته شکستگی دست پا سوختگی سوخته حساسیت آلرژی عفونت نفس تنگی ناخوش حالم بد بچه کودک پسر دختر child baby kid son daughter',
  },
  {
    id: 'bring-medicines',
    group: 'health',
    question: { en: 'Can I bring my medicines?', fa: 'می‌توانم داروهایم را با خودم بیاورم؟' },
    answer: {
      en: 'Yes, most medicines for your own use. For some you need an official certificate, such as strong painkillers, sleeping pills and ADHD medicine.',
      fa: 'بله، بیشتر داروها را برای مصرف خودتان می‌توانید بیاورید. بعضی‌ها گواهی رسمی می‌خواهند، مثل مسکن قوی، قرص خواب و داروی ADHD.',
    },
    steps: {
      en: [
        'Ask your doctor or pharmacy at home whether your medicine needs a certificate. Look at the name of the active ingredient, not only the brand.',
        'Needs one? Arrange it before you travel. Sometimes it also has to be legalised.',
        'Keep medicines in the original package and in your hand luggage, with a list from your pharmacy or doctor.',
        'Do not have medicines sent by post from outside the EU. Customs can take them.',
        'Find a GP (huisarts) soon after you arrive, so your treatment can go on here.',
      ],
      fa: [
        'از پزشک یا داروخانهٔ کشورتان بپرسید داروی شما گواهی می‌خواهد یا نه. نام مادهٔ مؤثر را ببینید، نه فقط نام تجاری.',
        'گواهی لازم است؟ قبل از سفر بگیرید. گاهی باید تأیید رسمی هم بشود.',
        'دارو را در بستهٔ اصلی و در کیف دستی بگذارید، همراه فهرستی از داروخانه یا پزشک.',
        'از بیرون اتحادیهٔ اروپا دارو با پست نفرستید. گمرک می‌تواند آن را بگیرد.',
        'زود بعد از ورود پزشک خانواده (huisarts) پیدا کنید تا درمان اینجا ادامه پیدا کند.',
      ],
    },
    link: {
      url: 'https://www.netherlandsworldwide.nl/travel-netherlands/taking-medication-netherlands',
      title: { en: 'Taking medication into the Netherlands', fa: 'آوردن دارو به هلند (به انگلیسی)' },
    },
    see: { href: '/how#find-gp', title: { en: 'How do I find a GP?', fa: 'چطور پزشک خانواده پیدا کنم؟' } },
    also: 'medicine medication drugs pills prescription pharmacy opium act customs medicijnen دارو قرص نسخه داروخانه',
  },
  {
    id: 'specialist',
    group: 'health',
    question: { en: 'How do I see a specialist or go to hospital?', fa: 'چطور پیش متخصص یا به بیمارستان بروم؟' },
    answer: {
      en: 'You first see your GP. A specialist sees you only with a referral (verwijzing).',
      fa: 'اول پیش پزشک خانواده می‌روید. متخصص فقط با معرفی‌نامه (verwijzing) شما را می‌بیند.',
    },
    steps: {
      en: [
        'Make an appointment with your GP and explain the problem.',
        'Ask for the referral before you make the hospital appointment.',
        'Ask your insurer whether they pay for the hospital you choose.',
      ],
      fa: [
        'از پزشک خانواده وقت بگیرید و مشکل را توضیح دهید.',
        'قبل از گرفتن وقت بیمارستان، معرفی‌نامه را بگیرید.',
        'از بیمه بپرسید هزینهٔ بیمارستانی را که انتخاب کرده‌اید می‌دهد یا نه.',
      ],
    },
    link: {
      url: 'https://www.thuisarts.nl/dutch-healthcare/what-questions-can-i-see-my-gp',
      title: { en: 'When to see the GP', fa: 'کی پیش پزشک خانواده برویم (به انگلیسی)' },
    },
    see: { href: '/articles/gp-not-taken-seriously', title: { en: 'No referral, or a long waiting list?', fa: 'معرفی‌نامه نمی‌دهند یا نوبت طولانی است؟' } },
    also: 'referral verwijzing gynaecologist dermatologist psychologist mental health ziekenhuis دکتر متخصص زنان پوست روانشناس معرفی نامه',
  },
  {
    id: 'dentist',
    group: 'health',
    question: { en: 'How do I find a dentist?', fa: 'چطور دندان‌پزشک پیدا کنم؟' },
    answer: {
      en: 'You choose a dentist (tandarts) and register yourself. Call and ask if they take new patients.',
      fa: 'خودتان دندان‌پزشک (tandarts) را انتخاب و ثبت‌نام می‌کنید. زنگ بزنید و بپرسید بیمار تازه می‌پذیرد یا نه.',
    },
    steps: {
      en: [
        'Bring your ID and your insurance card.',
        'Basic insurance normally does not pay for adults. Under 18, dental care is covered.',
        'Ask what a treatment costs before you start, or look at extra dental insurance.',
        'Bad pain in the evening or at the weekend? Call your own dentist: the message gives the emergency number.',
      ],
      fa: [
        'کارت شناسایی و کارت بیمه را ببرید.',
        'بیمهٔ پایه معمولاً هزینهٔ بزرگسالان را نمی‌دهد. زیر ۱۸ سال زیر پوشش است.',
        'قبل از شروع، هزینهٔ درمان را بپرسید یا بیمهٔ تکمیلی دندان را ببینید.',
        'شب یا آخر هفته درد شدید دارید؟ به دندان‌پزشک خودتان زنگ بزنید تا شمارهٔ اورژانس را بگیرید.',
      ],
    },
    link: {
      url: 'https://www.workinnl.nl/en/living-in-nl/care/dentist/default.aspx',
      title: { en: 'The dentist', fa: 'دندان‌پزشک (به انگلیسی)' },
    },
    see: { href: '/articles/dentist-medicines-glasses', title: { en: 'Who pays the dentist, medicines and glasses?', fa: 'پول دندان، دارو و عینک با کیست؟' } },
    also: 'tooth teeth toothache hurts tandarts دندان درد دندون',
  },
  {
    id: 'health-insurance',
    group: 'health',
    task: 'health-insurance',
    question: { en: 'How do I get health insurance?', fa: 'چطور بیمهٔ درمانی بگیرم؟' },
    answer: {
      en: 'If you come to live or work here, take out Dutch health insurance within 4 months of arriving.',
      fa: 'اگر برای زندگی یا کار آمده‌اید، تا ۴ ماه بعد از ورود بیمهٔ درمانی هلندی بگیرید.',
    },
    steps: {
      en: [
        'Do it early. Care you received before the policy starts is not paid back.',
        'Compare insurers, and have your BSN ready.',
        'Here only for study, or is your employer abroad? Different rules can apply, so check first.',
        'Low income? You may be able to get healthcare benefit (zorgtoeslag).',
      ],
      fa: [
        'زود اقدام کنید. هزینهٔ درمان قبل از شروع بیمه برگردانده نمی‌شود.',
        'بیمه‌ها را مقایسه کنید و BSN را آماده داشته باشید.',
        'فقط برای تحصیل آمده‌اید یا کارفرمایتان خارج از هلند است؟ شاید قانون دیگری داشته باشید، پس اول بررسی کنید.',
        'درآمد کم دارید؟ شاید کمک‌هزینهٔ درمان (zorgtoeslag) به شما برسد.',
      ],
    },
    link: {
      url: 'https://www.government.nl/documents/question-and-answer/health-insurance/when-do-i-need-to-take-out-health-insurance-if-i-come-to-live-in-the-netherlands',
      title: { en: 'When to take out health insurance', fa: 'چه وقت بیمهٔ درمانی بگیریم (به انگلیسی)' },
    },
    see: { href: '/articles/health-insurance-explained', title: { en: 'How to choose, and what you still pay yourself', fa: 'چطور انتخاب کنید و چه چیزی باز هم با خودتان است' } },
    also: 'insurance insurer zorgverzekering medical cover بیمه درمان',
  },
  {
    id: 'pregnant',
    group: 'health',
    question: { en: 'I am pregnant. What do I do?', fa: 'باردارم. چه کار کنم؟' },
    answer: {
      en: 'Make an appointment with a midwife (verloskundige) right away, if you can before 9 weeks.',
      fa: 'همین حالا از ماما (verloskundige) وقت بگیرید، اگر می‌شود قبل از هفتهٔ ۹.',
    },
    steps: {
      en: [
        'Look for a midwife near you. Basic health insurance covers this care.',
        'Sign up for maternity care at home (kraamzorg) around week 12.',
        'After the birth, register the baby with the gemeente within 3 days.',
      ],
      fa: [
        'یک مامای نزدیک خودتان پیدا کنید. بیمهٔ پایه این مراقبت را پوشش می‌دهد.',
        'حدود هفتهٔ ۱۲ برای پرستار بعد از زایمان در خانه (kraamzorg) ثبت‌نام کنید.',
        'بعد از تولد، تا ۳ روز نوزاد را در شهرداری ثبت کنید.',
      ],
    },
    link: {
      url: 'https://www.thuisarts.nl/zwanger/ik-ben-zwanger-belangrijke-adviezen',
      title: { en: 'Pregnant: important advice (Dutch)', fa: 'توصیه‌های مهم دورهٔ بارداری (به هلندی)' },
    },
    see: { href: '/articles/pregnancy-and-birth', title: { en: 'Care, costs, the birth and the weeks after', fa: 'مراقبت، هزینه، زایمان و هفته‌های بعد' } },
    also: 'pregnancy baby midwife birth zwanger verloskundige kraamzorg حامله بارداری حاملگی زایمان نوزاد ماما',
  },
  {
    id: 'find-home',
    group: 'home',
    task: 'housing',
    question: { en: 'How do I find a home to rent?', fa: 'چطور خانهٔ اجاره‌ای پیدا کنم؟' },
    answer: {
      en: 'Look on rental sites every day, and see the home before you pay anything.',
      fa: 'هر روز سایت‌های اجاره را نگاه کنید و قبل از هر پرداختی خانه را ببینید.',
    },
    steps: {
      en: [
        'Search on sites such as Pararius and Kamernet.',
        'Ask three things before you sign: can I register here, what is in the rent, how do I end the contract?',
        'The deposit may be at most two months of basic rent.',
        'Does the landlord use an agency? Then the landlord pays the agency, not you.',
        'Is the landlord abroad and wants money first? Stop, it is probably a scam.',
      ],
      fa: [
        'در سایت‌هایی مثل Pararius و Kamernet بگردید.',
        'قبل از امضا سه چیز را بپرسید: می‌توانم اینجا ثبت‌نام کنم؟ اجاره شامل چه چیزهایی است؟ قرارداد چطور تمام می‌شود؟',
        'ودیعه (borg) حداکثر دو ماه اجارهٔ پایه است.',
        'صاحب‌خانه از بنگاه استفاده می‌کند؟ پس هزینهٔ بنگاه با اوست، نه با شما.',
        'صاحب‌خانه خارج از کشور است و اول پول می‌خواهد؟ دست نگه دارید؛ احتمالاً کلاهبرداری است.',
      ],
    },
    link: TENANTS,
    see: { href: '/housing', title: { en: 'All the sites, and the plan step by step', fa: 'همهٔ سایت‌ها و برنامهٔ قدم به قدم' } },
    also: 'house apartment room flat housing rental landlord agency huis huren kamer woning خونه آپارتمان اتاق اجاره کرایه مسکن',
  },
  {
    id: 'no-address',
    group: 'home',
    question: { en: 'Can I register without a fixed address?', fa: 'بدون آدرس ثابت می‌توانم ثبت‌نام کنم؟' },
    answer: {
      en: 'Yes, sometimes, with a postal address (briefadres). It is only for people who really have no home address, and only for a limited time.',
      fa: 'گاهی بله، با آدرس پستی (briefadres). فقط برای کسی است که واقعاً خانه ندارد و فقط برای مدت محدود.',
    },
    steps: {
      en: [
        'Do you live somewhere, even for a short time or in one room? Then you register at that address, not at a postal address.',
        'No home? Ask someone you know who is registered in the Netherlands whether you can use their address. A PO box is not allowed.',
        'Go to the gemeente of that address with your ID, a letter that says why you need it, their signed permission and a copy of their ID.',
        'Nobody can help you? Tell the gemeente of the place where you are, and ask what it can do.',
      ],
      fa: [
        'جایی زندگی می‌کنید، حتی کوتاه یا در یک اتاق؟ پس همان‌جا ثبت‌نام می‌کنید، نه با آدرس پستی.',
        'خانه ندارید؟ از آشنایی که در هلند ثبت‌نام است بپرسید می‌شود از آدرسش استفاده کنید. صندوق پستی قبول نیست.',
        'به شهرداری همان آدرس بروید، با مدرک شناسایی، نامه‌ای با دلیلتان، اجازهٔ امضاشدهٔ او و کپی مدرک شناسایی‌اش.',
        'کسی نیست که کمک کند؟ به شهرداری جایی که هستید بگویید و بپرسید چه کاری می‌تواند بکند.',
      ],
    },
    link: {
      url: 'https://www.government.nl/documents/question-and-answer/correspondence-address',
      title: { en: 'A correspondence address', fa: 'آدرس پستی (به انگلیسی)' },
    },
    see: { href: '/how#register', title: { en: 'How do I register with the municipality?', fa: 'چطور در شهرداری ثبت‌نام کنم؟' } },
    also: 'homeless hotel airbnb friend postal address briefadres correspondence address no home بی خانه هتل خانه دوست آدرس پستی',
  },
  {
    id: 'landlord-registration',
    group: 'home',
    question: { en: 'My landlord says I cannot register. What do I do?', fa: 'صاحب‌خانه نمی‌گذارد ثبت‌نام کنم. چه کار کنم؟' },
    answer: {
      en: 'You must register where you really live, and a landlord cannot forbid it. Go to the gemeente and say what is going on.',
      fa: 'باید همان‌جایی که واقعاً زندگی می‌کنید ثبت‌نام کنید و صاحب‌خانه نمی‌تواند آن را ممنوع کند. به شهرداری بروید و ماجرا را بگویید.',
    },
    steps: {
      en: [
        'Not signed yet? Look for another home. “You cannot register here” often means that something is wrong with the rental.',
        'Already living there? Take your rental contract and your ID to the gemeente.',
        'The gemeente may ask for more proof, such as a form signed by the landlord. No form? Say that the landlord refuses, and ask how else you can show that you live there.',
        'Do you not agree with the decision of the gemeente? You can object within 6 weeks. The Legal Desk (Juridisch Loket) helps for free.',
      ],
      fa: [
        'هنوز امضا نکرده‌اید؟ دنبال خانهٔ دیگری بگردید. «اینجا نمی‌شود ثبت‌نام کرد» خیلی وقت‌ها یعنی یک جای کار اجاره ایراد دارد.',
        'آنجا زندگی می‌کنید؟ قرارداد اجاره و مدرک شناسایی را به شهرداری ببرید.',
        'شاید شهرداری مدرک بیشتری بخواهد، مثل فرم امضاشدهٔ صاحب‌خانه. فرم ندارید؟ بگویید صاحب‌خانه امضا نمی‌کند و بپرسید چطور دیگر می‌توانید نشان دهید آنجا زندگی می‌کنید.',
        'تصمیم شهرداری را قبول ندارید؟ تا ۶ هفته می‌توانید اعتراض کنید. Juridisch Loket رایگان کمک می‌کند.',
      ],
    },
    link: {
      url: 'https://www.juridischloket.nl/wonen-en-buren/wonen/brp/',
      title: { en: 'Legal Desk: registering at your address (in Dutch)', fa: 'Juridisch Loket دربارهٔ ثبت‌نام در آدرس (به هلندی)' },
    },
    more: {
      url: 'https://zoek.officielebekendmakingen.nl/ah-tk-20192020-368.html',
      title: { en: 'The government: where you live decides (in Dutch)', fa: 'پاسخ دولت: محل واقعی زندگی مهم است (به هلندی)' },
    },
    see: { href: '/scams#rental-fraud', title: { en: 'How rental fraud goes', fa: 'کلاهبرداری اجاره چطور است' } },
    also: 'landlord refuses registration not allowed no registration possible inschrijven niet mogelijk verhuurder صاحبخانه اجازه نمی دهد آدرس ثبت',
  },
  {
    id: 'home-defects',
    group: 'home',
    question: { en: 'My landlord does not repair something. What do I do?', fa: 'صاحب‌خانه چیزی را تعمیر نمی‌کند. چه کار کنم؟' },
    answer: {
      en: 'Report it in writing with photos, and give a reasonable time. Keep paying the full rent.',
      fa: 'کتبی و با عکس خبر بدهید و یک مهلت معقول بگذارید. اجاره را کامل بپردازید.',
    },
    steps: {
      en: [
        'Write to the landlord as soon as you notice it. If it is not urgent, give at least 6 weeks.',
        'Nothing happens? In social or mid-price housing you can go to the Huurcommissie.',
        'In the private sector a judge decides. Ask the Juridisch Loket for free advice first.',
      ],
      fa: [
        'همین که متوجه شدید به صاحب‌خانه بنویسید. اگر فوری نیست، دست‌کم ۶ هفته وقت بدهید.',
        'خبری نشد؟ در خانهٔ اجتماعی یا میان‌قیمت می‌توانید به کمیسیون اجاره (Huurcommissie) بروید.',
        'در بخش آزاد، قاضی تصمیم می‌گیرد. اول از Juridisch Loket مشاورهٔ رایگان بگیرید.',
      ],
    },
    link: {
      url: 'https://www.juridischloket.nl/en/housing-and-neighbours/rented-home/what-can-i-do-if-my-rented-home-has-defects/',
      title: { en: 'When a rented home has defects', fa: 'وقتی خانهٔ اجاره‌ای ایراد دارد (به انگلیسی)' },
    },
    see: { href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } },
    also: 'repair broken leak mould mold heating maintenance defect onderhoud lekkage schimmel خراب تعمیر نشتی کپک رطوبت گرمایش',
  },
  {
    id: 'deposit-back',
    group: 'home',
    question: { en: 'How do I get my deposit back?', fa: 'چطور ودیعهٔ خانه را پس بگیرم؟' },
    answer: {
      en: 'The landlord normally pays it back within 14 days after the contract ends, or 30 days if costs are taken off.',
      fa: 'صاحب‌خانه معمولاً تا ۱۴ روز بعد از پایان قرارداد آن را پس می‌دهد. اگر هزینه‌ای از آن کم شود، تا ۳۰ روز.',
    },
    steps: {
      en: [
        'Only unpaid rent, service costs, damage you must pay for, and an energy efficiency charge may be taken off.',
        'Not paid after 2 weeks? Ask for it in writing. The Juridisch Loket has a free sample letter in Dutch.',
        'Keep proof that you sent the letter, and your photos of the home.',
        'Still nothing? Call the Juridisch Loket for free, or report it to the gemeente.',
      ],
      fa: [
        'فقط اجارهٔ عقب‌افتاده، هزینهٔ خدمات، خسارتی که با شماست و هزینهٔ بهره‌وری انرژی را می‌شود کم کرد.',
        'بعد از ۲ هفته نداد؟ کتبی بخواهید. Juridisch Loket نمونهٔ نامهٔ رایگان به هلندی دارد.',
        'مدرک فرستادن نامه و عکس‌های خانه را نگه دارید.',
        'باز هم نداد؟ رایگان به Juridisch Loket زنگ بزنید یا به شهرداری گزارش بدهید.',
      ],
    },
    link: TENANTS,
    more: {
      url: 'https://www.juridischloket.nl/voorbeeldbrieven/voorbeeldbrief-terugvragen-borg-huur/',
      title: { en: 'Sample letter (Dutch)', fa: 'نمونهٔ نامه (به هلندی)' },
    },
    also: 'borg waarborgsom security deposit refund landlord پیش پول رهن ودیعه برگشت',
  },
  {
    id: 'rent-too-high',
    group: 'home',
    question: { en: 'How do I check if my rent is too high?', fa: 'از کجا بفهمم اجاره‌ام زیادی بالاست؟' },
    answer: {
      en: 'Do the free Rent Check of the rent tribunal (Huurcommissie) in your first weeks.',
      fa: 'در هفته‌های اول، بررسی رایگان اجاره (Rent Check) را در سایت کمیسیون اجاره (Huurcommissie) انجام دهید.',
    },
    steps: {
      en: [
        'Too high? Ask your landlord to lower it.',
        'No agreement? Go to the Huurcommissie.',
        'In a private-sector rental, do that within 6 months of your first payment. In social and mid-price housing you can do it at any time.',
      ],
      fa: [
        'زیاد است؟ از صاحب‌خانه بخواهید کمش کند.',
        'به توافق نرسیدید؟ به Huurcommissie بروید.',
        'در بخش آزاد، این کار را تا ۶ ماه بعد از اولین پرداخت بکنید. در خانهٔ اجتماعی و میان‌قیمت هر وقت بخواهید می‌شود.',
      ],
    },
    link: {
      url: 'https://www.huurcommissie.nl/support/rent-check',
      title: { en: 'Rent Check', fa: 'بررسی اجاره (به انگلیسی)' },
    },
    also: 'huurcommissie huurprijscheck expensive rent increase points گران اجاره زیاد افزایش کمیسیون اجاره',
  },
  {
    id: 'move-house',
    group: 'home',
    task: 'new-address',
    question: { en: 'I am moving house. What do I arrange?', fa: 'اسباب‌کشی دارم. چه کارهایی بکنم؟' },
    answer: {
      en: 'Report your new address to the gemeente, from 4 weeks before until 5 days after you move.',
      fa: 'آدرس تازه را به شهرداری خبر بدهید: از ۴ هفته قبل تا ۵ روز بعد از اسباب‌کشی.',
    },
    steps: {
      en: [
        'End your old rental contract in writing. The notice period is usually one month.',
        'Report the move to the gemeente of your new address. The old one then deregisters you.',
        'Tell your bank, employer and insurer yourself.',
        'Take photos of the rooms and the meters on the day you get the keys.',
      ],
      fa: [
        'قرارداد خانهٔ قبلی را کتبی تمام کنید. مهلت خبر دادن معمولاً یک ماه است.',
        'به شهرداری آدرس تازه خبر بدهید. شهرداری قبلی نام شما را خودش خارج می‌کند.',
        'بانک، کارفرما و بیمه را خودتان خبر کنید.',
        'روز گرفتن کلید از اتاق‌ها و کنتورها عکس بگیرید.',
      ],
    },
    link: {
      url: 'https://www.government.nl/documents/question-and-answer/how-do-i-inform-the-municipality-of-a-change-of-address',
      title: { en: 'Reporting a change of address', fa: 'خبر دادن آدرس تازه (به انگلیسی)' },
    },
    also: 'change address new home end contract cancel lease verhuizen adreswijziging huur opzeggen نقل مکان تغییر آدرس فسخ قرارداد',
  },
  {
    id: 'internet-energy',
    group: 'home',
    question: { en: 'How do I get internet and energy at home?', fa: 'اینترنت و برق و گاز خانه را چطور بگیرم؟' },
    answer: {
      en: 'Ask your landlord what is already in the rent. What is not, you arrange yourself with a company you choose.',
      fa: 'از صاحب‌خانه بپرسید چه چیزهایی در اجاره هست. بقیه را خودتان با شرکتی که انتخاب می‌کنید قرارداد می‌بندید.',
    },
    steps: {
      en: [
        'Energy: compare suppliers and take a contract from the day you get the keys.',
        'Take a photo of the meters on that day, and pass the numbers on within 5 working days if your meter does not send them itself.',
        'Changed your mind? You can stop a new energy contract within 14 days. A contract by phone only counts after you agree in writing.',
        'Internet: check online what is possible at your address. Ask how long it takes, it may not work on the first day.',
        'An internet contract usually lasts 1 or 2 years. Staying shorter? Look for one that you can stop every month.',
      ],
      fa: [
        'برق و گاز: شرکت‌ها را مقایسه کنید و از روز تحویل کلید قرارداد ببندید.',
        'همان روز از کنتورها عکس بگیرید. اگر کنتور خودش عددها را نمی‌فرستد، تا ۵ روز کاری آن‌ها را به شرکت بدهید.',
        'پشیمان شدید؟ قرارداد تازهٔ برق و گاز را تا ۱۴ روز می‌توانید لغو کنید. قرارداد تلفنی فقط وقتی معتبر است که کتبی قبول کنید.',
        'اینترنت: آنلاین ببینید در آدرس شما چه چیزی ممکن است. بپرسید چقدر طول می‌کشد؛ شاید روز اول وصل نباشد.',
        'قرارداد اینترنت معمولاً ۱ یا ۲ ساله است. کمتر می‌مانید؟ قراردادی بگیرید که هر ماه بشود تمامش کرد.',
      ],
    },
    link: {
      url: 'https://consument.acm.nl/elektriciteit-en-gas/overstappen-vergelijken-en-verhuizen/energiecontract-bij-verhuizen',
      title: { en: 'Energy when you move, by the consumer authority (in Dutch)', fa: 'قرارداد انرژی هنگام اسباب‌کشی (به هلندی)' },
    },
    see: { href: '/apps/energy-internet', title: { en: 'Energy, internet and phone', fa: 'انرژی، اینترنت و تلفن' } },
    also: 'wifi internet electricity gas power utilities energie stroom meter provider contract ziggo kpn وای فای برق گاز آب کنتور قبض',
  },
  {
    id: 'find-job',
    group: 'money',
    question: { en: 'How do I find a job?', fa: 'چطور کار پیدا کنم؟' },
    answer: {
      en: 'First check whether you need a work permit. Then look on job sites, at employment agencies and at the Werkcentrum.',
      fa: 'اول ببینید مجوز کار لازم دارید یا نه. بعد در سایت‌های کاریابی، بنگاه‌های کاریابی و Werkcentrum بگردید.',
    },
    steps: {
      en: [
        'From outside the EU, EEA and Switzerland the employer usually has to apply for a work permit. Your residence card says what you may do.',
        'With a BSN and DigiD you can register on werk.nl, the job site of the UWV.',
        'The Werkcentrum in your region helps with training and finding work.',
        'Using an employment agency (uitzendbureau)? Check that it is registered and certified, and ask for a copy of your contract.',
      ],
      fa: [
        'اگر از خارج از اتحادیهٔ اروپا، EEA و سوئیس آمده‌اید، معمولاً کارفرما باید مجوز کار بگیرد. روی کارت اقامت نوشته چه اجازه‌ای دارید.',
        'با BSN و DigiD می‌توانید در werk.nl، سایت کاریابی UWV، ثبت‌نام کنید.',
        'مرکز Werkcentrum در منطقهٔ شما برای آموزش و پیدا کردن کار کمک می‌کند.',
        'از بنگاه کاریابی (uitzendbureau) استفاده می‌کنید؟ ببینید ثبت‌شده و دارای گواهی است و یک نسخه از قرارداد را بگیرید.',
      ],
    },
    link: {
      url: 'https://www.workinnl.nl/en/employment/finding-work/default.aspx',
      title: { en: 'Finding work', fa: 'پیدا کردن کار (به انگلیسی)' },
    },
    see: { href: '/articles/find-a-job', title: { en: 'Sites, CV, interview and fake offers', fa: 'سایت‌ها، رزومه، مصاحبه و آگهی جعلی' } },
    also: 'work vacancy employment unemployed cv uwv uitzendbureau baan vacature شغل استخدام بیکار کاریابی',
  },
  {
    id: 'benefits',
    group: 'money',
    question: { en: 'How do I apply for benefits (toeslagen)?', fa: 'چطور کمک‌هزینهٔ دولتی (toeslagen) بگیرم؟' },
    answer: {
      en: 'Apply on Mijn toeslagen with your DigiD. There are benefits for health insurance, rent, children and childcare.',
      fa: 'با DigiD در Mijn toeslagen درخواست بدهید. برای بیمهٔ درمانی، اجاره، بچه و مهدکودک کمک‌هزینه هست.',
    },
    steps: {
      en: [
        'Check first whether your residence permit gives you a right to benefits.',
        'Apply once, and report every change in your income, home or family. Otherwise you may have to pay money back.',
        'You can apply for healthcare, rent and child budget until 31 December of the following year.',
        'For childcare benefit, apply within 3 months after the month in which childcare starts.',
        'The site is only in Dutch. The library helps you for free.',
      ],
      fa: [
        'اول ببینید کارت اقامت شما حق کمک‌هزینه می‌دهد یا نه.',
        'یک بار درخواست بدهید و هر تغییر در درآمد، خانه یا خانواده را خبر بدهید. وگرنه شاید مجبور شوید پول را پس بدهید.',
        'برای کمک‌هزینهٔ درمان، اجاره و بودجهٔ بچه تا ۳۱ دسامبر سال بعد وقت دارید.',
        'برای کمک‌هزینهٔ مهدکودک، تا ۳ ماه بعد از ماهی که مهدکودک شروع شده درخواست بدهید.',
        'سایت فقط به هلندی است. کتابخانه رایگان کمک می‌کند.',
      ],
    },
    link: {
      url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/individuals/benefits/how_do_benefits_work/i_want_to_apply_for_a_benefit/i_want_to_apply_for_a_benefit',
      title: { en: 'Applying for a benefit', fa: 'درخواست کمک‌هزینه (به انگلیسی)' },
    },
    see: { href: '/allowances', title: { en: 'Which ones can I get? Answer a few questions', fa: 'کدام به من می‌رسد؟ به چند سؤال جواب بدهید' } },
    also: 'allowance zorgtoeslag huurtoeslag kindgebonden budget kinderopvangtoeslag subsidy low income یارانه کمک هزینه اجاره درمان درآمد کم',
  },
  {
    id: 'tax-return',
    group: 'money',
    question: { en: 'How do I file my tax return?', fa: 'چطور اظهارنامهٔ مالیاتی بدهم؟' },
    answer: {
      en: 'Online with DigiD at the tax office (Belastingdienst). If you got a letter asking for it, do it before 1 May.',
      fa: 'اینترنتی با DigiD در سایت ادارهٔ مالیات (Belastingdienst). اگر نامه‌ای برای آن گرفته‌اید، قبل از ۱ مه انجام دهید.',
    },
    steps: {
      en: [
        'For the year in which you moved here you use another form, the M form (M-biljet).',
        'No letter? You can still file up to 5 years back, and may get money back.',
        'Your employer sends a yearly statement (jaaropgaaf). Keep it for this.',
      ],
      fa: [
        'برای سالی که به هلند آمده‌اید فرم دیگری هست، به نام M-biljet.',
        'نامه نگرفته‌اید؟ تا ۵ سال بعد هم می‌توانید اظهارنامه بدهید و شاید پولی پس بگیرید.',
        'کارفرما یک برگهٔ سالانه (jaaropgaaf) می‌فرستد. آن را برای این کار نگه دارید.',
      ],
    },
    link: {
      url: 'https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/filing-an-online-tax-return-in-4-steps',
      title: { en: 'Filing online in 4 steps', fa: 'اظهارنامهٔ اینترنتی در ۴ قدم (به انگلیسی)' },
    },
    more: {
      url: 'https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/partly-living-outside-the-netherlands-m-tax-return',
      title: { en: 'The M form', fa: 'فرم M (به انگلیسی)' },
    },
    also: 'taxes income tax refund belasting aangifte belastingaangifte m-form مالیات برگشت مالیات',
  },
  {
    id: 'send-money',
    group: 'money',
    question: { en: 'How do I send money to or from abroad?', fa: 'چطور به خارج پول بفرستم یا از خارج بگیرم؟' },
    answer: {
      en: 'Use a bank or a money transfer company that has a licence. For Iran there are sanctions, so ask your bank before you do anything.',
      fa: 'از بانک یا شرکت انتقال پولی استفاده کنید که مجوز دارد. برای ایران تحریم وجود دارد، پس قبل از هر کاری از بانکتان بپرسید.',
    },
    steps: {
      en: [
        'Look up the company in the public register of the Dutch central bank (DNB). Money transfers without a licence are forbidden.',
        'Compare what arrives in the end: the fee and the exchange rate together.',
        'Keep proof of where the money comes from and what it is for. Your bank may ask.',
        'Iran: EU sanctions limit payments. Larger personal transfers must be reported to the Dutch Ministry of Finance first, and the largest need its permission. Usually the bank does this.',
        'Ask your bank in writing whether it handles payments with Iran. Do not go around the rules through somebody else.',
      ],
      fa: [
        'نام شرکت را در فهرست عمومی بانک مرکزی هلند (DNB) پیدا کنید. انتقال پول بدون مجوز ممنوع است.',
        'ببینید در آخر چقدر می‌رسد: کارمزد و نرخ ارز را با هم حساب کنید.',
        'مدرکی نگه دارید که نشان دهد پول از کجا آمده و برای چیست. شاید بانک بپرسد.',
        'ایران: تحریم‌های اتحادیهٔ اروپا پرداخت‌ها را محدود می‌کند. انتقال شخصی با مبلغ بالا باید اول به وزارت دارایی هلند گزارش شود و مبلغ‌های خیلی بالا اجازه می‌خواهد. معمولاً بانک این کار را می‌کند.',
        'کتبی از بانکتان بپرسید که پرداخت مربوط به ایران را انجام می‌دهد یا نه. از راه شخص دیگری قانون را دور نزنید.',
      ],
    },
    link: {
      url: 'https://www.dnb.nl/en/public-register/register-of-payment-service-providers/',
      title: { en: 'Companies with a licence (DNB)', fa: 'شرکت‌های دارای مجوز، سایت DNB (به انگلیسی)' },
    },
    more: {
      url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/internationale-sancties/wanneer-moeten-banken-betalingen-aan-en-uit-iran-melden',
      title: { en: 'Payments to and from Iran (in Dutch)', fa: 'پرداخت به ایران و از ایران (به هلندی)' },
    },
    also: 'money transfer remittance send money home family iran sanctions exchange wise western union geld overmaken buitenland حواله انتقال پول ایران صرافی تحریم ارز فرستادن پول',
  },
  {
    id: 'permit-job-lost',
    group: 'money',
    question: { en: 'What happens to my permit if I lose my job?', fa: 'اگر کارم را از دست بدهم، اقامتم چه می‌شود؟' },
    answer: {
      en: 'With a permit for work you do not have to leave at once. You usually get up to 3 months to find a new job.',
      fa: 'با اقامت کاری لازم نیست فوراً هلند را ترک کنید. معمولاً تا ۳ ماه وقت دارید کار تازه پیدا کنید.',
    },
    steps: {
      en: [
        'The time starts on the day your contract ends, and is never longer than your permit is valid.',
        'Have you had the permit for 2 years or longer, and did you lose your job on or after 22 May 2026? Then it is up to 6 months.',
        'Tell the IND within 4 weeks. Found a job? Ask the new employer what it has to arrange with the IND before you start.',
        'Do not sign a dismissal agreement before you have had advice. The Legal Desk (Juridisch Loket) is free.',
        'Is your permit for something else, such as living with a partner? Then other rules apply. Ask the IND.',
      ],
      fa: [
        'این مدت از روز پایان قرارداد شروع می‌شود و هیچ‌وقت از اعتبار کارت اقامت بیشتر نیست.',
        '۲ سال یا بیشتر این اقامت را داشته‌اید و از ۲۲ مهٔ ۲۰۲۶ به بعد بیکار شده‌اید؟ پس تا ۶ ماه وقت دارید.',
        'تا ۴ هفته به IND خبر بدهید. کار پیدا کردید؟ از کارفرمای تازه بپرسید قبل از شروع چه کاری را باید با IND انجام دهد.',
        'قبل از مشورت، توافق‌نامهٔ پایان کار را امضا نکنید. Juridisch Loket رایگان است.',
        'اقامت شما برای چیز دیگری است، مثل زندگی با همسر؟ پس قانون دیگری دارد. از IND بپرسید.',
      ],
    },
    link: {
      url: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
      title: { en: 'IND: highly skilled migrant', fa: 'صفحهٔ IND برای نیروی متخصص (به انگلیسی)' },
    },
    more: {
      url: 'https://ind.nl/en/residence-permits/work/single-permit-gvva',
      title: { en: 'IND: single permit (GVVA)', fa: 'صفحهٔ IND برای مجوز کار و اقامت، GVVA (به انگلیسی)' },
    },
    see: { href: '/articles/losing-your-job', title: { en: 'Ill, dismissed or without work', fa: 'بیمار، اخراج‌شده یا بیکار' } },
    also: 'fired dismissed unemployed laid off redundancy search period zoekperiode ontslag kennismigrant اخراج بیکار بیکاری از دست دادن کار',
  },
  {
    id: 'diploma',
    group: 'money',
    question: { en: 'How do I use my foreign diploma?', fa: 'مدرک تحصیلی خارجی‌ام را چطور استفاده کنم؟' },
    answer: {
      en: 'Check first whether your profession is regulated. If it is not, an evaluation helps but usually is not required.',
      fa: 'اول ببینید شغل شما نیاز به مجوز دارد یا نه. اگر ندارد، ارزیابی مدرک کمک می‌کند ولی معمولاً اجباری نیست.',
    },
    steps: {
      en: [
        'Regulated, such as a doctor or teacher? Contact the authority for that profession.',
        'Not regulated? You can ask for a credential evaluation at mijnidw.nl. It is not free.',
        'Allow about 14 working weeks. Do you have to do the integration course? Ask DUO for the letter that makes it free.',
      ],
      fa: [
        'شغلتان مجوز می‌خواهد، مثل پزشک یا معلم؟ با مرجع همان شغل تماس بگیرید.',
        'مجوز نمی‌خواهد؟ می‌توانید در mijnidw.nl درخواست ارزیابی مدرک بدهید. رایگان نیست.',
        'حدود ۱۴ هفتهٔ کاری وقت در نظر بگیرید. باید دورهٔ ادغام (inburgering) را بگذرانید؟ از DUO نامه‌ای بخواهید که آن را رایگان می‌کند.',
      ],
    },
    link: { url: 'https://www.idw.nl/en/to-work', title: { en: 'Working with a foreign diploma', fa: 'کار با مدرک خارجی (به انگلیسی)' } },
    see: { href: '/articles/foreign-diploma', title: { en: 'Everything about foreign diplomas', fa: 'همه چیز دربارهٔ مدرک خارجی' } },
    also: 'degree credential evaluation recognition university certificate idw nuffic diplomawaardering دانشنامه لیسانس دانشگاه ارزیابی معادل سازی',
  },
  {
    id: 'cannot-pay',
    group: 'money',
    question: { en: 'I cannot pay a bill. What do I do?', fa: 'نمی‌توانم قبضی را بپردازم. چه کار کنم؟' },
    answer: {
      en: 'Call the sender before the last day and ask to pay in parts (betalingsregeling).',
      fa: 'قبل از آخرین مهلت به فرستنده زنگ بزنید و بخواهید قسطی بپردازید (betalingsregeling).',
    },
    steps: {
      en: [
        'Do not wait. Reminders make it more expensive.',
        'Ask for the agreement in writing.',
        'More bills than you can pay? Geldfit helps for free, and you can stay anonymous.',
      ],
      fa: [
        'صبر نکنید. هر یادآوری آن را گران‌تر می‌کند.',
        'بخواهید توافق را کتبی بدهند.',
        'بدهی‌ها از توان شما بیشتر است؟ Geldfit رایگان کمک می‌کند و لازم نیست اسمتان را بگویید.',
      ],
    },
    link: {
      url: 'https://geldfit.nl/english/',
      title: { en: 'Geldfit in English', fa: 'Geldfit (به انگلیسی)' },
    },
    see: { href: '/articles/bills-and-debts', title: { en: 'Collectors, bailiffs and free debt help', fa: 'وصول طلب، مأمور اجرا و کمک رایگان برای بدهی' } },
    also: 'debt payment arrangement money problems invoice fine schulden rekening بدهی قرض قسط جریمه پول ندارم',
  },
  {
    id: 'start-business',
    group: 'money',
    question: { en: 'How do I start my own business?', fa: 'چطور کسب‌وکار خودم را شروع کنم؟' },
    answer: {
      en: 'Check that your residence permit allows it, then register with the Chamber of Commerce (KVK).',
      fa: 'ببینید کارت اقامت شما اجازه می‌دهد، بعد در اتاق بازرگانی (KVK) ثبت‌نام کنید.',
    },
    steps: {
      en: [
        'You need a BSN and, as a rule, a Dutch address for the business.',
        'Choose a name and a legal form. A sole proprietorship (eenmanszaak) you register yourself, a BV goes through a notary.',
        'Fill in the KVK form online and make an appointment. Bring valid ID.',
        'Register at the latest 1 week after you start.',
      ],
      fa: [
        'BSN و معمولاً یک آدرس هلندی برای کسب‌وکار لازم دارید.',
        'اسم و شکل حقوقی را انتخاب کنید. کسب‌وکار یک‌نفره (eenmanszaak) را خودتان ثبت می‌کنید و BV را دفترخانه.',
        'فرم KVK را اینترنتی پر کنید و وقت بگیرید. کارت شناسایی معتبر ببرید.',
        'حداکثر تا ۱ هفته بعد از شروع کار ثبت‌نام کنید.',
      ],
    },
    link: {
      url: 'https://business.gov.nl/starting-your-business/registering-your-business/registration-at-the-netherlands-chamber-of-commerce-kvk/',
      title: { en: 'Registering with KVK', fa: 'ثبت‌نام در KVK (به انگلیسی)' },
    },
    see: { href: '/articles/start-business', title: { en: 'Freelancing or your own company', fa: 'فریلنسری یا شرکت خودتان' } },
    also: 'freelance freelancer self-employed zzp company entrepreneur kvk eenmanszaak bedrijf شرکت فریلنس خوداشتغالی اتاق بازرگانی',
  },
  {
    id: 'school',
    group: 'family',
    question: { en: 'How do I find a school for my child?', fa: 'چطور برای بچه‌ام مدرسه پیدا کنم؟' },
    answer: {
      en: 'Contact a school near you or ask the gemeente. Children may start at 4 and must go from 5.',
      fa: 'با یک مدرسهٔ نزدیک تماس بگیرید یا از شهرداری بپرسید. بچه‌ها از ۴ سالگی می‌توانند و از ۵ سالگی باید به مدرسه بروند.',
    },
    steps: {
      en: [
        'You can register from age 3. Do it early, some schools have a waiting list.',
        'Bring a document with your child’s BSN, and proof that the old school deregistered your child.',
        'Does your child not speak Dutch yet? Ask for a language class. From 12 there is a special school year for newcomers (ISK).',
        'Primary and secondary school are free.',
      ],
      fa: [
        'از ۳ سالگی می‌شود ثبت‌نام کرد. زود اقدام کنید، چون بعضی مدرسه‌ها فهرست انتظار دارند.',
        'مدرکی با BSN بچه و گواهی خروج از مدرسهٔ قبلی را ببرید.',
        'بچه هنوز هلندی بلد نیست؟ کلاس زبان بخواهید. از ۱۲ سالگی کلاس ویژهٔ تازه‌واردها (ISK) هست.',
        'دبستان و دبیرستان رایگان است.',
      ],
    },
    link: {
      url: 'https://www.government.nl/themes/education/primary-education/registering-a-child-with-a-primary-school',
      title: { en: 'Registering with a primary school', fa: 'ثبت‌نام در دبستان (به انگلیسی)' },
    },
    more: {
      url: 'https://www.rijksoverheid.nl/themas/onderwijs/basisonderwijs/onderwijs-voor-nieuwkomers',
      title: { en: 'School for newcomers (Dutch)', fa: 'مدرسه برای تازه‌واردها (به هلندی)' },
    },
    see: { href: '/articles/child-new-to-dutch-school', title: { en: 'My child speaks no Dutch', fa: 'بچه‌ام هلندی بلد نیست' } },
    also: 'kid kids children education primary secondary basisschool isk آموزش دبستان دبیرستان فرزند بچه',
  },
  {
    id: 'childcare',
    group: 'family',
    question: { en: 'How do I find childcare?', fa: 'چطور مهدکودک پیدا کنم؟' },
    answer: {
      en: 'Choose a daycare or childminder that is in the national register (LRK). Only then can you get childcare benefit.',
      fa: 'مهدکودک یا پرستاری را انتخاب کنید که در فهرست ملی (LRK) باشد. فقط آن وقت می‌توانید کمک‌هزینه بگیرید.',
    },
    steps: {
      en: [
        'Look it up on landelijkregisterkinderopvang.nl. You can read the inspection reports there too.',
        'Daycare is for children from 0 to 4. After that there is out-of-school care (BSO).',
        'Make sure the contract states the hours and the price.',
        'Working or studying? Apply for childcare benefit (kinderopvangtoeslag) in time.',
      ],
      fa: [
        'در landelijkregisterkinderopvang.nl جستجو کنید. گزارش بازرسی‌ها هم آنجاست.',
        'مهدکودک برای ۰ تا ۴ سالگی است. بعد از آن مراقبت بیرون از ساعت مدرسه (BSO) هست.',
        'در قرارداد باید ساعت‌ها و قیمت نوشته شده باشد.',
        'کار می‌کنید یا درس می‌خوانید؟ به‌موقع برای کمک‌هزینهٔ مهدکودک (kinderopvangtoeslag) درخواست بدهید.',
      ],
    },
    link: {
      url: 'https://www.workinnl.nl/en/living-in-nl/childcare/daycare/default.aspx',
      title: { en: 'Daycare', fa: 'مهدکودک (به انگلیسی)' },
    },
    see: { href: '/articles/childcare-and-costs', title: { en: 'Kinds, costs and the contract', fa: 'نوع‌ها، هزینه و قرارداد' } },
    also: 'daycare nursery babysitter childminder kinderopvang bso creche مهد کودک پرستار بچه',
  },
  {
    id: 'child-benefit',
    group: 'family',
    question: { en: 'How do I get child benefit?', fa: 'چطور کمک‌هزینهٔ فرزند بگیرم؟' },
    answer: {
      en: 'Apply to the SVB. When you have just arrived, they first look at whether your situation gives you a right to it.',
      fa: 'به SVB درخواست بدهید. اگر تازه رسیده‌اید، اول بررسی می‌کنند که این حق را دارید یا نه.',
    },
    steps: {
      en: [
        'Working here with a permit usually counts. A short stay for study or a visit does not.',
        'From outside the EU you need a residence permit.',
        'Baby born here? After you register the birth, the SVB writes to you within 4 weeks.',
      ],
      fa: [
        'کار کردن با مجوز معمولاً حساب می‌شود. اقامت کوتاه برای تحصیل یا دیدار نه.',
        'اگر از خارج از اتحادیهٔ اروپا آمده‌اید، کارت اقامت لازم است.',
        'بچه اینجا به دنیا آمده؟ بعد از ثبت تولد، SVB تا ۴ هفته به شما نامه می‌دهد.',
      ],
    },
    link: {
      url: 'https://www.svb.nl/en/child-benefit/what-is-child-benefit/living-in-the-netherlands',
      title: { en: 'Child benefit when you live here', fa: 'کمک‌هزینهٔ فرزند برای ساکنان هلند (به انگلیسی)' },
    },
    also: 'kinderbijslag svb kids money allowance بچه فرزند یارانه',
  },
  {
    id: 'register-birth',
    group: 'family',
    question: { en: 'How do I register a birth?', fa: 'چطور تولد نوزاد را ثبت کنم؟' },
    answer: {
      en: 'Within 3 days of the birth, with the gemeente where the baby was born. That may not be where you live.',
      fa: 'تا ۳ روز بعد از تولد، در شهرداری جایی که نوزاد به دنیا آمده. شاید شهر دیگری باشد.',
    },
    steps: {
      en: [
        'Bring valid ID. The baby does not have to come.',
        'Take the statement of the hospital or midwife if you have it, and any act of acknowledgement or choice of name.',
        'Add the baby to your health insurance within 4 months.',
      ],
      fa: [
        'کارت شناسایی معتبر ببرید. لازم نیست نوزاد را ببرید.',
        'اگر دارید، گواهی بیمارستان یا ماما و سند پذیرش فرزندی یا انتخاب نام خانوادگی را هم ببرید.',
        'تا ۴ ماه نوزاد را به بیمهٔ درمانی خود اضافه کنید.',
      ],
    },
    link: {
      url: 'https://www.government.nl/themes/family-health-and-care/registering-a-birth-and-name-of-child/rules-for-registering-a-birth',
      title: { en: 'Rules for registering a birth', fa: 'قانون‌های ثبت تولد (به انگلیسی)' },
    },
    see: BRING,
    also: 'baby newborn birth certificate geboorteaangifte geboorteakte شناسنامه نوزاد بچه تولد',
  },
  {
    id: 'bring-family',
    group: 'family',
    question: { en: 'How do I bring my family here?', fa: 'چطور خانواده‌ام را بیاورم؟' },
    answer: {
      en: 'A partner, a child and another relative each have their own permit at the IND. Start with the right one.',
      fa: 'در IND برای همسر، بچه و بستگان دیگر اجازهٔ اقامت جدا هست. از مورد درست شروع کنید.',
    },
    steps: {
      en: [
        'Find out on the IND page which permit fits the person who comes.',
        'Check what you must meet as the sponsor, such as income.',
        'Collect the documents. A foreign document may have to be legalised and translated.',
      ],
      fa: [
        'در صفحهٔ IND ببینید کدام اجازهٔ اقامت به کسی که می‌آید می‌خورد.',
        'ببینید خودتان به عنوان معرف چه شرط‌هایی دارید، مثل درآمد.',
        'مدارک را جمع کنید. شاید مدرک خارجی باید تأیید و ترجمه شود.',
      ],
    },
    link: {
      url: 'https://ind.nl/en/residence-permits/family-and-partner',
      title: { en: 'Family and partner', fa: 'خانواده و همسر (به انگلیسی)' },
    },
    see: { href: '/bring-family', title: { en: 'The plan for bringing family', fa: 'برنامهٔ آوردن خانواده' } },
    also: 'family reunification wife husband partner parents children visa mvv gezinshereniging همسر زن شوهر پدر مادر بچه پیوستن الحاق',
  },
  {
    id: 'bring-pet',
    group: 'family',
    question: { en: 'How do I bring my dog or cat?', fa: 'چطور سگ یا گربه‌ام را بیاورم؟' },
    answer: {
      en: 'Your pet needs a chip, a rabies vaccination and papers. From some countries it also needs a blood test, and that takes months, so start early.',
      fa: 'حیوان شما میکروچیپ، واکسن هاری و مدارک لازم دارد. از بعضی کشورها آزمایش خون هم لازم است و چند ماه طول می‌کشد، پس زود شروع کنید.',
    },
    steps: {
      en: [
        'Look up your country on the page of the food and animal authority (NVWA). Is the risk of rabies there high or low?',
        'First the chip, then the rabies vaccination. Travel at the earliest 21 days after the first vaccination.',
        'High risk? At least 30 days after the vaccination a vet takes blood for the test. After that you wait at least 90 days.',
        'From outside the EU you need a health certificate from an official vet. It is valid for 10 days until you arrive.',
        'When you arrive from outside the EU, report your pet to Customs.',
      ],
      fa: [
        'کشورتان را در صفحهٔ سازمان غذا و حیوانات (NVWA) پیدا کنید. خطر هاری آنجا بالاست یا پایین؟',
        'اول میکروچیپ، بعد واکسن هاری. سفر زودتر از ۲۱ روز بعد از اولین واکسن ممکن نیست.',
        'خطر بالاست؟ دست‌کم ۳۰ روز بعد از واکسن، دامپزشک برای آزمایش خون می‌گیرد. بعد از آن دست‌کم ۹۰ روز صبر می‌کنید.',
        'از بیرون اتحادیهٔ اروپا گواهی سلامت از دامپزشک رسمی لازم است. این گواهی تا رسیدن شما ۱۰ روز اعتبار دارد.',
        'وقتی از بیرون اتحادیه می‌رسید، حیوان را به گمرک اعلام کنید.',
      ],
    },
    link: {
      url: 'https://english.nvwa.nl/topics/animal-health/travelling-to-the-netherlands-with-your-dog-or-cat/travelling-from-third-countries-to-the-netherlands',
      title: { en: 'Coming from outside the EU with a dog or cat', fa: 'آوردن سگ یا گربه از بیرون اتحادیهٔ اروپا (به انگلیسی)' },
    },
    more: {
      url: 'https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/bringing-pet-eu-non-eu-country_en',
      title: { en: 'The EU rules and papers', fa: 'قانون‌ها و مدارک اتحادیهٔ اروپا (به انگلیسی)' },
    },
    also: 'pet dog cat animal rabies vaccine chip hond kat huisdier حیوان خانگی سگ گربه هاری دامپزشک',
  },
  {
    id: 'public-transport',
    group: 'travel',
    task: 'transport',
    question: { en: 'How do I use trains and buses?', fa: 'چطور از قطار و اتوبوس استفاده کنم؟' },
    answer: {
      en: 'Hold your contactless bank card or phone against the reader when you start and when you get off.',
      fa: 'هنگام سوار شدن و پیاده شدن، کارت بانکی بدون تماس یا گوشی را جلوی دستگاه بگیرید.',
    },
    steps: {
      en: [
        'Check in and out with the same thing. Your phone and your plastic card count as two cards.',
        'Everyone needs their own card.',
        'Forgot to check out? Correct it on the OVpay site or app within 60 days.',
        'Do you travel often? Compare it with a discount subscription.',
      ],
      fa: [
        'با همان چیزی که وارد شدید خارج شوید. گوشی و کارت پلاستیکی دو کارت حساب می‌شوند.',
        'هر نفر کارت خودش را لازم دارد.',
        'خروج را فراموش کردید؟ تا ۶۰ روز در سایت یا اپ OVpay درستش کنید.',
        'زیاد سفر می‌کنید؟ با اشتراک تخفیف‌دار مقایسه کنید.',
      ],
    },
    link: { url: 'https://www.ovpay.nl/en', title: { en: 'OVpay', fa: 'OVpay (به انگلیسی)' } },
    see: { href: '/apps/getting-around', title: { en: 'Apps for getting around', fa: 'اپ‌های رفت‌وآمد' } },
    also: 'train tram metro ov chipkaart ovpay ns ticket travel trein بلیت مترو تراموا حمل و نقل',
  },
  {
    id: 'driving-licence',
    group: 'travel',
    question: { en: 'Can I drive with my foreign licence?', fa: 'با گواهینامهٔ خارجی می‌توانم رانندگی کنم؟' },
    answer: {
      en: 'With a licence from outside the EU and EFTA, only for 185 days after you move. After that you need a Dutch one.',
      fa: 'با گواهینامهٔ خارج از اتحادیهٔ اروپا و EFTA فقط ۱۸۵ روز بعد از آمدن. بعد از آن گواهینامهٔ هلندی لازم است.',
    },
    steps: {
      en: [
        'Check at the RDW whether your licence can be exchanged. That depends on the country, or on having the Expat Scheme (30% facility).',
        'You apply for the exchange at your gemeente, with a passport photo, your licence and usually a health certificate from the CBR.',
        'Cannot be exchanged, as with an Iranian licence without that scheme? Then you take the Dutch theory and practical tests at the CBR.',
        'Start early. You may not drive while the exchange is still running after the 185 days.',
      ],
      fa: [
        'در سایت RDW ببینید گواهینامهٔ شما قابل تبدیل است یا نه. به کشور بستگی دارد، یا به داشتن تخفیف مالیاتی ۳۰٪ (Expat Scheme).',
        'درخواست تبدیل را در شهرداری می‌دهید، با عکس، گواهینامه و معمولاً گواهی سلامت از CBR.',
        'قابل تبدیل نیست، مثل گواهینامهٔ ایران بدون این تخفیف؟ باید امتحان آیین‌نامه و رانندگی هلند را در CBR بدهید.',
        'زود شروع کنید. بعد از ۱۸۵ روز، تا تمام شدن تبدیل نمی‌توانید رانندگی کنید.',
      ],
    },
    link: {
      url: 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/exchanging-a-foreign-driving-licence',
      title: { en: 'Exchanging a foreign licence', fa: 'تبدیل گواهینامهٔ خارجی (به انگلیسی)' },
    },
    more: {
      url: 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/driving-with-a-foreign-driving-licence',
      title: { en: 'Driving with a foreign licence', fa: 'رانندگی با گواهینامهٔ خارجی (به انگلیسی)' },
    },
    see: { href: '/articles/exchange-driving-licence', title: { en: 'Everything about foreign licences', fa: 'همه چیز دربارهٔ گواهینامهٔ خارجی' } },
    also: 'driver license car driving test exchange convert rijbewijs cbr rdw گواهی نامه ماشین رانندگی تبدیل',
  },
  {
    id: 'travel-europe',
    group: 'travel',
    question: { en: 'Can I travel in Europe with my residence permit?', fa: 'با کارت اقامت هلند می‌توانم در اروپا سفر کنم؟' },
    answer: {
      en: 'Yes. With a valid Dutch permit and a valid passport you need no visa for other Schengen countries, for up to 90 days in every 180 days.',
      fa: 'بله. با کارت اقامت معتبر هلند و پاسپورت معتبر، برای کشورهای دیگر شنگن ویزا نمی‌خواهید؛ تا ۹۰ روز در هر ۱۸۰ روز.',
    },
    steps: {
      en: [
        'Take both with you: your passport and your residence card. The card alone is not a travel document.',
        'Check that both are still valid on the day you come back.',
        'Going to a country outside Schengen, such as the United Kingdom? Ask its embassy whether you need a visa.',
        'Do you have an asylum permit? Do not travel to the country of your nationality. The IND can take your permit away.',
      ],
      fa: [
        'هر دو را همراه داشته باشید: پاسپورت و کارت اقامت. کارت به‌تنهایی مدرک سفر نیست.',
        'ببینید هر دو تا روز برگشت معتبر باشند.',
        'به کشوری بیرون شنگن می‌روید، مثل بریتانیا؟ از سفارتش بپرسید ویزا لازم دارید یا نه.',
        'اقامت پناهندگی دارید؟ به کشوری که تابعیتش را دارید سفر نکنید. IND می‌تواند اقامتتان را پس بگیرد.',
      ],
    },
    link: {
      url: 'https://ind.nl/en/travelling-within-the-schengen-area-with-a-residence-permit-or-visa',
      title: { en: 'Travelling within the Schengen Area', fa: 'سفر در منطقهٔ شنگن (به انگلیسی)' },
    },
    see: { href: '/how#permit-late', title: { en: 'My new permit is late', fa: 'کارت اقامت تازه‌ام دیر شده' } },
    also: 'schengen trip holiday visa abroad 90 days germany belgium reizen شنگن مسافرت سفر ویزا تعطیلات آلمان',
  },
  {
    id: 'extend-permit',
    group: 'papers',
    question: { en: 'How do I extend my residence permit?', fa: 'چطور کارت اقامتم را تمدید کنم؟' },
    answer: {
      en: 'Apply to the IND while it is still valid. You can start 3 months before it ends.',
      fa: 'تا کارت معتبر است از IND درخواست کنید. از ۳ ماه قبل از پایان می‌توانید شروع کنید.',
    },
    steps: {
      en: [
        'Are you a highly skilled migrant, researcher or student in higher education? Then your employer or school applies, so ask them in time.',
        'Others apply themselves, on the IND page for their own permit.',
        'The IND decides within 90 days.',
        'Too late? Apply at once. More than 4 weeks after the end date you get a gap in your residence.',
      ],
      fa: [
        'نیروی متخصص، پژوهشگر یا دانشجوی دانشگاه هستید؟ کارفرما یا دانشگاه درخواست می‌دهد، پس به‌موقع از آن‌ها بپرسید.',
        'بقیه خودشان درخواست می‌دهند، در صفحهٔ IND برای همان نوع اقامت.',
        'IND تا ۹۰ روز تصمیم می‌گیرد.',
        'دیر شده؟ فوراً درخواست بدهید. اگر بیشتر از ۴ هفته از تاریخ پایان بگذرد، در اقامت شما فاصله می‌افتد.',
      ],
    },
    link: {
      url: 'https://ind.nl/en/replace-extend-renew-and-change/extend-and-renew/regular-temporary-residence-permit-extension',
      title: { en: 'Extending a temporary permit', fa: 'تمدید اقامت موقت (به انگلیسی)' },
    },
    also: 'renew renewal visa expire expired ind verblijfsvergunning verlengen تمدید ویزا اقامت کارت منقضی',
  },
  {
    id: 'permit-late',
    group: 'papers',
    question: { en: 'My new permit is late. May I stay and travel?', fa: 'کارت اقامت تازه‌ام دیر شده. می‌توانم بمانم و سفر بروم؟' },
    answer: {
      en: 'If you applied in time, you may usually wait here. Ask the IND for a sticker in your passport that proves it. Travelling abroad needs extra care.',
      fa: 'اگر به‌موقع درخواست داده‌اید، معمولاً می‌توانید همین‌جا منتظر بمانید. از IND برچسبی برای پاسپورت بگیرید که این را ثابت کند. برای سفر خارج باید بیشتر دقت کنید.',
    },
    steps: {
      en: [
        'Keep the letter that says the IND received your application.',
        'Has your card expired, or does it expire within 4 weeks? Make an appointment for a residence endorsement sticker (verblijfsaantekening). It is free.',
        'Work: show the sticker to your employer, and check on the IND page of your own permit whether you may go on working.',
        'Travel: without a valid card you may need a return visa (terugkeervisum) to come back. It is not for a holiday in another Schengen country.',
        'Does it take longer than the date in the letter? Call the IND.',
      ],
      fa: [
        'نامه‌ای را که می‌گوید IND درخواست شما را گرفته نگه دارید.',
        'کارت شما تمام شده یا تا ۴ هفتهٔ دیگر تمام می‌شود؟ برای برچسب اقامت در پاسپورت (verblijfsaantekening) وقت بگیرید. رایگان است.',
        'کار: برچسب را به کارفرما نشان دهید و در صفحهٔ IND برای نوع اقامت خودتان ببینید اجازهٔ ادامهٔ کار دارید یا نه.',
        'سفر: بدون کارت معتبر شاید برای برگشتن ویزای بازگشت (terugkeervisum) لازم باشد. این ویزا برای تعطیلات در کشور دیگر شنگن نیست.',
        'از تاریخی که در نامه نوشته‌اند گذشته؟ به IND زنگ بزنید.',
      ],
    },
    link: {
      url: 'https://ind.nl/en/appointment-for-residence-endorsement-sticker',
      title: { en: 'The sticker that proves you may wait', fa: 'برچسب اجازهٔ ماندن تا تصمیم (به انگلیسی)' },
    },
    more: {
      url: 'https://ind.nl/en/make-an-appointment-for-a-return-visa',
      title: { en: 'Return visa', fa: 'ویزای بازگشت (به انگلیسی)' },
    },
    see: { href: '/articles/problems-with-your-permit', title: { en: 'Something goes wrong with my permit', fa: 'برای اقامتم مشکلی پیش آمده' } },
    also: 'waiting delay expired card sticker residence endorsement return visa still waiting ind terugkeervisum منتظر تأخیر برچسب اقامت ویزای بازگشت',
  },
  {
    id: 'permit-separated',
    group: 'papers',
    question: { en: 'What happens to my permit if we separate?', fa: 'اگر از همسرم جدا شوم، اقامتم چه می‌شود؟' },
    answer: {
      en: 'If your permit is for living with your partner, it can end. Sometimes there is another way to stay, so get free legal advice first.',
      fa: 'اگر اقامت شما برای زندگی با همسر است، ممکن است تمام شود. گاهی راه دیگری برای ماندن هست، پس اول مشاورهٔ حقوقی رایگان بگیرید.',
    },
    steps: {
      en: [
        'Call the Legal Desk (Juridisch Loket) before you report it. You do have to tell the IND within 4 weeks that you no longer live together.',
        'Had this permit for 5 years or longer? You can ask for your own permit. Usually you must have passed the civic integration exam.',
        'Shorter? See whether another permit fits, for example for work, study or your Dutch child.',
        'Is there violence at home? Then there are special rules for staying. In danger now? Call 112.',
        'Is your ex-partner from an EU country, or is one of you Turkish? Then other rules apply. They are on the page below.',
      ],
      fa: [
        'قبل از خبر دادن، به Juridisch Loket زنگ بزنید. ولی باید تا ۴ هفته به IND بگویید که دیگر با هم زندگی نمی‌کنید.',
        '۵ سال یا بیشتر این اقامت را داشته‌اید؟ می‌توانید اقامت مستقل بخواهید. معمولاً باید امتحان ادغام (inburgering) را قبول شده باشید.',
        'کمتر بوده؟ ببینید اقامت دیگری به شما می‌خورد یا نه، مثلاً برای کار، تحصیل یا فرزند هلندی‌تان.',
        'در خانه خشونت هست؟ برای ماندن قانون‌های ویژه‌ای وجود دارد. الان در خطر هستید؟ به ۱۱۲ زنگ بزنید.',
        'همسر سابقتان از کشوری در اتحادیهٔ اروپاست یا یکی از شما تابعیت ترکیه دارد؟ قانون دیگری دارید که در صفحهٔ زیر آمده است.',
      ],
    },
    link: {
      url: 'https://www.juridischloket.nl/en/family-and-relationships/foreign-partner-or-family/what-consequences-does-a-divorce-have-for-my-residence-permit/',
      title: { en: 'Legal Desk: divorce and your permit', fa: 'Juridisch Loket دربارهٔ طلاق و اقامت (به انگلیسی)' },
    },
    more: {
      url: 'https://ind.nl/en/replace-extend-renew-and-change/change/residence-permit-humanitarian-non-temporary',
      title: { en: 'IND: your own permit', fa: 'صفحهٔ IND برای اقامت مستقل (به انگلیسی)' },
    },
    see: { href: '/permits', title: { en: 'Which other permit could fit me?', fa: 'کدام اقامت دیگر به من می‌خورد؟' } },
    also: 'divorce divorced break up breakup relationship ended partner husband wife violence scheiding echtscheiding طلاق جدایی جدا شدن همسر خشونت',
  },
  {
    id: 'lost-permit',
    group: 'papers',
    question: { en: 'I lost my residence card. What do I do?', fa: 'کارت اقامتم گم شده. چه کار کنم؟' },
    answer: {
      en: 'Report it to the police first. Then ask the IND for a new card, with a copy of the police report.',
      fa: 'اول به پلیس گزارش بدهید. بعد با نسخه‌ای از گزارش، از IND کارت تازه بخواهید.',
    },
    steps: {
      en: [
        'The IND decides within 8 weeks.',
        'Found it again after you reported it? It is no longer valid. Hand it in to the IND.',
        'Is your passport gone too? Contact the embassy of the country that issued it.',
      ],
      fa: [
        'IND تا ۸ هفته تصمیم می‌گیرد.',
        'بعد از گزارش پیدایش کردید؟ دیگر معتبر نیست. آن را به IND تحویل بدهید.',
        'پاسپورت هم گم شده؟ با سفارت کشوری که آن را صادر کرده تماس بگیرید.',
      ],
    },
    link: {
      url: 'https://ind.nl/en/replace-extend-renew-and-change/residence-permit-lost-or-stolen',
      title: { en: 'Permit lost or stolen', fa: 'کارت گم یا دزدیده شده (به انگلیسی)' },
    },
    see: { href: '/urgent-help#lost-passport', title: { en: 'Lost passport', fa: 'گم شدن پاسپورت' } },
    also: 'lost stolen theft passport id card verloren gestolen گم دزدی دزدیده پاسپورت گذرنامه',
  },
  {
    id: 'legalise',
    group: 'papers',
    task: 'documents',
    question: { en: 'How do I legalise and translate my documents?', fa: 'چطور مدارکم را تأیید و ترجمه کنم؟' },
    answer: {
      en: 'A foreign document is legalised in the country that issued it. Do it before you travel if you can.',
      fa: 'مدرک خارجی در همان کشوری که صادر شده تأیید می‌شود. اگر می‌شود، قبل از سفر انجامش دهید.',
    },
    steps: {
      en: [
        'Choose your country on the government page to see how it goes for your document.',
        'Not in Dutch, English, French or German? It also needs a translation by a sworn translator. Check on that page where to have it done, and whether it comes before or after the legalisation.',
        'Document from Iran in Persian? Have it translated into English in Iran by a sworn translator. Then have the translation legalised by the Iranian Ministry of Justice, the Iranian Ministry of Foreign Affairs and the Dutch embassy in Tehran, in that order.',
        'Within the EU many documents need no legalisation.',
      ],
      fa: [
        'در صفحهٔ دولتی کشور خود را انتخاب کنید تا راهش را برای مدرکتان ببینید.',
        'به هلندی، انگلیسی، فرانسوی یا آلمانی نیست؟ ترجمهٔ مترجم رسمی هم لازم دارد. در همان صفحه ببینید کجا ترجمه شود، و قبل از تأیید یا بعد از آن.',
        'مدرک فارسی از ایران دارید؟ اول در ایران بدهید مترجم رسمی آن را به انگلیسی ترجمه کند. بعد ترجمه را به ترتیب دادگستری ایران، وزارت امور خارجهٔ ایران و سفارت هلند در تهران تأیید می‌کنند.',
        'در اتحادیهٔ اروپا خیلی از مدارک تأیید لازم ندارند.',
      ],
    },
    link: {
      url: 'https://www.netherlandsworldwide.nl/legalisation/foreign-documents',
      title: { en: 'Choose your country', fa: 'کشور خود را انتخاب کنید (به انگلیسی)' },
    },
    more: {
      url: 'https://www.netherlandsworldwide.nl/legalisation/foreign-documents/iran',
      title: { en: 'Documents from Iran', fa: 'مدارک ایران (به انگلیسی)' },
    },
    see: BRING,
    also: 'legalisation legalization apostille sworn translator birth certificate marriage certificate vertaling سند ازدواج شناسنامه مترجم رسمی مهر سفارت',
  },
  {
    id: 'permanent-residence',
    group: 'papers',
    question: { en: 'How do I get permanent residence?', fa: 'چطور اقامت دائم بگیرم؟' },
    answer: {
      en: 'Usually after 5 years in a row with a valid permit. You apply to the IND online.',
      fa: 'معمولاً بعد از ۵ سال پیاپی با اقامت معتبر. اینترنتی از IND درخواست می‌کنید.',
    },
    steps: {
      en: [
        'Check that your permit is not for a “temporary” purpose, such as study.',
        'Pass the civic integration exam, or show that you do not have to. Check the income rule too.',
        'Apply before your permit ends. You can start 3 months before.',
      ],
      fa: [
        'ببینید اقامت شما برای هدف «موقت» نباشد، مثل تحصیل.',
        'امتحان ادغام (inburgering) را قبول شوید یا نشان دهید که معاف هستید. شرط درآمد را هم ببینید.',
        'قبل از پایان اقامت درخواست بدهید. از ۳ ماه قبل می‌توانید شروع کنید.',
      ],
    },
    link: {
      url: 'https://ind.nl/en/replace-extend-renew-and-change/permanent-residency/permanent-residence-permit',
      title: { en: 'Permanent residence permit', fa: 'اقامت دائم (به انگلیسی)' },
    },
    see: { href: '/stay', title: { en: 'The whole plan, step by step', fa: 'برنامهٔ کامل، قدم به قدم' } },
    also: 'permanent resident indefinite long-term eu verblijfsvergunning onbepaalde tijd اقامت دایم همیشگی',
  },
  {
    id: 'become-dutch',
    group: 'papers',
    question: { en: 'How do I become a Dutch citizen?', fa: 'چطور شهروند هلند شوم؟' },
    answer: {
      en: 'Usually after 5 years in a row with a valid permit. You apply at your gemeente, and the IND decides.',
      fa: 'معمولاً بعد از ۵ سال پیاپی با اقامت معتبر. در شهرداری درخواست می‌دهید و IND تصمیم می‌گیرد.',
    },
    steps: {
      en: [
        'Extend your permit on time every time. The 5 years must be without a gap.',
        'Pass the civic integration exam, or show that you do not have to.',
        'Check whether you must give up your current nationality. There are exceptions.',
        'Collect your passport, birth certificate and permit, and make an appointment at the gemeente.',
      ],
      fa: [
        'هر بار اقامت را به‌موقع تمدید کنید. این ۵ سال باید بدون فاصله باشد.',
        'امتحان ادغام (inburgering) را قبول شوید یا نشان دهید که معاف هستید.',
        'ببینید باید از تابعیت فعلی بگذرید یا نه. استثنا هم دارد.',
        'پاسپورت، سند تولد و کارت اقامت را آماده کنید و از شهرداری وقت بگیرید.',
      ],
    },
    link: {
      url: 'https://ind.nl/en/dutch-citizenship/becoming-a-dutch-national-through-naturalisation',
      title: { en: 'Naturalisation', fa: 'گرفتن تابعیت (به انگلیسی)' },
    },
    see: { href: '/stay', title: { en: 'The whole plan, step by step', fa: 'برنامهٔ کامل، قدم به قدم' } },
    also: 'citizenship nationality passport naturalisation naturalization naturalisatie permanent تابعیت شهروندی پاسپورت هلندی',
  },
  {
    id: 'leave-nl',
    group: 'papers',
    question: { en: 'I am leaving the Netherlands. What do I arrange?', fa: 'از هلند می‌روم. چه کارهایی بکنم؟' },
    answer: {
      en: 'Gone for longer than 8 months within a year? Deregister at your gemeente, from 5 days before you leave.',
      fa: 'در یک سال بیشتر از ۸ ماه نیستید؟ از ۵ روز قبل از رفتن، در شهرداری نام خود را خارج کنید.',
    },
    steps: {
      en: [
        'Do it at the latest on the day you leave. Ask for proof of deregistration.',
        'Give your new address abroad if you know it. Your BSN stays valid.',
        'Ask what changes for your benefits, health insurance and pension.',
        'End your rental contract, energy and phone in time.',
      ],
      fa: [
        'حداکثر تا روز رفتن انجامش دهید و گواهی خروج بخواهید.',
        'اگر آدرس تازه در خارج را می‌دانید، بدهید. BSN شما معتبر می‌ماند.',
        'بپرسید برای کمک‌هزینه، بیمهٔ درمانی و بازنشستگی چه چیزی عوض می‌شود.',
        'قرارداد خانه، انرژی و تلفن را به‌موقع تمام کنید.',
      ],
    },
    link: {
      url: 'https://www.netherlandsworldwide.nl/personal-records-database-brp/how-deregister-brp',
      title: { en: 'Deregistering when you go abroad', fa: 'خروج از ثبت شهرداری (به انگلیسی)' },
    },
    also: 'deregister emigrate go back move abroad uitschrijven emigreren برگشت خروج ترک هلند لغو ثبت',
  },
]

/** One question as `Entry` and the searches read it. `also` keeps the English findable on a Persian page. */
export function howToEntry(item, language = 'en') {
  const own = (text) => text[language] ?? text.en
  return {
    id: item.id,
    language: language === 'fa' ? 'fa' : 'en',
    title: own(item.question),
    text: own(item.answer),
    also: [item.also, item.question.en, ...own(item.steps)].join(' '),
    parts: [{ label: getTranslation(language, 'whatToDo'), body: own(item.steps), ordered: true }],
    links: [item.link, item.more].filter(Boolean).map(({ url, title }) => ({ href: url, title: own(title) })),
    see: item.see ? { href: item.see.href, title: own(item.see.title) } : null,
    dutch: dutchForQuestion(item.id, language),
    task: item.task,
    own: howToPath(item.id),
  }
}

export const howToPath = (id) => `/how/${id}`
export const findQuestion = (id) => HOWTO.find((item) => item.id === id)

export const howToGroupsIn = (language) =>
  HOWTO_GROUPS.map((group) => ({
    id: group.id,
    title: group.title[language] ?? group.title.en,
    items: HOWTO.filter((item) => item.group === group.id).map((item) => howToEntry(item, language)),
  }))
