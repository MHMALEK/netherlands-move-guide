/**
 * Amounts get old. Look them all up again each January (see docs/monthly-check.md):
 * rents: Pararius Huurmonitor and the Kamernet report (every quarter), Aedes; food: Nibud (every January and July);
 * energy: CBS "De energierekening" (every February); health premium and eigen risico: November; local taxes: COELO (March);
 * students: Study in NL; minimum wage: 1 January and 1 July.
 * The food amounts are those of July 2026, compared with Nibud's own table on 1 January 2027. The January 2027 amounts were not out yet.
 * "About €575" in `short` and `one-person` is food + health insurance + the higher energy amount.
 */
export default {
  slug: 'cost-of-living',
  checked: '2027-01-01',
  figures: 2027,
  title: {
    en: 'Cost of living: what does a month in the Netherlands cost?',
    fa: 'هزینهٔ زندگی: یک ماه زندگی در هلند چقدر خرج دارد؟',
  },
  summary: {
    en: 'Rent, food, insurance and energy in real amounts, for one person, a family and a student.',
    fa: 'اجاره، خوراک، بیمه و انرژی با عدد واقعی، برای یک نفر، خانواده و دانشجو.',
  },
  short: {
    en: [
      'Rent makes the biggest difference. A private room costs about €643 a month on average, a whole home for a new tenant about €1,914.',
      'On top of the rent, one person needs about €575 a month for basic food, health insurance and energy. Phone, transport, clothes and fun are extra.',
      'Students spend about €1,000 to €1,500 a month in total, with rent.',
      'The first month costs much more: first rent, a deposit of up to 2 months, and things for the home.',
      'These are averages. Your city and your home decide the rest.',
    ],
    fa: [
      'بیشترین فرق را اجاره می‌سازد. یک اتاق در بازار آزاد به طور میانگین حدود ۶۴۳ یورو در ماه است و یک خانهٔ کامل برای مستأجر تازه حدود ۱۹۱۴ یورو.',
      'جدا از اجاره، یک نفر برای خوراک ساده، بیمهٔ درمانی و انرژی ماهی حدود ۵۷۵ یورو لازم دارد. تلفن، رفت‌وآمد، لباس و تفریح جداست.',
      'دانشجوها با اجاره روی هم ماهی حدود ۱۰۰۰ تا ۱۵۰۰ یورو خرج می‌کنند.',
      'ماه اول خیلی گران‌تر است: اجارهٔ اول، ودیعه تا ۲ ماه، و وسایل خانه.',
      'این‌ها میانگین است. بقیه‌اش به شهر و خانهٔ شما بستگی دارد.',
    ],
  },
  read: [
    { url: 'https://www.studyinnl.org/finances/daily-student-expenses-and-cost-of-living-in-the-netherlands', title: { en: 'Study in NL: daily costs', fa: 'Study in NL: هزینه‌های روزمره (به انگلیسی)' } },
    { url: 'https://www.pararius.com/expat-guide/cost-of-living-netherlands', title: { en: 'Pararius: cost of living for newcomers', fa: 'Pararius: هزینهٔ زندگی برای تازه‌واردها (به انگلیسی)' } },
  ],
  also: 'cost of living costs expenses monthly budget how much money do I need expensive cheap prices price groceries food supermarket energy bill salary enough to live on minimum wage nibud kosten levensonderhoud مخارج خرج زندگی خرج ماهانه بودجه گرانی گران ارزان قیمت قیمت‌ها چقدر پول لازم است حقوق کافی هزینه ماهانه خرج خوراک سوپرمارکت قبض انرژی حداقل حقوق پس‌انداز',
  sections: [
    {
      id: 'rent',
      title: { en: 'Rent: room, home and city', fa: 'اجاره: اتاق، خانه و شهر' },
      points: {
        en: [
          'A private room: €643 a month on average (spring 2026). In Enschede about €388, in Eindhoven €540, in Utrecht €775, in Amsterdam €950.',
          'A whole home on the free market: €1,914 a month on average for a new tenant, for 96 m² (autumn 2026).',
          'Per m² that is €28.56 in Amsterdam and €14.33 in Leeuwarden. So a smaller home in another city can cost half.',
          'Social housing: about €611 on average (end of 2024). But the wait is often years.',
          'Many landlords ask for a gross income of about 3 times the rent.',
        ],
        fa: [
          'اتاق در بازار آزاد: میانگین ۶۴۳ یورو در ماه (بهار ۲۰۲۶). در Enschede حدود ۳۸۸ یورو، در Eindhoven ۵۴۰، در Utrecht ۷۷۵ و در آمستردام ۹۵۰ یورو.',
          'خانهٔ کامل در بازار آزاد: میانگین ۱۹۱۴ یورو در ماه برای مستأجر تازه، برای ۹۶ متر (پاییز ۲۰۲۶).',
          'یعنی هر متر در آمستردام ۲۸٫۵۶ یورو و در Leeuwarden ۱۴٫۳۳ یورو. پس خانهٔ کوچک‌تر در شهری دیگر ممکن است نصف قیمت باشد.',
          'خانهٔ اجتماعی: میانگین حدود ۶۱۱ یورو (آخر ۲۰۲۴). ولی انتظارش اغلب چند سال است.',
          'خیلی از صاحب‌خانه‌ها درآمد ناخالص حدود ۳ برابر اجاره می‌خواهند.',
        ],
      },
      links: [
        { url: 'https://housinganywhere.com/quarterly-kamernet-rent-report', title: { en: 'Kamernet: room prices per city', fa: 'Kamernet: قیمت اتاق در هر شهر (به انگلیسی)' } },
        { url: 'https://www.pararius.nl/nieuws/duurste-huurwoningen-nu-vaakst-verkocht', title: { en: 'Pararius: rents per city (in Dutch)', fa: 'Pararius: اجاره در هر شهر (به هلندی)' } },
        { url: 'https://aedes.nl/over-aedes/hoe-zit-het-nu-met-de-hoogte-van-de-huren', title: { en: 'Aedes: social rents (in Dutch)', fa: 'Aedes: اجارهٔ خانهٔ اجتماعی (به هلندی)' } },
      ],
      see: [{ href: '/housing', title: { en: 'Plan: renting a home', fa: 'برنامه: اجارهٔ خانه' } }],
    },
    {
      id: 'one-person',
      title: { en: 'One person, without the rent', fa: 'یک نفر، بدون اجاره' },
      points: {
        en: [
          'Food: at least €273 a month, if you cook yourself (Nibud, July 2026). Many people spend more.',
          'Health insurance: about €174 a month on average in 2027. With a low income you get part of it back.',
          'Gas and electricity: about €115 to €130 a month in a small flat (prices of January 2026). With a room it is often in the rent.',
          'Together that is about €575 a month.',
          'Still to add: phone and internet, transport, clothes, other insurance and going out.',
        ],
        fa: [
          'خوراک: دست‌کم ۲۷۳ یورو در ماه، اگر خودتان بپزید (Nibud، ژوئیهٔ ۲۰۲۶). خیلی‌ها بیشتر خرج می‌کنند.',
          'بیمهٔ درمانی: در ۲۰۲۷ به طور میانگین حدود ۱۷۴ یورو در ماه. با درآمد کم بخشی از آن را پس می‌گیرید.',
          'گاز و برق: در آپارتمان کوچک حدود ۱۱۵ تا ۱۳۰ یورو در ماه (قیمت‌های ژانویهٔ ۲۰۲۶). برای اتاق اغلب داخل اجاره است.',
          'روی هم می‌شود حدود ۵۷۵ یورو در ماه.',
          'این‌ها را هم اضافه کنید: تلفن و اینترنت، رفت‌وآمد، لباس، بیمه‌های دیگر و تفریح.',
        ],
      },
      links: [
        { url: 'https://www.nibud.nl/onderwerpen/geldproblemen/leefgeld-in-de-schuldhulpverlening/', title: { en: 'Nibud: what food costs at least (in Dutch)', fa: 'Nibud: کمترین هزینهٔ خوراک (به هلندی)' } },
        { url: 'https://www.adfiz.nl/nieuws/premies-basisverzekeringen-per-2027/', title: { en: 'Health insurance prices 2027 (in Dutch)', fa: 'قیمت بیمهٔ درمانی ۲۰۲۷ (به هلندی)' } },
        { url: 'https://www.cbs.nl/nl-nl/longread/aanvullende-statistische-diensten/2026/de-energierekening-januari-2026/4-verschillen-tussen-huishoudens', title: { en: 'CBS: energy bill per kind of home (in Dutch)', fa: 'CBS: قبض انرژی برای هر نوع خانه (به هلندی)' } },
      ],
      see: [{ href: '/articles/which-allowances#health', title: { en: 'Money back for health insurance', fa: 'کمک‌هزینهٔ بیمهٔ درمانی' } }],
    },
    {
      id: 'family',
      title: { en: 'A couple or a family', fa: 'زوج یا خانواده' },
      points: {
        en: [
          'Food: at least €495 a month for two adults, and €634 with children of 8 and 13 (Nibud, July 2026).',
          'Energy: about €175 a month in a small terraced house (prices of January 2026).',
          'Each adult pays their own health insurance. Children under 18 are insured for free.',
          'School is almost free. Daycare is expensive, but if you both work you usually get most of it back.',
          'For each child you can get child benefit (kinderbijslag), and with a low or middle income often more.',
        ],
        fa: [
          'خوراک: دست‌کم ۴۹۵ یورو در ماه برای دو بزرگسال، و ۶۳۴ یورو با بچه‌های ۸ و ۱۳ ساله (Nibud، ژوئیهٔ ۲۰۲۶).',
          'انرژی: حدود ۱۷۵ یورو در ماه در خانهٔ ردیفی کوچک (قیمت‌های ژانویهٔ ۲۰۲۶).',
          'هر بزرگسال پول بیمهٔ درمانی خودش را می‌دهد. بچه‌های زیر ۱۸ سال رایگان بیمه‌اند.',
          'مدرسه تقریباً رایگان است. مهدکودک گران است، ولی اگر هر دو کار کنید معمولاً بیشترش را پس می‌گیرید.',
          'برای هر بچه می‌توانید kinderbijslag بگیرید، و با درآمد کم یا متوسط اغلب بیشتر.',
        ],
      },
      links: [
        { url: 'https://www.cbs.nl/nl-nl/longread/aanvullende-statistische-diensten/2026/de-energierekening-januari-2026/4-verschillen-tussen-huishoudens', title: { en: 'CBS: energy bill per kind of home (in Dutch)', fa: 'CBS: قبض انرژی برای هر نوع خانه (به هلندی)' } },
      ],
      see: [
        { href: '/articles/which-allowances#children', title: { en: 'Money for children', fa: 'کمک‌هزینهٔ بچه' } },
        { href: '/articles/which-allowances#childcare', title: { en: 'Money back for childcare', fa: 'کمک‌هزینهٔ مهدکودک' } },
      ],
    },
    {
      id: 'student',
      title: { en: 'A student', fa: 'دانشجو' },
      text: {
        en: ['Study in NL counts about €1,000 to €1,500 a month. Its example uses amounts of 2024, so count a little more now. Tuition fees are not in it.'],
        fa: ['Study in NL ماهی حدود ۱۰۰۰ تا ۱۵۰۰ یورو حساب می‌کند. عددهای نمونه‌اش برای ۲۰۲۴ است، پس حالا کمی بیشتر در نظر بگیرید. شهریهٔ دانشگاه در آن نیست.'],
      },
      points: {
        en: [
          'Rent of a room: €561.',
          'Groceries: €244.',
          'Transport: €67.',
          'Books and materials: €41.',
          'Free time and sport: €239.',
          'Dutch health insurance: €133, only if you also work.',
        ],
        fa: [
          'اجارهٔ اتاق: ۵۶۱ یورو.',
          'خرید خوراک: ۲۴۴ یورو.',
          'رفت‌وآمد: ۶۷ یورو.',
          'کتاب و وسایل درس: ۴۱ یورو.',
          'تفریح و ورزش: ۲۳۹ یورو.',
          'بیمهٔ درمانی هلندی: ۱۳۳ یورو، فقط اگر کار هم بکنید.',
        ],
      },
      links: [{ url: 'https://www.studyinnl.org/finances/daily-student-expenses-and-cost-of-living-in-the-netherlands', title: { en: 'Study in NL: daily costs', fa: 'Study in NL: هزینه‌های روزمره (به انگلیسی)' } }],
      see: [{ href: '/articles/health-insurance-explained#who', title: { en: 'Do I need Dutch insurance?', fa: 'بیمهٔ هلندی لازم دارم؟' } }],
    },
    {
      id: 'first-month',
      title: { en: 'How much money do I bring for the start?', fa: 'برای شروع چقدر پول بیاورم؟' },
      points: {
        en: [
          'The first rent and the deposit. The deposit is at most 2 months of basic rent, so count 3 months of rent at once.',
          'Furniture. Many homes come empty, sometimes even without a floor or lamps. Second-hand shops (kringloop) help a lot.',
          'A temporary place while you search. That is often more expensive than a normal home.',
          'Your first pay usually comes at the end of the month, and an allowance takes some weeks.',
          'So keep money for a few months, if you can. For some permits you also have to show an income or savings.',
        ],
        fa: [
          'اجارهٔ اول و ودیعه. ودیعه حداکثر ۲ ماه اجارهٔ پایه است، پس پول ۳ ماه اجاره را یک‌جا حساب کنید.',
          'وسایل خانه. خیلی از خانه‌ها خالی است، گاهی حتی بدون کف‌پوش و چراغ. مغازه‌های دست‌دوم (kringloop) خیلی کمک می‌کند.',
          'جای موقت تا وقتی دنبال خانه‌اید. اغلب گران‌تر از خانهٔ معمولی است.',
          'اولین حقوق معمولاً آخر ماه می‌آید و کمک‌هزینه چند هفته طول می‌کشد.',
          'پس اگر می‌توانید پول چند ماه را کنار بگذارید. برای بعضی اقامت‌ها هم باید درآمد یا پس‌انداز نشان بدهید.',
        ],
      },
      see: [
        { href: '/articles/finding-first-home-netherlands', title: { en: 'Your first home: costs and papers', fa: 'خانهٔ اول: هزینه‌ها و مدارک' } },
        { href: '/permits', title: { en: 'What each permit costs and asks', fa: 'هزینه و شرط‌های هر اقامت' } },
      ],
    },
    {
      id: 'surprises',
      title: { en: 'Costs that surprise newcomers', fa: 'هزینه‌هایی که تازه‌واردها را غافلگیر می‌کند' },
      points: {
        en: [
          'Eigen risico: in 2027 you pay the first €400 of most hospital care and medicines yourself.',
          'Local taxes, once a year. A family in a rented home pays on average €500 to the municipality and €388 to the water board (2026). One person pays less.',
          'The yearly energy bill. You pay a fixed amount each month, and later pay extra or get money back.',
          'A car: insurance, road tax, parking and fuel.',
          'Most dental care for adults.',
        ],
        fa: [
          'Eigen risico: در ۲۰۲۷ اولین ۴۰۰ یوروی بیشتر درمان‌های بیمارستان و داروها را خودتان می‌دهید.',
          'مالیات محلی، سالی یک بار. یک خانواده در خانهٔ اجاره‌ای به طور میانگین ۵۰۰ یورو به شهرداری و ۳۸۸ یورو به ادارهٔ آب می‌دهد (۲۰۲۶). یک نفر کمتر می‌دهد.',
          'تسویهٔ سالانهٔ انرژی. هر ماه مبلغ ثابتی می‌دهید و بعد یا کمی بیشتر می‌دهید یا پول پس می‌گیرید.',
          'ماشین: بیمه، مالیات جاده، پارکینگ و بنزین.',
          'بیشتر کارهای دندان برای بزرگسالان.',
        ],
      },
      links: [{ url: 'https://www.coelo.nl/online-atlas/landelijk2026.php', title: { en: 'COELO: local taxes 2026 (in Dutch)', fa: 'COELO: مالیات محلی ۲۰۲۶ (به هلندی)' } }],
      see: [{ href: '/articles/health-insurance-explained#own-share', title: { en: 'Insured, and still a bill?', fa: 'بیمه دارم، چرا باز صورت‌حساب می‌آید؟' } }],
    },
    {
      id: 'income',
      title: { en: 'Is my pay enough to live on?', fa: 'حقوقم برای زندگی کافی است؟' },
      points: {
        en: [
          'The minimum wage from 21 years is €15.29 an hour (from 1 January 2027). With 36 hours a week that is about €2,385 a month, before tax.',
          'The amount in a job offer is before tax. Ask what you get in your account (netto), and count with that.',
          'On top of it you get 8% holiday money, usually once a year in May or June.',
          'Compare it with the rent first. Is more than half gone on rent? Then it gets tight quickly.',
          'Not enough? See which allowances you can get before you borrow money.',
        ],
        fa: [
          'حداقل حقوق از ۲۱ سالگی ساعتی ۱۵٫۲۹ یورو است (از ۱ ژانویهٔ ۲۰۲۷). با ۳۶ ساعت کار در هفته می‌شود حدود ۲۳۸۵ یورو در ماه، قبل از مالیات.',
          'مبلغ پیشنهاد کار قبل از مالیات است. بپرسید چقدر به حسابتان می‌آید (netto) و با همان حساب کنید.',
          'علاوه بر آن ۸٪ پول تعطیلات می‌گیرید، معمولاً سالی یک بار در مه یا ژوئن.',
          'اول آن را با اجاره مقایسه کنید. بیش از نصفش برای اجاره می‌رود؟ پس زود کم می‌آورید.',
          'کافی نیست؟ قبل از قرض گرفتن ببینید کدام کمک‌هزینه به شما می‌رسد.',
        ],
      },
      links: [{ url: 'https://www.rijksoverheid.nl/themas/werk/minimumloon/bedragen-minimumloon/bedragen-minimumloon-2027', title: { en: 'Minimum wage 2027 (in Dutch)', fa: 'حداقل حقوق ۲۰۲۷ (به هلندی)' } }],
      see: [
        { href: '/articles/which-allowances', title: { en: 'Which allowances can I get?', fa: 'چه کمک‌هزینه‌هایی می‌توانم بگیرم؟' } },
        { href: '/articles/taxes#pay', title: { en: 'Tax on your pay', fa: 'مالیات روی حقوق' } },
      ],
    },
  ],
}
