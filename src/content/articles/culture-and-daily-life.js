import { refugeeHelp } from '../refugeeHelp.js'

/** Short summary with the best pages to read. Each page was read on the day in `checked`. */
export default {
  slug: 'culture-and-daily-life',
  checked: '2026-12-31',
  title: { en: 'Dutch culture and daily life', fa: 'فرهنگ و زندگی روزمره در هلند' },
  summary: {
    en: 'Appointments, directness, birthdays, work, holidays and shops: what to expect and good pages to read more.',
    fa: 'قرار گذاشتن، رک بودن، تولد، محیط کار، تعطیلات و خرید: چه انتظاری داشته باشید و کجا بیشتر بخوانید.',
  },
  short: {
    en: [
      'Plan ahead and be on time. Late? Send a message.',
      'People say what they think. It is usually not meant to be rude.',
      'At a birthday you congratulate the whole family, not only the person.',
      'Carry a debit card. Some shops take no cash.',
    ],
    fa: [
      'از قبل قرار بگذارید و سر وقت برسید. دیر می‌رسید؟ پیام بدهید.',
      'مردم نظرشان را رک می‌گویند. معمولاً قصد بی‌ادبی ندارند.',
      'در تولد به همهٔ خانواده تبریک می‌گویند، نه فقط به صاحب تولد.',
      'کارت بانکی همراه داشته باشید. بعضی فروشگاه‌ها پول نقد نمی‌گیرند.',
    ],
  },
  read: [
    {
      url: {
        en: 'https://www.refugeehelp.nl/en/asylum-seeker/153',
        fa: 'https://www.refugeehelp.nl/fa/asylum-seeker/153',
      },
      title: { en: 'Dutch culture and history (RefugeeHelp)', fa: 'فرهنگ و تاریخ هلند، چند مقاله (به فارسی)' },
    },
  ],
  also: 'culture customs etiquette birthday holiday kings day sinterklaas appointment direct tikkie shops opening hours volunteer friends work culture gefeliciteerd فرهنگ آداب رسوم تولد تعطیلات روز پادشاه سینترکلاس قرار ملاقات رک تیکی فروشگاه دوست داوطلبانه محیط کار',
  sections: [
    {
      id: 'people',
      title: { en: 'With friends and neighbours', fa: 'با دوستان و همسایه‌ها' },
      text: {
        en: ['Everyone is different, but these habits help you at the start.'],
        fa: ['هر کسی فرق دارد، ولی دانستن این عادت‌ها در شروع کمک می‌کند.'],
      },
      points: {
        en: [
          'Do not drop by unannounced. Visits are often planned days or weeks before. “Afspraak is afspraak” means a deal is a deal.',
          'At a birthday people often sit in a circle. Say “Gefeliciteerd!” to everyone and bring something small.',
          'Splitting the bill is normal. A Tikkie, a payment request on your phone, is not an insult.',
          'Lunch is often just a cheese sandwich, also at work.',
        ],
        fa: [
          'بی‌خبر به خانهٔ کسی نروید. دیدارها اغلب چند روز یا چند هفته قبل برنامه‌ریزی می‌شود. «Afspraak is afspraak» یعنی قول، قول است.',
          'در تولد معمولاً دور هم دایره‌ای می‌نشینند. به همه بگویید «Gefeliciteerd!» و هدیهٔ کوچکی ببرید.',
          'تقسیم کردن هزینه عادی است. تیکی (Tikkie)، درخواست پرداخت روی گوشی، توهین نیست.',
          'ناهار اغلب فقط یک ساندویچ پنیر است، سر کار هم.',
        ],
      },
      links: [
        refugeeHelp(100740, 'Why time and appointments matter', 'چرا وقت و قرار مهم است'),
        {
          url: 'https://www.cursor.tue.nl/en/background/2025/augustus/week-3/a-quick-guide-to-dutch-etiquette',
          title: { en: 'A quick guide to Dutch etiquette (TU Eindhoven)', fa: 'راهنمای کوتاه آداب هلندی، دانشگاه آیندهوون (به انگلیسی)' },
        },
      ],
      see: [{ href: '/scams', title: { en: 'Fake Tikkies and other scams', fa: 'تیکی جعلی و کلاهبرداری‌های دیگر' } }],
    },
    {
      id: 'work',
      title: { en: 'At work', fa: 'در محیط کار' },
      text: {
        en: [
          'You use first names, also with your manager, and people expect your opinion. Decisions are often made together. Going home on time is fine.',
        ],
        fa: [
          'همه را با اسم کوچک صدا می‌زنند، مدیر را هم، و انتظار دارند نظرتان را بگویید. تصمیم‌ها اغلب با هم گرفته می‌شود. سر وقت به خانه رفتن عادی است.',
        ],
      },
      links: [
        refugeeHelp(100114, 'Dutch work culture', 'فرهنگ کار در هلند'),
        {
          url: 'https://www.welcome-to-nl.nl/work-in-nl/workplace-culture',
          title: { en: 'Welcome to NL: workplace culture', fa: 'Welcome to NL: فرهنگ محیط کار (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'holidays',
      title: { en: 'Days to know', fa: 'روزهای مهم' },
      text: {
        en: ['On a public holiday you are not automatically free. Your contract or collective agreement (cao) decides.'],
        fa: ['در تعطیلات رسمی خودبه‌خود مرخصی ندارید. قرارداد کار یا قرارداد جمعی (cao) تعیین می‌کند.'],
      },
      points: {
        en: [
          'King’s Day, 27 April: orange clothes and flea markets in every town.',
          '4 May, 20:00: two minutes of silence for victims of war. Stand still and be quiet.',
          'Sinterklaas, 5 December: presents for children, who put out a shoe in the weeks before.',
          'New Year’s Eve: friends, oliebollen, and since this year no fireworks of your own.',
        ],
        fa: [
          'روز پادشاه (Koningsdag)، ۲۷ آوریل: لباس نارنجی و بازار دست‌دوم در همهٔ شهرها.',
          '۴ مه، ساعت ۲۰: دو دقیقه سکوت به یاد قربانیان جنگ. بایستید و حرف نزنید.',
          'سینترکلاس (Sinterklaas)، ۵ دسامبر: هدیه برای بچه‌ها، که از چند هفته قبل کفششان را می‌گذارند.',
          'شب سال نو: دورهمی و اولی‌بولن (oliebollen)، و از امسال بدون آتش‌بازی شخصی.',
        ],
      },
      links: [
        refugeeHelp(100628, 'Holidays explained', 'روزهای جشن، با توضیح'),
        {
          url: 'https://www.government.nl/faq/work/public-holidays-in-the-netherlands',
          title: { en: 'Dates of public holidays', fa: 'تاریخ تعطیلات رسمی (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'shops',
      title: { en: 'Shops and paying', fa: 'خرید و پرداخت' },
      text: {
        en: [
          'Shops may be open until 22:00 from Monday to Saturday, but many close earlier. On Sunday it depends on the town. You pay with a debit card or phone. If you pay cash, the total is rounded to 5 cents. Bring bottles and cans back to the shop and you get money for them (statiegeld).',
        ],
        fa: [
          'فروشگاه‌ها از دوشنبه تا شنبه می‌توانند تا ساعت ۲۲ باز باشند، ولی خیلی‌ها زودتر می‌بندند. یکشنبه‌ها به شهر بستگی دارد. با کارت بانکی یا گوشی پرداخت می‌کنید. اگر نقد بدهید، جمع به ۵ سنت گرد می‌شود. برای بطری و قوطی، پول گرو (statiegeld) پس می‌گیرید.',
        ],
      },
      links: [
        {
          url: 'https://www.government.nl/documents/question-and-answer/when-are-shops-open-in-the-netherlands',
          title: { en: 'When shops may be open', fa: 'ساعت کار فروشگاه‌ها (به انگلیسی)' },
        },
        {
          url: 'https://www.holland.com/be_nl/toerisme/reistips/pinautomaten-tikkies-en-fooi-alles-over-geld-in-nederland',
          title: { en: 'Cards, cash and tips (in Dutch)', fa: 'کارت، پول نقد و انعام (به هلندی)' },
        },
      ],
      see: [{ href: '/tips#rubbish', title: { en: 'Rubbish and recycling', fa: 'زباله و بازیافت' } }],
    },
    {
      id: 'meet',
      title: { en: 'Meeting people', fa: 'آشنا شدن با مردم' },
      text: {
        en: [
          'Joining a club or volunteering is the easiest way in, and you practise Dutch. Almost half of the people here volunteer, most of all at sports clubs. Do you wait for a decision on asylum? You may volunteer too, but the organisation needs a declaration from UWV.',
        ],
        fa: [
          'عضو شدن در یک باشگاه یا کار داوطلبانه ساده‌ترین راه است و هلندی هم تمرین می‌کنید. تقریباً نیمی از مردم کار داوطلبانه می‌کنند، بیشتر از همه در باشگاه‌های ورزشی. منتظر جواب پناهندگی هستید؟ شما هم می‌توانید، ولی سازمان باید از UWV تأییدیه بگیرد.',
        ],
      },
      links: [
        {
          url: 'https://www.cbs.nl/nl-nl/nieuws/2026/24/vrijwilligerswerk-blijft-op-niveau-van-voor-de-coronapandemie',
          title: { en: 'CBS: who volunteers (in Dutch)', fa: 'CBS: آمار کار داوطلبانه (به هلندی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/vraag-en-antwoord/asielbeleid/mogen-asielzoekers-vrijwilligerswerk-doen',
          title: { en: 'Volunteering during asylum (in Dutch)', fa: 'کار داوطلبانه در دورهٔ پناهندگی (به هلندی)' },
        },
      ],
      see: [
        { href: '/help#language-coach', title: { en: 'Find a language buddy', fa: 'پیدا کردن همراه زبان' } },
        { href: '/how#learn-dutch', title: { en: 'How do I learn Dutch?', fa: 'چطور هلندی یاد بگیرم؟' } },
      ],
    },
  ],
}
