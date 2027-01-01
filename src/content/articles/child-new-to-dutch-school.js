/**
 * Read on 2027-01-01: rijksoverheid.nl (school for newcomers), LOWAN (the support centre for newcomer education),
 * the city pages of Amsterdam, Rotterdam and The Hague, VNG on school transport.
 * How long the classes take and the ages per city can change: read the city pages again once a year.
 */
export default {
  slug: 'child-new-to-dutch-school',
  checked: '2027-01-01',
  title: { en: 'My child speaks no Dutch: which school?', fa: 'بچه‌ام هلندی بلد نیست: کدام مدرسه؟' },
  summary: {
    en: 'The language class (taalklas), ISK from age 12, how to register in the big cities, and how you help at home.',
    fa: 'کلاس زبان (taalklas)، ISK از ۱۲ سالگی، ثبت‌نام در شهرهای بزرگ، و کمکی که در خانه می‌کنید.',
  },
  short: {
    en: [
      'Your child can go to school right away. Not speaking Dutch is no reason to wait.',
      'Primary school: a normal class with extra language lessons, or first a language class (taalklas) for about a year.',
      'From 12 to 18: first the newcomer school (ISK), often for 1 to 2 years. Then vmbo, havo, vwo or mbo.',
      'These classes are free. An international school costs money and is not aimed at learning Dutch.',
      'Keep speaking your own language at home. That helps your child with Dutch.',
    ],
    fa: [
      'بچه می‌تواند فوری به مدرسه برود. بلد نبودن هلندی دلیلی برای صبر کردن نیست.',
      'دبستان: کلاس عادی با درس زبان اضافه، یا اول حدود یک سال کلاس زبان (taalklas).',
      'از ۱۲ تا ۱۸ سالگی: اول مدرسهٔ تازه‌واردها (ISK)، اغلب ۱ تا ۲ سال. بعد vmbo، havo، vwo یا mbo.',
      'این کلاس‌ها رایگان است. مدرسهٔ بین‌المللی پولی است و هدفش یاد دادن هلندی نیست.',
      'در خانه به زبان خودتان حرف بزنید. این به هلندیِ بچه کمک می‌کند.',
    ],
  },
  read: [
    {
      url: { en: 'https://www.refugeehelp.nl/en/status-holder/article/100718', fa: 'https://www.refugeehelp.nl/fa/status-holder/article/100718' },
      title: { en: 'School in the Netherlands (RefugeeHelp)', fa: 'مدرسه در هلند (به فارسی)' },
    },
    { url: 'https://www.lowan.nl/vo/', title: { en: 'LOWAN: about ISK, with videos for parents', fa: 'LOWAN: دربارهٔ ISK، با ویدیو برای پدر و مادرها (به هلندی)' } },
  ],
  also: 'newcomer newcomers language class taalklas nieuwkomersklas schakelklas isk internationale schakelklas eerste opvang anderstaligen no dutch speak language child teenager teenagers international school english school transport leerlingenvervoer bilingual home language farsi مدرسه برای تازه واردها کلاس زبان کودکان نوجوان مدرسه بین المللی مدرسه انگلیسی زبان سرویس مدرسه دوزبانه زبان مادری فارسی',
  sections: [
    {
      id: 'primary',
      title: { en: 'Age 4 to 12: a normal class or a language class?', fa: '۴ تا ۱۲ سالگی: کلاس عادی یا کلاس زبان؟' },
      text: {
        en: [
          'It depends on the age of your child and on what your town offers. Children of 4 and 5 usually go straight to a normal group, where everybody is still learning words.',
          'Older children often start in a language class (taalklas or nieuwkomersklas). Sometimes it is in another building. After about a year most children know enough to join a normal group, and they go on learning there.',
          'No language class nearby? Then your child goes to a normal class and gets extra lessons. Ask how many hours, and who gives them.',
        ],
        fa: [
          'به سن بچه و امکانات شهر شما بستگی دارد. بچه‌های ۴ و ۵ ساله معمولاً مستقیم به گروه عادی می‌روند، جایی که همه هنوز کلمه یاد می‌گیرند.',
          'بچه‌های بزرگ‌تر اغلب در کلاس زبان (taalklas یا nieuwkomersklas) شروع می‌کنند. گاهی در ساختمان دیگری است. بعد از حدود یک سال بیشترشان می‌توانند به گروه عادی بروند و آنجا به یادگیری ادامه می‌دهند.',
          'کلاس زبان نزدیک شما نیست؟ پس بچه به کلاس عادی می‌رود و درس اضافه می‌گیرد. بپرسید چند ساعت است و چه کسی درس می‌دهد.',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/themas/onderwijs/basisonderwijs/onderwijs-voor-nieuwkomers', title: { en: 'School for newcomers (in Dutch)', fa: 'مدرسه برای تازه‌واردها (به هلندی)' } },
        { url: 'https://www.lowan.nl/po/', title: { en: 'LOWAN: newcomers in primary school (in Dutch)', fa: 'LOWAN: تازه‌واردها در دبستان (به هلندی)' } },
      ],
    },
    {
      id: 'isk',
      title: { en: 'Age 12 to 18: what is ISK?', fa: '۱۲ تا ۱۸ سالگی: ISK چیست؟' },
      points: {
        en: [
          'ISK (internationale schakelklas) is a school year, or more, for young people who are new here. Most lessons are Dutch. There is also maths, sport and how the country works.',
          'It usually takes 1 to 2 years. There are no normal report levels at the start: the teachers look at what your child learned before and how fast the language goes.',
          'After that your child goes to vmbo, havo, vwo or mbo. Ask in the first months which level the school has in mind, and what is needed for a higher one.',
          'Take the old school reports and diplomas with you, translated if you have them. They show what your child already knows.',
        ],
        fa: [
          'ISK (internationale schakelklas) یک سال تحصیلی یا بیشتر برای نوجوان‌های تازه‌وارد است. بیشتر درس‌ها زبان هلندی است. ریاضی، ورزش و آشنایی با جامعه هم هست.',
          'معمولاً ۱ تا ۲ سال طول می‌کشد. اول کار سطح عادی مدرسه معلوم نیست: معلم‌ها نگاه می‌کنند بچه قبلاً چه خوانده و زبان را چقدر سریع یاد می‌گیرد.',
          'بعد از آن به vmbo، havo، vwo یا mbo می‌رود. در ماه‌های اول بپرسید مدرسه کدام سطح را در نظر دارد و برای سطح بالاتر چه لازم است.',
          'کارنامه‌ها و مدرک‌های قبلی را ببرید، اگر دارید با ترجمه. نشان می‌دهد بچه چه چیزهایی بلد است.',
        ],
      },
      links: [
        { url: 'https://www.lowan.nl/vo/doorstroom/', title: { en: 'After ISK (in Dutch)', fa: 'بعد از ISK (به هلندی)' } },
        { url: 'https://www.lowan.nl/vo/', title: { en: 'About ISK, with videos (in Dutch)', fa: 'دربارهٔ ISK، با ویدیو (به هلندی)' } },
      ],
    },
    {
      id: 'nearly-18',
      title: { en: 'My child is 16, 17 or 18', fa: 'بچه‌ام ۱۶، ۱۷ یا ۱۸ ساله است' },
      text: {
        en: [
          'Register at once. Until 18 your child has to keep learning, and most ISK schools take nobody older than 18.',
          'In some cities there is a class for older newcomers at an mbo school. Rotterdam has one for ages 17 to 21. Ask the gemeente or the mbo school in your region.',
          'Over 18 and no place? Look at a Dutch course for adults, and at the entry conditions of mbo.',
        ],
        fa: [
          'فوری ثبت‌نام کنید. تا ۱۸ سالگی باید به یادگیری ادامه بدهد، و بیشتر مدرسه‌های ISK کسی را بعد از ۱۸ سالگی نمی‌گیرند.',
          'در بعضی شهرها کلاسی برای تازه‌واردهای بزرگ‌تر در یک مدرسهٔ mbo هست. روتردام برای ۱۷ تا ۲۱ سال دارد. از شهرداری یا مدرسهٔ mbo منطقهٔ خودتان بپرسید.',
          'بالای ۱۸ سال است و جا نیست؟ کلاس هلندی بزرگسالان و شرط‌های ورود به mbo را ببینید.',
        ],
      },
      links: [{ url: 'https://www.rotterdam.nl/en/just-arrived-in-the-netherlands-and-off-to-school', title: { en: 'Rotterdam: new here and off to school', fa: 'روتردام: تازه‌وارد و مدرسه (به انگلیسی)' } }],
      see: [
        { href: '/articles/learn-dutch', title: { en: 'How to learn Dutch', fa: 'چطور هلندی یاد بگیرم' } },
        { href: '/articles/dutch-education-system-explained#study', title: { en: 'Studying here yourself', fa: 'درس خواندن خودتان در هلند' } },
      ],
    },
    {
      id: 'cities',
      title: { en: 'How do I register?', fa: 'چطور ثبت‌نام کنم؟' },
      points: {
        en: [
          'Most towns: call a primary school near you, or the ISK school in your region. Ask the gemeente (leerplicht) if you do not know which one.',
          'Amsterdam: go to a primary school near you. That school registers your child for the newcomer group. For ages 12 and up there is a separate page.',
          'The Hague: there is one registration for the whole city, with newcomer classes from age 6.',
          'Rotterdam: for secondary school your child first does a test, and then gets a place.',
          'No BSN or residence permit yet? Your child still has the right to go to school. Register anyway.',
          'You get no answer, or hear that there is no place? Call the school attendance officer (leerplichtambtenaar) of your gemeente.',
        ],
        fa: [
          'بیشتر شهرها: به دبستان نزدیک خانه یا مدرسهٔ ISK منطقه زنگ بزنید. اگر نمی‌دانید کدام است، از شهرداری (بخش leerplicht) بپرسید.',
          'آمستردام: به دبستان نزدیک خانه بروید. همان مدرسه بچه را برای گروه تازه‌واردها ثبت‌نام می‌کند. از ۱۲ سالگی به بعد صفحهٔ جدا دارد.',
          'لاهه: یک ثبت‌نام برای کل شهر هست و کلاس تازه‌واردها از ۶ سالگی است.',
          'روتردام: برای دبیرستان بچه اول آزمون می‌دهد و بعد جا می‌گیرد.',
          'هنوز BSN یا اقامت ندارد؟ باز هم حق مدرسه رفتن دارد. با این حال ثبت‌نام کنید.',
          'جواب نمی‌دهند یا می‌گویند جا نیست؟ به مسئول حضور در مدرسه (leerplichtambtenaar) در شهرداری زنگ بزنید.',
        ],
      },
      links: [
        { url: 'https://schoolwijzer.amsterdam.nl/en/primary-education-for-newcomers/', title: { en: 'Amsterdam, primary school', fa: 'آمستردام، دبستان (به انگلیسی)' } },
        { url: 'https://schoolwijzer.amsterdam.nl/en/secondary-education-for-newcomers/', title: { en: 'Amsterdam, age 12 and up', fa: 'آمستردام، از ۱۲ سالگی (به انگلیسی)' } },
        { url: 'https://scholenwijzer.denhaag.nl/nieuw-in-nederland/en', title: { en: 'The Hague', fa: 'لاهه (به انگلیسی)' } },
      ],
      see: [{ href: '/articles/dutch-education-system-explained#register', title: { en: 'Finding a school, step by step', fa: 'پیدا کردن مدرسه، قدم به قدم' } }],
    },
    {
      id: 'transport',
      title: { en: 'The language class is far away', fa: 'کلاس زبان دور است' },
      text: {
        en: [
          'Ask your gemeente about school transport (leerlingenvervoer) before the first day. For primary school it can pay for the bus, or send a taxi van, if the nearest suitable school is far away. In many towns that means more than 6 km.',
          'For ISK there is usually no such help, except with a disability. Some gemeenten do help, so ask anyway. A second-hand bike and a few cycling lessons are often the quickest answer.',
        ],
        fa: [
          'قبل از روز اول از شهرداری دربارهٔ سرویس مدرسه (leerlingenvervoer) بپرسید. برای دبستان، اگر نزدیک‌ترین مدرسهٔ مناسب دور باشد، می‌تواند پول اتوبوس را بدهد یا ون بفرستد. در خیلی از شهرها یعنی بیشتر از ۶ کیلومتر.',
          'برای ISK معمولاً چنین کمکی نیست، مگر با معلولیت. بعضی شهرداری‌ها کمک می‌کنند، پس به هر حال بپرسید. دوچرخهٔ دست‌دوم و چند جلسه تمرین اغلب سریع‌ترین راه است.',
        ],
      },
      links: [
        { url: 'https://www.regelhulp.nl/onderwerpen/welke-soort/onderwijs-en-zorg/vergoedingen/leerlingenvervoer', title: { en: 'School transport (in Dutch)', fa: 'سرویس مدرسه (به هلندی)' } },
        { url: 'https://vng.nl/vragen-en-antwoorden/hoe-is-het-leerlingenvervoer-voor-nieuwkomers-geregeld-0', title: { en: 'Transport for newcomers (in Dutch)', fa: 'سرویس برای تازه‌واردها (به هلندی)' } },
      ],
    },
    {
      id: 'international',
      title: { en: 'Dutch school or international school?', fa: 'مدرسهٔ هلندی یا بین‌المللی؟' },
      points: {
        en: [
          'You stay for a few years or longer: a Dutch school. Your child learns the language, makes friends nearby, and it is free.',
          'You leave again within a year or two: an international school in English can fit better. The next move is easier.',
          'A Dutch international school gets money from the government, so it costs less than a private one. It is for children without a Dutch passport whose parent works here for a limited time, and for some Dutch families who come from abroad or are leaving.',
          'In between: bilingual Dutch schools teach a part of the lessons in English. Your child does need Dutch there.',
        ],
        fa: [
          'چند سال یا بیشتر می‌مانید: مدرسهٔ هلندی. بچه زبان یاد می‌گیرد، نزدیک خانه دوست پیدا می‌کند و رایگان است.',
          'یکی دو سال دیگر می‌روید: مدرسهٔ بین‌المللی به انگلیسی شاید بهتر باشد. جابه‌جایی بعدی آسان‌تر می‌شود.',
          'مدرسهٔ بین‌المللی دولتی (Dutch international school) از دولت پول می‌گیرد و ارزان‌تر از خصوصی است. برای بچه‌هایی است که پاسپورت هلندی ندارند و پدر یا مادرشان برای مدت محدود اینجا کار می‌کند، و برای بعضی خانواده‌های هلندی که از خارج آمده‌اند یا دارند می‌روند.',
          'راه میانه: مدرسه‌های هلندی دوزبانه بخشی از درس‌ها را به انگلیسی می‌دهند. بچه آنجا به هلندی هم نیاز دارد.',
        ],
      },
      links: [
        { url: 'https://www.dutchinternationalschools.nl/about-dis/admissions/', title: { en: 'Dutch International Schools: who can go', fa: 'مدرسه‌های بین‌المللی دولتی: چه کسی می‌تواند (به انگلیسی)' } },
        { url: 'https://www.workinnl.nl/en/education/primary-education/default.aspx', title: { en: 'Primary school, by Work in NL', fa: 'دبستان، از Work in NL (به انگلیسی)' } },
      ],
    },
    {
      id: 'home',
      title: { en: 'How can I help at home?', fa: 'در خانه چطور کمک کنم؟' },
      points: {
        en: [
          'Speak the language you know best. Read, sing and talk in it. A child with a strong first language learns Dutch more easily.',
          'Some children say nothing in Dutch for months. That is normal: they understand more and more. Worried? Talk with the teacher.',
          'Give it time. Everyday Dutch comes first, the language of school books takes years.',
          'Dutch outside school helps most: a sports club, playing with classmates, Dutch children’s TV, and the library. Children can often join the library for free.',
          'Go to the parent evenings, also when your Dutch is not good. Ask the school for a short talk in simple Dutch or English.',
        ],
        fa: [
          'به زبانی حرف بزنید که بهتر از همه بلدید. با آن کتاب بخوانید، آواز بخوانید و صحبت کنید. بچه‌ای که زبان اولش قوی است، هلندی را راحت‌تر یاد می‌گیرد.',
          'بعضی بچه‌ها چند ماه به هلندی حرف نمی‌زنند. طبیعی است: کم‌کم بیشتر می‌فهمند. نگرانید؟ با معلم صحبت کنید.',
          'به او وقت بدهید. اول هلندی روزمره می‌آید، زبان کتاب‌های درسی سال‌ها طول می‌کشد.',
          'هلندی بیرون از مدرسه خیلی کمک می‌کند: باشگاه ورزشی، بازی با هم‌کلاسی‌ها، برنامهٔ کودک هلندی و کتابخانه. عضویت کتابخانه برای بچه‌ها اغلب رایگان است.',
          'به جلسه‌های پدر و مادرها بروید، حتی اگر هلندی‌تان خوب نیست. از مدرسه گفت‌وگوی کوتاهی به هلندی ساده یا انگلیسی بخواهید.',
        ],
      },
      links: [
        { url: 'https://www.nji.nl/kennis/diversiteit/hoe-werkt-meertalig-opvoeden', title: { en: 'Raising a child with two languages (in Dutch)', fa: 'بزرگ کردن بچه با دو زبان (به هلندی)' } },
        { url: 'https://ggdgelderlandzuid.nl/professionals/scholen/richtlijnen-en-formulieren/factsheet-meertalig-opgroeien/meertalig-opvoeden/', title: { en: 'What the GGD says about it (in Dutch)', fa: 'نظر GGD (به هلندی)' } },
      ],
      see: [{ href: '/say', title: { en: 'Ready messages for school', fa: 'پیام‌های آماده برای مدرسه' } }],
    },
  ],
}
