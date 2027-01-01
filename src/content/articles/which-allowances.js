/**
 * The amounts change each 1 January: income and savings limits, the rent that counts, the childcare prices.
 * Who has a right with which permit: Handboek Toeslagen, chapter 9 and its list of permit codes.
 * The government wants to replace childcare benefit in 2029 (bill of 16 December 2026, not law yet on 1 January 2027).
 */
const T = 'https://www.belastingdienst.nl/wps/wcm/connect'
const MOVING = `${T}/bldcontenten/belastingdienst/individuals/benefits/moving_to_the_netherlands`
const TEST = { url: `${T}/nl/toeslagen/content/hulpmiddel-proefberekening-toeslagen`, title: { en: 'Work out what you get (in Dutch)', fa: 'حساب کنید چقدر می‌گیرید (به هلندی)' } }

export default {
  slug: 'which-allowances',
  checked: '2027-01-01',
  figures: 2027,
  title: { en: 'Allowances (toeslagen): which can I get?', fa: 'کمک‌هزینه‌ها (toeslagen): کدام به من می‌رسد؟' },
  summary: {
    en: 'Money from the government for health insurance, rent, children and childcare: with which permit, and up to which income.',
    fa: 'پولی که دولت برای بیمهٔ درمانی، اجاره، بچه و مهدکودک می‌دهد: با کدام اقامت و تا چه درآمدی.',
  },
  short: {
    en: [
      'There are four allowances: for health insurance, rent, children and childcare. They do not start by themselves, so you have to apply.',
      'With a valid permit for work, study, family or asylum you can usually get them. While you wait for your first permit, usually not.',
      'They do not put your permit at risk. Social assistance (bijstand) can.',
      'The income and savings of your partner count too. For rent, also those of the people you live with.',
      'You get an advance. Report every change within 4 weeks, or you may have to pay money back.',
    ],
    fa: [
      'چهار کمک‌هزینه هست: برای بیمهٔ درمانی، اجاره، بچه و مهدکودک. خودشان شروع نمی‌شوند، پس باید درخواست بدهید.',
      'با اقامت معتبر کار، تحصیل، خانواده یا پناهندگی معمولاً به شما می‌رسد. تا وقتی منتظر اولین اقامت هستید، معمولاً نه.',
      'این‌ها اقامت شما را به خطر نمی‌اندازد. کمک معیشتی (bijstand) ممکن است.',
      'درآمد و پس‌انداز شریک زندگی شما هم حساب می‌شود. برای اجاره، هم‌خانه‌ها هم.',
      'پول پیش‌پیش داده می‌شود. هر تغییر را تا ۴ هفته خبر بدهید، وگرنه شاید باید پول پس بدهید.',
    ],
  },
  read: [
    TEST,
    { url: `${T}/nl/toeslagen-2027/topics/veranderingen-toeslagen-2027`, title: { en: 'What changes in 2027 (in Dutch)', fa: 'تغییرهای ۲۰۲۷ (به هلندی)' } },
  ],
  check: { href: '/allowances', title: { en: 'Which ones can I get? Answer a few questions', fa: 'کدام به من می‌رسد؟ به چند سؤال جواب بدهید' } },
  also: 'toeslag toeslagen allowance allowances benefit benefits subsidy zorgtoeslag huurtoeslag kindgebonden budget kinderopvangtoeslag kinderbijslag child benefit healthcare rent housing childcare toeslagpartner low income income limit residence permit student یارانه کمک هزینه کمک دولتی کمک هزینه اجاره کمک هزینه بیمه کمک هزینه بچه مهدکودک درآمد کم سقف درآمد با کدام اقامت دانشجو همسر',
  sections: [
    {
      id: 'permit',
      title: { en: 'With which residence permit?', fa: 'با کدام اقامت؟' },
      points: {
        en: [
          'A valid permit for work, study, family or asylum, or a permanent permit: yes, if you also meet the other conditions.',
          'EU, Norway, Iceland, Liechtenstein or Switzerland: you need no permit, but you do need the right to live here.',
          'Waiting for your first permit, also for asylum: not yet.',
          'You had an allowance and asked to extend your permit in time: it usually goes on. Too late? Then it can stop.',
          'From Ukraine with temporary protection: rent and childcare are possible. For health insurance and the child budget you have to work.',
          'Allowances do not end your right to stay, the IND says. Bijstand and some other benefits can. Ask the IND before you apply for those.',
        ],
        fa: [
          'اقامت معتبر کار، تحصیل، خانواده یا پناهندگی، یا اقامت دائم: بله، اگر شرط‌های دیگر را هم داشته باشید.',
          'شهروند اتحادیهٔ اروپا، نروژ، ایسلند، لیختن‌اشتاین یا سوئیس: اقامت لازم ندارید، ولی باید حق زندگی در اینجا را داشته باشید.',
          'منتظر اولین اقامت هستید، پناهندگی هم همین‌طور: هنوز نه.',
          'کمک‌هزینه می‌گرفتید و به‌موقع تمدید اقامت خواسته‌اید: معمولاً ادامه دارد. دیر شده؟ پس ممکن است قطع شود.',
          'از اوکراین با حمایت موقت: اجاره و مهدکودک ممکن است. برای بیمهٔ درمانی و بودجهٔ بچه باید کار کنید.',
          'IND می‌گوید این کمک‌هزینه‌ها حق اقامت را از بین نمی‌برد. bijstand و بعضی کمک‌های دیگر ممکن است. قبل از درخواست آن‌ها از IND بپرسید.',
        ],
      },
      links: [
        { url: 'https://ind.nl/en/benefits-from-public-funds', title: { en: 'IND: benefits and your permit', fa: 'IND: کمک‌های دولت و اقامت شما (به انگلیسی)' } },
        { url: 'https://handboek.toeslagen.nl/htsn/9-vreemdeling-vreemdeling/9-vreemdeling-bijlage-1-verblijfscodes/', title: { en: 'The official list of permits (in Dutch)', fa: 'فهرست رسمی اقامت‌ها (به هلندی)' } },
        { url: `${T}/en/individuals/content/applying-for-benefits-as-a-refugee-from-ukraine`, title: { en: 'Allowances for people from Ukraine', fa: 'کمک‌هزینه برای مردم اوکراین (به انگلیسی)' } },
      ],
    },
    {
      id: 'health',
      title: { en: 'Health insurance (zorgtoeslag)', fa: 'بیمهٔ درمانی (zorgtoeslag)' },
      points: {
        en: [
          'For everyone from 18 with Dutch health insurance and an income that is not too high.',
          'Income in 2027: up to €43,017 a year alone, or €54,290 together with your partner. This is about your gross yearly pay.',
          'Savings on 1 January 2027: at most €119,122 alone, or €158,748 together.',
          'You get at most €140 a month alone, or €270 together. The more you earn, the less it is.',
          'Studying without a paid job? Then you usually have no Dutch insurance, and no zorgtoeslag. With a paid job next to it you can get it.',
        ],
        fa: [
          'برای هر کسی از ۱۸ سالگی که بیمهٔ درمانی هلندی دارد و درآمدش خیلی بالا نیست.',
          'درآمد در ۲۰۲۷: تا ۴۳٬۰۱۷ یورو در سال برای یک نفر، یا ۵۴٬۲۹۰ یورو با شریک زندگی. این تقریباً حقوق ناخالص سالانه است.',
          'پس‌انداز در ۱ ژانویهٔ ۲۰۲۷: حداکثر ۱۱۹٬۱۲۲ یورو برای یک نفر، یا ۱۵۸٬۷۴۸ یورو با هم.',
          'حداکثر ماهی ۱۴۰ یورو برای یک نفر یا ۲۷۰ یورو با هم می‌گیرید. هر چه درآمد بیشتر باشد، کمتر می‌شود.',
          'درس می‌خوانید و کار با حقوق ندارید؟ پس معمولاً بیمهٔ هلندی و zorgtoeslag ندارید. با کار کنار درس ممکن است بگیرید.',
        ],
      },
      links: [
        { url: `${T}/nl/zorgtoeslag/content/hoeveel-zorgtoeslag`, title: { en: 'The amount per income (in Dutch)', fa: 'مبلغ برای هر درآمد (به هلندی)' } },
        { url: `${MOVING}/i_have_dutch_healthcare_insurance/other-nationality-healthcare-benefit`, title: { en: 'If you are not Dutch', fa: 'اگر هلندی نیستید (به انگلیسی)' } },
      ],
    },
    {
      id: 'rent',
      title: { en: 'Rent (huurtoeslag)', fa: 'اجاره (huurtoeslag)' },
      points: {
        en: [
          'Your home needs its own front door, kitchen, toilet and shower. For a room in a shared house you usually get nothing. A few student buildings are an exception.',
          'You are 18 or older, have a rental contract, pay the rent and are registered at the address.',
          'A high rent is no longer a problem. But in 2027 only the part up to €959.71 counts, and less if you are under 21. Service costs do not count.',
          'There is no fixed income limit: it depends on your rent, your age and who lives with you. Do the test calculation.',
          'Savings on 1 January 2027: at most €39,480 for each person in the home.',
          'You always pay a part of the rent yourself.',
        ],
        fa: [
          'خانه باید در ورودی، آشپزخانه، توالت و دوش خودش را داشته باشد. برای اتاق در خانهٔ مشترک معمولاً چیزی نمی‌گیرید. چند ساختمان دانشجویی استثناست.',
          'حداقل ۱۸ سال دارید، قرارداد اجاره دارید، اجاره را می‌دهید و در آن آدرس ثبت‌نام هستید.',
          'اجارهٔ بالا دیگر مانع نیست. ولی در ۲۰۲۷ فقط تا ۹۵۹٫۷۱ یورو حساب می‌شود، و زیر ۲۱ سال کمتر. هزینهٔ خدمات حساب نمی‌شود.',
          'سقف ثابتی برای درآمد نیست: به اجاره، سن و هم‌خانه‌ها بستگی دارد. محاسبهٔ آزمایشی را انجام دهید.',
          'پس‌انداز در ۱ ژانویهٔ ۲۰۲۷: حداکثر ۳۹٬۴۸۰ یورو برای هر نفر در خانه.',
          'همیشه بخشی از اجاره را خودتان می‌دهید.',
        ],
      },
      links: [
        { url: `${T}/nl/huurtoeslag/content/kan-ik-huurtoeslag-krijgen`, title: { en: 'Can I get huurtoeslag? (in Dutch)', fa: 'huurtoeslag به من می‌رسد؟ (به هلندی)' } },
        { url: `${MOVING}/i_live_in_a_rented_house/i-am-not-dutch-can-i-get-rent-benefit`, title: { en: 'If you are not Dutch', fa: 'اگر هلندی نیستید (به انگلیسی)' } },
        TEST,
      ],
    },
    {
      id: 'children',
      title: { en: 'Children (kinderbijslag and child budget)', fa: 'بچه (kinderbijslag و بودجهٔ بچه)' },
      points: {
        en: [
          'Kinderbijslag comes from the SVB, every 3 months, for children under 18. Your income does not matter.',
          'Kindgebonden budget comes on top, every month, if your income is not too high. You only get it if you get kinderbijslag.',
          'Its limit for savings on 1 January 2027: €119,122 alone, or €158,748 with your partner.',
          'You already get another allowance? Then it comes by itself. If not, apply for it yourself.',
        ],
        fa: [
          'kinderbijslag را SVB هر ۳ ماه برای بچه‌های زیر ۱۸ سال می‌دهد. درآمدتان مهم نیست.',
          'kindgebonden budget علاوه بر آن هر ماه می‌آید، اگر درآمدتان خیلی بالا نباشد. فقط وقتی می‌گیرید که kinderbijslag هم می‌گیرید.',
          'سقف پس‌انداز آن در ۱ ژانویهٔ ۲۰۲۷: ۱۱۹٬۱۲۲ یورو برای یک نفر، یا ۱۵۸٬۷۴۸ یورو با شریک زندگی.',
          'کمک‌هزینهٔ دیگری هم می‌گیرید؟ پس خودش می‌آید. اگر نه، خودتان درخواست بدهید.',
        ],
      },
      links: [
        { url: 'https://www.svb.nl/en/child-benefit', title: { en: 'SVB: child benefit and the amounts', fa: 'SVB: kinderbijslag و مبلغ‌ها (به انگلیسی)' } },
        { url: `${T}/nl/kindgebonden-budget/content/kan-ik-kindgebonden-budget-krijgen`, title: { en: 'Can I get the child budget? (in Dutch)', fa: 'بودجهٔ بچه به من می‌رسد؟ (به هلندی)' } },
      ],
      see: [{ href: '/how#child-benefit', title: { en: 'How do I get child benefit?', fa: 'چطور kinderbijslag بگیرم؟' } }],
    },
    {
      id: 'childcare',
      title: { en: 'Childcare (kinderopvangtoeslag)', fa: 'مهدکودک (kinderopvangtoeslag)' },
      points: {
        en: [
          'You and your partner both work or study, or follow a mandatory integration course or a programme to find work.',
          'The daycare or childminder is in the national register (LRK), and you have a contract. Your child needs a BSN.',
          'In 2027 you get 96% of the price back with a joint income up to about €72,000. With a higher income it is less.',
          'The government counts up to €11.60 an hour for daycare, €10.31 for after-school care and €8.77 for a childminder. What your daycare asks above that, you pay yourself.',
          'Apply within 3 months. For earlier months you get nothing back.',
          'The government wants to pay daycares directly from 2029. That is not law yet.',
        ],
        fa: [
          'شما و شریک زندگی‌تان هر دو کار می‌کنید یا درس می‌خوانید، یا دورهٔ اجباری اینبورخرینگ یا برنامهٔ رسیدن به کار را می‌گذرانید.',
          'مهدکودک یا پرستار در فهرست ملی (LRK) است و قرارداد دارید. بچه BSN لازم دارد.',
          'در ۲۰۲۷ با درآمد مشترک تا حدود ۷۲٬۰۰۰ یورو، ۹۶٪ قیمت را پس می‌گیرید. با درآمد بیشتر کمتر می‌شود.',
          'دولت تا ساعتی ۱۱٫۶۰ یورو برای مهدکودک، ۱۰٫۳۱ برای بعد از مدرسه و ۸٫۷۷ برای پرستار در خانه حساب می‌کند. بالاتر از آن با خودتان است.',
          'تا ۳ ماه درخواست بدهید. برای ماه‌های قبل‌تر چیزی پس نمی‌گیرید.',
          'دولت می‌خواهد از ۲۰۲۹ پول را مستقیم به مهدکودک‌ها بدهد. این هنوز قانون نیست.',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/themas/belastingen-uitkeringen-en-toeslagen/kinderopvangtoeslag/bedragen-kinderopvangtoeslag-2027', title: { en: 'What you get back per income (in Dutch)', fa: 'چقدر پس می‌گیرید، با هر درآمد (به هلندی)' } },
        { url: `${MOVING}/my_child_goes_to_a_childcare_centre/my_child_goes_to_a_childcare_centre`, title: { en: 'Childcare when you move here', fa: 'مهدکودک وقتی به هلند آمده‌اید (به انگلیسی)' } },
      ],
      see: [{ href: '/articles/childcare-and-costs', title: { en: 'Childcare: kinds, an example and finding a place', fa: 'مهدکودک: نوع‌ها، یک مثال و پیدا کردن جا' } }],
    },
    {
      id: 'partner',
      title: { en: 'My partner, or the people I live with', fa: 'شریک زندگی یا هم‌خانه‌های من' },
      points: {
        en: [
          'Married or registered partners always count together. Living together can count too, for example with a child together.',
          'Your partner still lives in another country: their income counts for most allowances. For rent it does not, if they are not registered at your address.',
          'Your partner is waiting here for a permit and may stay during that time: you can get allowances. For health insurance you get half of the amount for two.',
          'Your partner has no right to stay here: then you usually get no allowance. For the child budget there can be an exception. Ask a free adviser first.',
          'For rent, every adult you live with must be here legally. Their income and savings count, unless they rent a part from you with a contract.',
        ],
        fa: [
          'زن و شوهر یا شریک ثبت‌شده همیشه با هم حساب می‌شوند. زندگی مشترک هم ممکن است حساب شود، مثلاً وقتی بچهٔ مشترک دارید.',
          'شریک زندگی‌تان هنوز در کشور دیگری است: برای بیشتر کمک‌هزینه‌ها درآمدش حساب می‌شود. برای اجاره نه، اگر در آدرس شما ثبت‌نام نباشد.',
          'شریک زندگی‌تان اینجا منتظر اقامت است و در این مدت اجازهٔ ماندن دارد: می‌توانید کمک‌هزینه بگیرید. برای بیمهٔ درمانی نصف مبلغ دو نفر را می‌گیرید.',
          'شریک زندگی‌تان حق ماندن ندارد: پس معمولاً کمک‌هزینه نمی‌گیرید. برای بودجهٔ بچه ممکن است استثنا باشد. اول از مشاور رایگان بپرسید.',
          'برای اجاره، هر بزرگسالی که با شما زندگی می‌کند باید اقامت قانونی داشته باشد. درآمد و پس‌اندازش حساب می‌شود، مگر اینکه با قرارداد از شما اجاره کند.',
        ],
      },
      links: [
        { url: `${T}/bldcontenten/belastingdienst/individuals/benefits/how_do_benefits_work/concepts/concepts`, title: { en: 'Who is a benefit partner?', fa: 'چه کسی شریک حساب می‌شود؟ (به انگلیسی)' } },
        { url: `${MOVING}/i_have_dutch_healthcare_insurance/other-nationality-healthcare-benefit`, title: { en: 'Your partner has no permit yet', fa: 'شریک زندگی هنوز اقامت ندارد (به انگلیسی)' } },
      ],
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal advice', fa: 'مشاورهٔ حقوقی رایگان' } }],
    },
    {
      id: 'apply',
      title: { en: 'How and when do I apply?', fa: 'چطور و کی درخواست بدهم؟' },
      steps: {
        en: [
          'Do the test calculation first, for this year.',
          'Apply in Mijn toeslagen with your DigiD. The site is in Dutch. The library helps for free.',
          'Estimate your income for the whole year, with holiday money. Not sure? Rather a little too high than too low.',
          'The money for a month comes around the 20th of the month before.',
          'Was 2026 the year you missed? You can still apply for it until 31 December 2027. This does not go for childcare.',
          'Questions? Call Dienst Toeslagen for free: \u20660800-0543\u2069.',
        ],
        fa: [
          'اول محاسبهٔ آزمایشی را برای امسال انجام دهید.',
          'با DigiD در Mijn toeslagen درخواست بدهید. سایت به هلندی است. کتابخانه رایگان کمک می‌کند.',
          'درآمد کل سال را با پول تعطیلات تخمین بزنید. مطمئن نیستید؟ کمی بیشتر بنویسید، نه کمتر.',
          'پول هر ماه حدود روز ۲۰ ماه قبل می‌آید.',
          'سال ۲۰۲۶ را از دست داده‌اید؟ هنوز تا ۳۱ دسامبر ۲۰۲۷ می‌توانید برایش درخواست بدهید. این برای مهدکودک نیست.',
          'سؤال دارید؟ رایگان به Dienst Toeslagen زنگ بزنید: \u20660800-0543\u2069.',
        ],
      },
      links: [TEST, { url: `${T}/bldcontenten/belastingdienst/individuals/benefits/how_do_benefits_work/i_want_to_apply_for_a_benefit/i_want_to_apply_for_a_benefit`, title: { en: 'Applying, and the last dates', fa: 'درخواست و آخرین مهلت‌ها (به انگلیسی)' } }],
      see: [
        { href: '/articles/allowance-pay-back#prevent', title: { en: 'How to avoid paying back', fa: 'چطور مجبور به پس دادن نشوم' } },
        { href: '/help#library-desk', title: { en: 'Free help in the library', fa: 'کمک رایگان در کتابخانه' } },
      ],
    },
  ],
}
