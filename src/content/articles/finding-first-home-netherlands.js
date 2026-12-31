const TENANTS = {
  url: 'https://www.government.nl/themes/building-and-housing/housing/rented-housing/step-by-step-plan-for-tenants',
  title: { en: 'Step-by-step plan for tenants', fa: 'راهنمای مستأجر، قدم به قدم (به انگلیسی)' },
}

export default {
  slug: 'finding-first-home-netherlands',
  checked: '2026-12-31',
  title: { en: 'How do I rent my first home?', fa: 'اولین خانه‌ام را چطور اجاره کنم؟' },
  summary: {
    en: 'Where to look, what to check before you pay, what the contract may say, and what to do when something goes wrong.',
    fa: 'کجا بگردید، قبل از پرداخت چه چیزی را بررسی کنید، قرارداد چه می‌تواند بگوید و وقتی مشکلی پیش آمد چه کنید.',
  },
  short: {
    en: [
      'Start months before you come. There is a serious shortage of homes, and a temporary place for the first weeks is normal.',
      'Never pay before you or someone you trust has seen the home and you have a contract.',
      'Ask first: “Can I register at this address?” Without that you get no BSN there. The landlord must allow it.',
      'The deposit is at most two months of basic rent. You pay no agency fee if the landlord hired the agency.',
      'Do the free Rent Check in your first weeks. Many homes and all rooms have a maximum rent.',
    ],
    fa: [
      'چند ماه قبل از آمدن شروع کنید. کمبود خانه جدی است و گرفتن یک جای موقت برای هفته‌های اول عادی است.',
      'قبل از این که خودتان یا کسی که به او اعتماد دارید خانه را ببیند و قرارداد داشته باشید، هیچ پولی ندهید.',
      'اول بپرسید: «می‌توانم در این آدرس ثبت‌نام کنم؟» بدون آن، در آنجا BSN نمی‌گیرید. صاحب‌خانه باید اجازه بدهد.',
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
    { url: 'https://www.juridischloket.nl/en/housing-and-neighbours/rented-home/what-can-i-do-if-my-rented-home-has-defects/', title: { en: 'Problems with a rented home, by Juridisch Loket', fa: 'مشکل در خانهٔ اجاره‌ای، از Juridisch Loket (به انگلیسی)' } },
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
      title: { en: 'How do I search?', fa: 'چطور بگردم؟' },
      steps: {
        en: [
          'Ask your employer or school first. Some offer a place for the first months, or know a landlord they trust.',
          'Search on more than one site, such as Pararius, Kamernet and HousingAnywhere. Turn on alerts and answer the same day. No site checks everything, so stay careful.',
          'Look outside the big cities too, along a train line.',
          'Prepare what landlords ask: a short message about who you are, your work contract or proof of income, and a copy of your ID with the BSN covered.',
          'Sign up for social housing on the site that your gemeente uses. In some places you also need a housing permit (huisvestingsvergunning): ask the gemeente.',
          'Go and look. From abroad, ask for a live video tour in which you see the person and the whole home, or send someone you trust.',
        ],
        fa: [
          'اول از کارفرما یا دانشگاه بپرسید. بعضی‌ها برای ماه‌های اول جا می‌دهند یا صاحب‌خانهٔ قابل اعتمادی می‌شناسند.',
          'در چند سایت بگردید، مثل Pararius، Kamernet و HousingAnywhere. خبررسانی را روشن کنید و همان روز جواب بدهید. هیچ سایتی همه چیز را بررسی نمی‌کند، پس مراقب باشید.',
          'بیرون از شهرهای بزرگ را هم ببینید، در مسیر قطار.',
          'چیزهایی را که صاحب‌خانه‌ها می‌خواهند آماده کنید: یک پیام کوتاه دربارهٔ خودتان، قرارداد کار یا مدرک درآمد، و کپی کارت شناسایی که BSN روی آن پوشانده شده است.',
          'در سایتی که شهرداری شما استفاده می‌کند برای خانهٔ اجتماعی اسم بنویسید. در بعضی جاها اجازهٔ سکونت (huisvestingsvergunning) هم لازم است: از شهرداری بپرسید.',
          'بروید و ببینید. از خارج، یک بازدید تصویری زنده بخواهید که در آن خود شخص و همهٔ خانه را ببینید، یا کسی را بفرستید که به او اعتماد دارید.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/living-in-nl/housing/default.aspx', title: { en: 'Housing, by Work in NL', fa: 'مسکن، از Work in NL (به انگلیسی)' } },
        { url: 'https://www.studyinnl.org/life-in-nl/finding-a-place-to-live', title: { en: 'Rooms for students', fa: 'اتاق برای دانشجوها (به انگلیسی)' } },
      ],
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
          'They ask for your BSN or a full copy of your passport before there is a contract. A landlord normally does not need your BSN.',
          'The photos are also in other adverts. Search the internet with the photo to find out.',
        ],
        fa: [
          'خانه خیلی ارزان‌تر از خانه‌های مشابه همان خیابان است.',
          '«صاحب‌خانه» خارج از کشور است و نمی‌تواند خانه را نشان دهد، یا می‌خواهد بعد از پرداخت کلید را بفرستد.',
          'باید همین امروز پول بدهید تا نفر اول باشید، یا به حساب بانکی خارجی بپردازید.',
          'اجازه ندارید در آن آدرس ثبت‌نام کنید.',
          'قبل از قرارداد BSN یا کپی کامل پاسپورت می‌خواهند. صاحب‌خانه معمولاً به BSN شما نیازی ندارد.',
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
          'New contracts since 1 July 2024 are normally permanent: they have no end date. A temporary contract is only allowed in some cases, for example for students from another municipality, or when the owner is abroad for a while and comes back.',
        ],
        fa: [
          'صاحب‌خانه باید قرارداد کتبی و اطلاعات کتبی دربارهٔ حقوقتان به شما بدهد. نسخه‌ای بخواهید که بتوانید بخوانید. معمولاً متن هلندی معتبر است، پس قبل از امضا بدهید کسی آن را ببیند.',
          'قراردادهای تازه از ۱ ژوئیهٔ ۲۰۲۴ معمولاً دائمی هستند: تاریخ پایان ندارند. قرارداد موقت فقط در بعضی موارد مجاز است، مثلاً برای دانشجویانی که از شهرداری دیگری می‌آیند، یا وقتی صاحب‌خانه مدتی در خارج است و برمی‌گردد.',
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
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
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
      id: 'rent-check',
      title: { en: 'Is my rent too high?', fa: 'اجاره‌ام زیادی بالاست؟' },
      steps: {
        en: [
          'Do the free Rent Check of the rent tribunal (Huurcommissie). You fill in the rooms, the energy label and the value of the home, and see the maximum rent.',
          'Is your basic rent higher? Ask the landlord in writing to lower it.',
          'No agreement? Start a case at the Huurcommissie. There is a small fee, which you get back if you win.',
          'Watch the time. If your contract says private sector, go within 6 months after it starts. In social and mid-price housing you can do it at any time.',
        ],
        fa: [
          'بررسی رایگان اجاره (Rent Check) را در سایت کمیسیون اجاره (Huurcommissie) انجام دهید. اتاق‌ها، برچسب انرژی و ارزش خانه را وارد می‌کنید و سقف اجاره را می‌بینید.',
          'اجارهٔ پایهٔ شما بالاتر است؟ کتبی از صاحب‌خانه بخواهید کمش کند.',
          'به توافق نرسیدید؟ در Huurcommissie پرونده باز کنید. هزینهٔ کمی دارد که اگر حق با شما باشد پس می‌گیرید.',
          'حواستان به زمان باشد. اگر در قرارداد نوشته بخش آزاد، تا ۶ ماه بعد از شروع آن اقدام کنید. در خانهٔ اجتماعی و میان‌قیمت هر وقت بخواهید می‌شود.',
        ],
      },
      links: [
        { url: 'https://www.huurcommissie.nl/support/rent-check', title: { en: 'Rent Check', fa: 'بررسی اجاره (به انگلیسی)' } },
        {
          url: 'https://www.juridischloket.nl/en/housing-and-neighbours/rented-home/can-i-apply-for-a-rent-reduction/',
          title: { en: 'Asking for a lower rent', fa: 'درخواست کم کردن اجاره (به انگلیسی)' },
        },
      ],
      see: [{ href: '/help#tenant-reports', title: { en: 'Report a bad landlord to the gemeente', fa: 'گزارش صاحب‌خانهٔ بد به شهرداری' } }],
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
    {
      id: 'repairs',
      title: { en: 'Something is broken', fa: 'چیزی خراب است' },
      text: {
        en: [
          'The landlord has to repair serious problems such as mould, leaks or broken heating. Small things, such as a light bulb, are for you.',
          'Write to the landlord with photos and set a date: at least 6 weeks if it is not urgent. Keep paying the full rent. If you stop, you may lose your home.',
          'Nothing happens? In social and mid-price housing the Huurcommissie can lower your rent for a time. In the private sector a judge decides.',
          'The landlord may only come in with your permission, except in an emergency.',
        ],
        fa: [
          'صاحب‌خانه باید مشکل‌های جدی مثل کپک، نشتی یا خرابی گرمایش را درست کند. چیزهای کوچک، مثل لامپ، با شماست.',
          'با عکس به صاحب‌خانه بنویسید و تاریخ تعیین کنید: اگر فوری نیست، دست‌کم ۶ هفته. اجاره را کامل بپردازید. اگر نپردازید، ممکن است خانه را از دست بدهید.',
          'خبری نشد؟ در خانهٔ اجتماعی و میان‌قیمت، Huurcommissie می‌تواند مدتی اجاره را کم کند. در بخش آزاد قاضی تصمیم می‌گیرد.',
          'صاحب‌خانه فقط با اجازهٔ شما می‌تواند وارد شود، مگر در شرایط اضطراری.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/housing-and-neighbours/rented-home/what-can-i-do-if-my-rented-home-has-defects/',
          title: { en: 'When a rented home has defects', fa: 'وقتی خانهٔ اجاره‌ای ایراد دارد (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'end',
      title: { en: 'How does the contract end?', fa: 'قرارداد چطور تمام می‌شود؟' },
      text: {
        en: [
          'You want to leave: send a registered letter (aangetekende brief). You need no reason. The notice period is as long as the time between two payments, so usually one month, and never more than 3 months.',
          'Your landlord wants you to leave: that is much harder. The landlord needs a reason from the law, must write to you 3 to 6 months before, and if you do not agree, only a judge can end the contract. You may stay until then. Never sign that you agree without advice.',
          'After you leave you get the deposit back within 14 days, or within 30 days if costs are taken off. Only unpaid rent, service costs, damage and an agreed energy charge may be taken off.',
        ],
        fa: [
          'شما می‌خواهید بروید: یک نامهٔ سفارشی (aangetekende brief) بفرستید. دلیل لازم نیست. مهلت خبر دادن به اندازهٔ فاصلهٔ دو پرداخت است، یعنی معمولاً یک ماه، و هیچ‌وقت بیشتر از ۳ ماه نیست.',
          'صاحب‌خانه می‌خواهد شما بروید: این خیلی سخت‌تر است. باید دلیلی داشته باشد که در قانون هست، ۳ تا ۶ ماه قبل به شما بنویسد، و اگر قبول نکنید فقط قاضی می‌تواند قرارداد را تمام کند. تا آن وقت می‌توانید بمانید. هیچ‌وقت بدون مشورت امضا نکنید که موافق هستید.',
          'بعد از رفتن، ودیعه را تا ۱۴ روز پس می‌گیرید، یا اگر هزینه‌ای کم شود تا ۳۰ روز. فقط اجارهٔ عقب‌افتاده، هزینهٔ خدمات، خسارت و هزینهٔ انرژیِ توافق‌شده را می‌شود کم کرد.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/wonen-en-buren/huurwoning/huur-opzeggen/',
          title: { en: 'Ending your contract, with a sample letter (Dutch)', fa: 'تمام کردن قرارداد، با نمونهٔ نامه (به هلندی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/woning-huren/verhuurder-zegt-huur-op-woning',
          title: { en: 'When the landlord ends it (Dutch)', fa: 'وقتی صاحب‌خانه قرارداد را تمام می‌کند (به هلندی)' },
        },
      ],
      see: [
        { href: '/how#deposit-back', title: { en: 'How to get your deposit back', fa: 'چطور ودیعه را پس بگیرم' } },
        { href: '/how#move-house', title: { en: 'What to arrange when you move', fa: 'کارهای لازم موقع اسباب‌کشی' } },
      ],
    },
  ],
}
