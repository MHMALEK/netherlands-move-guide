/**
 * Renting and buying a home: one page, two plans to tick, the sites to search on, and the amounts of this year.
 * The plan says what to do and when. The why is in the three articles about housing, so it is explained in one place.
 * All text is `{ en, fa }`. Amounts of money are only here, in HOUSING_FIGURES.
 * Check again: HOUSING_FIGURES each 1 January and 1 July (rent limits, rent increase, transfer tax, NHG), and the sites,
 * which change their names and prices. On 1 January 2027 the 5-year contract for a room with a live-in landlord and the
 * 30-day limit for short stay were only plans.
 */
import { stepIn } from './paths.js'

export const HOUSING_STORAGE_KEY = 'hometo.checklist.v1.housing'

export const HOUSING_CHECKED = '2027-01-01'
const CHECKED = HOUSING_CHECKED

const TENANTS = {
  url: 'https://www.government.nl/themes/building-and-housing/housing/rented-housing/step-by-step-plan-for-tenants',
  title: { en: 'Step-by-step plan for tenants', fa: 'راهنمای مستأجر، قدم به قدم (به انگلیسی)' },
}
const BUY_CHECKLIST = {
  url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huis-kopen/checklist-woning-kopen',
  title: { en: 'Checklist for buying a home (Dutch)', fa: 'فهرست کارهای خرید خانه (به هلندی)' },
}

export const HOUSING_ROUTES = [
  {
    id: 'rent',
    title: { en: 'Rent', fa: 'اجاره' },
    text: { en: 'A room, studio, flat or house', fa: 'اتاق، استودیو، آپارتمان یا خانه' },
    stages: [
      {
        id: 'rent-prepare',
        title: { en: 'Before you search', fa: 'قبل از گشتن' },
        note: { en: 'months before you move', fa: 'چند ماه قبل از آمدن' },
        steps: [
          {
            id: 'rent-budget',
            title: { en: 'Decide what you can pay', fa: 'ببینید چقدر می‌توانید بپردازید' },
            summary: { en: 'Count the rent, energy, internet, taxes and insurance together.', fa: 'اجاره، انرژی، اینترنت، مالیات و بیمه را با هم حساب کنید.' },
            howTo: {
              en: 'Landlords often ask for an income of several times the rent. Look at that before you fall in love with a home.\n\nKeep money ready for the first month and a deposit of at most two months.',
              fa: 'صاحب‌خانه‌ها اغلب درآمدی چند برابر اجاره می‌خواهند. قبل از دل بستن به یک خانه این را ببینید.\n\nپول ماه اول و ودیعه (حداکثر دو ماه) را آماده داشته باشید.',
            },
            officialLink: { url: 'https://www.nibud.nl/onderwerpen/wonen/woonlasten-woonverzekeringen/', title: { en: 'Nibud: costs of living in a home (Dutch)', fa: 'صفحهٔ Nibud: هزینه‌های خانه (به هلندی)' } },
            checkedOn: CHECKED,
          },
          {
            id: 'rent-first-weeks',
            title: { en: 'Arrange a place for the first weeks', fa: 'برای هفته‌های اول جایی بگیرید' },
            summary: { en: 'Searching is much easier when you are here.', fa: 'وقتی اینجا باشید گشتن خیلی راحت‌تر است.' },
            howTo: {
              en: 'Ask your employer or school first. Ask each place whether you can register there, because you need an address for your BSN.',
              fa: 'اول از کارفرما یا دانشگاه بپرسید. هر جا که می‌گیرید بپرسید می‌توانید ثبت‌نام کنید یا نه، چون برای BSN آدرس لازم دارید.',
            },
            officialLink: { url: 'https://www.welcome-to-nl.nl/living-in-the-netherlands/housing', title: { en: 'Welcome to NL: housing', fa: 'صفحهٔ Welcome to NL: مسکن (به انگلیسی)' } },
            checkedOn: CHECKED,
          },
          {
            id: 'rent-social',
            title: { en: 'Sign up for social housing', fa: 'برای خانهٔ اجتماعی اسم بنویسید' },
            summary: { en: 'The wait is often years, so start the clock now.', fa: 'انتظار اغلب چند سال است، پس از همین حالا شروع کنید.' },
            howTo: {
              en: 'Each region has its own site. The list is under “Where to look”. Some ask a small fee every year: pay it in time, or you lose your waiting time.',
              fa: 'هر منطقه سایت خودش را دارد. فهرست آن در بخش «کجا بگردم» است. بعضی‌ها هر سال مبلغ کمی می‌گیرند: به‌موقع بپردازید، وگرنه مدت انتظارتان از بین می‌رود.',
            },
            officialLink: {
              url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huurwoning-zoeken/wanneer-kom-ik-in-aanmerking-voor-een-sociale-huurwoning',
              title: { en: 'Who can get social housing (Dutch)', fa: 'چه کسی خانهٔ اجتماعی می‌گیرد (به هلندی)' },
            },
            checkedOn: CHECKED,
          },
        ],
      },
      {
        id: 'rent-search',
        title: { en: 'Search and view', fa: 'گشتن و دیدن' },
        note: { en: 'every day, often for months', fa: 'هر روز، اغلب چند ماه' },
        steps: [
          {
            id: 'rent-sites',
            title: { en: 'Turn on alerts, and answer the same day', fa: 'خبررسانی را روشن کنید و همان روز جواب بدهید' },
            summary: { en: 'Use two or three sites, and call agents in the town too.', fa: 'از دو سه سایت استفاده کنید و به بنگاه‌های شهر هم زنگ بزنید.' },
            howTo: {
              en: 'Write one short message in advance: who you are, your work or study, from when, and for how long.\n\nAnswer with your name, e-mail address and phone number only.',
              fa: 'از قبل یک پیام کوتاه آماده کنید: کی هستید، کار یا تحصیلتان، از چه تاریخی و برای چه مدت.\n\nدر جواب فقط نام، ایمیل و شماره تلفن بدهید.',
            },
            officialLink: { url: 'https://www.workinnl.nl/en/living-in-nl/housing/default.aspx', title: { en: 'Work in NL: housing', fa: 'صفحهٔ Work in NL: مسکن (به انگلیسی)' } },
            checkedOn: CHECKED,
          },
          {
            id: 'rent-view',
            title: { en: 'See the home before you pay', fa: 'قبل از پرداخت خانه را ببینید' },
            summary: { en: 'Ask about registering, what is in the rent, and the length of the contract.', fa: 'دربارهٔ ثبت‌نام، آنچه در اجاره هست و مدت قرارداد بپرسید.' },
            rule: { en: 'No viewing, no payment', fa: 'تا ندیده‌اید، پول ندهید' },
            howTo: {
              en: 'Abroad? Ask for a live video tour, or send someone you trust.\n\nVery cheap, a landlord abroad, or pressure to pay today: stop, it is probably a scam.',
              fa: 'خارج از هلند هستید؟ بازدید تصویری زنده بخواهید یا کسی را بفرستید که به او اعتماد دارید.\n\nخیلی ارزان است، صاحب‌خانه خارج است یا فشار می‌آورند همین امروز پول بدهید؟ دست نگه دارید؛ احتمالاً کلاهبرداری است.',
            },
            officialLink: { url: 'https://thehagueinternationalcentre.nl/relocating/housing/smart-checks', title: { en: 'Checks before you rent', fa: 'بررسی‌های قبل از اجاره (به انگلیسی)' } },
            checkedOn: CHECKED,
          },
        ],
      },
      {
        id: 'rent-sign',
        title: { en: 'Sign', fa: 'امضا' },
        note: { en: 'before you get the keys', fa: 'قبل از گرفتن کلید' },
        steps: [
          {
            id: 'rent-contract',
            title: { en: 'Read the contract', fa: 'قرارداد را بخوانید' },
            summary: { en: 'Is it permanent? If not, the legal reason must be in it.', fa: 'دائمی است؟ اگر نه، دلیل قانونی باید در آن باشد.' },
            howTo: {
              en: 'Check the basic rent, the service costs, the deposit, the points of the home and how you end the contract.\n\nAsk the gemeente whether you need a housing permit (huisvestingsvergunning).',
              fa: 'اجارهٔ پایه، هزینهٔ خدمات، ودیعه، امتیاز خانه و راه تمام کردن قرارداد را ببینید.\n\nاز شهرداری بپرسید مجوز سکونت (huisvestingsvergunning) لازم است یا نه.',
            },
            officialLink: TENANTS,
            checkedOn: CHECKED,
          },
          {
            id: 'rent-pay',
            title: { en: 'Pay the deposit and the first month', fa: 'ودیعه و ماه اول را بپردازید' },
            summary: { en: 'Not a fee for an agency that the landlord hired.', fa: 'نه هزینهٔ بنگاهی که صاحب‌خانه گرفته است.' },
            rule: { en: 'At most two months of basic rent as a deposit', fa: 'ودیعه حداکثر دو ماه اجارهٔ پایه' },
            howTo: {
              en: 'Pay by bank transfer, after you have the contract. “Contract costs” and “key money” are not allowed.',
              fa: 'بعد از گرفتن قرارداد، با انتقال بانکی بپردازید. «هزینهٔ قرارداد» و «سرقفلی» مجاز نیست.',
            },
            officialLink: {
              url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/woning-huren/welke-extra-kosten-mag-verhuurder-bij-een-huurcontract-vragen',
              title: { en: 'Which costs are allowed (Dutch)', fa: 'کدام هزینه‌ها مجاز است (به هلندی)' },
            },
            checkedOn: CHECKED,
          },
        ],
      },
      {
        id: 'rent-move-in',
        title: { en: 'Move in', fa: 'وارد خانه شدن' },
        note: { en: 'first weeks', fa: 'هفته‌های اول' },
        steps: [
          {
            id: 'rent-photos',
            title: { en: 'Take photos on the first day', fa: 'روز اول عکس بگیرید' },
            summary: { en: 'Every room, all damage, and the meters. This protects your deposit.', fa: 'همهٔ اتاق‌ها، هر خرابی و کنتورها. این از ودیعهٔ شما محافظت می‌کند.' },
            howTo: {
              en: 'Write down with the landlord what the home looks like, and both sign it. No list? Send your photos by e-mail the same day.',
              fa: 'وضعیت خانه را با صاحب‌خانه بنویسید و هر دو امضا کنید. فهرستی نیست؟ عکس‌ها را همان روز با ایمیل بفرستید.',
            },
            officialLink: {
              url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/woning-huren/woning-huren-waarborgsom',
              title: { en: 'Rules for the deposit (Dutch)', fa: 'قانون ودیعه (به هلندی)' },
            },
            checkedOn: CHECKED,
          },
          {
            id: 'rent-register',
            title: { en: 'Register your address', fa: 'آدرستان را ثبت کنید' },
            summary: { en: 'At the gemeente, where you really live.', fa: 'در شهرداری، همان جایی که واقعاً زندگی می‌کنید.' },
            rule: { en: 'Within 5 days after you arrive or move', fa: 'تا ۵ روز بعد از رسیدن یا جابه‌جایی' },
            howTo: {
              en: 'Take your contract with you. You may register also if the landlord does not like it.\n\nArrange energy, internet and home insurance (inboedelverzekering) at the same time.',
              fa: 'قرارداد را همراه ببرید. حتی اگر صاحب‌خانه خوشش نیاید می‌توانید ثبت‌نام کنید.\n\nانرژی، اینترنت و بیمهٔ وسایل خانه (inboedelverzekering) را هم همان موقع بگیرید.',
            },
            officialLink: {
              url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/privacy-en-persoonsgegevens/wanneer-in-brp-inschrijven',
              title: { en: 'When you have to register (Dutch)', fa: 'کی باید ثبت‌نام کنید (به هلندی)' },
            },
            checkedOn: CHECKED,
          },
          {
            id: 'rent-check',
            title: { en: 'Do the free Rent Check', fa: 'بررسی رایگان اجاره را انجام دهید' },
            summary: { en: 'Many homes and all rooms have a maximum rent.', fa: 'خیلی از خانه‌ها و همهٔ اتاق‌ها سقف اجاره دارند.' },
            rule: { en: 'Private sector: within 6 months of the start', fa: 'بخش آزاد: تا ۶ ماه بعد از شروع' },
            howTo: {
              en: 'Too high? Ask the landlord in writing to lower it, then go to the Huurcommissie.\n\nA low income and a home of your own? See if you get housing benefit (huurtoeslag).',
              fa: 'زیاد است؟ کتبی از صاحب‌خانه بخواهید کمش کند، بعد به Huurcommissie بروید.\n\nدرآمدتان کم است و خانهٔ مستقل دارید؟ ببینید کمک‌هزینهٔ اجاره (huurtoeslag) می‌گیرید یا نه.',
            },
            officialLink: { url: 'https://www.huurcommissie.nl/support/rent-check', title: { en: 'Rent Check', fa: 'بررسی اجاره (به انگلیسی)' } },
            checkedOn: CHECKED,
          },
        ],
      },
      {
        id: 'rent-leave',
        title: { en: 'Leave', fa: 'رفتن' },
        note: { en: 'when you move again', fa: 'وقتی دوباره جابه‌جا می‌شوید' },
        steps: [
          {
            id: 'rent-notice',
            title: { en: 'End the contract in writing', fa: 'قرارداد را کتبی تمام کنید' },
            summary: { en: 'With a registered letter. You need no reason.', fa: 'با نامهٔ سفارشی. دلیل لازم نیست.' },
            rule: { en: 'Usually one month before', fa: 'معمولاً یک ماه قبل' },
            howTo: {
              en: 'Ask the landlord to look at the home with you two weeks before, so that you can still repair things.',
              fa: 'از صاحب‌خانه بخواهید دو هفته قبل خانه را با شما ببیند تا هنوز وقت تعمیر داشته باشید.',
            },
            officialLink: { url: 'https://www.juridischloket.nl/wonen-en-buren/huurwoning/huur-opzeggen/', title: { en: 'Ending your contract, with a sample letter (Dutch)', fa: 'تمام کردن قرارداد، با نمونهٔ نامه (به هلندی)' } },
            checkedOn: CHECKED,
          },
          {
            id: 'rent-deposit',
            title: { en: 'Get your deposit back', fa: 'ودیعه را پس بگیرید' },
            summary: { en: 'With a list of the costs, if anything is taken off.', fa: 'اگر چیزی کم شد، با فهرست هزینه‌ها.' },
            rule: { en: 'Within 14 days, or 30 if costs are taken off', fa: 'تا ۱۴ روز، یا ۳۰ روز اگر هزینه‌ای کم شود' },
            howTo: {
              en: 'Take photos of the empty home and the meters. Not paid? Ask for it in writing, with the sample letter.',
              fa: 'از خانهٔ خالی و کنتورها عکس بگیرید. پول را ندادند؟ با نمونهٔ نامه، کتبی بخواهید.',
            },
            officialLink: { url: 'https://www.juridischloket.nl/voorbeeldbrieven/voorbeeldbrief-terugvragen-borg-huur/', title: { en: 'Sample letter (Dutch)', fa: 'نمونهٔ نامه (به هلندی)' } },
            checkedOn: CHECKED,
          },
        ],
      },
    ],
  },
  {
    id: 'buy',
    title: { en: 'Buy', fa: 'خرید' },
    text: { en: 'An apartment or a house, existing or new', fa: 'آپارتمان یا خانه، ساخته‌شده یا نوساز' },
    stages: [
      {
        id: 'buy-money',
        title: { en: 'Can I buy?', fa: 'می‌توانم بخرم؟' },
        note: { en: 'before you look at homes', fa: 'قبل از دیدن خانه‌ها' },
        steps: [
          {
            id: 'buy-savings',
            title: { en: 'Count your own money', fa: 'پول خودتان را حساب کنید' },
            summary: { en: 'The bank lends at most the value of the home. The rest is yours.', fa: 'بانک حداکثر به اندازهٔ ارزش خانه وام می‌دهد. بقیه با شماست.' },
            howTo: {
              en: 'Count on 4 to 6% of the price for tax, the notary, the valuation and advice. A bid above the value comes on top.\n\nNot sure you will stay some years? Then renting is often safer.',
              fa: 'برای مالیات، دفترخانه، کارشناسی و مشاوره ۴ تا ۶٪ قیمت را حساب کنید. پیشنهاد بالاتر از ارزش خانه هم به آن اضافه می‌شود.\n\nمطمئن نیستید چند سال می‌مانید؟ پس اجاره اغلب مطمئن‌تر است.',
            },
            officialLink: { url: 'https://www.eigenhuis.nl/huis-kopen/bestaande-bouw/orientatie/kosten-koper', title: { en: 'What buying costs (Dutch)', fa: 'هزینه‌های خرید (به هلندی)' } },
            checkedOn: CHECKED,
          },
          {
            id: 'buy-adviser',
            title: { en: 'Talk to a mortgage adviser', fa: 'با مشاور وام صحبت کنید' },
            summary: { en: 'You hear how much you can borrow with your permit, contract and income.', fa: 'می‌فهمید با اقامت، قرارداد و درآمدتان چقدر وام می‌گیرید.' },
            howTo: {
              en: 'Ask first what it costs and whether they compare more than one bank. Ask about the national mortgage guarantee (NHG), a starter loan, and the letter your employer has to write.',
              fa: 'اول بپرسید چقدر می‌گیرد و آیا چند بانک را مقایسه می‌کند. دربارهٔ ضمانت ملی وام (NHG)، وام خانهٔ اول و نامه‌ای که کارفرما باید بنویسد هم بپرسید.',
            },
            whatToBring: {
              en: '- Your ID and residence permit\n- Your work contract and last payslips\n- What you have saved, and your loans',
              fa: '- کارت شناسایی و کارت اقامت\n- قرارداد کار و آخرین فیش‌های حقوقی\n- پس‌انداز و وام‌های فعلی‌تان',
            },
            officialLink: { url: 'https://www.eigenhuis.nl/huis-kopen/hypotheek/orienteren/nationale-hypotheek-garantie-nhg', title: { en: 'What NHG is (Dutch)', fa: 'وام با NHG چیست (به هلندی)' } },
            checkedOn: CHECKED,
          },
        ],
      },
      {
        id: 'buy-search',
        title: { en: 'Search and bid', fa: 'گشتن و پیشنهاد دادن' },
        note: { en: 'often for months', fa: 'اغلب چند ماه' },
        steps: [
          {
            id: 'buy-agent',
            title: { en: 'Decide if you want your own agent', fa: 'ببینید بنگاه خودتان را می‌خواهید یا نه' },
            summary: { en: 'The agent on the advert works for the seller.', fa: 'بنگاهی که آگهی داده برای فروشنده کار می‌کند.' },
            howTo: {
              en: 'Your own agent (aankoopmakelaar) looks at the price, the papers and the bid with you. Agree the fee in advance.',
              fa: 'بنگاه خودتان (aankoopmakelaar) قیمت، مدارک و پیشنهاد را با شما می‌بیند. هزینه را از قبل توافق کنید.',
            },
            officialLink: { url: 'https://www.nvm.nl/expat/8-steps-to-buy-a-home-in-the-netherlands/', title: { en: '8 steps to buy a home, by NVM agents', fa: '۸ قدم خرید خانه، از انجمن بنگاه‌ها NVM (به انگلیسی)' } },
            checkedOn: CHECKED,
          },
          {
            id: 'buy-view',
            title: { en: 'View and ask questions', fa: 'ببینید و بپرسید' },
            summary: { en: 'Foundation, damp, leased land, and for a flat the owners’ association.', fa: 'پی ساختمان، رطوبت، زمین اجاره‌ای و برای آپارتمان، انجمن مالکان.' },
            howTo: {
              en: 'Ask the seller’s agent for the list of defects and questions (vragenlijst), and for the papers of the VvE. Ask in writing.',
              fa: 'از بنگاه فروشنده فهرست ایرادها و پرسش‌ها (vragenlijst) و مدارک انجمن مالکان (VvE) را بخواهید. کتبی بپرسید.',
            },
            officialLink: BUY_CHECKLIST,
            checkedOn: CHECKED,
          },
          {
            id: 'buy-bid',
            title: { en: 'Bid with conditions', fa: 'با شرط پیشنهاد بدهید' },
            summary: { en: 'At least for the mortgage and the technical inspection.', fa: 'دست‌کم برای وام و بازرسی فنی.' },
            howTo: {
              en: 'Bid in writing: the price, the date of the keys, and your conditions (ontbindende voorwaarden). The seller may choose any bid, or none.',
              fa: 'کتبی پیشنهاد بدهید: قیمت، تاریخ تحویل کلید و شرط‌ها (ontbindende voorwaarden). فروشنده هر پیشنهادی را می‌تواند انتخاب کند، یا هیچ‌کدام را.',
            },
            officialLink: {
              url: 'https://www.juridischloket.nl/en/housing-and-neighbours/owner-occupied-house/what-should-i-pay-attention-to-when-bidding-on-a-house/',
              title: { en: 'What to watch when bidding', fa: 'موقع پیشنهاد حواستان به چه باشد (به انگلیسی)' },
            },
            checkedOn: CHECKED,
          },
        ],
      },
      {
        id: 'buy-contract',
        title: { en: 'Contract and mortgage', fa: 'قرارداد و وام' },
        note: { en: 'a few weeks, with fixed last days', fa: 'چند هفته، با مهلت‌های مشخص' },
        steps: [
          {
            id: 'buy-sign',
            title: { en: 'Sign, and think once more', fa: 'امضا کنید و یک بار دیگر فکر کنید' },
            summary: { en: 'The “provisional” contract is binding. You can still stop for a few days.', fa: 'قرارداد «موقت» الزام‌آور است. تا چند روز هنوز می‌توانید منصرف شوید.' },
            rule: { en: '3 days to stop without a reason', fa: '۳ روز فرصت انصراف بدون دلیل' },
            howTo: {
              en: 'The 3 days start the day after you receive the signed copy. Stop in writing, and keep proof. After that, stopping without a condition usually costs 10% of the price.',
              fa: 'این ۳ روز از روز بعد از گرفتن نسخهٔ امضاشده شروع می‌شود. کتبی منصرف شوید و مدرک نگه دارید. بعد از آن، انصراف بدون شرط معمولاً ۱۰٪ قیمت خرج دارد.',
            },
            officialLink: {
              url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huis-kopen/hoeveel-bedenktijd-heb-ik-na-het-kopen-van-een-woning',
              title: { en: 'The 3 days to think (Dutch)', fa: '۳ روز فرصت فکر کردن (به هلندی)' },
            },
            checkedOn: CHECKED,
          },
          {
            id: 'buy-mortgage',
            title: { en: 'Inspection, valuation and mortgage', fa: 'بازرسی، کارشناسی و وام' },
            summary: { en: 'All before the last day of each condition.', fa: 'همه قبل از روز آخر هر شرط.' },
            rule: { en: 'The dates in your contract', fa: 'تاریخ‌هایی که در قرارداد شماست' },
            howTo: {
              en: 'Put the last days in your calendar today. Not going to make it? Ask for more time in writing, or stop in writing before that day.\n\nThen pay the deposit or give a bank guarantee, usually 10%.',
              fa: 'همین امروز روزهای آخر را در تقویم بنویسید. نمی‌رسید؟ قبل از آن روز کتبی وقت بیشتر بخواهید یا منصرف شوید.\n\nبعد ودیعه یا ضمانت بانکی بدهید، معمولاً ۱۰٪.',
            },
            officialLink: {
              url: 'https://www.eigenhuis.nl/huis-kopen/bestaande-bouw/koopovereenkomst-en-andere-zaken/wat-zet-je-in-een-koopovereenkomst',
              title: { en: 'What is in the contract (Dutch)', fa: 'در قرارداد چه هست (به هلندی)' },
            },
            checkedOn: CHECKED,
          },
        ],
      },
      {
        id: 'buy-keys',
        title: { en: 'Keys, and after', fa: 'کلید و بعد از آن' },
        note: { en: 'on the date you agreed', fa: 'در تاریخی که توافق کرده‌اید' },
        steps: [
          {
            id: 'buy-notary',
            title: { en: 'Last look, then the notary', fa: 'بازدید آخر و بعد دفترخانه' },
            summary: { en: 'After you sign, the home is yours.', fa: 'بعد از امضا خانه مال شماست.' },
            howTo: {
              en: 'Check that everything you agreed is there and nothing is broken. Write down the meters.\n\nNo good Dutch? Ask the notary early about an interpreter.',
              fa: 'ببینید هر چه توافق کرده‌اید سر جایش است و چیزی خراب نشده. عدد کنتورها را بنویسید.\n\nهلندی خوب بلد نیستید؟ زود از دفترخانه دربارهٔ مترجم بپرسید.',
            },
            officialLink: { url: 'https://www.notaris.nl/wonen/een-woning-kopen/het-koopcontract/', title: { en: 'Buying, by the notaries (Dutch)', fa: 'خرید خانه، از انجمن دفترخانه‌ها (به هلندی)' } },
            checkedOn: CHECKED,
          },
          {
            id: 'buy-after',
            title: { en: 'Insurance, address and tax', fa: 'بیمه، آدرس و مالیات' },
            summary: { en: 'Building insurance from the day of the keys.', fa: 'بیمهٔ ساختمان از روز گرفتن کلید.' },
            rule: { en: 'Tell the gemeente within 5 days after you move', fa: 'تا ۵ روز بعد از جابه‌جایی به شهرداری خبر بدهید' },
            howTo: {
              en: 'End your rental contract in time. In your tax return you can often take the mortgage interest off your income.\n\nPut money aside every month for maintenance.',
              fa: 'قرارداد اجاره را به‌موقع تمام کنید. در اظهارنامهٔ مالیاتی اغلب می‌توانید سود وام را از درآمد کم کنید.\n\nهر ماه برای تعمیرات پول کنار بگذارید.',
            },
            officialLink: { url: 'https://www.eigenhuis.nl/huis-kopen/bestaande-bouw/orientatie/vaste-lasten-koophuis', title: { en: 'Costs of owning a home (Dutch)', fa: 'خرج‌های مالک خانه (به هلندی)' } },
            checkedOn: CHECKED,
          },
        ],
      },
    ],
  },
]

/** Where to look, per kind of home. `paid`: you pay to answer adverts or to use it. */
export const HOUSING_SITES = {
  rent: [
    {
      id: 'homes',
      title: { en: 'Studios, flats and houses', fa: 'استودیو، آپارتمان و خانه' },
      sites: [
        { name: 'Pararius', url: 'https://www.pararius.com/english', text: { en: 'Homes from agents, in English. Answering is free', fa: 'خانه از بنگاه‌ها، به انگلیسی. جواب دادن رایگان است' } },
        { name: 'Funda', url: 'https://www.funda.nl/en/', text: { en: 'Mostly to buy, also to rent', fa: 'بیشتر برای خرید، اجاره هم دارد' } },
        { name: 'Huurwoningen.nl', url: 'https://www.huurwoningen.nl/', text: { en: 'Many homes, in Dutch', fa: 'خانهٔ زیاد، به هلندی' }, paid: true },
        { name: 'Vesteda', url: 'https://www.vesteda.com/en', text: { en: 'A large landlord, no agent in between', fa: 'یک صاحب‌خانهٔ بزرگ، بدون واسطه' } },
        { name: 'Holland2Stay', url: 'https://www.holland2stay.com/', text: { en: 'Studios and flats, now called Codomo', fa: 'استودیو و آپارتمان، حالا به نام Codomo' } },
      ],
    },
    {
      id: 'rooms',
      title: { en: 'Rooms', fa: 'اتاق' },
      sites: [
        { name: 'Kamernet', url: 'https://kamernet.nl/en', text: { en: 'The best-known site for rooms', fa: 'معروف‌ترین سایت اتاق' }, paid: true },
        { name: 'HousingAnywhere', url: 'https://housinganywhere.com/', text: { en: 'Useful from abroad: the landlord gets your first rent 48 hours after you move in', fa: 'برای وقتی که هنوز خارج هستید: صاحب‌خانه اجارهٔ اول را ۴۸ ساعت بعد از ورود شما می‌گیرد' }, paid: true },
        { name: 'Hospi Housing', url: 'https://hospihousing.com/en', text: { en: 'A room with someone who lives there too', fa: 'اتاق پیش کسی که خودش هم آنجا زندگی می‌کند' }, paid: true },
      ],
    },
    {
      id: 'students',
      title: { en: 'Students', fa: 'دانشجو' },
      sites: [
        { name: 'Study in NL', url: 'https://www.studyinnl.org/life-in-nl/finding-a-place-to-live', text: { en: 'Start here: the list per city', fa: 'از اینجا شروع کنید: فهرست هر شهر' } },
        { name: 'ROOM', url: 'https://www.room.nl/en', text: { en: 'Student rooms in many cities. You pay once to sign up', fa: 'اتاق دانشجویی در شهرهای زیاد. یک بار برای ثبت‌نام می‌پردازید' }, paid: true },
        { name: 'DUWO', url: 'https://www.duwo.nl/en', text: { en: 'Amsterdam, Delft, Leiden, The Hague', fa: 'آمستردام، دلفت، لیدن، لاهه' } },
        { name: 'SSH', url: 'https://www.sshxl.nl/en', text: { en: 'Utrecht and other cities', fa: 'اوترخت و شهرهای دیگر' } },
        { name: 'Roomspot', url: 'https://www.roomspot.nl/en/', text: { en: 'Enschede and Hengelo. Free', fa: 'انسخده و هنگلو. رایگان' } },
        { name: 'Plaza', url: 'https://plazaresidentservices.com/en-nl', text: { en: 'Studios for students and young people', fa: 'استودیو برای دانشجو و جوان‌ها' } },
      ],
    },
    {
      id: 'social',
      title: { en: 'Social housing, per region', fa: 'خانهٔ اجتماعی، هر منطقه' },
      sites: [
        { name: 'Woonbond', url: 'https://www.woonbond.nl/thema/huren-recht/aanbodsites-sociale-huur/', text: { en: 'The full list, for every region (Dutch)', fa: 'فهرست کامل همهٔ منطقه‌ها (به هلندی)' } },
        { name: 'DAK Amsterdam', url: 'https://amsterdam.mijndak.nl', text: { en: 'Amsterdam and around', fa: 'آمستردام و اطراف' } },
        { name: 'DAK Utrecht', url: 'https://utrecht.mijndak.nl', text: { en: 'Utrecht and around', fa: 'اوترخت و اطراف' } },
        { name: 'Woonnet Rijnmond', url: 'https://www.woonnetrijnmond.nl', text: { en: 'Rotterdam and around', fa: 'روتردام و اطراف' } },
        { name: 'Woonnet Haaglanden', url: 'https://www.woonnet-haaglanden.nl', text: { en: 'The Hague and around', fa: 'لاهه و اطراف' } },
        { name: 'Wooniezie', url: 'https://www.wooniezie.nl', text: { en: 'Eindhoven and around', fa: 'آیندهوون و اطراف' } },
      ],
    },
    {
      id: 'alerts',
      title: { en: 'Services that search for you', fa: 'سرویس‌هایی که برای شما می‌گردند' },
      sites: [
        { name: 'Stekkies', url: 'https://www.stekkies.com/en/', text: { en: 'A message when a new home appears on many sites', fa: 'وقتی خانهٔ تازه‌ای در سایت‌ها بیاید پیام می‌دهد' }, paid: true },
        { name: 'RentSlam', url: 'https://rentslam.com/', text: { en: 'The same. The free alerts of each site may be enough', fa: 'همان کار. شاید خبررسانی رایگان خود سایت‌ها کافی باشد' }, paid: true },
      ],
    },
  ],
  buy: [
    {
      id: 'for-sale',
      title: { en: 'Homes for sale', fa: 'خانه برای خرید' },
      sites: [
        { name: 'Funda', url: 'https://www.funda.nl/en/', text: { en: 'Almost everything that is for sale', fa: 'تقریباً هر چه برای فروش است' } },
        { name: 'Huislijn', url: 'https://www.huislijn.nl/', text: { en: 'A smaller site (Dutch)', fa: 'سایتی کوچک‌تر (به هلندی)' } },
        { name: 'Nieuwbouw Nederland', url: 'https://www.nieuwbouw-nederland.nl/', text: { en: 'New homes that are being built (Dutch)', fa: 'خانه‌های نوساز و در حال ساخت (به هلندی)' } },
      ],
    },
    {
      id: 'checks',
      title: { en: 'Check a home yourself', fa: 'خودتان خانه را بررسی کنید' },
      sites: [
        { name: 'WOZ-waardeloket', url: 'https://www.wozwaardeloket.nl/', text: { en: 'The official value of every home. Free (Dutch)', fa: 'ارزش رسمی هر خانه. رایگان (به هلندی)' } },
        { name: 'Kadaster', url: 'https://www.kadaster.nl/koopsominformatie', text: { en: 'What homes nearby sold for (Dutch)', fa: 'قیمت فروش خانه‌های نزدیک (به هلندی)' }, paid: true },
        { name: 'Funderingsviewer', url: 'https://www.funderingsviewer.nl/', text: { en: 'Risk of foundation problems by postcode (Dutch)', fa: 'خطر مشکل پی ساختمان با کد پستی (به هلندی)' } },
        { name: 'Atlas Leefomgeving', url: 'https://www.atlasleefomgeving.nl/en', text: { en: 'Noise, air and green in the area', fa: 'سروصدا، هوا و فضای سبز محله' } },
      ],
    },
  ],
}

/** The amounts of this year. The only place on the site that has them. */
export const HOUSING_FIGURES = {
  rent: [
    {
      id: 'social',
      name: { en: 'Social housing, maximum basic rent', fa: 'خانهٔ اجتماعی، سقف اجارهٔ پایه' },
      value: { en: '€959.71 a month', fa: '۹۵۹٫۷۱ یورو در ماه' },
      url: 'https://www.volkshuisvestingnederland.nl/onderwerpen/huren-en-wonen/inkomensgrenzen-huurprijsgrenzen-en-huurtoeslagparameters/maximale-huurprijsgrenzen',
    },
    {
      id: 'mid-price',
      name: { en: 'Mid-price housing (144 to 186 points), maximum', fa: 'خانهٔ میان‌قیمت (۱۴۴ تا ۱۸۶ امتیاز)، سقف' },
      value: { en: '€1,263.32 a month', fa: '۱۲۶۳٫۳۲ یورو در ماه' },
      url: 'https://www.volkshuisvestingnederland.nl/onderwerpen/huren-en-wonen/inkomensgrenzen-huurprijsgrenzen-en-huurtoeslagparameters/maximale-huurprijsgrenzen',
    },
    {
      id: 'increase',
      name: { en: 'Maximum rent increase', fa: 'سقف افزایش اجاره' },
      value: {
        en: 'Private sector 4.1%, mid-price 5.2%. Social housing and rooms 3.7% from 1 July',
        fa: 'بخش آزاد ۴٫۱٪، میان‌قیمت ۵٫۲٪. خانهٔ اجتماعی و اتاق ۳٫۷٪ از ۱ ژوئیه',
      },
      url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/17/maximale-huurverhoging-2027-vrije-sector-41-middenhuur-52-en-sociale-sector-37',
    },
    {
      id: 'huurcommissie',
      name: { en: 'A case at the Huurcommissie', fa: 'باز کردن پرونده در Huurcommissie' },
      value: { en: '€25, back if you win', fa: '۲۵ یورو، اگر حق با شما باشد پس می‌گیرید' },
      url: 'https://www.huurcommissie.nl/onderwerpen/procedure/procedure-starten/kosten',
    },
  ],
  buy: [
    {
      id: 'transfer-tax',
      name: { en: 'Transfer tax', fa: 'مالیات انتقال' },
      value: {
        en: '2% if you live there yourself. 0% once for buyers of 18 to 34 and a home up to €615,000',
        fa: '۲٪ اگر خودتان آنجا زندگی کنید. یک بار ۰٪ برای خریدار ۱۸ تا ۳۴ ساله و خانهٔ تا ۶۱۵٬۰۰۰ یورو',
      },
      url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huis-kopen/vrijstelling-overdrachtsbelasting',
    },
    {
      id: 'nhg',
      name: { en: 'Mortgage with NHG', fa: 'وام با NHG' },
      value: {
        en: 'Homes up to €500,000 (€530,000 with energy measures). You pay 0.4% of the loan once',
        fa: 'خانهٔ تا ۵۰۰٬۰۰۰ یورو (۵۳۰٬۰۰۰ با بهبود انرژی). یک بار ۰٫۴٪ وام را می‌پردازید',
      },
      url: 'https://www.eigenhuis.nl/huis-kopen/hypotheek/orienteren/nationale-hypotheek-garantie-nhg',
    },
    {
      id: 'example',
      name: { en: 'Example: buying costs of a €400,000 home', fa: 'نمونه: هزینهٔ خرید خانهٔ ۴۰۰٬۰۰۰ یورویی' },
      value: { en: 'About €20,000 of your own money', fa: 'حدود ۲۰٬۰۰۰ یورو از پول خودتان' },
      url: 'https://www.eigenhuis.nl/huis-kopen/bestaande-bouw/orientatie/kosten-koper',
    },
  ],
}

/** What to read next, per route. `href` is a page of this site. */
export const HOUSING_MORE = {
  rent: [
    { href: '/articles/finding-first-home-netherlands', picture: 'room', title: { en: 'How to find a home, step by step', fa: 'چطور خانه پیدا کنم' }, text: { en: 'Kinds of homes, viewings, papers, scams', fa: 'انواع خانه، بازدید، مدارک، کلاهبرداری' } },
    { href: '/articles/renting-rights-and-contracts', picture: 'law', title: { en: 'Contracts, your rights, and problems', fa: 'قراردادها، حقوق شما و مشکلات' }, text: { en: 'High rent, repairs, threats, having to leave', fa: 'اجارهٔ بالا، خرابی، تهدید، تخلیه' } },
    { href: '/help#tenant-reports', picture: 'help', title: { en: 'Get help for free', fa: 'کمک رایگان بگیرید' }, text: { en: 'When the landlord breaks the rules', fa: 'وقتی صاحب‌خانه قانون را زیر پا می‌گذارد' } },
  ],
  buy: [
    { href: '/articles/buying-a-home', picture: 'house', title: { en: 'How buying works', fa: 'خرید خانه چطور است' }, text: { en: 'Mortgage, bidding, checks, new homes, problems', fa: 'وام، پیشنهاد، بررسی‌ها، خانهٔ نوساز، مشکلات' } },
    { href: '/help#legal-desk', picture: 'law', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' }, text: { en: 'For questions about a contract', fa: 'برای پرسش دربارهٔ قرارداد' } },
  ],
}

export const HOUSING_STEPS = HOUSING_ROUTES.flatMap((route) => route.stages.flatMap((stage) => stage.steps))

/** The plan that an address is about: `#buy`, `#buy-money` and `#step-buy-bid` are all the plan for buying. */
export const housingRoute = (hash) => (/^#(step-)?buy/.test(hash) ? 'buy' : 'rent')

export const housingStages = (routeId, language) =>
  HOUSING_ROUTES.find(({ id }) => id === routeId).stages.map((stage) => ({ ...stage, steps: stage.steps.map((step) => stepIn(step, language)) }))
