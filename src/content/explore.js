/**
 * Well-known places to see and facts about the country, for people who live here. A short list, not a travel guide:
 * one line each, and a good page elsewhere that tells the rest. We do not write articles about them.
 * No prices, opening hours or dates of one year: they change, and the page of the place has them.
 * Customs and daily life do not belong here.
 */
export const EXPLORE_GROUPS = [
  { id: 'cities', title: { en: 'Cities and villages', fa: 'شهرها و روستاها' } },
  { id: 'outdoors', title: { en: 'Water, windmills and nature', fa: 'آب، آسیاب بادی و طبیعت' } },
  { id: 'museums', title: { en: 'Museums and days out', fa: 'موزه‌ها و گردش یک‌روزه' } },
  { id: 'residents', title: { en: 'Handy when you live here', fa: 'به درد ساکنان می‌خورد' } },
  { id: 'facts', title: { en: 'Fun facts', fa: 'نکات جالب' } },
]

export const EXPLORE = [
  {
    id: 'amsterdam-canals',
    group: 'cities',
    href: 'https://whc.unesco.org/en/list/1349',
    title: { en: 'The canals of Amsterdam', fa: 'کانال‌های آمستردام' },
    text: {
      en: 'The ring of canals from the 17th century, with its narrow gabled houses, is UNESCO World Heritage.',
      fa: 'حلقهٔ کانال‌های قرن هفدهم با خانه‌های باریکش میراث جهانی یونسکو است.',
    },
    also: 'amsterdam grachten canal houses unesco آمستردام یونسکو',
  },
  {
    id: 'utrecht',
    group: 'cities',
    href: 'https://www.discover-utrecht.com/news/top-10-sights-in-utrecht/',
    title: { en: 'Utrecht: the Dom Tower and the wharf cellars', fa: 'اوترخت: برج دُم و زیرزمین‌های کنار آب' },
    text: {
      en: 'The tallest church tower in the country, and canals with cafés in old cellars at the level of the water.',
      fa: 'بلندترین برج کلیسای کشور، و کانال‌هایی که در زیرزمین‌های قدیمی هم‌سطح آبشان کافه هست.',
    },
    also: 'dom tower domtoren oudegracht cafes اوترخت کافه',
  },
  {
    id: 'rotterdam',
    group: 'cities',
    href: 'https://www.kubuswoning.nl/en/',
    title: { en: 'Rotterdam: the cube houses and the Markthal', fa: 'روتردام: خانه‌های مکعبی و بازار سرپوشیده' },
    text: {
      en: 'Tilted yellow houses next to a large covered market. The city to see modern buildings.',
      fa: 'خانه‌های زرد کج کنار یک بازار سرپوشیدهٔ بزرگ (Markthal). شهر ساختمان‌های مدرن.',
    },
    also: 'rotterdam kubuswoningen kijk-kubus market hall architecture روتردام معماری',
  },
  {
    id: 'giethoorn',
    group: 'cities',
    href: 'https://giethoornvillage.com/',
    title: { en: 'Giethoorn, the village without roads', fa: 'خیتهورن (Giethoorn)، روستای بدون خیابان' },
    text: {
      en: 'In the old centre you go by boat, on foot or by bike. Very busy on sunny weekends.',
      fa: 'در مرکز قدیمی با قایق، پیاده یا با دوچرخه می‌روید. آخر هفته‌های آفتابی خیلی شلوغ است.',
    },
    also: 'giethoorn boat venice village گیتهورن خیتورن گیتورن ونیز قایق روستا',
  },
  {
    id: 'kinderdijk',
    group: 'outdoors',
    href: 'https://www.kinderdijk.com/',
    title: { en: 'The windmills of Kinderdijk', fa: 'آسیاب‌های بادی کیندردایک (Kinderdijk)' },
    text: {
      en: 'A row of old windmills near Rotterdam that kept the land dry. You can go inside one.',
      fa: 'ردیفی از آسیاب‌های قدیمی نزدیک روتردام که زمین را خشک نگه می‌داشتند. داخل آسیاب هم می‌شود رفت.',
    },
    also: 'windmill mills molens unesco آسیاب بادی کیندردیک یونسکو',
  },
  {
    id: 'zaanse-schans',
    group: 'outdoors',
    href: 'https://www.dezaanseschans.nl/en/',
    title: { en: 'Zaanse Schans', fa: 'زانسه سخانس (Zaanse Schans)' },
    text: {
      en: 'Green wooden houses and working windmills by the river Zaan, not far from Amsterdam.',
      fa: 'خانه‌های چوبی سبز و آسیاب‌هایی که هنوز کار می‌کنند، کنار رود زان و نزدیک آمستردام.',
    },
    also: 'windmill mills molens zaandam آسیاب بادی زانس',
  },
  {
    id: 'tulips',
    group: 'outdoors',
    href: 'https://keukenhof.nl/en/',
    title: { en: 'Tulips: Keukenhof and the fields', fa: 'لاله‌ها: باغ کوکنهوف (Keukenhof) و مزرعه‌ها' },
    text: {
      en: 'A garden full of spring flowers in Lisse. It is only open in spring, from about mid-March to mid-May.',
      fa: 'باغی پر از گل‌های بهاری در شهر Lisse. فقط در بهار باز است، حدوداً از اواخر اسفند تا اواخر اردیبهشت.',
    },
    also: 'tulip fields flowers bollenvelden lisse flevoland لاله گل کوکنهف بهار',
  },
  {
    id: 'hoge-veluwe',
    group: 'outdoors',
    href: 'https://www.hogeveluwe.nl/en',
    title: { en: 'De Hoge Veluwe National Park', fa: 'پارک ملی هوخه فلووه (De Hoge Veluwe)' },
    text: {
      en: 'Forest, heath and sand near Arnhem, with free white bikes and a museum full of Van Gogh.',
      fa: 'جنگل، دشت و شن‌زار نزدیک آرنهم، با دوچرخه‌های سفید رایگان و موزه‌ای پر از ون‌گوگ.',
    },
    also: 'national park forest nature arnhem van gogh kroller muller جنگل طبیعت ونگوگ آرنهم',
  },
  {
    id: 'wadden',
    group: 'outdoors',
    href: 'https://www.visitwadden.nl/en/visit/wadlopen',
    title: { en: 'The Wadden Sea and its islands', fa: 'دریای وادن (Waddenzee) و جزیره‌هایش' },
    text: {
      en: 'Five islands with beaches, and a sea bed you can walk on at low tide. Only with a guide: the water comes back.',
      fa: 'پنج جزیره با ساحل، و کف دریا که وقتی آب پایین است می‌شود رویش راه رفت. فقط با راهنما، چون آب برمی‌گردد.',
    },
    also: 'texel island islands beach seals wadlopen mudflat unesco جزیره ساحل دریا تسل فک',
  },
  {
    id: 'delta-works',
    group: 'outdoors',
    href: 'https://www.rijkswaterstaat.nl/en/projects/iconic-structures/eastern-scheldt-barrier',
    title: { en: 'The Delta Works in Zeeland', fa: 'سدهای دلتا (Deltawerken) در زیلند' },
    text: {
      en: 'Barriers that close when the sea gets too high, built after the flood of 1953. The largest is 9 kilometres long.',
      fa: 'سدهایی که وقتی دریا زیادی بالا بیاید بسته می‌شوند. بعد از سیل ۱۹۵۳ ساخته شدند و بزرگ‌ترینشان ۹ کیلومتر است.',
    },
    also: 'dam flood barrier oosterscheldekering zeeland 1953 watersnood سد سیل زیلاند',
  },
  {
    id: 'south-limburg',
    group: 'outdoors',
    href: 'https://www.visitzuidlimburg.com/',
    title: { en: 'The hills of South Limburg', fa: 'تپه‌های لیمبورخ جنوبی (Zuid-Limburg)' },
    text: {
      en: 'The part of the country that is not flat, around Maastricht, where three countries meet. Good for walking.',
      fa: 'بخشی از کشور که صاف نیست، اطراف ماستریخت و کنار مرز سه کشور. برای پیاده‌روی خوب است.',
    },
    also: 'maastricht hills hiking vaals three countries walking ماستریخت پیاده روی کوه تپه',
  },
  {
    id: 'rijksmuseum',
    group: 'museums',
    href: 'https://www.rijksmuseum.nl/en',
    title: { en: 'Rijksmuseum, Amsterdam', fa: 'رایکس‌موزیوم (Rijksmuseum)، آمستردام' },
    text: {
      en: 'The national museum, with The Night Watch by Rembrandt and The Milkmaid by Vermeer.',
      fa: 'موزهٔ ملی، با «نگهبانان شب» رامبرانت و «زن شیردوش» فرمیر.',
    },
    also: 'museum art painting rembrandt vermeer night watch موزه نقاشی هنر ورمیر',
  },
  {
    id: 'mauritshuis',
    group: 'museums',
    href: 'https://www.mauritshuis.nl/en/',
    title: { en: 'Mauritshuis, The Hague', fa: 'ماوریتس‌هاوس (Mauritshuis)، لاهه' },
    text: {
      en: 'The home of Girl with a Pearl Earring by Vermeer.',
      fa: 'خانهٔ تابلوی «دختری با گوشوارهٔ مروارید» اثر فرمیر.',
    },
    also: 'museum art den haag girl pearl earring vermeer موزه نقاشی دنهاخ ورمیر',
  },
  {
    id: 'anne-frank',
    group: 'museums',
    href: 'https://www.annefrank.org/en/museum/tickets/',
    title: { en: 'Anne Frank House, Amsterdam', fa: 'خانهٔ آنه فرانک، آمستردام' },
    text: {
      en: 'The house where Anne Frank hid and wrote her diary. You can only get in with a ticket bought online.',
      fa: 'خانه‌ای که آنه فرانک در آن پنهان شد و دفتر خاطراتش را نوشت. فقط با بلیت آنلاین راه می‌دهند.',
    },
    also: 'museum war jewish diary tickets موزه جنگ جهانی ان فرانک بلیط',
  },
  {
    id: 'open-air-museum',
    group: 'museums',
    href: 'https://www.openluchtmuseum.nl/en/discover',
    title: { en: 'Open Air Museum, Arnhem', fa: 'موزهٔ روباز (Openluchtmuseum)، آرنهم' },
    text: {
      en: 'About a hundred old houses, farms and workshops in a park. Nice with children.',
      fa: 'حدود صد خانه، مزرعه و کارگاه قدیمی در یک پارک. با بچه خوش می‌گذرد.',
    },
    also: 'museum history children kids family arnhem canon موزه تاریخ بچه خانواده',
  },
  {
    id: 'efteling',
    group: 'museums',
    href: 'https://www.efteling.com/en',
    title: { en: 'Efteling', fa: 'شهربازی افتلینگ (Efteling)' },
    text: {
      en: 'The largest theme park in the country, in Kaatsheuvel, with a fairytale forest and roller coasters.',
      fa: 'بزرگ‌ترین شهربازی کشور در Kaatsheuvel، با جنگل قصه‌ها و ترن هوایی.',
    },
    also: 'theme park children kids family amusement roller coaster شهربازی بچه خانواده',
  },
  {
    id: 'museum-pass',
    group: 'residents',
    href: 'https://www.museum.nl/en/museumpass',
    title: { en: 'One pass for more than 500 museums', fa: 'یک کارت برای بیشتر از ۵۰۰ موزه' },
    text: {
      en: 'With the Museumkaart you visit museums as often as you like for a year.',
      fa: 'با Museumkaart یک سال هر چند بار که بخواهید موزه می‌روید.',
    },
    also: 'museumkaart museum card discount cheap museumjaarkaart کارت موزه تخفیف ارزان',
  },
  {
    id: 'monument-days',
    group: 'residents',
    href: 'https://www.openmonumentendag.nl/',
    title: { en: 'Free monuments in September', fa: 'بازدید رایگان بناهای تاریخی در سپتامبر' },
    text: {
      en: 'On the second weekend of September thousands of old buildings open their doors. The site is in Dutch.',
      fa: 'آخر هفتهٔ دوم سپتامبر در هزاران بنای قدیمی باز است. سایت به هلندی است.',
    },
    also: 'open monumentendag free castle church heritage day رایگان قلعه کلیسا مجانی',
  },
  {
    id: 'cycle-junctions',
    group: 'residents',
    href: 'https://en.routeplanner-fietsplatform.fietsersbond.nl/page/planning-a-route-using-the-junction-network',
    title: { en: 'Cycle from number to number', fa: 'با دوچرخه از شماره به شماره' },
    text: {
      en: 'Green and white signs with numbers (fietsknooppunten) lead you along nice routes, all over the country.',
      fa: 'تابلوهای سبز و سفید شماره‌دار (fietsknooppunten) در همهٔ کشور شما را از مسیرهای قشنگ می‌برند.',
    },
    also: 'cycling bike route knooppunten walking free دوچرخه سواری مسیر پیاده روی رایگان',
  },
  {
    id: 'free-ferry',
    group: 'residents',
    href: 'https://www.iamsterdam.com/en/travel-stay/getting-around/ferry',
    title: { en: 'The free ferry in Amsterdam', fa: 'کشتی رایگان آمستردام' },
    text: {
      en: 'Behind Amsterdam Central Station you cross the water for free, with your bike too.',
      fa: 'پشت ایستگاه مرکزی آمستردام رایگان به آن طرف آب می‌روید، با دوچرخه هم می‌شود.',
    },
    also: 'ferry pont boat free ij noord ndsm قایق رایگان مجانی آمستردام',
  },
  {
    id: 'more-ideas',
    group: 'residents',
    href: 'https://www.holland.com/global/tourism',
    title: { en: 'More ideas for a day out', fa: 'ایده‌های بیشتر برای گردش' },
    text: {
      en: 'Cities, islands, museums and nature on the official tourist site of the country.',
      fa: 'شهرها، جزیره‌ها، موزه‌ها و طبیعت در سایت رسمی گردشگری هلند.',
    },
    also: 'day trip travel tourism holland.com weekend trip گردش سفر آخر هفته گردشگری تفریح',
  },
  {
    id: 'below-sea-level',
    group: 'facts',
    href: 'https://www.pbl.nl/en/latest/news/correction-wording-flood-risks-for-the-netherlands-in-ipcc-report',
    title: { en: 'A quarter of the country is below sea level', fa: 'یک‌چهارم کشور پایین‌تر از سطح دریاست' },
    text: {
      en: 'About 26 percent. Dikes, dunes and pumps keep it dry.',
      fa: 'حدود ۲۶ درصد. سد خاکی (dijk)، تپهٔ شنی و پمپ آن را خشک نگه می‌دارند.',
    },
    also: 'sea level flood dike water سطح دریا سیل آب',
  },
  {
    id: 'flevoland',
    group: 'facts',
    href: 'https://www.welcome-to-nl.nl/about-nl/flevoland',
    title: { en: 'A whole province used to be sea', fa: 'یک استان کامل قبلاً دریا بود' },
    text: {
      en: 'Flevoland was made by draining the water in the last century. It has been a province since 1986.',
      fa: 'فلوولاند (Flevoland) را قرن گذشته با خشک کردن آب ساختند و از سال ۱۹۸۶ استان است.',
    },
    also: 'almere lelystad polder reclaimed land island آلمره پولدر',
  },
  {
    id: 'more-bikes',
    group: 'facts',
    href: 'https://government.nl/topics/bicycles',
    title: { en: 'There are more bikes than people', fa: 'دوچرخه از آدم بیشتر است' },
    text: {
      en: 'Almost 23 million bikes, and about 18 million people.',
      fa: 'نزدیک ۲۳ میلیون دوچرخه و حدود ۱۸ میلیون نفر.',
    },
    also: 'bicycle cycling population دوچرخه جمعیت',
  },
  {
    id: 'tall-people',
    group: 'facts',
    href: 'https://longreads.cbs.nl/the-netherlands-in-numbers-2022/how-tall-are-dutch-people',
    title: { en: 'People are tall here', fa: 'مردم اینجا قدبلندند' },
    text: {
      en: 'Men of 19 are about 183 cm on average, women about 169 cm.',
      fa: 'میانگین قد مردهای ۱۹ ساله حدود ۱۸۳ و زن‌ها حدود ۱۶۹ سانتی‌متر است.',
    },
    also: 'height tallest average قد بلند میانگین',
  },
  {
    id: 'highest-mountain',
    group: 'facts',
    href: 'https://nos.nl/l/2545374',
    title: { en: 'The highest mountain is in the Caribbean', fa: 'بلندترین کوه هلند در دریای کارائیب است' },
    text: {
      en: '870 metres, on the island of Saba. In Europe the highest point is 322 metres. The article is in Dutch.',
      fa: '۸۷۰ متر، در جزیرهٔ سابا. در بخش اروپایی بلندترین نقطه ۳۲۲ متر است. مقاله به هلندی است.',
    },
    also: 'mountain saba vaalserberg highest point کوه بلندترین نقطه',
  },
  {
    id: 'kingdom',
    group: 'facts',
    href: 'https://www.government.nl/faq/what-are-the-different-parts-of-the-kingdom-of-the-netherlands',
    title: { en: 'The kingdom has four countries', fa: 'این پادشاهی چهار کشور دارد' },
    text: {
      en: 'The Netherlands, Aruba, Curaçao and Sint Maarten. Bonaire, Sint Eustatius and Saba are part of the Netherlands itself.',
      fa: 'هلند، آروبا، کوراسائو و سنت مارتن. بونیر، سنت اوستاتیوس و سابا جزو خود هلند هستند.',
    },
    also: 'aruba curacao caribbean king islands کارائیب پادشاه جزیره',
  },
  {
    id: 'frisian',
    group: 'facts',
    href: 'https://www.rijksoverheid.nl/themas/overheid-en-democratie/erkende-talen/erkende-talen-in-nl',
    title: { en: 'Friesland has its own language', fa: 'استان فریسلاند زبان خودش را دارد' },
    text: {
      en: 'Frisian is an official language there, next to Dutch. The page is in Dutch.',
      fa: 'زبان فریسی (Fries) آنجا کنار هلندی زبان رسمی است. صفحه به هلندی است.',
    },
    also: 'language frysk fryslan friesland زبان فریزی فریزلند',
  },
  {
    id: 'eleven-cities',
    group: 'facts',
    href: 'https://elfstedentocht.frl/en/history/',
    title: { en: 'The race everyone waits for', fa: 'مسابقه‌ای که همه منتظرش هستند' },
    text: {
      en: 'The Elfstedentocht is a skating tour of about 200 km past eleven Frisian cities. The last one was in 1997.',
      fa: 'Elfstedentocht یک مسیر اسکیت حدود ۲۰۰ کیلومتری از یازده شهر فریسلاند است. آخرین بار سال ۱۹۹۷ برگزار شد.',
    },
    also: 'skating ice winter elfstedentocht friesland اسکیت یخ زمستان مسابقه',
  },
]

/** One place or fact in the reader's language. `also` keeps the English findable on a Persian page. */
export const exploreIn = (item, language) => ({
  id: item.id,
  href: item.href,
  title: item.title[language] ?? item.title.en,
  text: item.text[language] ?? item.text.en,
  also: `${item.also} ${item.title.en}`,
})

export const exploreGroupsIn = (language) =>
  EXPLORE_GROUPS.map((group) => ({
    id: group.id,
    title: group.title[language] ?? group.title.en,
    items: EXPLORE.filter((item) => item.group === group.id).map((item) => exploreIn(item, language)),
  }))
