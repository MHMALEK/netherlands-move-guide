/**
 * The hourly maximums and percentages change each 1 January: rijksoverheid.nl, "Bedragen kinderopvangtoeslag 2027".
 * The example is our own sum: 90 hours x (€12 - percentage x €11.60), with the percentages for a first child at a joint
 * income of €72,000 (96%), €100,000 (79.4%), €120,000 (67.8%) and €180,000 (39.1%).
 * The €12 is an example too: the average was €11.62 in the second quarter of 2026 (ministry), no average of 2027 exists yet.
 * Waiting times: the yearly study for the ministry (Wachttijdenonderzoek, April 2026) and the letter of 26 May 2026.
 * Who has a right to the allowance stays in which-allowances.js#childcare and #permit.
 */
const T = 'https://www.belastingdienst.nl/wps/wcm/connect'
const Q = 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord'

export default {
  slug: 'childcare-and-costs',
  checked: '2027-01-01',
  figures: 2027,
  title: { en: 'Childcare: which kind, and what does it cost?', fa: 'مهدکودک: کدام نوع، و چقدر هزینه دارد؟' },
  summary: {
    en: 'Daycare, childminder or after-school care, what you pay yourself, finding a place and the contract.',
    fa: 'مهدکودک، پرستار یا مراقبت بعد از مدرسه، سهمی که خودتان می‌دهید، پیدا کردن جا و قرارداد.',
  },
  short: {
    en: [
      'Before age 4 there is daycare (dagopvang) or a childminder (gastouder). From age 4, after school, there is BSO.',
      'You pay the full price each month. If both parents work or study, a large part comes back as childcare allowance (kinderopvangtoeslag).',
      'With a low income you pay a small part yourself. With a high income it can be more than half.',
      'If one of you stays at home, you usually get no allowance. Ask your gemeente about playgroup hours for toddlers.',
      'Register early. Parents do so about 7 months before the first day on average.',
    ],
    fa: [
      'قبل از ۴ سالگی مهدکودک (dagopvang) یا پرستار (gastouder) هست. از ۴ سالگی، بعد از مدرسه، BSO هست.',
      'هر ماه کل قیمت را می‌پردازید. اگر پدر و مادر هر دو کار می‌کنند یا درس می‌خوانند، بخش بزرگی با کمک‌هزینهٔ مهدکودک (kinderopvangtoeslag) برمی‌گردد.',
      'با درآمد کم، سهم خودتان کوچک است. با درآمد زیاد ممکن است بیشتر از نصف باشد.',
      'اگر یکی از شما در خانه است، معمولاً کمک‌هزینه نمی‌گیرید. از شهرداری دربارهٔ ساعت‌های بازی و آموزش برای خردسالان بپرسید.',
      'زود ثبت‌نام کنید. پدر و مادرها به طور میانگین حدود ۷ ماه قبل از روز اول این کار را می‌کنند.',
    ],
  },
  read: [
    { url: 'https://www.workinnl.nl/en/living-in-nl/childcare/daycare/default.aspx', title: { en: 'Daycare, by Work in NL', fa: 'مهدکودک، از Work in NL (به انگلیسی)' } },
    { url: 'https://www.landelijkregisterkinderopvang.nl/', title: { en: 'Search the national register (in Dutch)', fa: 'جستجو در فهرست ملی (به هلندی)' } },
  ],
  also: 'childcare daycare day care nursery creche kindergarten preschool babysitter nanny childminder kinderopvang dagopvang kinderdagverblijf gastouder peuteropvang peuterspeelzaal bso buitenschoolse opvang after school price cost waiting list wachtlijst contract مهد کودک مهد هزینه مهدکودک قیمت مهد پرستار بچه پیش دبستانی کودکستان بعد از مدرسه فهرست انتظار لیست انتظار',
  sections: [
    {
      id: 'kinds',
      title: { en: 'Which kinds are there?', fa: 'چه نوع‌هایی هست؟' },
      points: {
        en: [
          'Daycare (dagopvang or kinderdagverblijf): a group in a centre, from a few months old until age 4. You usually book whole days.',
          'Childminder (gastouder): a small group at the home of the childminder, or at your home. You go through an agency (gastouderbureau).',
          'Playgroup (peuteropvang): some half days a week for toddlers, to play and hear Dutch before school.',
          'After-school care (BSO): for primary school children, after school and in the holidays. Some also open before school.',
          'Lunch at school (overblijven): the school arranges it if parents ask. You usually pay a few euros a day, and there is no allowance for it.',
          'Family and friends count for the allowance only if they are a registered childminder.',
        ],
        fa: [
          'مهدکودک (dagopvang یا kinderdagverblijf): گروهی در یک مرکز، از چندماهگی تا ۴ سالگی. معمولاً روز کامل می‌گیرید.',
          'پرستار (gastouder): گروه کوچک در خانهٔ پرستار یا خانهٔ خودتان. از راه یک دفتر (gastouderbureau) انجام می‌شود.',
          'گروه بازی (peuteropvang): چند نیم‌روز در هفته برای خردسالان، تا قبل از مدرسه بازی کنند و هلندی بشنوند.',
          'مراقبت بعد از مدرسه (BSO): برای بچه‌های دبستانی، بعد از مدرسه و در تعطیلات. بعضی‌ها قبل از مدرسه هم بازند.',
          'ناهار در مدرسه (overblijven): اگر پدر و مادرها بخواهند، مدرسه ترتیبش را می‌دهد. معمولاً روزی چند یورو است و کمک‌هزینه ندارد.',
          'فامیل و دوست فقط وقتی برای کمک‌هزینه حساب می‌شوند که پرستار ثبت‌شده باشند.',
        ],
      },
      links: [
        { url: `${Q}/kinderopvang/soorten-kinderopvang`, title: { en: 'All kinds of childcare (in Dutch)', fa: 'همهٔ نوع‌ها (به هلندی)' } },
        { url: `${Q}/basisonderwijs/kan-mijn-kind-tussen-de-middag-overblijven-op-de-basisschool`, title: { en: 'Lunch at school (in Dutch)', fa: 'ناهار در مدرسه (به هلندی)' } },
      ],
    },
    {
      id: 'example',
      title: { en: 'What do I pay in the end?', fa: 'آخرش چقدر می‌پردازم؟' },
      text: {
        en: [
          'An example for 2027: one child, two days a week, about 90 hours a month, at €12 an hour. The bill is €1,080 a month. After the allowance this is about what you pay yourself:',
        ],
        fa: [
          'یک مثال برای ۲۰۲۷: یک بچه، هفته‌ای دو روز، حدود ۹۰ ساعت در ماه، ساعتی ۱۲ یورو. صورت‌حساب ماهی ۱٬۰۸۰ یورو است. بعد از کمک‌هزینه، سهم خودتان حدوداً این است:',
        ],
      },
      points: {
        en: [
          'Joint income of €72,000 a year: €80 a month.',
          'Joint income of €100,000: €250 a month.',
          'Joint income of €120,000: €370 a month.',
          'Joint income of €180,000: €670 a month.',
          'No right to the allowance: the full €1,080.',
          'Do you have more children in childcare? For the second child you get a higher percentage back.',
          'The allowance counts at most €11.60 an hour for daycare, and at most 230 hours a month for each child. Many daycares ask more per hour. The rest is for you.',
        ],
        fa: [
          'درآمد مشترک ۷۲٬۰۰۰ یورو در سال: ماهی ۸۰ یورو.',
          'درآمد مشترک ۱۰۰٬۰۰۰ یورو: ماهی ۲۵۰ یورو.',
          'درآمد مشترک ۱۲۰٬۰۰۰ یورو: ماهی ۳۷۰ یورو.',
          'درآمد مشترک ۱۸۰٬۰۰۰ یورو: ماهی ۶۷۰ یورو.',
          'بدون حق کمک‌هزینه: کل ۱٬۰۸۰ یورو.',
          'بچه‌های دیگری هم به مهدکودک می‌روند؟ برای بچهٔ دوم درصد بیشتری برمی‌گردد.',
          'کمک‌هزینه برای مهدکودک تا ساعتی ۱۱٫۶۰ یورو و برای هر بچه تا ۲۳۰ ساعت در ماه حساب می‌شود. خیلی از مهدکودک‌ها ساعتی بیشتر می‌گیرند. بقیه با خودتان است.',
        ],
      },
      links: [
        { url: `${T}/nl/toeslagen/content/hulpmiddel-proefberekening-toeslagen`, title: { en: 'Work it out for your family (in Dutch)', fa: 'برای خانوادهٔ خودتان حساب کنید (به هلندی)' } },
        { url: 'https://www.rijksoverheid.nl/themas/belastingen-uitkeringen-en-toeslagen/kinderopvangtoeslag/bedragen-kinderopvangtoeslag-2027', title: { en: 'The percentage per income, 2027 (in Dutch)', fa: 'درصد برای هر درآمد، ۲۰۲۷ (به هلندی)' } },
      ],
      see: [{ href: '/articles/which-allowances#childcare', title: { en: 'Who gets the allowance, and when to apply', fa: 'چه کسی کمک‌هزینه می‌گیرد و کی درخواست بدهد' } }],
    },
    {
      id: 'my-case',
      title: { en: 'Does my situation count for the allowance?', fa: 'وضعیت من برای کمک‌هزینه حساب می‌شود؟' },
      points: {
        en: [
          'I work part-time or freelance: yes. The number of hours you work does not matter.',
          'I follow an integration course: yes, if it is mandatory for you and the school is approved. A course you chose yourself does not count.',
          'I do volunteer work: no.',
          'My partner still lives abroad: your partner has to work or study there too, and needs a BSN.',
          'I lost my job: the allowance goes on for 3 months. Report it, and look up the exact date.',
        ],
        fa: [
          'پاره‌وقت یا فریلنس کار می‌کنم: بله. تعداد ساعت کار مهم نیست.',
          'دورهٔ اینبورخرینگ می‌گذرانم: بله، اگر برای شما اجباری است و مدرسه تأیید شده است. دوره‌ای که خودتان انتخاب کرده‌اید حساب نمی‌شود.',
          'کار داوطلبانه می‌کنم: نه.',
          'شریک زندگی‌ام هنوز در کشور دیگری است: او هم باید آنجا کار کند یا درس بخواند، و BSN لازم دارد.',
          'کارم را از دست داده‌ام: کمک‌هزینه ۳ ماه ادامه دارد. خبر بدهید و تاریخ دقیق را نگاه کنید.',
        ],
      },
      links: [
        { url: `${T}/nl/kinderopvangtoeslag/content/kan-ik-kinderopvangtoeslag-krijgen`, title: { en: 'All conditions (in Dutch)', fa: 'همهٔ شرط‌ها (به هلندی)' } },
        { url: `${T}/nl/kinderopvangtoeslag/content/ik-raak-werkloos`, title: { en: 'If you lose your job (in Dutch)', fa: 'اگر بی‌کار شدید (به هلندی)' } },
      ],
      see: [{ href: '/articles/which-allowances#permit', title: { en: 'With which residence permit?', fa: 'با کدام اقامت؟' } }],
    },
    {
      id: 'no-allowance',
      title: { en: 'One of us does not work. What can we do?', fa: 'یکی از ما کار نمی‌کند. چه کار کنیم؟' },
      points: {
        en: [
          'Ask your gemeente or the child health centre (consultatiebureau) about a playgroup. Often the gemeente pays a part for parents without the allowance.',
          'Does your toddler need help with Dutch? The consultatiebureau can send your child to preschool education (voorschoolse educatie, VVE): 16 hours a week, from age 2.5 to 4.',
          'Is there illness or another serious problem at home? Ask the gemeente about childcare for social or medical reasons (SMI).',
          'You may also pay for childcare yourself, without an allowance. Ask for the full price first.',
        ],
        fa: [
          'از شهرداری یا مرکز سلامت کودک (consultatiebureau) دربارهٔ گروه بازی بپرسید. شهرداری اغلب بخشی از هزینه را برای خانواده‌های بدون کمک‌هزینه می‌دهد.',
          'خردسال شما برای هلندی کمک لازم دارد؟ consultatiebureau می‌تواند او را به آموزش پیش از مدرسه (voorschoolse educatie یا VVE) معرفی کند: هفته‌ای ۱۶ ساعت، از ۲٫۵ تا ۴ سالگی.',
          'در خانه بیماری یا مشکل جدی دیگری هست؟ از شهرداری دربارهٔ مهدکودک به دلیل اجتماعی یا پزشکی (SMI) بپرسید.',
          'می‌توانید بدون کمک‌هزینه هم بچه را به مهدکودک بفرستید. اول قیمت کامل را بپرسید.',
        ],
      },
      links: [
        { url: `${Q}/kinderopvangtoeslag/wanneer-heb-ik-recht-op-kinderopvangtoeslag`, title: { en: 'No right to the allowance (in Dutch)', fa: 'وقتی حق کمک‌هزینه ندارید (به هلندی)' } },
        { url: 'https://www.rijksoverheid.nl/themas/onderwijs/voorschoolse-en-vroegschoolse-educatie/voorschoolse-educatie', title: { en: 'Preschool education, VVE (in Dutch)', fa: 'آموزش پیش از مدرسه، VVE (به هلندی)' } },
      ],
    },
    {
      id: 'place',
      title: { en: 'How do I get a place?', fa: 'چطور جا بگیرم؟' },
      steps: {
        en: [
          'Make a list of places near your home or work, and look them up in the national register (LRK). The inspection reports are there too.',
          'Visit two or three. Ask about the days, the price per hour, the language, the food, and what you pay when your child is ill or away.',
          'Register at more than one place. Ask what registering costs and where you are on the waiting list. Most parents get a place within 1 month of the date they want, but 1 in 10 waits more than 3 months. In big cities it takes longer.',
          'Full on Monday, Tuesday and Thursday? Ask about Wednesday or Friday, or look for a childminder.',
          'For BSO, ask the primary school which one it works with, and register well before your child turns 4.',
        ],
        fa: [
          'فهرستی از جاهای نزدیک خانه یا کار بنویسید و آن‌ها را در فهرست ملی (LRK) پیدا کنید. گزارش بازرسی‌ها هم آنجاست.',
          'از دو یا سه جا بازدید کنید. روزها، قیمت ساعتی، زبان، غذا و هزینهٔ روزهای بیماری یا غیبت بچه را بپرسید.',
          'در بیشتر از یک جا ثبت‌نام کنید. بپرسید ثبت‌نام چقدر هزینه دارد و در فهرست انتظار نفر چندم هستید. بیشتر پدر و مادرها تا ۱ ماه بعد از تاریخ دلخواه جا می‌گیرند، ولی ۱ نفر از هر ۱۰ نفر بیشتر از ۳ ماه صبر می‌کند. در شهرهای بزرگ طولانی‌تر است.',
          'دوشنبه، سه‌شنبه و پنجشنبه پر است؟ چهارشنبه یا جمعه را بپرسید، یا دنبال پرستار باشید.',
          'برای BSO از دبستان بپرسید با کدام مرکز کار می‌کند، و خیلی قبل از ۴ سالگی بچه ثبت‌نام کنید.',
        ],
      },
      links: [
        { url: 'https://www.landelijkregisterkinderopvang.nl/', title: { en: 'National register, LRK (in Dutch)', fa: 'فهرست ملی، LRK (به هلندی)' } },
        { url: 'https://zoek.officielebekendmakingen.nl/kst-31322-585.html', title: { en: 'Waiting times in 2025, letter of the minister (in Dutch)', fa: 'زمان انتظار در ۲۰۲۵، نامهٔ وزیر (به هلندی)' } },
      ],
      see: [{ href: '/how#childcare', title: { en: 'In short: how to find childcare', fa: 'کوتاه: چطور مهدکودک پیدا کنم' } }],
    },
    {
      id: 'contract',
      title: { en: 'The contract, and how to stop', fa: 'قرارداد، و چطور تمامش کنم' },
      points: {
        en: [
          'Check the days and hours, the price, the start and end date, and whether you can swap days.',
          'You want to stop: the notice period is at most 1 month in principle, and it can start on any day. You pay for that month, and the allowance goes on.',
          'You cancel before the first day: more than 1 month before, you only pay costs that were really made. Later than that, it can cost 1 month, without allowance.',
          'Cancel in writing and keep the answer. Then report the change to the tax office (Dienst Toeslagen), or you may have to pay money back.',
        ],
        fa: [
          'روزها و ساعت‌ها، قیمت، تاریخ شروع و پایان و امکان عوض کردن روزها را نگاه کنید.',
          'می‌خواهید تمامش کنید: مهلت خبر دادن در اصل حداکثر ۱ ماه است و از هر روزی می‌تواند شروع شود. پول آن ماه را می‌دهید و کمک‌هزینه ادامه دارد.',
          'قبل از روز اول پشیمان شده‌اید: اگر بیشتر از ۱ ماه مانده، فقط هزینه‌ای را می‌دهید که واقعاً شده است. اگر کمتر مانده، ممکن است به اندازهٔ ۱ ماه هزینه داشته باشد، بدون کمک‌هزینه.',
          'کتبی لغو کنید و جوابش را نگه دارید. بعد تغییر را به ادارهٔ کمک‌هزینه‌ها (Dienst Toeslagen) خبر بدهید، وگرنه شاید باید پول پس بدهید.',
        ],
      },
      links: [
        { url: 'https://www.klachtenloket-kinderopvang.nl/ouders/opzeggen-en-annuleren/', title: { en: 'Stopping and cancelling (in Dutch)', fa: 'تمام کردن و لغو کردن (به هلندی)' } },
        { url: 'https://www.klachtenloket-kinderopvang.nl/ouders/contract/', title: { en: 'What is in the contract (in Dutch)', fa: 'در قرارداد چه هست (به هلندی)' } },
      ],
      see: [{ href: '/articles/allowance-pay-back', title: { en: 'I have to pay an allowance back', fa: 'باید کمک‌هزینه را پس بدهم' } }],
    },
    {
      id: 'problem',
      title: { en: 'I have a problem with the childcare', fa: 'با مهدکودک مشکل دارم' },
      steps: {
        en: [
          'Talk with the staff or the manager first. Then send your complaint in writing.',
          'No solution? Ask the complaints desk (Klachtenloket Kinderopvang). Its advice is free: \u20660900-1877\u2069, on weekdays from 9:00 to 15:00.',
          'After that you can go to the disputes committee (Geschillencommissie). It costs €25, and you get that back if you win.',
          'Is your child not safe? Tell the GGD or your gemeente at once. In danger, call \u2066112\u2069.',
        ],
        fa: [
          'اول با مربی یا مدیر صحبت کنید. بعد شکایت را کتبی بفرستید.',
          'حل نشد؟ از دفتر شکایت‌ها (Klachtenloket Kinderopvang) بپرسید. راهنمایی‌اش رایگان است: \u20660900-1877\u2069، روزهای کاری از ۹:۰۰ تا ۱۵:۰۰.',
          'بعد از آن می‌توانید به کمیسیون اختلاف (Geschillencommissie) بروید. هزینه‌اش ۲۵ یورو است و اگر برنده شوید، برمی‌گردد.',
          'بچه در امان نیست؟ فوری به GGD یا شهرداری بگویید. در خطر، به \u2066112\u2069 زنگ بزنید.',
        ],
      },
      links: [
        { url: 'https://www.klachtenloket-kinderopvang.nl/', title: { en: 'Complaints desk (in Dutch)', fa: 'دفتر شکایت‌ها (به هلندی)' } },
        { url: 'https://www.degeschillencommissie.nl/over-ons/commissies/kinderopvang/', title: { en: 'Disputes committee (in Dutch)', fa: 'کمیسیون اختلاف (به هلندی)' } },
      ],
    },
  ],
}
