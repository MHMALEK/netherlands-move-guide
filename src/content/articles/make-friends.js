import { refugeeHelp } from '../refugeeHelp.js'

/**
 * Look up again once a year: the groups under `persian` (do they still meet, and where), and the apps under `online`.
 * Only groups with a public page and regular meetings. No politics, parties, bars or dating.
 * The declaration for volunteers is not only for asylum: answer 5 in Parliament, zoek.officielebekendmakingen.nl/ah-tk-20242025-2219.html
 */
export default {
  slug: 'make-friends',
  checked: '2027-01-01',
  title: { en: 'How do I make friends here?', fa: 'چطور اینجا دوست پیدا کنم؟' },
  summary: {
    en: 'Where you meet the same people every week, what is free near your home, and who to talk to when you feel lonely.',
    fa: 'کجا هر هفته همان آدم‌ها را می‌بینید، نزدیک خانه چه چیزی رایگان است، و وقتی تنهایی سخت شد با چه کسی حرف بزنید.',
  },
  short: {
    en: [
      'Choose one thing that happens every week, and keep going. Seeing the same people again matters more than meeting many new ones.',
      'Little money or little Dutch? Start at the library or the community centre near your home.',
      'Suggest a day yourself. “In three weeks” is a normal answer here, not a no.',
      'It takes time for almost everyone. Is it getting heavy? Call someone, you do not have to wait.',
    ],
    fa: [
      'یک کار هفتگی انتخاب کنید و ادامه بدهید. دیدن دوبارهٔ همان آدم‌ها مهم‌تر از آشنا شدن با آدم‌های زیاد است.',
      'پول کم است یا هلندی‌تان ضعیف است؟ از کتابخانه یا خانهٔ محله شروع کنید.',
      'خودتان یک روز پیشنهاد بدهید. «سه هفتهٔ دیگر» اینجا جواب عادی است و معنی‌اش «نه» نیست.',
      'تقریباً برای همه زمان می‌برد. سخت شده؟ با کسی حرف بزنید، لازم نیست صبر کنید.',
    ],
  },
  read: [
    {
      url: {
        en: 'https://www.refugeehelp.nl/en/status-holder/experience/100520',
        fa: 'https://www.refugeehelp.nl/fa/status-holder/experience/100520',
      },
      title: { en: 'How newcomers met people in their new town (RefugeeHelp)', fa: 'تازه‌واردها چطور با مردم شهرشان آشنا شدند (به فارسی)' },
    },
    {
      url: 'https://dutchreview.com/expat/make-friends-netherlands/',
      title: { en: '18 ways to make friends (DutchReview)', fa: '۱۸ راه برای پیدا کردن دوست، DutchReview (به انگلیسی)' },
    },
  ],
  also: 'friend friends friendship social life meet people lonely alone loneliness club sport hobby volunteer volunteering community iranian persian group meetup bumble bff language cafe buurthuis taalcafe vrijwilligerswerk vereniging eenzaam vrienden دوست دوستی دوست‌یابی رفیق زندگی اجتماعی سوشال لایف معاشرت آشنایی تنهایی تنها باشگاه ورزش سرگرمی داوطلب داوطلبانه ایرانی ایرانیان انجمن گروه کافه زبان خانه محله',
  sections: [
    {
      id: 'weekly',
      title: { en: 'A club or a course', fa: 'باشگاه یا کلاس' },
      points: {
        en: [
          'Sport, a choir, drawing, chess, dancing: in a club (vereniging) you see the same people every week.',
          'Ask for a trial lesson (proefles). You do not have to speak good Dutch for most teams.',
          'No matches, only training? Ask if you can join as a “trainingslid”.',
          'Help once with the bar or an event. That is often where people really start to talk.',
          'Before you join, read how you can stop. You often pay a club for the whole year, also if you leave earlier. A gym is different.',
          'Little money? In many towns a fund pays the club for you: Volwassenenfonds for adults, Jeugdfonds for children.',
        ],
        fa: [
          'ورزش، گروه کر، نقاشی، شطرنج، رقص: در باشگاه یا انجمن (vereniging) هر هفته همان آدم‌ها را می‌بینید.',
          'جلسهٔ آزمایشی (proefles) بخواهید. برای بیشتر تیم‌ها لازم نیست هلندی‌تان خوب باشد.',
          'مسابقه نمی‌خواهید، فقط تمرین؟ بپرسید می‌شود «trainingslid» باشید یا نه.',
          'یک بار در بوفه یا یک برنامه کمک کنید. خیلی وقت‌ها گفت‌وگوی واقعی همان‌جا شروع می‌شود.',
          'قبل از عضویت بخوانید چطور می‌شود بیرون آمد. اغلب پول کل سال را می‌دهید، حتی اگر زودتر بروید. باشگاه بدن‌سازی فرق دارد.',
          'پول کم است؟ در خیلی از شهرها یک صندوق پول باشگاه را می‌دهد: Volwassenenfonds برای بزرگسالان، Jeugdfonds برای بچه‌ها.',
        ],
      },
      links: [
        {
          url: 'https://www.iamexpat.nl/lifestyle/lifestyle-news/5-things-know-joining-team-sport-netherlands',
          title: { en: 'Before you join a team', fa: 'قبل از عضو شدن در تیم (به انگلیسی)' },
        },
        {
          url: 'https://www.volwassenenfonds.nl/deelnemers/',
          title: { en: 'Does my town pay? Volwassenenfonds (in Dutch)', fa: 'شهر من پول باشگاه را می‌دهد؟ Volwassenenfonds (به هلندی)' },
        },
        {
          url: 'https://www.nocnsf.nl/handboek-wet-en-regelgeving/4-opzegtermijn',
          title: { en: 'Leaving a sports club: the rules (in Dutch)', fa: 'بیرون آمدن از باشگاه: قانون (به هلندی)' },
        },
      ],
    },
    {
      id: 'near-home',
      title: { en: 'Free or cheap, near your home', fa: 'رایگان یا ارزان، نزدیک خانه' },
      points: {
        en: [
          'Community centre (buurthuis, buurtcentrum or Huis van de Wijk): coffee, eating together, games, sewing, sport. It is for everyone in the neighbourhood. Look at the opening hours first.',
          'Library: many have a language café, where you practise Dutch and drink coffee with other people.',
          'Language coach: one volunteer who speaks Dutch with you regularly. For many newcomers this is the first person they know here.',
          'Search for “buurthuis” or “taalcafé” with the name of your town, or ask at the library desk.',
        ],
        fa: [
          'خانهٔ محله (buurthuis، buurtcentrum یا Huis van de Wijk): قهوه، غذای دسته‌جمعی، بازی، خیاطی، ورزش. برای همهٔ اهل محله است. اول ساعت کارش را ببینید.',
          'کتابخانه: خیلی‌هایشان کافهٔ زبان (taalcafé) دارند. هلندی تمرین می‌کنید و با بقیه قهوه می‌خورید.',
          'مربی زبان: یک داوطلب که مرتب با شما هلندی حرف می‌زند. برای خیلی از تازه‌واردها این اولین آشنا در هلند است.',
          '«buurthuis» یا «taalcafé» را با اسم شهرتان جست‌وجو کنید، یا از میز کتابخانه بپرسید.',
        ],
      },
      links: [
        {
          url: 'https://www.utrechtinternationalcenter.com/en/uic/news/meet-locals-at-the-buurtcentrum',
          title: { en: 'What is a community centre? Example: Utrecht', fa: 'خانهٔ محله چیست؟ نمونه: اوترخت (به انگلیسی)' },
        },
      ],
      see: [
        { href: '/help#language-coach', title: { en: 'Find a language coach', fa: 'پیدا کردن مربی زبان' } },
        { href: '/articles/learn-dutch#near-you', title: { en: 'Dutch lessons near you', fa: 'کلاس هلندی نزدیک شما' } },
      ],
    },
    {
      id: 'volunteer',
      title: { en: 'Volunteering', fa: 'کار داوطلبانه' },
      points: {
        en: [
          'You do something together, so talking comes by itself. Choose a place with a fixed day, such as a sports club, a school or an animal shelter.',
          'Find it on NLvoorelkaar, at the volunteer centre of your town, or just walk in and ask.',
          'Your residence card does not say “arbeid vrij toegestaan”? Ask the organisation first if it has a declaration from UWV for volunteers (verklaring vrijwilligerswerk). If you wait for a decision on asylum, the organisation always needs one.',
          'You get a benefit? Tell the municipality or UWV before you start. With WW you need permission first.',
        ],
        fa: [
          'با هم کاری می‌کنید و حرف زدن خودش پیش می‌آید. جایی با روز ثابت انتخاب کنید، مثل باشگاه ورزشی، مدرسه یا پناهگاه حیوانات.',
          'در NLvoorelkaar یا مرکز داوطلبان شهرتان بگردید، یا مستقیم بروید و بپرسید.',
          'روی کارت اقامتتان «arbeid vrij toegestaan» (کار آزاد است) ننوشته؟ اول از سازمان بپرسید تأییدیهٔ کار داوطلبانه از UWV دارد یا نه (verklaring vrijwilligerswerk). اگر منتظر جواب پناهندگی هستید، سازمان همیشه باید آن را داشته باشد.',
          'حقوق بیکاری (WW) یا کمک شهرداری (bijstand) می‌گیرید؟ قبل از شروع به شهرداری یا UWV خبر بدهید. با WW اول باید اجازه بگیرید.',
        ],
      },
      links: [
        { url: 'https://www.nlvoorelkaar.nl', title: { en: 'NLvoorelkaar: volunteer near you (in Dutch)', fa: 'NLvoorelkaar: کار داوطلبانه نزدیک شما (به هلندی)' } },
        { url: 'https://www.uwv.nl/en/employers/forms/arranging-a-volunteer-permit', title: { en: 'UWV: the declaration for volunteers', fa: 'UWV: تأییدیهٔ کار داوطلبانه (به انگلیسی)' } },
        { url: 'https://www.uwv.nl/nl/vrijwilligerswerk/vrijwilligerswerk-doorgeven', title: { en: 'UWV: volunteering with a benefit (in Dutch)', fa: 'UWV: کار داوطلبانه در کنار حقوق بیکاری و مانند آن (به هلندی)' } },
        refugeeHelp(100426, 'Volunteering with an asylum permit', 'کار داوطلبانه با اقامت پناهندگی'),
      ],
    },
    {
      id: 'persian',
      title: { en: 'Iranian and Persian-speaking groups', fa: 'گروه‌های ایرانی و فارسی‌زبان' },
      text: {
        en: ['Some groups with regular meetings. They are examples, we do not work with them. Look at their page before you go, because days change.'],
        fa: ['چند گروه که دیدار منظم دارند. این‌ها نمونه‌اند و ما با آن‌ها همکاری نداریم. قبل از رفتن صفحه‌شان را ببینید، چون روزها عوض می‌شود.'],
      },
      points: {
        en: [
          'HollandKade, from The Hague: books, walking, volleyball, chess, art, and activities for women and children. Free or at cost price, for everyone who speaks Persian.',
          'Toranj House, Amsterdam: evenings with Hafez and the Shahnameh, and craft workshops.',
          'Khaneh Farhang, Eindhoven: Saturday evenings, with a language café and evenings about culture.',
          'Student? Ask your university if there is an Iranian student association. They often celebrate Yalda and Nowruz together.',
          'You decide what you tell. Nobody needs to know your permit or why you left. Ask advice about permits from an official place, not from a group.',
        ],
        fa: [
          'HollandKade در لاهه: کتاب‌خوانی، پیاده‌روی، والیبال، شطرنج، هنر، و برنامه برای زنان و بچه‌ها. رایگان یا به قیمت تمام‌شده، برای هر کسی که فارسی حرف می‌زند.',
          'خانهٔ ترنج (Toranj House) در آمستردام: شب‌های حافظ و شاهنامه، و کارگاه‌های هنری.',
          'خانهٔ فرهنگ (Khaneh Farhang) در آیندهوون: شنبه‌شب‌ها، با کافهٔ زبان و شب‌های فرهنگی.',
          'دانشجو هستید؟ از دانشگاه بپرسید انجمن دانشجویان ایرانی دارد یا نه. اغلب یلدا و نوروز را با هم جشن می‌گیرند.',
          'خودتان تصمیم می‌گیرید چه بگویید. لازم نیست کسی نوع اقامت یا دلیل مهاجرتتان را بداند. دربارهٔ اقامت از جای رسمی بپرسید، نه از گروه.',
        ],
      },
      links: [
        { url: { en: 'https://hollandkade.nl/en/', fa: 'https://hollandkade.nl/' }, title: { en: 'HollandKade', fa: 'HollandKade (به هلندی)' } },
        { url: 'https://www.toranjhouse.nl/', title: { en: 'Toranj House (in Dutch)', fa: 'خانهٔ ترنج (به هلندی)' } },
        { url: 'https://www.destapnaargezonder.nl/cultuurhuis-iraanse-farsi-gemeenschap/', title: { en: 'Khaneh Farhang (in Dutch)', fa: 'خانهٔ فرهنگ (به هلندی)' } },
      ],
      see: [{ href: '/help', title: { en: 'Who can help me with my permit?', fa: 'برای اقامت چه کسی کمک می‌کند؟' } }],
    },
    {
      id: 'online',
      title: { en: 'Apps and international groups', fa: 'اپ‌ها و گروه‌های بین‌المللی' },
      points: {
        en: [
          'Meetup: walks, board games, languages, crafts. Choose a group that meets often, and go at least three times.',
          'Bumble BFF: an app to find a friend, not a date.',
          'Facebook: search for “internationals” or “expats” with your town, or your neighbourhood.',
          'The first time, meet in a public place. Someone you only know online asks for money? Stop, that is a scam.',
        ],
        fa: [
          'Meetup: پیاده‌روی، بازی رومیزی، زبان، کاردستی. گروهی را انتخاب کنید که زیاد دور هم جمع می‌شود و دست‌کم سه بار بروید.',
          'Bumble BFF: اپی برای پیدا کردن دوست، نه برای قرار عاشقانه.',
          'فیسبوک: «internationals» یا «expats» را با اسم شهر یا محله‌تان جست‌وجو کنید.',
          'بار اول در جای عمومی قرار بگذارید. کسی که فقط اینترنتی می‌شناسید پول می‌خواهد؟ قطع کنید، کلاهبرداری است.',
        ],
      },
      links: [
        { url: 'https://www.meetup.com/cities/nl/', title: { en: 'Meetup in the Netherlands', fa: 'Meetup در هلند' } },
        {
          url: 'https://www.iamsterdam.com/en/live-work-study/living/feeling-at-home/socialising-the-dutch-way',
          title: { en: 'Meeting people, also online (I amsterdam)', fa: 'آشنا شدن با مردم، اینترنتی هم (به انگلیسی)' },
        },
      ],
      see: [{ href: '/scams', title: { en: 'How scams go', fa: 'کلاهبرداری‌ها چطورند' } }],
    },
    {
      id: 'first-step',
      title: { en: 'From “hello” to a friend', fa: 'از «سلام» تا دوستی' },
      points: {
        en: [
          'New in the building? Ring the bell and say who you are. That is normal here, and sometimes you get coffee.',
          'Ask something small with a date: “Zullen we een keer koffie drinken? Kun je volgende week donderdag?” (Shall we have coffee? Can you next Thursday?)',
          'People often plan weeks ahead, also with good friends. It is not coldness. Put it in your calendar, and it will happen.',
          'No time? Ask once more with another day. After two times, let it rest and try someone else.',
          'Invited for coffee? That is often just coffee with a biscuit, and no dinner. Not sure? Just ask.',
          'Colleagues go for a drink (borrel)? Go along for half an hour. You do not have to drink alcohol.',
        ],
        fa: [
          'تازه به ساختمان آمده‌اید؟ زنگ همسایه را بزنید و خودتان را معرفی کنید. اینجا عادی است و گاهی به قهوه دعوت می‌شوید.',
          'چیز کوچکی با روز مشخص پیشنهاد بدهید: «Zullen we een keer koffie drinken? Kun je volgende week donderdag?» یعنی «یک بار قهوه بخوریم؟ پنجشنبهٔ هفتهٔ بعد می‌توانی؟»',
          'مردم اغلب از چند هفته قبل برنامه می‌ریزند، با دوست نزدیک هم. سردی نیست. در تقویم بنویسید، انجام می‌شود.',
          'وقت ندارد؟ یک بار دیگر با روز دیگری بپرسید. بعد از دو بار رها کنید و سراغ کس دیگری بروید.',
          'به قهوه دعوت شده‌اید؟ اغلب فقط قهوه با یک بیسکویت است، نه شام. مطمئن نیستید؟ راحت بپرسید.',
          'همکارها برای نوشیدنی می‌روند (borrel)؟ نیم ساعت همراهشان بروید. لازم نیست الکل بخورید.',
        ],
      },
      links: [
        {
          url: 'https://www.iamsterdam.com/en/live-work-study/living/feeling-at-home/socialising-the-dutch-way',
          title: { en: 'Socialising the Dutch way', fa: 'معاشرت به سبک هلندی (به انگلیسی)' },
        },
      ],
      see: [{ href: '/articles/culture-and-daily-life#people', title: { en: 'Birthdays, bills and visits', fa: 'تولد، تقسیم هزینه و مهمانی' } }],
    },
    {
      id: 'lonely',
      title: { en: 'I feel lonely', fa: 'احساس تنهایی می‌کنم' },
      text: {
        en: ['It is not your fault. About one in four people who were born abroad miss people around them very much, twice as many as other people here.'],
        fa: ['تقصیر شما نیست. از هر چهار نفری که خارج از هلند به دنیا آمده‌اند، حدود یک نفر کمبود آدم‌های نزدیک را خیلی شدید حس می‌کند، دو برابر بقیهٔ مردم.'],
      },
      points: {
        en: [
          'Start small today: call someone you have not spoken to for a while, or go to a place with people.',
          'Talk to someone now: De Luisterlijn, \u2066088-0767000\u2069, day and night. You do not have to give your name. Ask first if they speak your language.',
          'Does it last long, or do you feel it every day? Tell your GP or the local team (wijkteam). They know this, and can find someone to go with you.',
          'Do you think about suicide? Call \u2066113\u2069, free, day and night.',
        ],
        fa: [
          'امروز با کار کوچکی شروع کنید: به کسی که مدتی با او حرف نزده‌اید زنگ بزنید، یا جایی بروید که آدم‌ها هستند.',
          'همین حالا با کسی حرف بزنید: De Luisterlijn، \u2066088-0767000\u2069، شبانه‌روزی. لازم نیست نامتان را بگویید. اول بپرسید به زبان شما حرف می‌زنند یا نه.',
          'طولانی شده یا هر روز حسش می‌کنید؟ به پزشک خانواده یا تیم محله (wijkteam) بگویید. این را می‌شناسند و می‌توانند کسی را پیدا کنند که همراهتان بیاید.',
          'به خودکشی فکر می‌کنید؟ به \u2066113\u2069 زنگ بزنید، رایگان و شبانه‌روزی.',
        ],
      },
      links: [
        {
          url: 'https://www.thuisarts.nl/eenzaamheid/ik-voel-me-eenzaam-wat-kan-ik-doen',
          title: { en: 'I feel lonely, what can I do? (in Dutch)', fa: 'احساس تنهایی می‌کنم، چه کنم؟ (به هلندی)' },
        },
        {
          url: 'https://www.cbs.nl/nl-nl/nieuws/2026/38/1-op-de-10-mensen-voelt-zich-sterk-eenzaam-al-5-jaar-stabiel',
          title: { en: 'CBS: who feels lonely (in Dutch)', fa: 'CBS: چه کسانی تنها هستند (به هلندی)' },
        },
      ],
      see: [{ href: '/articles/mental-health#talk', title: { en: 'More people to talk to, also for young people', fa: 'شماره‌های دیگر برای حرف زدن، برای جوان‌ها هم' } }],
    },
  ],
}
