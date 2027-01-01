/**
 * Free help from people: who they are, for whom, and what it costs according to their own page.
 * Addresses and opening hours stay on the official pages, because they change often.
 * `dutch` marks a page that is in Dutch only, `phone` a number that page gives.
 */

/** The day every page below was last read. Update it only after reading them all again. */
export const HELP_CHECKED = '2026-12-29'

const FREE = { en: 'Free', fa: 'رایگان' }

export const HELP_NEEDS = [
  { id: 'letters', name: { en: 'Letters and forms', fa: 'نامه و فرم' } },
  { id: 'legal', name: { en: 'Legal advice', fa: 'مشاورهٔ حقوقی' } },
  { id: 'refugees', name: { en: 'Asylum and refugees', fa: 'پناهندگی' } },
  { id: 'dutch', name: { en: 'Learning Dutch', fa: 'یادگیری هلندی' } },
  { id: 'work', name: { en: 'Work', fa: 'کار' } },
  { id: 'renting', name: { en: 'Renting', fa: 'اجارهٔ خانه' } },
  { id: 'money', name: { en: 'Money and food', fa: 'پول و غذا' } },
  { id: 'safety', name: { en: 'Violence and discrimination', fa: 'خشونت و تبعیض' } },
  { id: 'care', name: { en: 'Care without insurance', fa: 'درمان بدون بیمه' } },
  { id: 'newcomers', name: { en: 'Questions in English', fa: 'سؤال به انگلیسی' } },
]

/** Help in the whole country. The first need is the section it is listed under. */
export const NATIONAL_HELP = [
  {
    id: 'library-desk',
    needs: ['letters', 'money'],
    name: { en: 'Digital government help desk', fa: 'میز کمک دیجیتال کتابخانه' },
    dutchName: 'Informatiepunt Digitale Overheid',
    what: {
      en: 'A desk in the public library. They help with DigiD, taxes, allowances and other things you must arrange online with the government.',
      fa: 'میزی در کتابخانهٔ عمومی. برای DigiD، مالیات، کمک‌هزینه‌ها و کارهای اینترنتی دیگر با دولت کمک می‌کنند.',
    },
    who: { en: 'Everyone. You do not need to be a library member.', fa: 'همه. لازم نیست عضو کتابخانه باشید.' },
    cost: FREE,
    link: { url: 'https://informatiepuntdigitaleoverheid.nl/?lang=en', text: { en: 'Find a desk near you', fa: 'نزدیک‌ترین میز را پیدا کنید' } },
  },
  {
    id: 'legal-desk',
    needs: ['legal', 'work', 'renting', 'money'],
    name: { en: 'Legal help desk', fa: 'دفتر مشاورهٔ حقوقی' },
    dutchName: 'Het Juridisch Loket',
    what: {
      en: 'Personal advice about your rights, for example when you lose your job or have a problem with your home. Call, or walk in during consultation hours. For asylum cases they send you to RefugeeHelp.',
      fa: 'مشاورهٔ شخصی دربارهٔ حق و حقوقتان، مثلاً وقتی از کار اخراج می‌شوید یا برای خانه‌تان مشکلی پیش می‌آید. زنگ بزنید یا در ساعت مراجعه بدون وقت قبلی بروید. برای پروندهٔ پناهندگی، شما را به RefugeeHelp می‌فرستند.',
    },
    who: {
      en: 'Personal advice is for people with a low income and little savings. Not for businesses.',
      fa: 'مشاورهٔ شخصی برای کسانی است که درآمد کم و پس‌انداز کمی دارند. برای کسب‌وکارها نیست.',
    },
    cost: { en: 'Free, also the phone call', fa: 'رایگان، تماس تلفنی هم رایگان است' },
    phone: '0800-8020',
    link: { url: 'https://www.juridischloket.nl/en/how-we-work/', text: { en: 'How they help', fa: 'چطور کمک می‌کنند' } },
    more: { url: 'https://www.juridischloket.nl/contact/', dutch: true, text: { en: 'Offices and hours', fa: 'دفترها و ساعت‌ها' } },
  },
  {
    id: 'refugee-council',
    needs: ['refugees', 'legal'],
    name: { en: 'Dutch Council for Refugees', fa: 'سازمان حمایت از پناهندگان' },
    dutchName: 'VluchtelingenWerk',
    what: {
      en: 'Help during the asylum procedure, with family reunification and with starting life in your town.',
      fa: 'کمک در روند پناهندگی، در پیوستن خانواده و در شروع زندگی در شهرتان.',
    },
    who: { en: 'Asylum seekers, refugees with a permit and people from Ukraine.', fa: 'پناهجویان، پناهندگان دارای اقامت و مردم اوکراین.' },
    cost: FREE,
    link: {
      url: 'https://www.vluchtelingenwerk.nl/over-ons/locaties',
      dutch: true,
      text: { en: 'Find an office by town or postcode', fa: 'دفتر نزدیک را با نام شهر یا کد پستی پیدا کنید' },
    },
  },
  {
    id: 'refugeehelp',
    needs: ['refugees'],
    name: { en: 'RefugeeHelp', fa: 'سایت کمک به پناهندگان' },
    dutchName: 'RefugeeHelp',
    what: {
      en: 'Clear information for each situation: asking for asylum, having a permit, a rejection, or coming from Ukraine. In many languages, Persian too for the asylum procedure.',
      fa: 'اطلاعات روشن برای هر وضعیت: درخواست پناهندگی، داشتن اقامت، جواب منفی یا آمدن از اوکراین. به زبان‌های مختلف؛ دربارهٔ روند پناهندگی به فارسی هم هست.',
    },
    who: { en: 'Asylum seekers and refugees.', fa: 'پناهجویان و پناهندگان.' },
    cost: FREE,
    link: { url: 'https://www.refugeehelp.nl/en/', text: { en: 'Choose your situation', fa: 'وضعیت خودتان را انتخاب کنید' } },
  },
  {
    id: 'language-point',
    needs: ['dutch'],
    name: { en: 'Language and learning desk', fa: 'مرکز یادگیری زبان محله' },
    dutchName: 'Taalhuis',
    what: {
      en: 'Learn to read, write and speak better, or to use a computer. Leave your question on the site or call, and someone from a place near you contacts you.',
      fa: 'خواندن، نوشتن و حرف زدن بهتر، یا کار با کامپیوتر. در سایت پیام بگذارید یا زنگ بزنید تا کسی از مرکزی نزدیک شما تماس بگیرد.',
    },
    who: { en: 'Adults who want to learn or practise.', fa: 'بزرگسالانی که می‌خواهند یاد بگیرند یا تمرین کنند.' },
    cost: { en: 'The phone call is free. Lessons are often free, so ask first.', fa: 'تماس رایگان است. کلاس‌ها اغلب رایگان‌اند؛ اول بپرسید.' },
    phone: '0800-023 44 44',
    link: { url: 'https://www.ikwilleren.nl/', dutch: true, text: { en: 'Find lessons near you', fa: 'کلاس نزدیک خودتان را پیدا کنید' } },
  },
  {
    id: 'language-coach',
    needs: ['dutch'],
    name: { en: 'Practise with a volunteer', fa: 'تمرین حرف زدن با داوطلب' },
    dutchName: 'Het Begint met Taal',
    what: {
      en: 'Speak Dutch with a volunteer language coach, near you or online. This is practice, not a course.',
      fa: 'با یک مربی داوطلب، نزدیک خانه یا آنلاین، هلندی حرف بزنید. این تمرین است، نه کلاس.',
    },
    who: { en: 'Newcomers who want to speak more Dutch.', fa: 'تازه‌واردانی که می‌خواهند بیشتر هلندی حرف بزنند.' },
    cost: { en: 'The coaches are volunteers. The page names no price, so ask first.', fa: 'مربی‌ها داوطلب‌اند. در صفحه از هزینه حرفی نیست؛ اول بپرسید.' },
    link: { url: 'https://www.hetbegintmettaal.nl/nieuwkomers/', dutch: true, text: { en: 'Find a language coach', fa: 'مربی زبان پیدا کنید' } },
  },
  {
    id: 'work-in-nl',
    needs: ['work', 'letters'],
    name: { en: 'Work in NL information points', fa: 'مراکز اطلاعات کار در هلند' },
    dutchName: 'Work in NL',
    what: {
      en: 'Explain your contract, wages, housing, healthcare and taxes, in your own language when possible.',
      fa: 'قرارداد، دستمزد، خانه، درمان و مالیات را توضیح می‌دهند؛ اگر ممکن باشد به زبان خودتان.',
    },
    who: { en: 'People who came here to work, mostly from other EU countries.', fa: 'کسانی که برای کار آمده‌اند، بیشتر از کشورهای اتحادیهٔ اروپا.' },
    cost: FREE,
    link: { url: 'https://www.workinnl.nl/en/information-points', text: { en: 'Find an information point', fa: 'نزدیک‌ترین مرکز را پیدا کنید' } },
  },
  {
    id: 'fairwork',
    needs: ['work', 'legal'],
    name: { en: 'FairWork', fa: 'کمک در برابر سوءاستفادهٔ کارفرما' },
    dutchName: 'FairWork',
    what: {
      en: 'For when an employer does not pay you, threatens you or makes you work under bad conditions. They speak many languages. Visit only with an appointment.',
      fa: 'برای وقتی که کارفرما پولتان را نمی‌دهد، تهدیدتان می‌کند یا شرایط کار بد است. به زبان‌های زیادی حرف می‌زنند. مراجعهٔ حضوری فقط با وقت قبلی است.',
    },
    who: { en: 'Migrant workers, also without a residence permit.', fa: 'کارگران مهاجر، حتی بدون اجازهٔ اقامت.' },
    cost: FREE,
    link: { url: 'https://www.fairwork.nu/en/contact/', text: { en: 'Contact FairWork', fa: 'تماس با FairWork' } },
  },
  {
    id: 'tenant-reports',
    needs: ['renting', 'legal'],
    name: { en: 'Report a bad landlord', fa: 'گزارش صاحب‌خانهٔ متخلف' },
    dutchName: 'Meldpunt goed verhuurderschap',
    what: {
      en: 'Every municipality has a place to report a landlord or agency: a rent that is too high, wrong service costs or deposit, no written contract, threats or discrimination. You can do it anonymously.',
      fa: 'هر شهرداری جایی برای گزارش صاحب‌خانه یا بنگاه دارد: اجارهٔ بیش از حد، گرفتن نادرست ودیعه یا هزینهٔ خدمات، نبود قرارداد کتبی، تهدید یا تبعیض. می‌توانید بدون نام گزارش بدهید.',
    },
    who: { en: 'Tenants and people looking for a home.', fa: 'مستأجرها و کسانی که دنبال خانه‌اند.' },
    cost: { en: 'A municipal service. The page names no price.', fa: 'خدمت شهرداری است. در صفحه از هزینه حرفی نیست.' },
    link: {
      url: 'https://www.volkshuisvestingnederland.nl/onderwerpen/huren-en-wonen/wet-goed-verhuurderschap/gemeentelijk-meldpunt-goed-verhuurderschap',
      dutch: true,
      text: { en: 'What you can report', fa: 'چه چیزهایی را می‌شود گزارش داد' },
    },
    more: {
      url: 'https://vng.nl/sites/default/files/2023-12/wgv-meldpunten-en-verordeningen.pdf',
      dutch: true,
      text: { en: 'List by municipality (PDF, 2023)', fa: 'فهرست شهرداری‌ها (PDF، سال ۲۰۲۳)' },
    },
  },
  {
    id: 'geldfit',
    needs: ['money'],
    name: { en: 'Help with money and debts', fa: 'کمک برای پول و بدهی' },
    dutchName: 'Geldfit',
    what: {
      en: 'For bills you cannot pay, or before it gets that far. They point you to the right help near you.',
      fa: 'برای وقتی که نمی‌توانید قبض‌ها را بدهید، یا قبل از رسیدن به آنجا. شما را به کمک مناسب نزدیک خودتان می‌رسانند.',
    },
    who: { en: 'Everyone. You can stay anonymous.', fa: 'همه. می‌توانید نامتان را نگویید.' },
    cost: { en: 'Free, also the phone call', fa: 'رایگان، تماس تلفنی هم رایگان است' },
    phone: '0800-8115',
    link: { url: 'https://geldfit.nl/english/', text: { en: 'Geldfit in English', fa: 'صفحهٔ انگلیسی Geldfit' } },
  },
  {
    id: 'food-bank',
    needs: ['money'],
    name: { en: 'Food bank', fa: 'بانک غذا' },
    dutchName: 'Voedselbank',
    what: {
      en: 'Groceries when there is too little money left for food after your fixed costs. Your details are not shared with the government.',
      fa: 'مواد غذایی برای وقتی که بعد از هزینه‌های ثابت، پول کمی برای غذا می‌ماند. اطلاعات شما به دولت داده نمی‌شود.',
    },
    who: { en: 'People with little money left each month. They look at income and fixed costs.', fa: 'کسانی که هر ماه پول کمی برایشان می‌ماند. درآمد و هزینه‌های ثابت را بررسی می‌کنند.' },
    cost: FREE,
    link: { url: 'https://voedselbankennederland.nl/ik-zoek-hulp/', dutch: true, text: { en: 'Find a food bank and sign up', fa: 'بانک غذا را پیدا کنید و ثبت‌نام کنید' } },
  },
  {
    id: 'safe-home',
    needs: ['safety'],
    name: { en: 'Violence at home', fa: 'خشونت در خانه' },
    dutchName: 'Veilig Thuis',
    also: 'domestic violence abuse hit hits hitting beat beats threatens threatened afraid unsafe husband wife partner parents huiselijk geweld کتک می‌زند میزنه کتکم خشونت خانگی تهدید می‌ترسم شوهرم همسرم آزار',
    what: {
      en: 'Advice and help with violence at home or child abuse, day and night. You can also call about someone else. If you speak little Dutch, have someone with you who can help. In danger right now? Call 112.',
      fa: 'مشاوره و کمک دربارهٔ خشونت در خانه یا کودک‌آزاری، شبانه‌روز. برای فرد دیگری هم می‌توانید زنگ بزنید. اگر هلندی کم می‌دانید، کسی کنارتان باشد که کمک کند. اگر همین حالا در خطرید، با 112 تماس بگیرید.',
    },
    who: { en: 'Everyone. You can stay anonymous.', fa: 'همه. می‌توانید نامتان را نگویید.' },
    cost: { en: 'Free, also the phone call', fa: 'رایگان، تماس تلفنی هم رایگان است' },
    phone: '0800-2000',
    link: { url: 'https://veiligthuis.nl/en/', dutch: true, text: { en: 'Chat or read more', fa: 'چت یا اطلاعات بیشتر' } },
    more: {
      url: 'https://ind.nl/en/residence-permits/other-residence-permits/residence-permit-honour-based-or-domestic-violence',
      text: { en: 'Your own permit after violence (IND)', fa: 'اقامت مستقل بعد از خشونت (IND)' },
    },
  },
  {
    id: 'victim-support',
    needs: ['safety', 'legal'],
    name: { en: 'Victim support', fa: 'حمایت از قربانیان' },
    dutchName: 'Slachtofferhulp Nederland',
    what: {
      en: 'Someone to talk to, help with a criminal case and help to get compensation.',
      fa: 'کسی برای حرف زدن، کمک در پروندهٔ کیفری و کمک برای گرفتن خسارت.',
    },
    who: { en: 'Victims of a crime, a traffic accident or a disaster, and surviving relatives.', fa: 'قربانیان جرم، تصادف یا حادثهٔ بزرگ و بازماندگان.' },
    cost: FREE,
    phone: '088-746 00 00',
    link: { url: 'https://www.slachtofferhulp.nl/english/', text: { en: 'Victim support in English', fa: 'صفحهٔ انگلیسی حمایت از قربانیان' } },
  },
  {
    id: 'discrimination',
    needs: ['safety', 'work', 'renting'],
    name: { en: 'Report discrimination', fa: 'گزارش تبعیض' },
    dutchName: 'Discriminatie.nl',
    what: {
      en: 'Report discrimination, for example at work, at school or around your home, and get advice. There are regional offices.',
      fa: 'تبعیض را، مثلاً در کار، مدرسه یا محل زندگی، گزارش کنید و مشاوره بگیرید. دفترهای منطقه‌ای دارند.',
    },
    who: {
      en: 'Everyone. You can report without your name, but then they cannot follow it up.',
      fa: 'همه. بدون نام هم می‌توانید گزارش بدهید، اما آن‌وقت نمی‌توانند پیگیری کنند.',
    },
    cost: FREE,
    link: { url: 'https://www.discriminatie.nl/', dutch: true, text: { en: 'Report or ask advice', fa: 'گزارش یا مشاوره' } },
  },
  {
    id: 'doctors-of-the-world',
    needs: ['care'],
    name: { en: 'Doctors of the World', fa: 'پزشکان جهان' },
    dutchName: 'Dokters van de Wereld',
    what: {
      en: 'Confidential consultations, and help to find a doctor when you have no insurance or no residence permit.',
      fa: 'ویزیت محرمانه، و کمک برای پیدا کردن پزشک وقتی بیمه یا اجازهٔ اقامت ندارید.',
    },
    who: { en: 'Migrants who do not get the care they need, also without a residence permit.', fa: 'مهاجرانی که درمان لازم را نمی‌گیرند، حتی بدون اجازهٔ اقامت.' },
    cost: FREE,
    phone: '085-1094800',
    link: { url: 'https://doktersvandewereld.org/hulp-nodig/', dutch: true, text: { en: 'How to get help', fa: 'چطور کمک بگیرید' } },
    more: {
      url: 'https://doktersvandewereld.org/faq/hulp-nodig/spreekuren-zorgbus/',
      dutch: true,
      text: { en: 'Care bus in Amsterdam and The Hague', fa: 'اتوبوس درمان در آمستردام و لاهه' },
    },
  },
  {
    id: 'access',
    needs: ['newcomers'],
    name: { en: 'ACCESS help desk', fa: 'میز کمک ACCESS' },
    dutchName: 'ACCESS',
    what: {
      en: 'Volunteers who moved here themselves answer questions about living in the Netherlands, in English.',
      fa: 'داوطلبان به انگلیسی به سؤال‌های شما دربارهٔ زندگی در هلند جواب می‌دهند.',
    },
    who: { en: 'Internationals in the Netherlands.', fa: 'خارجی‌های ساکن هلند.' },
    cost: FREE,
    phone: '085 4000 338',
    link: { url: 'https://access-nl.org/', text: { en: 'Ask ACCESS', fa: 'از ACCESS بپرسید' } },
  },
]

/** The municipal or neighbourhood desk to start with, in the ten largest cities. */
export const HELP_CITIES = [
  {
    id: 'amsterdam',
    name: { en: 'Amsterdam', fa: 'آمستردام' },
    places: [
      {
        id: 'buurtteam-amsterdam',
        dutchName: 'Buurtteam Amsterdam',
        what: { en: 'Money, housing, work, health and safety. Find your team by postcode.', fa: 'پول، خانه، کار، سلامت و امنیت. تیم خودتان را با کد پستی پیدا کنید.' },
        who: { en: 'Everyone who lives in Amsterdam.', fa: 'همهٔ ساکنان آمستردام.' },
        cost: FREE,
        link: { url: 'https://www.buurtteamamsterdam.nl/en/', text: { en: 'Find your team', fa: 'تیم خودتان را پیدا کنید' } },
      },
      {
        id: 'woon',
        dutchName: '!WOON',
        what: { en: 'Advice for tenants. They can also calculate the highest rent allowed for your home.', fa: 'مشاوره برای مستأجرها. می‌توانند بالاترین اجارهٔ مجاز خانه‌تان را هم حساب کنند.' },
        who: { en: 'Tenants and people who live in their own home, in Amsterdam.', fa: 'مستأجرها و کسانی که در خانهٔ خودشان زندگی می‌کنند، در آمستردام.' },
        cost: FREE,
        phone: '020 5230 130',
        link: { url: 'https://www.wooninfo.nl/english/', text: { en: '!WOON in English', fa: 'صفحهٔ انگلیسی \u2066!WOON\u2069' } },
      },
    ],
  },
  {
    id: 'rotterdam',
    name: { en: 'Rotterdam', fa: 'روتردام' },
    places: [
      {
        id: 'vraagwijzer',
        dutchName: 'Vraagwijzer',
        what: { en: 'Desks of the municipality for money, legal questions, care and problems at home. You can walk in.', fa: 'میزهای شهرداری برای پول، سؤال حقوقی، درمان و مراقبت و مشکلات خانه. بدون وقت قبلی می‌توانید بروید.' },
        who: { en: 'Everyone who lives in Rotterdam.', fa: 'همهٔ ساکنان روتردام.' },
        cost: FREE,
        phone: '14 010',
        link: { url: 'https://www.rotterdam.nl/vraagwijzer', dutch: true, text: { en: 'Locations and hours', fa: 'مکان‌ها و ساعت‌ها' } },
      },
    ],
  },
  {
    id: 'the-hague',
    name: { en: 'The Hague', fa: 'لاهه' },
    places: [
      {
        id: 'servicepunt-xl',
        dutchName: 'Servicepunt XL',
        what: { en: 'Help with money, paperwork, housing, health and raising children. No appointment needed.', fa: 'کمک برای پول، کارهای اداری، خانه، سلامت و تربیت فرزند. وقت قبلی لازم نیست.' },
        who: { en: 'Everyone who lives in The Hague.', fa: 'همهٔ ساکنان لاهه.' },
        cost: FREE,
        phone: '088-298 65 20',
        link: { url: 'https://www.servicepuntxl.nl/locaties/', dutch: true, text: { en: 'Locations and hours', fa: 'مکان‌ها و ساعت‌ها' } },
      },
      {
        id: 'the-hague-international-centre',
        dutchName: 'The Hague International Centre',
        what: { en: 'Advice about living, working and studying in the region, in English.', fa: 'مشاوره دربارهٔ زندگی، کار و تحصیل در منطقه، به انگلیسی.' },
        who: { en: 'International newcomers.', fa: 'تازه‌واردان خارجی.' },
        cost: FREE,
        link: { url: 'https://www.thehagueinternationalcentre.nl/about-us', text: { en: 'About the centre', fa: 'دربارهٔ مرکز' } },
      },
    ],
  },
  {
    id: 'utrecht',
    name: { en: 'Utrecht', fa: 'اوترخت' },
    places: [
      {
        id: 'buurtteams-utrecht',
        dutchName: 'Buurtteams Utrecht',
        what: { en: 'Money, work, housing, health and raising children.', fa: 'پول، کار، خانه، سلامت و تربیت فرزند.' },
        who: { en: 'Everyone who lives in Utrecht.', fa: 'همهٔ ساکنان اوترخت.' },
        cost: FREE,
        link: { url: 'https://www.buurtteamsutrecht.nl/contact/', dutch: true, text: { en: 'Find your team', fa: 'تیم خودتان را پیدا کنید' } },
      },
      {
        id: 'utrecht-international-center',
        dutchName: 'Utrecht International Center',
        what: { en: 'An information desk for newcomers, without an appointment.', fa: 'میز اطلاعات برای تازه‌واردان، بدون وقت قبلی.' },
        who: { en: 'International newcomers.', fa: 'تازه‌واردان خارجی.' },
        cost: {
          en: 'The information desk is free. Registering or collecting a permit here costs money; at the municipality or the IND itself it does not.',
          fa: 'میز اطلاعات رایگان است. ثبت‌نام یا گرفتن کارت اقامت در اینجا هزینه دارد؛ در خود شهرداری یا IND هزینه ندارد.',
        },
        link: { url: 'https://www.utrechtinternationalcenter.com/en/uic/practical-information', text: { en: 'Practical information', fa: 'اطلاعات مراجعه' } },
      },
    ],
  },
  {
    id: 'eindhoven',
    name: { en: 'Eindhoven', fa: 'آیندهوون' },
    places: [
      {
        id: 'wijeindhoven',
        dutchName: 'WIJeindhoven',
        what: { en: 'Money, housing, health and raising children. There are walk-in hours in each part of the city.', fa: 'پول، خانه، سلامت و تربیت فرزند. در هر محله ساعت مراجعهٔ بدون وقت قبلی هست.' },
        who: { en: 'Everyone who lives in Eindhoven.', fa: 'همهٔ ساکنان آیندهوون.' },
        cost: { en: 'The city says its help with budgeting is free. The desk’s page names no price, so ask first.', fa: 'شهرداری می‌گوید کمک برای مدیریت پول رایگان است. در صفحهٔ خود مرکز از هزینه حرفی نیست؛ اول بپرسید.' },
        phone: '040 238 89 98',
        link: { url: 'https://www.wijeindhoven.nl/over-wijeindhoven/contact', dutch: true, text: { en: 'Locations and hours', fa: 'مکان‌ها و ساعت‌ها' } },
      },
      {
        id: 'holland-expat-center',
        dutchName: 'Holland Expat Center South',
        what: { en: 'Registration, residence documents and questions about living in the region, in English.', fa: 'ثبت‌نام، مدارک اقامت و سؤال دربارهٔ زندگی در منطقه، به انگلیسی.' },
        who: { en: 'Knowledge workers in Noord-Brabant and their families.', fa: 'نیروهای متخصص در استان نورد-برابانت و خانواده‌شان.' },
        cost: FREE,
        link: { url: 'https://www.hollandexpatcenter.com/how-we-help', text: { en: 'How they help', fa: 'چطور کمک می‌کنند' } },
      },
    ],
  },
  {
    id: 'groningen',
    name: { en: 'Groningen', fa: 'خرونینگن' },
    places: [
      {
        id: 'wij-groningen',
        dutchName: 'WIJ Groningen',
        what: { en: 'Money, work, housing, health and raising children. No appointment needed.', fa: 'پول، کار، خانه، سلامت و تربیت فرزند. وقت قبلی لازم نیست.' },
        who: { en: 'Everyone in the municipality of Groningen.', fa: 'همهٔ ساکنان شهرداری خرونینگن.' },
        cost: FREE,
        link: { url: 'https://wij.groningen.nl/contact/', dutch: true, text: { en: 'Find your team', fa: 'تیم خودتان را پیدا کنید' } },
      },
    ],
  },
  {
    id: 'tilburg',
    name: { en: 'Tilburg', fa: 'تیلبورخ' },
    places: [
      {
        id: 'aat-tilburg',
        dutchName: 'Antwoord en Advies Tilburg (Aat)',
        what: { en: 'Help with forms, letters and DigiD. No appointment needed.', fa: 'کمک برای فرم، نامه و DigiD. وقت قبلی لازم نیست.' },
        who: { en: 'Everyone who lives in Tilburg.', fa: 'همهٔ ساکنان تیلبورخ.' },
        cost: FREE,
        link: { url: 'https://www.tilburghelpt.nl/in-de-buurt/detail/antwoord-en-advies-tilburg-aat/', dutch: true, text: { en: 'Locations and hours', fa: 'مکان‌ها و ساعت‌ها' } },
      },
    ],
  },
  {
    id: 'almere',
    name: { en: 'Almere', fa: 'آلمیره' },
    places: [
      {
        id: 'wijkteams-almere',
        dutchName: 'Wijkteams Almere',
        what: { en: 'A consultation hour for forms and letters, and help with money.', fa: 'ساعت مراجعه برای فرم و نامه، و کمک برای پول.' },
        who: { en: 'Everyone who lives in Almere.', fa: 'همهٔ ساکنان آلمیره.' },
        cost: FREE,
        phone: '14 036',
        link: { url: 'https://wijkteams.almere.nl/geld', dutch: true, text: { en: 'Help with forms and money', fa: 'کمک برای فرم و پول' } },
        more: { url: 'https://wijkteams.almere.nl/contact', dutch: true, text: { en: 'Find your team', fa: 'تیم خودتان را پیدا کنید' } },
      },
      {
        id: 'sociaal-raadslieden-almere',
        dutchName: 'Sociaal Raadslieden',
        what: { en: 'Advisers who explain official letters and rules, and help you write a letter or an objection.', fa: 'مشاورانی که نامه‌ها و قوانین اداری را توضیح می‌دهند و برای نوشتن نامه یا اعتراض کمک می‌کنند.' },
        who: { en: 'People with a low income.', fa: 'کسانی که درآمد کم دارند.' },
        cost: FREE,
        link: {
          url: 'https://www.almere.nl/werk-en-inkomen/rondkomen-in-almere/hulp-advies-en-cursussen/hulp-bij-formulieren-aangifte-en-administratie',
          dutch: true,
          text: { en: 'Page of the municipality', fa: 'صفحهٔ شهرداری' },
        },
      },
    ],
  },
  {
    id: 'breda',
    name: { en: 'Breda', fa: 'بردا' },
    places: [
      {
        id: 'zorg-voor-elkaar-breda',
        dutchName: 'Zorg voor elkaar Breda',
        what: { en: 'Consultation hours in community centres for any question. No appointment needed.', fa: 'ساعت مراجعه در مراکز محله برای هر سؤالی. وقت قبلی لازم نیست.' },
        who: { en: 'Everyone who lives in Breda.', fa: 'همهٔ ساکنان بردا.' },
        cost: FREE,
        phone: '076 525 15 15',
        link: { url: 'https://zorgvoorelkaarbreda.nl/spreekuren-in-wijkcentra/', dutch: true, text: { en: 'Locations and hours', fa: 'مکان‌ها و ساعت‌ها' } },
      },
      {
        id: 'sociaal-raadslieden-breda',
        dutchName: 'Sociaal Raadslieden IMW',
        what: { en: 'Advisers for taxes, allowances, benefits and objections to a decision.', fa: 'مشاورانی برای مالیات، کمک‌هزینه‌ها، کمک‌های مالی دولت و اعتراض به یک تصمیم.' },
        who: { en: 'Everyone who lives in Breda.', fa: 'همهٔ ساکنان بردا.' },
        cost: FREE,
        link: { url: 'https://www.imwbreda.nl/sociaal_raadslieden', dutch: true, text: { en: 'About the advisers', fa: 'دربارهٔ مشاوران' } },
      },
    ],
  },
  {
    id: 'nijmegen',
    name: { en: 'Nijmegen', fa: 'نایمیخن' },
    places: [
      {
        id: 'stip-nijmegen',
        dutchName: 'Stip Nijmegen',
        what: { en: 'Desks in the neighbourhood for letters, forms, housing, money and care.', fa: 'میزهایی در محله برای نامه، فرم، خانه، پول و مراقبت.' },
        who: { en: 'Everyone who lives in Nijmegen.', fa: 'همهٔ ساکنان نایمیخن.' },
        cost: { en: 'Their money adviser is free. The desk’s page names no price, so ask first.', fa: 'مشاور مالی‌شان رایگان است. در صفحهٔ خود میز از هزینه حرفی نیست؛ اول بپرسید.' },
        phone: '024-3502000',
        link: { url: 'https://www.stipnijmegen.nl/projecten/stips/', dutch: true, text: { en: 'Locations and hours', fa: 'مکان‌ها و ساعت‌ها' } },
      },
    ],
  },
]

/** The sections to show for a chosen need. Without one, every service is listed once. */
export function helpByNeed(needId) {
  return HELP_NEEDS.filter((need) => !needId || need.id === needId).map((need) => ({
    ...need,
    items: NATIONAL_HELP.filter((item) => (needId ? item.needs.includes(need.id) : item.needs[0] === need.id)),
  }))
}
