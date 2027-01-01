import { refugeeHelp } from '../refugeeHelp.js'

export default {
  slug: 'mental-health',
  checked: '2027-01-01',
  title: {
    en: 'I am not doing well. Who can I talk to?',
    fa: 'حالم خوب نیست. با چه کسی حرف بزنم؟',
  },
  summary: {
    en: 'Help right now, lines where someone listens, and how to get a psychologist.',
    fa: 'کمک فوری، شماره‌هایی که کسی گوش می‌دهد، و راه رسیدن به روان‌شناس.',
  },
  short: {
    en: [
      'Do you think about suicide? Call \u2066113\u2069 now, or chat at 113.nl. Free, anonymous, day and night.',
      'In danger at this moment: \u2066112\u2069.',
      'Many people feel lonely, sad or afraid after moving. It is not a weakness, and you do not have to wait until it is very bad.',
      'Your GP is the way to all other help. The talk is confidential: the GP may not tell your employer or the IND without your permission.',
    ],
    fa: [
      'به خودکشی فکر می‌کنید؟ همین حالا به \u2066113\u2069 زنگ بزنید یا در \u2066113.nl\u2069 چت کنید. رایگان، بدون نام، شبانه‌روزی.',
      'همین لحظه در خطر هستید: \u2066112\u2069.',
      'خیلی‌ها بعد از مهاجرت احساس تنهایی، غم یا ترس دارند. ضعف نیست، و لازم نیست صبر کنید تا خیلی بد شود.',
      'پزشک خانواده راه رسیدن به همهٔ کمک‌های دیگر است. حرف‌هایتان محرمانه است: پزشک بدون اجازهٔ شما نباید به کارفرما یا IND چیزی بگوید.',
    ],
  },
  read: [
    { url: 'https://www.113.nl/english', title: { en: '113: call or chat in English', fa: '113: تماس یا چت (به انگلیسی)' } },
    refugeeHelp(100673, 'Organisations for your mental health', 'سازمان‌هایی که به سلامت روان کمک می‌کنند'),
  ],
  also: 'psychologist therapy depression anxiety stress panic trauma ptsd suicide crisis lonely homesick burnout ggz poh psycholoog psychiater 113 luisterlijn mind help talk روانشناس روانپزشک افسردگی اضطراب استرس ترس تنهایی دلتنگی غربت خودکشی بحران مشاوره رایگان تروما فرسودگی',
  sections: [
    {
      id: 'now',
      title: { en: 'It is very bad right now', fa: 'همین حالا حالم خیلی بد است' },
      points: {
        en: [
          'Thoughts of suicide: call \u2066113\u2069, or chat at 113.nl in Dutch or English. You do not have to give your real name.',
          'Danger to you or someone else: call \u2066112\u2069.',
          'You or someone near you is in a crisis, for example sees or hears things that are not there? Call the GP, or the out-of-hours GP at night. They can send the crisis team.',
          'Do not stay alone. Call someone you trust, or go to them.',
          'You worry about someone else? Ask it openly: “Do you think about suicide?” Asking does not make it worse. You can call 113 for advice too.',
        ],
        fa: [
          'فکر خودکشی: به \u2066113\u2069 زنگ بزنید یا در \u2066113.nl\u2069 به هلندی یا انگلیسی چت کنید. لازم نیست نام واقعی‌تان را بگویید.',
          'خطر برای شما یا کس دیگر: به \u2066112\u2069 زنگ بزنید.',
          'خودتان یا کسی نزدیک شما در بحران است، مثلاً چیزهایی می‌بیند یا می‌شنود که نیست؟ به پزشک خانواده زنگ بزنید، یا شب به پزشک شب و آخر هفته. می‌توانند تیم بحران را بفرستند.',
          'تنها نمانید. به کسی که به او اعتماد دارید زنگ بزنید یا پیش او بروید.',
          'نگران کس دیگری هستید؟ رک بپرسید: «به خودکشی فکر می‌کنی؟» پرسیدن حالش را بدتر نمی‌کند. برای راهنمایی خودتان هم می‌توانید به ۱۱۳ زنگ بزنید.',
        ],
      },
      links: [
        { url: 'https://www.113.nl/english', title: { en: '113: call or chat', fa: '113: تماس یا چت (به انگلیسی)' } },
        { url: 'https://www.thuisarts.nl/dutch-healthcare/in-case-of-emergency', title: { en: 'A mental health crisis', fa: 'بحران روحی (به انگلیسی)' } },
      ],
      see: [{ href: '/urgent-help', title: { en: 'All urgent numbers', fa: 'همهٔ شماره‌های فوری' } }],
    },
    {
      id: 'talk',
      title: { en: 'I just want to talk to someone', fa: 'فقط می‌خواهم با کسی حرف بزنم' },
      points: {
        en: [
          'De Luisterlijn: \u2066088-0767000\u2069, day and night, anonymous. Someone listens, without advice. You pay the normal price of a call. Ask first if they speak your language.',
          'MIND Hulplijn: \u20660900-1450\u2069, on weekdays from 9 to 21. Advice from people who know about mental health. You pay the normal price of a call.',
          'Free and for young people: @ease (12 to 25) and In je bol (16 to 27).',
          'For refugees: Wereldpsychologen offers free online talks with a psychologist.',
          'At university or work? Ask for the student psychologist, or the confidential adviser (vertrouwenspersoon).',
        ],
        fa: [
          'De Luisterlijn: \u2066088-0767000\u2069، شبانه‌روزی و بدون نام. کسی گوش می‌دهد و نصیحت نمی‌کند. هزینه‌اش مثل تماس معمولی است. اول بپرسید به زبان شما حرف می‌زنند یا نه.',
          'MIND Hulplijn: \u20660900-1450\u2069، روزهای کاری از ۹ تا ۲۱. راهنمایی از کسانی که سلامت روان را می‌شناسند. هزینه‌اش مثل تماس معمولی است.',
          'رایگان و برای جوان‌ها: ‎@ease (۱۲ تا ۲۵ سال) و In je bol (۱۶ تا ۲۷ سال).',
          'برای پناهنده‌ها: Wereldpsychologen گفت‌وگوی آنلاین رایگان با روان‌شناس دارد.',
          'دانشجو هستید یا کار می‌کنید؟ سراغ روان‌شناس دانشگاه یا مشاور محرمانهٔ محل کار (vertrouwenspersoon) را بگیرید.',
        ],
      },
      links: [
        refugeeHelp(100673, 'The whole list, with links', 'فهرست کامل با لینک'),
        { url: 'https://www.deluisterlijn.nl', title: { en: 'De Luisterlijn (in Dutch)', fa: 'De Luisterlijn (به هلندی)' } },
        { url: 'https://mindhulplijn.nl', title: { en: 'MIND Hulplijn (in Dutch)', fa: 'MIND Hulplijn (به هلندی)' } },
      ],
    },
    {
      id: 'gp',
      title: { en: 'How do I ask the GP?', fa: 'چطور به پزشک خانواده بگویم؟' },
      points: {
        en: [
          'Ask for a longer appointment. You can just say: “It is about how I feel.”',
          'Tell how you sleep, eat and work, and how long it has been going on. Say it if you think about death. The GP is used to this.',
          'Most practices have a mental health worker (POH-GGZ). You can have a few longer talks there, without costs for your eigen risico.',
          'Is that not enough? Ask for a referral to a psychologist.',
          'Too hard to say? Write it down and give the paper to the doctor.',
        ],
        fa: [
          'وقت طولانی‌تر بخواهید. کافی است بگویید: «دربارهٔ حال روحی‌ام است.»',
          'بگویید خواب، غذا و کارتان چطور است و از کی این‌طور شده. اگر به مرگ فکر می‌کنید، بگویید. پزشک با این حرف‌ها آشناست.',
          'بیشتر مطب‌ها همکاری برای سلامت روان دارند (POH-GGZ). می‌توانید چند گفت‌وگوی طولانی‌تر با او داشته باشید و جزو eigen risico نیست.',
          'کافی نیست؟ معرفی‌نامه برای روان‌شناس بخواهید.',
          'گفتنش سخت است؟ بنویسید و کاغذ را به پزشک بدهید.',
        ],
      },
      links: [{ url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/geestelijke-gezondheidszorg/waar-vind-ik-hulp-bij-psychische-problemen', title: { en: 'Where to find help (in Dutch)', fa: 'کجا کمک بگیریم (به هلندی)' } }],
      see: [{ href: '/articles/gp-not-taken-seriously#not-heard', title: { en: 'The GP does not listen. What do I say?', fa: 'پزشک گوش نمی‌دهد. چه بگویم؟' } }],
    },
    {
      id: 'psychologist',
      title: { en: 'A psychologist: costs and waiting', fa: 'روان‌شناس: هزینه و انتظار' },
      points: {
        en: [
          'With a referral from the GP, the basic insurance pays for treatment of a mental illness. It counts for your eigen risico.',
          'Ask two things before the first talk: does the psychologist have a contract with my insurer, and do I pay a part myself?',
          'Without a referral, or for things like stress or a relationship, you often pay everything.',
          'The aim is a first talk within 4 weeks, and treatment within 10 weeks after that. It often takes longer.',
          'Too long? Call your insurer and ask for “wachtlijstbemiddeling”. Ask the GP for talks with the POH-GGZ while you wait.',
          'Look for someone who speaks your language, also online. Check first that your insurer pays for that person.',
        ],
        fa: [
          'با معرفی‌نامهٔ پزشک خانواده، بیمهٔ پایه پول درمان بیماری روانی را می‌دهد. جزو eigen risico است.',
          'قبل از جلسهٔ اول دو چیز بپرسید: روان‌شناس با بیمهٔ من قرارداد دارد؟ بخشی با خودم است؟',
          'بدون معرفی‌نامه، یا برای چیزهایی مثل استرس و رابطه، بیشتر وقت‌ها همه‌اش با خودتان است.',
          'قرار است گفت‌وگوی اول تا ۴ هفته باشد و درمان تا ۱۰ هفته بعد از آن. بیشتر وقت‌ها طولانی‌تر می‌شود.',
          'خیلی طول می‌کشد؟ به بیمه زنگ بزنید و «wachtlijstbemiddeling» بخواهید. در این مدت از پزشک گفت‌وگو با POH-GGZ بخواهید.',
          'دنبال کسی بگردید که به زبان شما حرف بزند، آنلاین هم می‌شود. اول ببینید بیمه پول او را می‌دهد یا نه.',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/onderwerpen/geestelijke-gezondheidszorg/vraag-en-antwoord/vergoeding-ggz', title: { en: 'Who pays for treatment (in Dutch)', fa: 'پول درمان با کیست (به هلندی)' } },
        { url: 'https://www.rijksoverheid.nl/onderwerpen/zorgverzekering/vraag-en-antwoord/krijg-ik-te-maken-met-wachttijden-als-ik-zorg-nodig-heb', title: { en: 'Waiting times (in Dutch)', fa: 'زمان انتظار (به هلندی)' } },
      ],
    },
    {
      id: 'child',
      title: { en: 'My child is not doing well', fa: 'حال بچه‌ام خوب نیست' },
      points: {
        en: [
          'Talk to the teacher and the GP. Both know this from other children who moved.',
          'Your municipality arranges help for children under 18 (jeugdhulp). You get it through the GP, the youth doctor or the local team.',
          'You pay no part of this help yourself.',
          'Young people can also go to @ease, without an appointment and for free.',
        ],
        fa: [
          'با معلم و پزشک خانواده حرف بزنید. هر دو این را از بچه‌های مهاجر دیگر می‌شناسند.',
          'کمک به بچه‌های زیر ۱۸ سال (jeugdhulp) با شهرداری است. از راه پزشک خانواده، پزشک نوجوانان یا تیم محله می‌گیرید.',
          'برای این کمک پولی از شما نمی‌گیرند.',
          'نوجوان‌ها می‌توانند بدون وقت قبلی و رایگان به @ease هم بروند.',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/jeugdhulp/hulp-vinden-voor-kind-4-18-jaar', title: { en: 'Help for a child from 4 to 18 (in Dutch)', fa: 'کمک برای بچهٔ ۴ تا ۱۸ سال (به هلندی)' } },
        refugeeHelp(100673, 'Help for children and young people', 'کمک برای کودکان و نوجوانان'),
      ],
    },
    {
      id: 'not-safe',
      title: { en: 'I am not safe at home', fa: 'در خانه امن نیستم' },
      points: {
        en: [
          'In danger now: call \u2066112\u2069.',
          'Veilig Thuis: \u20660800-2000\u2069, free, day and night. Advice about violence, threats or control, for you or someone else. You do not have to give your name.',
          'Your permit depends on your partner? There can be a permit of your own. Do not stay only for that reason.',
        ],
        fa: [
          'همین حالا در خطر هستید: به \u2066112\u2069 زنگ بزنید.',
          'Veilig Thuis: \u20660800-2000\u2069، رایگان و شبانه‌روزی. راهنمایی دربارهٔ خشونت، تهدید یا کنترل، برای خودتان یا کس دیگر. لازم نیست نامتان را بگویید.',
          'اقامتتان به همسرتان وصل است؟ شاید بتوانید اقامت مستقل بگیرید. فقط به این دلیل نمانید.',
        ],
      },
      links: [{ url: 'https://veiligthuis.nl/en/', title: { en: 'Veilig Thuis', fa: 'Veilig Thuis (به انگلیسی)' } }],
      see: [
        { href: '/help#safe-home', title: { en: 'Help with violence at home', fa: 'کمک در برابر خشونت خانگی' } },
        { href: '/articles/family-and-marriage#safe', title: { en: 'Violence in the family, and the law', fa: 'خشونت در خانواده و قانون' } },
      ],
    },
  ],
}
