/** Look up each January: the legal maximum of collection costs (words.js and letters.js use it too) and the rules for municipal debt help. */
const LOKET = 'https://www.juridischloket.nl/schulden-en-incasso'

export default {
  slug: 'bills-and-debts',
  checked: '2027-01-01',
  figures: 2027,
  title: { en: 'Overdue bills and debts: what happens, and who helps?', fa: 'قبض عقب‌افتاده و بدهی: چه می‌شود و چه کسی کمک می‌کند؟' },
  summary: {
    en: 'What to do first, what a collector or bailiff may and may not do, and free help from your municipality.',
    fa: 'اول چه کار کنید، شرکت وصول طلب و مأمور اجرا چه اجازه‌ای دارند، و کمک رایگان شهرداری.',
  },
  short: {
    en: [
      'Open every letter, and call before the last day. Almost everyone accepts a plan to pay in parts.',
      'Start with rent, energy, water and health insurance. There you can lose the most.',
      'A company may only ask extra costs after a reminder that gives you 14 days to pay.',
      'For a normal bill, a bailiff needs a decision from a judge before taking your money or things.',
      'Your municipality helps with debts for free. Never pay anyone for debt help.',
    ],
    fa: [
      'همهٔ نامه‌ها را باز کنید و قبل از آخرین مهلت زنگ بزنید. تقریباً همه پرداخت قسطی را قبول می‌کنند.',
      'از اجاره، انرژی، آب و بیمهٔ درمانی شروع کنید. آنجا بیشترین ضرر را می‌کنید.',
      'شرکت فقط بعد از یادآوری با ۱۴ روز مهلت می‌تواند هزینهٔ اضافه بخواهد.',
      'برای یک قبض معمولی، مأمور اجرا (deurwaarder) بدون حکم قاضی نمی‌تواند پول یا وسایل شما را بگیرد.',
      'شهرداری برای بدهی رایگان کمک می‌کند. هیچ‌وقت برای کمک در بدهی به کسی پول ندهید.',
    ],
  },
  also: 'debt debts overdue bill bills late payment behind money problems collector collection costs incasso incassokosten deurwaarder bailiff seizure beslag schulden schuldhulpverlening rent arrears betalingsachterstand eviction بدهی قرض قبض عقب افتاده پول ندارم طلبکار شرکت وصول طلب مأمور اجرا توقیف حقوق کمک شهرداری قطع برق تخلیه',
  sections: [
    {
      id: 'today',
      title: { en: 'What do I do first?', fa: 'اول چه کار کنم؟' },
      steps: {
        en: [
          'Put all letters together. Write down who, how much and the last date.',
          'Begin with rent, energy, water and health insurance.',
          'Call or email each one: say you want to pay, and how much you can pay each month.',
          'Ask for the agreement in writing, and only promise what you can keep.',
          'Look if you miss an allowance. Many people do not ask for what they can get.',
          'Is it too much to solve alone? Call Geldfit for free: \u20660800-8115\u2069.',
        ],
        fa: [
          'همهٔ نامه‌ها را کنار هم بگذارید. بنویسید به چه کسی، چقدر و تا کی.',
          'از اجاره، انرژی، آب و بیمهٔ درمانی شروع کنید.',
          'به هر کدام زنگ یا ایمیل بزنید: بگویید می‌خواهید بپردازید و ماهی چقدر می‌توانید.',
          'توافق را کتبی بخواهید و فقط قولی بدهید که می‌توانید نگه دارید.',
          'ببینید کمک‌هزینه‌ای را جا نگذاشته‌اید. خیلی‌ها چیزی را که حقشان است نمی‌خواهند.',
          'تنهایی حل نمی‌شود؟ رایگان به Geldfit زنگ بزنید: \u20660800-8115\u2069.',
        ],
      },
      links: [{ url: 'https://geldfit.nl/english/', title: { en: 'Geldfit in English', fa: 'صفحهٔ Geldfit (به انگلیسی)' } }],
      see: [
        { href: '/how#cannot-pay', title: { en: 'I cannot pay one bill', fa: 'یک قبض را نمی‌توانم بدهم' } },
        { href: '/articles/which-allowances', title: { en: 'Which allowances can I get?', fa: 'چه کمک‌هزینه‌هایی می‌توانم بگیرم؟' } },
      ],
    },
    {
      id: 'costs',
      title: { en: 'They ask extra collection costs. Is that allowed?', fa: 'هزینهٔ اضافه می‌خواهند. اجازه دارند؟' },
      points: {
        en: [
          'First they must send a reminder. It gives you 14 days to pay and says how high the costs will be. No such letter? Then you do not owe the costs.',
          'You pay within those 14 days: no extra costs.',
          'After that, the law sets a maximum: 15% of the first €2,500, and at least €40.',
          'The collection agency must be in the official register. If it is not, you owe no extra costs, but you still owe the bill.',
          'For taxes and other government bills there are other rules.',
        ],
        fa: [
          'اول باید یادآوری بفرستند. در آن ۱۴ روز مهلت می‌دهند و می‌نویسند هزینه چقدر می‌شود. چنین نامه‌ای نیامده؟ پس هزینهٔ اضافه را بدهکار نیستید.',
          'در همان ۱۴ روز بپردازید: هزینهٔ اضافه ندارد.',
          'بعد از آن قانون سقف دارد: ۱۵٪ از ۲۵۰۰ یوروی اول، و دست‌کم ۴۰ یورو.',
          'شرکت وصول طلب باید در فهرست رسمی باشد. اگر نیست، هزینهٔ اضافه را بدهکار نیستید، ولی خود قبض را چرا.',
          'برای مالیات و قبض‌های دیگر دولت قانون دیگری هست.',
        ],
      },
      links: [
        { url: `${LOKET}/incasso-en-betalingsachterstand/incassokosten/`, title: { en: 'Juridisch Loket: collection costs (in Dutch)', fa: 'Juridisch Loket: هزینهٔ وصول طلب (به هلندی)' } },
        { url: 'https://www.justis.nl/registers/register-incassodienstverlening', title: { en: 'The register of agencies (in Dutch)', fa: 'فهرست رسمی شرکت‌ها (به هلندی)' } },
      ],
      see: [{ href: '/letters', title: { en: 'I got a letter: is it real?', fa: 'نامه گرفته‌ام: واقعی است؟' } }],
    },
    {
      id: 'bailiff',
      title: { en: 'A bailiff writes or comes to my door', fa: 'مأمور اجرا نامه داده یا آمده دم در' },
      points: {
        en: [
          'You get a dagvaarding? That calls you to court. Go there or answer, because the judge can decide without you. Get legal advice this week.',
          'After a judge’s decision, a bailiff can take a part of your pay or the money in your bank account.',
          'For taxes and other government bills they can often do this without a judge.',
          'You always keep a part to live on (beslagvrije voet): at least 95% of the social assistance amount for your situation.',
          'You think you keep too little? Check it and tell the bailiff, if you can within 4 weeks.',
        ],
        fa: [
          'dagvaarding گرفته‌اید؟ یعنی به دادگاه خوانده شده‌اید. بروید یا جواب بدهید، چون قاضی بدون شما هم تصمیم می‌گیرد. همین هفته مشاورهٔ حقوقی بگیرید.',
          'بعد از حکم قاضی، مأمور اجرا می‌تواند بخشی از حقوق یا پول حساب بانکی شما را بردارد.',
          'برای مالیات و قبض‌های دیگر دولت اغلب بدون قاضی هم می‌توانند.',
          'همیشه بخشی برای زندگی به شما می‌ماند (beslagvrije voet): دست‌کم ۹۵٪ مبلغ bijstand برای وضعیت شما.',
          'فکر می‌کنید کمتر مانده؟ حساب کنید و به مأمور اجرا بگویید، اگر می‌توانید تا ۴ هفته.',
        ],
      },
      links: [
        { url: 'https://www.nibud.nl/onderwerpen/geldproblemen/schuldregelingen/', title: { en: 'Nibud: what a bailiff may take (in Dutch)', fa: 'Nibud: مأمور اجرا چه چیزی را می‌تواند بردارد (به هلندی)' } },
        { url: 'https://www.uwbeslagvrijevoet.nl/', title: { en: 'Work out what you keep (in Dutch)', fa: 'حساب کنید چقدر برایتان می‌ماند (به هلندی)' } },
      ],
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal advice', fa: 'مشاورهٔ حقوقی رایگان' } }],
    },
    {
      id: 'municipality',
      title: { en: 'Free debt help from the municipality', fa: 'کمک رایگان شهرداری برای بدهی' },
      points: {
        en: [
          'For people of 18 and older who live in the municipality and have a valid permit. Search for “schuldhulpverlening” and the name of your town.',
          'The first talk is within 4 weeks. Within 3 days if you will lose your home, or your energy or water will be cut off.',
          'They talk to everyone you owe money to, and make one plan with you. You get a fixed amount to live on.',
          'A plan usually takes 18 months. What is left after that is often forgiven.',
          'Will you be put out of your home soon? A judge can give you up to 6 months of rest. Ask for it in the first talk.',
          'The municipality may write or call you itself when your rent, energy, water or health insurance is late. That is meant to help you.',
        ],
        fa: [
          'برای کسی که ۱۸ سال یا بیشتر دارد، در همان شهر زندگی می‌کند و اقامت معتبر دارد. «schuldhulpverlening» را با اسم شهرتان جست‌وجو کنید.',
          'گفت‌وگوی اول تا ۴ هفته است. تا ۳ روز، اگر خانه را از دست می‌دهید یا انرژی یا آب قطع می‌شود.',
          'آن‌ها با همهٔ طلبکارها حرف می‌زنند و با شما یک برنامه می‌سازند. مبلغ ثابتی برای زندگی می‌گیرید.',
          'برنامه معمولاً ۱۸ ماه طول می‌کشد. چیزی که بعد از آن می‌ماند اغلب بخشیده می‌شود.',
          'به‌زودی از خانه بیرونتان می‌کنند؟ قاضی می‌تواند تا ۶ ماه فرصت بدهد. در گفت‌وگوی اول این را بخواهید.',
          'وقتی اجاره، انرژی، آب یا بیمهٔ درمانی عقب بیفتد، شاید خود شهرداری نامه بدهد یا زنگ بزند. این برای کمک به شماست.',
        ],
      },
      links: [
        { url: `${LOKET}/schulden-oplossen/schuldhulpverlening-gemeente/`, title: { en: 'How debt help works (in Dutch)', fa: 'کمک برای بدهی چطور است (به هلندی)' } },
        { url: 'https://www.rijksoverheid.nl/onderwerpen/schulden/vraag-en-antwoord/schuldhulpverlening-aanvragen', title: { en: 'Asking for debt help (in Dutch)', fa: 'درخواست کمک برای بدهی (به هلندی)' } },
      ],
      see: [{ href: '/help#geldfit', title: { en: 'Who helps with money', fa: 'چه کسی برای پول کمک می‌کند' } }],
    },
    {
      id: 'low-income',
      title: { en: 'Little income: what else can I ask for?', fa: 'درآمد کم: دیگر چه کمکی هست؟' },
      points: {
        en: [
          'Ask the municipality if you can skip the local taxes (kwijtschelding).',
          'Ask for help for children, such as swimming lessons or sport. Each town has its own rules.',
          'A cost you could not expect, such as a broken washing machine: bijzondere bijstand may pay it.',
          'You have a temporary permit? Ask the IND or a lawyer before you ask for any kind of bijstand. It can have consequences for your permit.',
          'The food bank helps if there is no money left for food.',
        ],
        fa: [
          'از شهرداری بپرسید می‌توانید مالیات محلی را ندهید یا نه (kwijtschelding).',
          'برای بچه‌ها کمک بخواهید، مثل کلاس شنا یا ورزش. هر شهر قانون خودش را دارد.',
          'هزینه‌ای که انتظارش را نداشتید، مثل خراب شدن ماشین لباسشویی: شاید bijzondere bijstand آن را بدهد.',
          'اقامت موقت دارید؟ قبل از درخواست هر نوع bijstand از IND یا وکیل بپرسید. ممکن است برای اقامتتان پیامد داشته باشد.',
          'اگر پولی برای خوراک نمانده، بانک غذا کمک می‌کند.',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/onderwerpen/armoedebestrijding/vraag-en-antwoord/kan-ik-ondersteuning-krijgen-bij-een-laag-inkomen', title: { en: 'Help with a low income (in Dutch)', fa: 'کمک برای درآمد کم (به هلندی)' } },
        { url: 'https://ind.nl/en/benefits-from-public-funds', title: { en: 'IND: benefits and your permit', fa: 'IND: کمک‌های دولت و اقامت شما (به انگلیسی)' } },
      ],
      see: [{ href: '/help#food-bank', title: { en: 'Food bank', fa: 'بانک غذا' } }],
    },
    {
      id: 'careful',
      title: { en: 'What makes it worse', fa: 'چه چیزی بدترش می‌کند' },
      points: {
        en: [
          'A new loan to pay an old debt. It is often expensive, and then you have two.',
          'Someone who asks money to solve your debts. Real help is free.',
          'A message with a payment link from a “bailiff” or “collector”. Look up the number yourself and call first.',
          'Stopping your health insurance payment. You then pay more each month, and the debt stays.',
        ],
        fa: [
          'وام تازه برای دادن بدهی قدیمی. اغلب گران است و بعد دو بدهی دارید.',
          'کسی که برای حل بدهی پول می‌خواهد. کمک واقعی رایگان است.',
          'پیامی با لینک پرداخت از «مأمور اجرا» یا «شرکت وصول». شماره را خودتان پیدا کنید و اول زنگ بزنید.',
          'ندادن پول بیمهٔ درمانی. بعد هر ماه بیشتر می‌دهید و بدهی هم می‌ماند.',
        ],
      },
      links: [{ url: 'https://www.nibud.nl/onderwerpen/geldproblemen/schuldregelingen/', title: { en: 'Nibud: getting out of debt (in Dutch)', fa: 'Nibud: خلاص شدن از بدهی (به هلندی)' } }],
      see: [{ href: '/articles/health-insurance-explained#cannot-pay', title: { en: 'Behind with your health insurance', fa: 'عقب‌افتادن پول بیمهٔ درمانی' } }],
    },
  ],
}
