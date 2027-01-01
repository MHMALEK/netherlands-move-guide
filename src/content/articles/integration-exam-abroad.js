/**
 * The basic exam before someone comes (basisexamen inburgering buitenland). Sources: ind.nl (who, exemptions),
 * naarnederland.nl (registering, fee, package) and netherlandsworldwide.nl (per country).
 * Check again each January: the fee and the list of nationalities. Embassies open and close: link, do not write which.
 */
const NN = 'https://english.naarnederland.nl'
const IND = 'https://ind.nl/en/civic-integration-exam-abroad'

export default {
  slug: 'integration-exam-abroad',
  checked: '2027-01-01',
  figures: 2027,
  title: { en: 'The exam abroad, before you join your partner', fa: 'امتحان هلندی در خارج، قبل از آمدن پیش همسر' },
  summary: {
    en: 'The basic integration exam at the embassy: who needs it, how to learn for it for free, and what comes after.',
    fa: 'امتحان پایهٔ inburgering در سفارت: چه کسی لازم دارد، چطور رایگان برایش بخوانید و بعدش چه می‌شود.',
  },
  short: {
    en: [
      'You may need it if you come to live with your partner and your nationality needs an entry visa (MVV).',
      'You do not need it for work or study, or if your partner is here with a permit for work, study or asylum.',
      'It has 3 parts at level A1, the first level: society, reading and speaking.',
      'It costs €150. The official package to learn with is free.',
      'Passed? Apply for the visa within 1 year, or you have to do the whole exam again.',
    ],
    fa: [
      'شاید لازم باشد اگر برای زندگی با همسرتان می‌آیید و ملیت شما ویزای ورود (MVV) لازم دارد.',
      'برای کار یا تحصیل لازم نیست. اگر همسرتان با اقامت کاری، تحصیلی یا پناهندگی اینجاست هم لازم نیست.',
      '۳ بخش در سطح A1، یعنی اولین سطح، دارد: جامعه، خواندن و حرف زدن.',
      'هزینهٔ آن ۱۵۰ یورو است. بستهٔ رسمی برای یادگیری رایگان است.',
      'قبول شدید؟ تا ۱ سال برای ویزا درخواست بدهید، وگرنه باید کل امتحان را دوباره بدهید.',
    ],
  },
  read: [{ url: `${NN}/`, title: { en: 'Naar Nederland: the official site of the exam', fa: 'Naar Nederland: سایت رسمی امتحان (به انگلیسی)' } }],
  also: 'basisexamen inburgering buitenland civic integration exam abroad embassy consulate partner spouse wife husband mvv visa A1 KNS naar nederland self-study package exempt سفارت کنسولگری همسر ازدواج ویزا ویزای همسر امتحان سفارت امتحان پایه معاف بسته آموزشی تهران آنکارا',
  sections: [
    {
      id: 'who',
      title: { en: 'Do I need it?', fa: 'من لازم دارم؟' },
      points: {
        en: [
          'Yes, usually: your partner is Dutch or lives here for good, and you need an MVV. Spiritual leaders who come to work need it too.',
          'No: you are under 18 or have reached the Dutch state pension age.',
          'No: you are a citizen of the EU, EEA, Switzerland, the United Kingdom, the United States, Canada, Australia, New Zealand, Japan, South Korea, Monaco or Vatican City.',
          'No: your partner has an asylum permit, or a permit that is temporary for this law, such as highly skilled migrant, Blue Card or study.',
          'No: you come for work or study yourself, or already have a Dutch residence permit.',
          'Some diplomas with Dutch also free you. The IND page has the full list.',
        ],
        fa: [
          'معمولاً بله: همسرتان هلندی است یا اینجا ماندگار است، و شما MVV لازم دارید. رهبران دینی که برای کار می‌آیند هم لازم دارند.',
          'نه: زیر ۱۸ سال هستید یا به سن بازنشستگی هلند رسیده‌اید.',
          'نه: شهروند اتحادیهٔ اروپا، EEA، سوئیس، بریتانیا، آمریکا، کانادا، استرالیا، نیوزیلند، ژاپن، کرهٔ جنوبی، موناکو یا واتیکان هستید.',
          'نه: همسرتان اقامت پناهندگی دارد، یا اقامتی که در این قانون موقت است، مثل هایلی اسکیلد، بلوکارت یا تحصیل.',
          'نه: خودتان برای کار یا تحصیل می‌آیید، یا همین حالا اقامت هلند دارید.',
          'بعضی مدرک‌های تحصیلی با زبان هلندی هم شما را معاف می‌کند. فهرست کامل در صفحهٔ IND است.',
        ],
      },
      links: [
        { url: IND, title: { en: 'IND: who needs it and who does not', fa: 'IND: چه کسی لازم دارد و چه کسی نه (به انگلیسی)' } },
        { url: 'https://ind.nl/en/temporary-residence-purposes-under-the-civic-integration-act', title: { en: 'IND: which permits are temporary for this', fa: 'IND: کدام اقامت‌ها اینجا موقت است (به انگلیسی)' } },
      ],
    },
    {
      id: 'parts',
      title: { en: 'What is in the exam?', fa: 'در امتحان چه می‌آید؟' },
      points: {
        en: [
          'Society (KNS): questions with photos about living in the Netherlands. All questions are in the package, so you can learn them.',
          'Reading: short, simple texts.',
          'Speaking: you answer questions and finish sentences.',
          'You do it on a computer at the embassy. Count on about 2 hours.',
          'You need a 6 or higher for each part.',
        ],
        fa: [
          'جامعه (KNS): سؤال با عکس دربارهٔ زندگی در هلند. همهٔ سؤال‌ها در بسته هست، پس می‌توانید یادشان بگیرید.',
          'خواندن: متن‌های کوتاه و ساده.',
          'حرف زدن: به سؤال‌ها جواب می‌دهید و جمله‌ها را کامل می‌کنید.',
          'در سفارت با کامپیوتر امتحان می‌دهید. حدود ۲ ساعت حساب کنید.',
          'از هر بخش باید نمرهٔ ۶ یا بالاتر بگیرید.',
        ],
      },
      links: [{ url: `${NN}/learning-for-the-exam`, title: { en: 'The parts, and how to learn', fa: 'بخش‌ها و روش یادگیری (به انگلیسی)' } }],
    },
    {
      id: 'learn',
      title: { en: 'How do I learn for it, for free?', fa: 'چطور رایگان برایش بخوانم؟' },
      steps: {
        en: [
          'Download the official self-study package: a film, a photo book, a workbook and sound. It comes in many languages.',
          'You can also follow its lessons online with a free account.',
          'You do not need to be able to read already: the package starts from nothing.',
          'Do a little every day, and say everything out loud. Speaking is hard to learn silently.',
          'You do not have to follow a course. A paid one can help, but nobody can sell you a guarantee.',
        ],
        fa: [
          'بستهٔ رسمی خودآموز را دانلود کنید: فیلم، کتاب عکس، کتاب تمرین و صدا. به زبان‌های زیادی هست.',
          'با حساب رایگان می‌توانید درس‌ها را اینترنتی هم دنبال کنید.',
          'لازم نیست از قبل خواندن بلد باشید: بسته از صفر شروع می‌کند.',
          'هر روز کمی بخوانید و همه‌چیز را بلند بگویید. حرف زدن را نمی‌شود در سکوت یاد گرفت.',
          'کلاس رفتن اجباری نیست. کلاس پولی می‌تواند کمک کند، ولی کسی نمی‌تواند قبولی را تضمین کند.',
        ],
      },
      links: [{ url: `${NN}/self-study-package`, title: { en: 'The free self-study package', fa: 'بستهٔ خودآموز رایگان (به انگلیسی)' } }],
      see: [{ href: '/articles/learn-dutch#online', title: { en: 'More free ways to learn at home', fa: 'راه‌های رایگان دیگر در خانه' } }],
    },
    {
      id: 'register',
      title: { en: 'How do I register?', fa: 'چطور ثبت‌نام کنم؟' },
      steps: {
        en: [
          'Register online with DUO and pay €150. On paper it can take up to 10 weeks.',
          'You get a confirmation with your number, within 5 working days.',
          'Make the appointment at the Dutch embassy or consulate yourself. Look up your country first: it says how, and what to bring.',
          'No Dutch embassy in your country? Choose the nearest one. You may need a visa to travel there.',
          'You can only do it inside the EU if you live in the EU.',
        ],
        fa: [
          'اینترنتی در DUO ثبت‌نام کنید و ۱۵۰ یورو بپردازید. با کاغذ ممکن است تا ۱۰ هفته طول بکشد.',
          'تا ۵ روز کاری تأییدیه با شمارهٔ شما می‌آید.',
          'خودتان از سفارت یا کنسولگری هلند وقت بگیرید. اول کشور خودتان را پیدا کنید: نوشته چطور و چه چیزی همراه ببرید.',
          'کشورتان سفارت هلند ندارد؟ نزدیک‌ترین را انتخاب کنید. شاید برای رفتن به آنجا ویزا لازم باشد.',
          'داخل اتحادیهٔ اروپا فقط وقتی می‌شود که در اتحادیهٔ اروپا زندگی کنید.',
        ],
      },
      links: [
        { url: `${NN}/registering-for-the-exam`, title: { en: 'Register with DUO', fa: 'ثبت‌نام در DUO (به انگلیسی)' } },
        { url: 'https://www.netherlandsworldwide.nl/civic-integration-exam-abroad', title: { en: 'The exam in your country', fa: 'امتحان در کشور شما (به انگلیسی)' } },
      ],
    },
    {
      id: 'after',
      title: { en: 'Passed, or not', fa: 'قبول شدم، یا نشدم' },
      points: {
        en: [
          'The result comes by email within 8 weeks, as a PDF.',
          'Passed: send the PDF with the application for the MVV, within 1 year.',
          'One part not passed: you only do and pay for that part again. The parts you passed stay valid until you have them all.',
          'Cannot do it because of illness, or after trying hard? You can ask the IND for that in your MVV application. If you are ill, tell the embassy first: a doctor they choose examines you.',
          'This is not the end: after you arrive, you usually have to go on with Dutch here.',
        ],
        fa: [
          'نتیجه تا ۸ هفته با ایمیل می‌آید، به شکل PDF.',
          'قبول شدید: PDF را با درخواست MVV بفرستید، تا ۱ سال.',
          'یک بخش را قبول نشدید: فقط همان بخش را دوباره می‌دهید و می‌پردازید. بخش‌های قبول‌شده تا وقتی همه کامل شود معتبر می‌ماند.',
          'به خاطر بیماری نمی‌توانید، یا زیاد تلاش کرده‌اید و نشده؟ در درخواست MVV می‌توانید از IND معافیت بخواهید. اگر بیمارید اول به سفارت بگویید: پزشکی که آن‌ها تعیین می‌کنند شما را معاینه می‌کند.',
          'این پایان کار نیست: بعد از آمدن معمولاً باید هلندی را اینجا ادامه بدهید.',
        ],
      },
      links: [{ url: IND, title: { en: 'IND: the result, and asking to skip the exam', fa: 'IND: نتیجه، و درخواست معافیت (به انگلیسی)' } }],
      see: [
        { href: '/partner', title: { en: 'Plan: coming for your partner', fa: 'برنامه: آمدن پیش همسر' } },
        { href: '/articles/do-i-have-to-integrate', title: { en: 'Do I have to integrate after I arrive?', fa: 'بعد از آمدن باید inburgering را بگذرانم؟' } },
      ],
    },
  ],
}
