const TENANTS = {
  url: 'https://www.government.nl/themes/building-and-housing/housing/rented-housing/step-by-step-plan-for-tenants',
  title: { en: 'Step-by-step plan for tenants', fa: 'راهنمای مستأجر، قدم به قدم (به انگلیسی)' },
}

export default {
  slug: 'finding-first-home-netherlands',
  checked: '2027-01-01',
  title: { en: 'How do I rent my first home?', fa: 'اولین خانه‌ام را چطور اجاره کنم؟' },
  summary: {
    en: 'Where to look, what to show a landlord, what to check before you pay, and what has to be in the contract.',
    fa: 'کجا بگردید، چه مدارکی نشان بدهید، قبل از پرداخت چه چیزی را بررسی کنید و در قرارداد چه باید باشد.',
  },
  short: {
    en: [
      'Start months before you come. There is a serious shortage of homes, and a temporary place for the first weeks is normal.',
      'Never pay before you or someone you trust has seen the home and you have a contract.',
      'Ask first: “Can I register at this address?” You normally need an address to register and get your BSN. A landlord who says no is a warning sign.',
      'The deposit is at most two months of basic rent. You pay no agency fee if the landlord hired the agency.',
      'Do the free Rent Check in your first weeks. Many homes and all rooms have a maximum rent.',
    ],
    fa: [
      'چند ماه قبل از آمدن شروع کنید. کمبود خانه جدی است و گرفتن یک جای موقت برای هفته‌های اول عادی است.',
      'قبل از این که خودتان یا کسی که به او اعتماد دارید خانه را ببیند و قرارداد داشته باشید، هیچ پولی ندهید.',
      'اول بپرسید: «می‌توانم در این آدرس ثبت‌نام کنم؟» معمولاً برای ثبت‌نام و گرفتن BSN آدرس لازم دارید. صاحب‌خانه‌ای که می‌گوید نه، نشانهٔ خطر است.',
      'ودیعه حداکثر دو ماه اجارهٔ پایه است. اگر صاحب‌خانه بنگاه را گرفته، شما پولی به بنگاه نمی‌دهید.',
      'در هفته‌های اول، بررسی رایگان اجاره (Rent Check) را انجام دهید. خیلی از خانه‌ها و همهٔ اتاق‌ها سقف اجاره دارند.',
    ],
  },
  read: [
    {
      url: { en: 'https://www.refugeehelp.nl/en/status-holder/article/100553', fa: 'https://www.refugeehelp.nl/fa/status-holder/article/100553' },
      title: { en: 'Finding and renting a home, by RefugeeHelp', fa: 'پیدا کردن و اجارهٔ خانه، از RefugeeHelp (به فارسی)' },
    },
    { url: 'https://www.government.nl/themes/building-and-housing/housing/rented-housing/step-by-step-plan-for-tenants', title: { en: 'Step-by-step plan for tenants, by the government', fa: 'راهنمای مستأجر، از دولت (به انگلیسی)' } },
    { url: 'https://www.welcome-to-nl.nl/living-in-the-netherlands/housing', title: { en: 'Housing, by Welcome to NL', fa: 'مسکن، از Welcome to NL (به انگلیسی)' } },
  ],
  also: 'house apartment room rent rental landlord tenant contract deposit borg agency huur huurcontract woning kamer makelaar social housing خانه آپارتمان اتاق اجاره کرایه مستأجر صاحبخانه قرارداد ودیعه رهن بنگاه مسکن',
  sections: [
    {
      id: 'kinds',
      title: { en: 'Which kinds of rental are there?', fa: 'چه نوع خانه‌های اجاره‌ای هست؟' },
      text: {
        en: ['The kind of home decides whether there is a maximum rent. A points system decides the kind: points for size, energy label, kitchen, bathroom and more.'],
        fa: ['نوع خانه مشخص می‌کند که سقف اجاره دارد یا نه. نوع خانه را هم یک سیستم امتیاز تعیین می‌کند: امتیاز برای اندازه، برچسب انرژی، آشپزخانه، حمام و چیزهای دیگر.'],
      },
      points: {
        en: [
          'Social housing (sociale huur): fewer points, and a maximum rent. Mostly from housing associations (woningcorporaties), for people with a lower income. The waiting time is often years, so sign up early even if you do not need it yet.',
          'Mid-price housing (middenhuur): more points, and also a maximum rent.',
          'Private sector (vrije sector): 187 points or more. You and the landlord agree the rent. As a newcomer you often start here.',
          'A room with a shared kitchen, toilet or bathroom: always has a maximum rent, whoever the landlord is.',
        ],
        fa: [
          'خانهٔ اجتماعی (sociale huur): امتیاز کمتر و سقف اجاره. بیشتر از انجمن‌های مسکن (woningcorporatie) و برای افراد کم‌درآمد. زمان انتظار اغلب چند سال است، پس زود اسم بنویسید، حتی اگر هنوز لازم ندارید.',
          'خانهٔ میان‌قیمت (middenhuur): امتیاز بیشتر، و باز هم سقف اجاره.',
          'بخش آزاد (vrije sector): ۱۸۷ امتیاز یا بیشتر. اجاره را شما و صاحب‌خانه توافق می‌کنید. تازه‌واردها اغلب از اینجا شروع می‌کنند.',
          'اتاق با آشپزخانه، توالت یا حمام مشترک: همیشه سقف اجاره دارد، صاحب‌خانه هر کسی که باشد.',
        ],
      },
      links: [
        TENANTS,
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huurwoning-zoeken/wanneer-kom-ik-in-aanmerking-voor-een-sociale-huurwoning',
          title: { en: 'Who can get social housing (Dutch)', fa: 'چه کسی خانهٔ اجتماعی می‌گیرد (به هلندی)' },
        },
      ],
    },
    {
      id: 'search',
      title: { en: 'Where and how do I search?', fa: 'کجا و چطور بگردم؟' },
      text: {
        en: ['Use more than one way at the same time. Our page about renting and buying has all the sites, per kind of home.'],
        fa: ['همزمان از چند راه بگردید. همهٔ سایت‌ها، بر اساس نوع خانه، در صفحهٔ اجاره و خرید خانهٔ ما هست.'],
      },
      points: {
        en: [
          'Ask your employer or school first. Some offer a place for the first months, or know a landlord they trust.',
          'Rental sites: turn on alerts and answer the same day, with a short message about who you are. On some sites you pay to answer. Look how to stop the subscription before you start it.',
          'Call letting agents in the town itself. Some homes never reach the big sites.',
          'Social housing: sign up on the site that your gemeente uses, also if you do not need it yet. Waiting time often counts.',
          'People you know: tell colleagues, classmates and sports clubs that you are looking. Many rooms are found like this.',
          'Facebook groups: possible, but nobody checks the adverts. Be extra careful there.',
          'Look outside the big cities too, along a train line.',
        ],
        fa: [
          'اول از کارفرما یا دانشگاه بپرسید. بعضی‌ها برای ماه‌های اول جا می‌دهند یا صاحب‌خانهٔ قابل اعتمادی می‌شناسند.',
          'سایت‌های اجاره: خبررسانی را روشن کنید و همان روز با یک پیام کوتاه دربارهٔ خودتان جواب بدهید. در بعضی سایت‌ها برای جواب دادن پول می‌گیرند. قبل از خرید اشتراک ببینید چطور لغو می‌شود.',
          'به بنگاه‌های خود شهر زنگ بزنید. بعضی خانه‌ها هیچ‌وقت به سایت‌های بزرگ نمی‌رسند.',
          'خانهٔ اجتماعی: در سایتی که شهرداری شما استفاده می‌کند اسم بنویسید، حتی اگر هنوز لازم ندارید. مدت انتظار اغلب حساب می‌شود.',
          'آشناها: به همکارها، هم‌کلاسی‌ها و باشگاه ورزشی بگویید دنبال خانه هستید. خیلی از اتاق‌ها همین‌طور پیدا می‌شود.',
          'گروه‌های فیس‌بوک: می‌شود، ولی هیچ‌کس آگهی‌ها را بررسی نمی‌کند. آنجا خیلی مراقب باشید.',
          'بیرون از شهرهای بزرگ را هم ببینید، در مسیر قطار.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/living-in-nl/housing/default.aspx', title: { en: 'Housing, by Work in NL', fa: 'مسکن، از Work in NL (به انگلیسی)' } },
        { url: 'https://www.studyinnl.org/life-in-nl/finding-a-place-to-live', title: { en: 'Rooms for students', fa: 'اتاق برای دانشجوها (به انگلیسی)' } },
      ],
      see: [{ href: '/housing', title: { en: 'All sites, and the plan step by step', fa: 'همهٔ سایت‌ها، و برنامهٔ قدم به قدم' } }],
    },
    {
      id: 'viewing',
      title: { en: 'The viewing, and the papers they ask for', fa: 'بازدید خانه و مدارکی که می‌خواهند' },
      steps: {
        en: [
          'To ask for a viewing, give only your name, e-mail address and phone number. More is not needed yet.',
          'Go and look. From abroad, ask for a live video tour in which you see the person and the whole home, or send someone you trust.',
          'Ask: can I register here, what is in the rent, how long is the contract, who lives here too, and when do I get the keys?',
          'Look for mould, try the heating and the hot water, and ask for the energy label.',
          'When you are likely to get the home, they may ask for proof of income and a letter from your last landlord. They may look at your ID, but normally not copy it, and they may not ask for your BSN.',
          'Refused because of your origin, religion or skin colour? That is discrimination. You can report it to the gemeente.',
        ],
        fa: [
          'برای گرفتن وقت بازدید فقط نام، ایمیل و شماره تلفن بدهید. هنوز چیز بیشتری لازم نیست.',
          'بروید و ببینید. از خارج، یک بازدید تصویری زنده بخواهید که در آن خود شخص و همهٔ خانه را ببینید، یا کسی را بفرستید که به او اعتماد دارید.',
          'بپرسید: می‌توانم اینجا ثبت‌نام کنم؟ اجاره شامل چه چیزهایی است؟ قرارداد چند وقت است؟ چه کس دیگری اینجا زندگی می‌کند؟ کلید را کی می‌گیرم؟',
          'دنبال کپک بگردید، گرمایش و آب گرم را امتحان کنید و برچسب انرژی را بخواهید.',
          'وقتی احتمال دارد خانه را بگیرید، می‌توانند مدرک درآمد و نامهٔ صاحب‌خانهٔ قبلی بخواهند. می‌توانند کارت شناسایی را ببینند، ولی معمولاً نباید کپی بگیرند، و نباید BSN بخواهند.',
          'به خاطر ملیت، دین یا رنگ پوست رد شدید؟ این تبعیض است. می‌توانید به شهرداری گزارش بدهید.',
        ],
      },
      links: [
        {
          url: 'https://autoriteitpersoonsgegevens.nl/themas/identificatie/paspoort-en-identiteitskaart/identiteitsbewijs-bij-koop-huur-of-verkoop',
          title: { en: 'Who may see your ID (Dutch)', fa: 'چه کسی می‌تواند کارت شناسایی را ببیند (به هلندی)' },
        },
        {
          url: 'https://www.autoriteitpersoonsgegevens.nl/en/themes/finances/income-and-credit-worthiness/requesting-data-about-your-income',
          title: { en: 'Who may ask about your income', fa: 'چه کسی می‌تواند دربارهٔ درآمد بپرسد (به انگلیسی)' },
        },
      ],
      see: [{ href: '/help#tenant-reports', title: { en: 'Report a bad landlord to the gemeente', fa: 'گزارش صاحب‌خانهٔ بد به شهرداری' } }],
    },
    {
      id: 'scams',
      title: { en: 'How do I see that it is a scam?', fa: 'از کجا بفهمم کلاهبرداری است؟' },
      text: {
        en: ['Newcomers are a favourite target, because they are in a hurry and often still abroad. Stop when you see one of these signs.'],
        fa: ['تازه‌واردها هدف محبوب کلاهبردارها هستند، چون عجله دارند و اغلب هنوز در خارج هستند. اگر یکی از این نشانه‌ها را دیدید، ادامه ندهید.'],
      },
      points: {
        en: [
          'The home is much cheaper than others like it in that street.',
          'The “landlord” is abroad and cannot show it, or wants to send the keys after you pay.',
          'You must pay today to be first, or pay to a foreign bank account.',
          'You may not register at the address.',
          'They ask for your BSN or a full copy of your passport before there is a contract.',
          'The photos are also in other adverts. Search the internet with the photo to find out.',
        ],
        fa: [
          'خانه خیلی ارزان‌تر از خانه‌های مشابه همان خیابان است.',
          '«صاحب‌خانه» خارج از کشور است و نمی‌تواند خانه را نشان دهد، یا می‌خواهد بعد از پرداخت کلید را بفرستد.',
          'باید همین امروز پول بدهید تا نفر اول باشید، یا به حساب بانکی خارجی بپردازید.',
          'اجازه ندارید در آن آدرس ثبت‌نام کنید.',
          'قبل از قرارداد BSN یا کپی کامل پاسپورت می‌خواهند.',
          'عکس‌ها در آگهی‌های دیگر هم هست. با خود عکس در اینترنت بگردید تا معلوم شود.',
        ],
      },
      links: [
        {
          url: 'https://www.fraudehelpdesk.nl/campagnes/een-dak-boven-je-hoofd-of-van-je-centen-beroofd/',
          title: { en: 'Fraudehelpdesk about rental fraud (Dutch)', fa: 'Fraudehelpdesk دربارهٔ کلاهبرداری اجاره (به هلندی)' },
        },
        {
          url: 'https://thehagueinternationalcentre.nl/relocating/housing/smart-checks',
          title: { en: 'Checks before you rent', fa: 'بررسی‌های قبل از اجاره (به انگلیسی)' },
        },
      ],
      see: [{ href: '/scams#rental-fraud', title: { en: 'Rental fraud, and what to do if you paid', fa: 'کلاهبرداری اجاره، و اگر پول داده‌اید چه کنید' } }],
    },
    {
      id: 'contract',
      title: { en: 'What must be in the contract?', fa: 'در قرارداد چه باید باشد؟' },
      text: {
        en: [
          'The landlord must give you a written contract, and written information about your rights. Ask for a version you can read. The Dutch text usually counts, so have someone check it before you sign.',
          'New contracts since 1 July 2024 are normally permanent: they have no end date. A temporary contract is only allowed in some cases, for example for students from another municipality.',
        ],
        fa: [
          'صاحب‌خانه باید قرارداد کتبی و اطلاعات کتبی دربارهٔ حقوقتان به شما بدهد. نسخه‌ای بخواهید که بتوانید بخوانید. معمولاً متن هلندی معتبر است، پس قبل از امضا بدهید کسی آن را ببیند.',
          'قراردادهای تازه از ۱ ژوئیهٔ ۲۰۲۴ معمولاً دائمی هستند: تاریخ پایان ندارند. قرارداد موقت فقط در بعضی موارد مجاز است، مثلاً برای دانشجویانی که از شهرداری دیگری می‌آیند.',
        ],
      },
      points: {
        en: [
          'The names of you and the landlord, and the address.',
          'The basic rent (kale huur), and separately the service costs and energy. Service costs may only be what is really spent. You get an overview every year.',
          'The deposit, and what the home looks like on the first day.',
          'The number of points of the home. Since 1 January 2025 the landlord has to give it with a new contract.',
          'How you end the contract. Is the contract temporary? Then the reason has to be in it.',
          'Is the home from your employer? Then the rental contract must be separate from your work contract.',
        ],
        fa: [
          'نام شما و صاحب‌خانه، و آدرس.',
          'اجارهٔ پایه (kale huur)، و جدا از آن هزینهٔ خدمات و انرژی. هزینهٔ خدمات فقط همان مقداری است که واقعاً خرج می‌شود. هر سال یک صورت‌حساب می‌گیرید.',
          'ودیعه، و وضعیت خانه در روز اول.',
          'تعداد امتیازهای خانه. از ۱ ژانویهٔ ۲۰۲۵ صاحب‌خانه باید آن را همراه قرارداد تازه بدهد.',
          'قرارداد چطور تمام می‌شود. قرارداد موقت است؟ پس دلیل آن باید نوشته شده باشد.',
          'خانه از طرف کارفرماست؟ پس قرارداد اجاره باید از قرارداد کار جدا باشد.',
        ],
      },
      links: [
        TENANTS,
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huurwoning-zoeken/wanneer-kan-ik-tijdelijk-huren',
          title: { en: 'When a temporary contract is allowed (Dutch)', fa: 'قرارداد موقت کی مجاز است (به هلندی)' },
        },
      ],
      see: [
        { href: '/articles/renting-rights-and-contracts', title: { en: 'All kinds of contracts, and your rights', fa: 'همهٔ انواع قرارداد، و حقوق شما' } },
        { href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } },
      ],
    },
    {
      id: 'pay',
      title: { en: 'What do I pay at the start?', fa: 'اول کار چه چیزی می‌پردازم؟' },
      text: {
        en: [
          'Normally the first month of rent and a deposit (borg). The deposit may be at most two months of basic rent.',
          'Did the landlord hire the agency? Then the landlord pays it. This also goes for names such as “contract costs” or “administration costs”. Paid them anyway? Ask for the money back in writing.',
          'Pay by bank transfer, so that you have proof. On the day you get the keys, take photos of every room and of the meters.',
        ],
        fa: [
          'معمولاً اجارهٔ ماه اول و ودیعه (borg). ودیعه حداکثر دو ماه اجارهٔ پایه است.',
          'صاحب‌خانه بنگاه را گرفته است؟ پس هزینه‌اش با اوست. اسم‌هایی مثل «هزینهٔ قرارداد» یا «هزینهٔ اداری» هم همین است. با این حال پرداخته‌اید؟ کتبی بخواهید پول را پس بدهند.',
          'با انتقال بانکی بپردازید تا مدرک داشته باشید. روزی که کلید را می‌گیرید از همهٔ اتاق‌ها و کنتورها عکس بگیرید.',
        ],
      },
      links: [TENANTS],
      see: [{ href: '/tips#key-day', title: { en: 'The day you get the keys', fa: 'روزی که کلید می‌گیرید' } }],
    },
    {
      id: 'register',
      title: { en: 'Registering at the address, and the housing permit', fa: 'ثبت‌نام در آدرس و مجوز سکونت' },
      points: {
        en: [
          'You have to register at the gemeente where you really live, if you stay longer than 4 months. It is free.',
          'The gemeente looks at where you live, not at what the landlord thinks of it. So you may register, also if the landlord does not want it. The gemeente can ask for your contract.',
          'Does the gemeente say no? Ask for the decision in writing, and object.',
          'For cheaper homes, about half of the gemeenten ask for a housing permit (huisvestingsvergunning). Ask before you sign. Without it you can get a fine.',
        ],
        fa: [
          'اگر بیشتر از ۴ ماه می‌مانید، باید در شهرداری همان جایی که واقعاً زندگی می‌کنید ثبت‌نام کنید. رایگان است.',
          'برای شهرداری مهم است که کجا زندگی می‌کنید، نه این که نظر صاحب‌خانه چیست. پس حتی اگر صاحب‌خانه نخواهد، می‌توانید ثبت‌نام کنید. شهرداری شاید قراردادتان را بخواهد.',
          'شهرداری قبول نمی‌کند؟ تصمیم را کتبی بخواهید و اعتراض کنید.',
          'برای خانه‌های ارزان‌تر، حدود نصف شهرداری‌ها مجوز سکونت (huisvestingsvergunning) می‌خواهند. قبل از امضا بپرسید. بدون آن شاید جریمه شوید.',
        ],
      },
      links: [
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/privacy-en-persoonsgegevens/wanneer-in-brp-inschrijven',
          title: { en: 'When you have to register (Dutch)', fa: 'کی باید ثبت‌نام کنید (به هلندی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huurwoning-zoeken/heb-ik-een-huisvestingsvergunning-nodig-om-een-huurwoning-te-krijgen',
          title: { en: 'Housing permit (Dutch)', fa: 'مجوز سکونت (به هلندی)' },
        },
      ],
      see: [
        { href: '/how#register', title: { en: 'How to register', fa: 'ثبت‌نام چطور است' } },
        { href: '/how#landlord-registration', title: { en: 'My landlord says I cannot register', fa: 'صاحب‌خانه نمی‌گذارد ثبت‌نام کنم' } },
      ],
    },
    {
      id: 'benefit',
      title: { en: 'Can I get help with the rent?', fa: 'برای اجاره کمک می‌گیرم؟' },
      text: {
        en: [
          'With a low income you may get housing benefit (huurtoeslag). Since 2026 a high rent no longer shuts you out, but your income and savings still can.',
          'You are 18 or older, you have a home of your own with its own front door, kitchen and toilet, and everyone who lives there is registered at the address. A room normally does not count.',
          'Do you have a residence permit? Check first that it gives you a right to benefits. And report every change within 4 weeks, or you may have to pay money back.',
        ],
        fa: [
          'با درآمد کم شاید کمک‌هزینهٔ اجاره (huurtoeslag) بگیرید. از سال ۲۰۲۶ اجارهٔ بالا دیگر مانع نیست، ولی درآمد و پس‌انداز هنوز می‌تواند مانع باشد.',
          'باید ۱۸ سال یا بیشتر داشته باشید، خانه‌ای مستقل با در ورودی، آشپزخانه و توالت خودتان، و همهٔ ساکنان در آن آدرس ثبت شده باشند. اتاق معمولاً حساب نمی‌شود.',
          'اجازهٔ اقامت دارید؟ اول ببینید حق کمک‌هزینه می‌دهد یا نه. هر تغییر را هم تا ۴ هفته خبر بدهید، وگرنه شاید مجبور شوید پول را پس بدهید.',
        ],
      },
      links: [
        {
          url: 'https://www.belastingdienst.nl/wps/wcm/connect/nl/huurtoeslag/content/huurtoeslag-verandert-vanaf-2026',
          title: { en: 'Housing benefit since 2026 (Dutch)', fa: 'کمک‌هزینهٔ اجاره از ۲۰۲۶ (به هلندی)' },
        },
      ],
      see: [{ href: '/how#benefits', title: { en: 'How to apply for benefits', fa: 'درخواست کمک‌هزینه چطور است' } }],
    },
  ],
}
