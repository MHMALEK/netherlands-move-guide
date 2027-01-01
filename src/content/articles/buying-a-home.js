const COSTS = {
  url: 'https://www.eigenhuis.nl/huis-kopen/bestaande-bouw/orientatie/kosten-koper',
  title: { en: 'What buying costs, by Vereniging Eigen Huis (Dutch)', fa: 'هزینه‌های خرید، از Vereniging Eigen Huis (به هلندی)' },
}
const CHECKLIST = {
  url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huis-kopen/checklist-woning-kopen',
  title: { en: 'Checklist for buying a home (Dutch)', fa: 'فهرست کارهای خرید خانه (به هلندی)' },
}

export default {
  slug: 'buying-a-home',
  checked: '2027-01-01',
  title: { en: 'How do I buy a home?', fa: 'چطور خانه بخرم؟' },
  summary: {
    en: 'Whether you can get a mortgage, how much of your own money you need, how bidding works, and what to check before you sign.',
    fa: 'آیا وام می‌گیرید، چقدر پول نقد لازم دارید، پیشنهاد قیمت چطور است و قبل از امضا چه چیزی را بررسی کنید.',
  },
  short: {
    en: [
      'You do not need Dutch nationality to buy. Your permit and income decide whether a bank gives you a mortgage.',
      'You need savings. The mortgage is at most the value of the home, so taxes, the notary and a bid above the value are your own money.',
      'Talk to a mortgage adviser before you look at homes.',
      'Bid with conditions (ontbindende voorwaarden), at least for the mortgage and a technical inspection.',
      'After you get the signed contract you have 3 days to change your mind. After that, stopping can cost you 10% of the price.',
    ],
    fa: [
      'برای خرید، تابعیت هلندی لازم نیست. اقامت و درآمد شما تعیین می‌کند که بانک وام بدهد یا نه.',
      'پس‌انداز لازم دارید. وام حداکثر به اندازهٔ ارزش خانه است، پس مالیات، دفترخانه و پیشنهاد بالاتر از ارزش را خودتان می‌پردازید.',
      'قبل از دیدن خانه‌ها با مشاور وام (hypotheekadviseur) صحبت کنید.',
      'با شرط پیشنهاد بدهید (ontbindende voorwaarden)، دست‌کم برای وام و بازرسی فنی.',
      'بعد از گرفتن قرارداد امضاشده ۳ روز فرصت پشیمانی دارید. بعد از آن، منصرف شدن ممکن است ۱۰٪ قیمت خرج داشته باشد.',
    ],
  },
  read: [
    { url: 'https://www.nvm.nl/expat/8-steps-to-buy-a-home-in-the-netherlands/', title: { en: '8 steps to buy a home, by NVM agents', fa: '۸ قدم خرید خانه، از انجمن بنگاه‌ها NVM (به انگلیسی)' } },
    { url: 'https://www.juridischloket.nl/en/housing-and-neighbours/owner-occupied-house/what-should-i-pay-attention-to-when-bidding-on-a-house/', title: { en: 'Bidding on a house, by Juridisch Loket', fa: 'پیشنهاد دادن برای خانه، از Juridisch Loket (به انگلیسی)' } },
    CHECKLIST,
  ],
  also: 'buy buying house apartment mortgage hypotheek funda bid overbid notary kosten koper transfer tax NHG VvE erfpacht starterslening koopwoning huis kopen makelaar taxatie خرید خانه آپارتمان وام مسکن وام بانکی دفترخانه نوتر پیشنهاد قیمت مالیات انتقال بنگاه مالک',
  sections: [
    {
      id: 'can-i',
      title: { en: 'Can I buy as a newcomer?', fa: 'تازه‌وارد هم می‌تواند بخرد؟' },
      text: {
        en: ['Everyone may buy. The question is the mortgage. Banks differ, so a “no” from one is not a “no” from all.'],
        fa: ['خرید برای همه آزاد است. مسئله وام است. بانک‌ها با هم فرق دارند، پس «نه» از یک بانک یعنی «نه» از همه نیست.'],
      },
      points: {
        en: [
          'EU citizens are treated like Dutch people.',
          'With a permit for a “non-temporary” purpose, such as work, you can usually get a mortgage and the national mortgage guarantee (NHG).',
          'With a “temporary” purpose, such as study or the orientation year, it is usually not possible on your income.',
          'A temporary work contract is not always a problem. Ask your employer for a letter that they intend to keep you (intentieverklaring).',
          'Not sure that you will stay some years? Renting is often safer, because buying and selling both cost money.',
        ],
        fa: [
          'با شهروندان اتحادیهٔ اروپا مثل هلندی‌ها رفتار می‌شود.',
          'با اقامتی که هدفش «غیرموقت» است، مثل کار، معمولاً می‌توانید وام و ضمانت ملی وام (NHG) بگیرید.',
          'با هدف «موقت»، مثل تحصیل یا سال جستجوی کار، معمولاً با درآمد خودتان نمی‌شود.',
          'قرارداد کار موقت همیشه مانع نیست. از کارفرما نامه‌ای بخواهید که قصد دارد شما را نگه دارد (intentieverklaring).',
          'مطمئن نیستید چند سال می‌مانید؟ اجاره اغلب مطمئن‌تر است، چون هم خرید خرج دارد هم فروش.',
        ],
      },
      links: [
        { url: 'https://www.abnamro.nl/en/personal/mortgages/applying-for-mortgage/mortgage-for-expats.html', title: { en: 'Example: one bank’s rules for newcomers', fa: 'نمونه: شرط‌های یک بانک برای تازه‌واردها (به انگلیسی)' } },
        { url: 'https://ind.nl/en/temporary-and-non-temporary-purposes-of-residence', title: { en: 'IND: temporary or non-temporary', fa: 'صفحهٔ IND: هدف موقت یا غیرموقت (به انگلیسی)' } },
      ],
    },
    {
      id: 'money',
      title: { en: 'How much money do I need?', fa: 'چقدر پول لازم دارم؟' },
      text: {
        en: [
          'For an existing home count on 4 to 6% of the price on top of it, from your own savings. This is called kosten koper (k.k.). For a new home (v.o.n.) you pay no transfer tax.',
          'This year’s amounts are on our page about renting and buying.',
        ],
        fa: [
          'برای خانهٔ ساخته‌شده، ۴ تا ۶٪ بیشتر از قیمت را از پس‌انداز خودتان حساب کنید. به این هزینه‌ها kosten koper (یا k.k.) می‌گویند. برای خانهٔ نوساز (v.o.n.) مالیات انتقال نمی‌دهید.',
          'مبلغ‌های امسال در صفحهٔ اجاره و خرید خانهٔ ماست.',
        ],
      },
      points: {
        en: [
          'Transfer tax (overdrachtsbelasting). Buyers of 18 to 34 years may pay nothing, once, if they live in the home and it is not too expensive.',
          'The notary and the land register (Kadaster).',
          'The valuation (taxatie), the mortgage adviser and, if you want them, a technical inspection and your own agent.',
          'The part of your bid that is above the valuation. The bank does not lend it.',
          'With an income that is not too high for the limit, look at a mortgage with NHG: it costs a small fee once, often gives a lower interest, and can help if you lose your job or separate.',
          'First home? Ask whether the gemeente has a starter loan (starterslening), or a home with a discount, such as KoopGarant.',
        ],
        fa: [
          'مالیات انتقال (overdrachtsbelasting). خریدار ۱۸ تا ۳۴ ساله شاید یک بار هیچ نپردازد، به شرطی که خودش در خانه زندگی کند و خانه خیلی گران نباشد.',
          'دفترخانه (notaris) و ادارهٔ ثبت ملک (Kadaster).',
          'کارشناسی قیمت (taxatie)، مشاور وام و اگر بخواهید بازرسی فنی و بنگاه خودتان.',
          'آن بخش از پیشنهاد شما که بالاتر از قیمت کارشناسی است. بانک برای آن وام نمی‌دهد.',
          'اگر قیمت خانه زیر سقف است، وام با NHG را ببینید: یک بار هزینهٔ کمی دارد، اغلب سودش کمتر است و اگر بیکار یا جدا شوید می‌تواند کمک کند.',
          'خانهٔ اولتان است؟ بپرسید شهرداری وام خانهٔ اول (starterslening) یا خانهٔ با تخفیف، مثل KoopGarant، دارد یا نه.',
        ],
      },
      links: [
        COSTS,
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huis-kopen/vrijstelling-overdrachtsbelasting',
          title: { en: 'Transfer tax and the exemption (Dutch)', fa: 'مالیات انتقال و معافیت (به هلندی)' },
        },
        { url: 'https://www.svn.nl/starterslening/', title: { en: 'Starter loan (Dutch)', fa: 'وام خانهٔ اول (به هلندی)' } },
      ],
      see: [{ href: '/housing', title: { en: 'Amounts for this year', fa: 'مبلغ‌های امسال' } }],
    },
    {
      id: 'look',
      title: { en: 'What do I check before I bid?', fa: 'قبل از پیشنهاد چه چیزی را بررسی کنم؟' },
      text: {
        en: ['The seller must tell you about known defects, but you have a duty to look and ask (onderzoeksplicht). Ask in writing, and keep the answers.'],
        fa: ['فروشنده باید ایرادهایی را که می‌داند بگوید، ولی شما هم وظیفه دارید نگاه کنید و بپرسید (onderzoeksplicht). کتبی بپرسید و جواب‌ها را نگه دارید.'],
      },
      points: {
        en: [
          'The foundation (fundering), above all for houses from before 1970. Repairs are very expensive.',
          'Damp, roof, electricity, asbestos and the energy label.',
          'An apartment: you become a member of the owners’ association (VvE). Look at the monthly fee, the savings, the maintenance plan and the minutes of the meetings.',
          'Is the land leased (erfpacht)? Then you may pay a yearly amount that can rise. This is common in Amsterdam and The Hague.',
          'What similar homes sold for, and plans for the neighbourhood.',
          'Rules of the gemeente: in some areas you have to live in the home yourself.',
        ],
        fa: [
          'پی ساختمان (fundering)، مخصوصاً در خانه‌های قبل از ۱۹۷۰. تعمیر آن خیلی گران است.',
          'رطوبت، سقف، برق، آزبست و برچسب انرژی.',
          'آپارتمان: عضو انجمن مالکان (VvE) می‌شوید. شارژ ماهانه، پس‌انداز انجمن، برنامهٔ تعمیرات و صورت‌جلسه‌ها را ببینید.',
          'زمین اجاره‌ای است (erfpacht)؟ پس شاید هر سال مبلغی بپردازید که می‌تواند بالا برود. در آمستردام و لاهه زیاد است.',
          'قیمت فروش خانه‌های مشابه و برنامه‌های محله.',
          'قانون شهرداری: در بعضی محله‌ها باید خودتان در خانه زندگی کنید.',
        ],
      },
      links: [
        { url: 'https://www.eigenhuis.nl/huis-kopen/bestaande-bouw/bezichtigen/vve-appartement-kopen-tips-waar-op-letten', title: { en: 'Buying an apartment: the VvE (Dutch)', fa: 'خرید آپارتمان: انجمن مالکان (به هلندی)' } },
        { url: 'https://www.kadaster.nl/wat-is-erfpacht-', title: { en: 'Leased land (Dutch)', fa: 'زمین اجاره‌ای (به هلندی)' } },
        { url: 'https://www.funderingsviewer.nl/', title: { en: 'Foundation risk by postcode (Dutch)', fa: 'خطر پی ساختمان با کد پستی (به هلندی)' } },
      ],
    },
    {
      id: 'bid',
      title: { en: 'How does bidding work?', fa: 'پیشنهاد قیمت چطور است؟' },
      points: {
        en: [
          'The agent on the advert works for the seller, not for you. You can hire your own (aankoopmakelaar).',
          'The asking price is an invitation. The seller may choose any bid, also a lower one with fewer conditions, or stop.',
          'Write your bid with the price, the date you want the keys and your conditions.',
          'The usual conditions: you get a mortgage, the technical inspection is good, and sometimes NHG. Leaving them out makes your bid stronger, but then the risk is yours.',
          'A deal is only binding for both when it is in a signed contract.',
        ],
        fa: [
          'بنگاهی که آگهی داده برای فروشنده کار می‌کند، نه برای شما. می‌توانید بنگاه خودتان را بگیرید (aankoopmakelaar).',
          'قیمت آگهی فقط دعوت به پیشنهاد است. فروشنده هر پیشنهادی را می‌تواند انتخاب کند، حتی پیشنهاد کمتر با شرط کمتر، یا اصلاً نفروشد.',
          'در پیشنهادتان قیمت، تاریخی که کلید را می‌خواهید و شرط‌ها را بنویسید.',
          'شرط‌های معمول: وام بگیرید، بازرسی فنی خوب باشد و گاهی NHG. حذف آن‌ها پیشنهاد را قوی‌تر می‌کند، ولی خطرش با شماست.',
          'معامله فقط وقتی برای هر دو طرف الزامی است که قرارداد امضا شده باشد.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/housing-and-neighbours/owner-occupied-house/what-should-i-pay-attention-to-when-bidding-on-a-house/',
          title: { en: 'What to watch when bidding', fa: 'موقع پیشنهاد حواستان به چه باشد (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'contract',
      title: { en: 'From contract to keys', fa: 'از قرارداد تا کلید' },
      steps: {
        en: [
          'You sign the purchase contract (koopovereenkomst). It is often called “provisional” (voorlopig), but it is binding.',
          'You get 3 days to think (bedenktijd), from the day after you receive the signed copy. At least 2 of them are working days. You may stop without a reason.',
          'You have the home inspected and valued, and you ask for the mortgage. Each condition has a last day. Cannot make it? Ask for more time, or stop in writing before that day.',
          'You pay a deposit or give a bank guarantee, usually 10% of the price.',
          'On the day itself you walk through the home once more. Then you sign at the notary, and the keys are yours.',
          'If you do not speak Dutch well, the notary needs an interpreter or a translation. Ask early what it costs.',
        ],
        fa: [
          'قرارداد خرید (koopovereenkomst) را امضا می‌کنید. اغلب به آن «موقت» (voorlopig) می‌گویند، ولی الزام‌آور است.',
          '۳ روز فرصت فکر کردن دارید (bedenktijd)، از روز بعد از گرفتن نسخهٔ امضاشده. دست‌کم ۲ روز آن باید روز کاری باشد. بدون دلیل می‌توانید منصرف شوید.',
          'خانه را بازرسی و کارشناسی می‌کنید و درخواست وام می‌دهید. هر شرط یک روز آخر دارد. نمی‌رسید؟ قبل از آن روز کتبی وقت بیشتر بخواهید یا منصرف شوید.',
          'ودیعه یا ضمانت بانکی می‌دهید، معمولاً ۱۰٪ قیمت.',
          'روز تحویل، یک بار دیگر خانه را می‌بینید. بعد در دفترخانه امضا می‌کنید و کلید مال شماست.',
          'اگر هلندی خوب بلد نیستید، دفترخانه مترجم یا ترجمه لازم دارد. زود بپرسید چقدر می‌شود.',
        ],
      },
      links: [
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huis-kopen/hoeveel-bedenktijd-heb-ik-na-het-kopen-van-een-woning',
          title: { en: 'The 3 days to think (Dutch)', fa: '۳ روز فرصت فکر کردن (به هلندی)' },
        },
        { url: 'https://www.notaris.nl/wonen/een-woning-kopen/het-koopcontract/', title: { en: 'The purchase contract, by the notaries (Dutch)', fa: 'قرارداد خرید، از انجمن دفترخانه‌ها (به هلندی)' } },
      ],
    },
    {
      id: 'new-build',
      title: { en: 'Buying a home that still has to be built', fa: 'خرید خانه‌ای که هنوز ساخته نشده' },
      points: {
        en: [
          'You sign up for a project. If many people want it, there is often a lottery.',
          'You sign for the land and for the building (koop-/aannemingsovereenkomst), and pay in parts while it is built.',
          'Look for a guarantee such as Woningborg, SWK or Bouwgarant. It helps if the builder goes bankrupt.',
          'It can take years. For that time you pay your rent and a part of the mortgage together.',
        ],
        fa: [
          'برای یک پروژه ثبت‌نام می‌کنید. اگر متقاضی زیاد باشد اغلب قرعه‌کشی می‌شود.',
          'برای زمین و ساخت با هم قرارداد می‌بندید (koop-/aannemingsovereenkomst) و در طول ساخت، مرحله به مرحله می‌پردازید.',
          'ببینید ضمانتی مثل Woningborg، SWK یا Bouwgarant دارد. اگر سازنده ورشکست شود به دردتان می‌خورد.',
          'شاید چند سال طول بکشد. در آن مدت هم اجاره می‌دهید و هم بخشی از وام را.',
        ],
      },
      links: [{ url: 'https://www.eigenhuis.nl/huis-kopen/nieuwbouw/orienteren-budgetteren/stappenplan-nieuwbouw', title: { en: 'New build step by step (Dutch)', fa: 'خانهٔ نوساز، قدم به قدم (به هلندی)' } }],
    },
    {
      id: 'after',
      title: { en: 'What do I pay as an owner?', fa: 'مالک که شدم چه چیزی می‌پردازم؟' },
      points: {
        en: [
          'The mortgage, and building insurance (opstalverzekering), which the bank asks for. In an apartment the VvE often has it.',
          'Taxes of the gemeente and the water board (waterschap), and the VvE fee or ground rent if you have them.',
          'Maintenance. Put some money aside every month, because now it is all yours to repair.',
          'You can often take mortgage interest off your income in your tax return, if you pay the loan back in at most 30 years.',
        ],
        fa: [
          'وام، و بیمهٔ ساختمان (opstalverzekering) که بانک می‌خواهد. در آپارتمان اغلب انجمن مالکان (VvE) آن را دارد.',
          'مالیات شهرداری و ادارهٔ آب (waterschap)، و اگر دارید شارژ VvE یا اجارهٔ زمین.',
          'تعمیر و نگهداری. هر ماه کمی پول کنار بگذارید، چون حالا همهٔ تعمیرها با خودتان است.',
          'اغلب می‌توانید سود وام را در اظهارنامهٔ مالیاتی از درآمد کم کنید، به شرطی که وام را حداکثر در ۳۰ سال پس بدهید.',
        ],
      },
      links: [{ url: 'https://www.eigenhuis.nl/huis-kopen/bestaande-bouw/orientatie/vaste-lasten-koophuis', title: { en: 'Costs of owning a home (Dutch)', fa: 'خرج‌های مالک خانه (به هلندی)' } }],
      see: [{ href: '/articles/taxes', title: { en: 'How taxes work', fa: 'مالیات چطور کار می‌کند' } }],
    },
    {
      id: 'problems',
      title: { en: 'When something goes wrong', fa: 'وقتی مشکلی پیش می‌آید' },
      points: {
        en: [
          'You find a hidden defect: tell the seller in writing as soon as you can, usually within 2 months, and give them a chance to solve it. Do not repair it first, unless it is urgent.',
          'You cannot pay the mortgage: call your bank at once, before you miss a payment. With NHG there are often more options.',
          'You want to stop after the 3 days and no condition helps you: get advice before you tell the seller. The fine is usually 10% of the price.',
        ],
        fa: [
          'ایراد پنهان پیدا کردید: هر چه زودتر، معمولاً تا ۲ ماه، کتبی به فروشنده خبر بدهید و فرصت بدهید حلش کند. اگر فوری نیست، اول خودتان تعمیر نکنید.',
          'نمی‌توانید قسط وام را بدهید: همان اول، قبل از عقب افتادن قسط، به بانک زنگ بزنید. با NHG اغلب راه‌های بیشتری هست.',
          'بعد از ۳ روز می‌خواهید منصرف شوید و هیچ شرطی کمک نمی‌کند: قبل از گفتن به فروشنده مشورت کنید. جریمه معمولاً ۱۰٪ قیمت است.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/housing-and-neighbours/owner-occupied-house/what-can-i-do-if-my-new-owner-occupied-house-has-a-hidden-defect/',
          title: { en: 'Hidden defects', fa: 'ایراد پنهان (به انگلیسی)' },
        },
        { url: 'https://www.nhg.nl/hulp-van-nhg/hulp-als-je-inkomen-daalt/', title: { en: 'NHG when your income drops (Dutch)', fa: 'کمک NHG وقتی درآمد کم می‌شود (به هلندی)' } },
      ],
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
    },
  ],
}
