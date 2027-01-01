const CONTRACTS = {
  url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/woning-verhuren/verschillende-soorten-huurcontracten-voor-een-woning',
  title: { en: 'All kinds of rental contracts (Dutch)', fa: 'همهٔ انواع قرارداد اجاره (به هلندی)' },
}
const LEGAL_DESK = { href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }
const REPORTS = { href: '/help#tenant-reports', title: { en: 'Report a bad landlord to the gemeente', fa: 'گزارش صاحب‌خانهٔ بد به شهرداری' } }

export default {
  slug: 'renting-rights-and-contracts',
  checked: '2027-01-01',
  title: { en: 'Rental contracts, your rights, and problems', fa: 'قرارداد اجاره، حقوق شما و مشکلات' },
  summary: {
    en: 'Which contract you have, how safe you are in your home, and what to do about high rent, repairs, threats or a landlord who wants you out.',
    fa: 'چه قراردادی دارید، چقدر در خانه‌تان امنیت دارید، و با اجارهٔ بالا، خرابی، تهدید یا صاحب‌خانه‌ای که می‌خواهد شما بروید چه کنید.',
  },
  short: {
    en: [
      'A new contract is normally permanent. A temporary one is only allowed for some groups, with the reason written in it.',
      'If you do not agree to leave, only a judge can end your contract. Until then you may stay.',
      'Rent may go up once a year, up to a legal maximum.',
      'Keep paying the full rent during a quarrel. Not paying is the quickest way to lose your home.',
      'Put everything in writing and keep photos. Help for tenants is often free.',
    ],
    fa: [
      'قرارداد تازه معمولاً دائمی است. قرارداد موقت فقط برای بعضی گروه‌ها مجاز است و دلیلش باید در آن نوشته شده باشد.',
      'اگر با رفتن موافق نباشید، فقط قاضی می‌تواند قرارداد را تمام کند. تا آن وقت می‌توانید بمانید.',
      'اجاره سالی یک بار بالا می‌رود، آن هم تا سقف قانونی.',
      'وقتی اختلاف دارید هم اجاره را کامل بپردازید. نپرداختن سریع‌ترین راه از دست دادن خانه است.',
      'همه چیز را کتبی کنید و عکس نگه دارید. کمک به مستأجر اغلب رایگان است.',
    ],
  },
  read: [
    { url: 'https://www.government.nl/themes/building-and-housing/housing/rented-housing/step-by-step-plan-for-tenants', title: { en: 'Step-by-step plan for tenants, by the government', fa: 'راهنمای مستأجر، از دولت (به انگلیسی)' } },
    { url: 'https://www.wooninfo.nl/english/', title: { en: '!WOON: free help in and around Amsterdam', fa: '!WOON: کمک رایگان در آمستردام و اطراف (به انگلیسی)' } },
    { url: 'https://www.woonbond.nl/nieuws/in-steeds-meer-steden-een-huurteam/', title: { en: 'Cities with a free tenants’ team (Dutch)', fa: 'شهرهایی که تیم رایگان مستأجران دارند (به هلندی)' } },
  ],
  also: 'tenant rights contract temporary permanent campus hospita lodger sublet short stay antikraak eviction rent increase service costs huurcommissie huurcontract huurbescherming onderhuur tijdelijk opzeggen servicekosten حقوق مستأجر قرارداد موقت دائم تخلیه بیرون کردن افزایش اجاره شارژ تعمیر اجاره دادن دوباره صاحبخانه',
  sections: [
    {
      id: 'types',
      title: { en: 'Which contract do I have?', fa: 'قرارداد من از چه نوعی است؟' },
      text: {
        en: ['What counts is how you really live there, not only the word at the top of the paper. In doubt, let someone look at it before you sign.'],
        fa: ['مهم این است که واقعاً چطور آنجا زندگی می‌کنید، نه فقط کلمه‌ای که بالای کاغذ نوشته شده است. اگر شک دارید، قبل از امضا بدهید کسی آن را ببیند.'],
      },
      points: {
        en: [
          'Permanent (vast, onbepaalde tijd): no end date, and the best protection. This is the normal contract since 1 July 2024.',
          'Temporary (tijdelijk): at most 2 years and only once. Only for groups in the law, such as students from another municipality or from abroad, or people whose home is being renovated.',
          'Campus contract (campuscontract): for students, PhD candidates and some young people. You have to leave within about 6 months after your studies end.',
          'The owner is away for a while (diplomatenclausule or tussenhuur): you leave when the owner comes back. Often you cannot end it early yourself, unless the contract says so.',
          'A room with a landlord who lives there too (hospita): permanent, but the first 9 months are a trial period. In that time the landlord can end it more easily.',
          'Subletting (onderhuur): you rent from a tenant. Ask to see the written permission of the owner.',
          'Short stay, anti-squat (antikraak) and lending (bruikleen): little or no protection. Fine for a short time, not for a home. Short stay is often used wrongly to avoid the normal rules.',
        ],
        fa: [
          'دائمی (vast یا onbepaalde tijd): تاریخ پایان ندارد و بیشترین امنیت را می‌دهد. از ۱ ژوئیهٔ ۲۰۲۴ قرارداد عادی همین است.',
          'موقت (tijdelijk): حداکثر ۲ سال و فقط یک بار. فقط برای گروه‌هایی که در قانون آمده‌اند، مثل دانشجویانی که از شهرداری دیگر یا از خارج می‌آیند، یا کسانی که خانه‌شان بازسازی می‌شود.',
          'قرارداد دانشجویی (campuscontract): برای دانشجو، دانشجوی دکترا و بعضی جوان‌ها. حدود ۶ ماه بعد از پایان تحصیل باید بروید.',
          'صاحب‌خانه مدتی نیست (diplomatenclausule یا tussenhuur): وقتی برگردد شما می‌روید. اغلب خودتان نمی‌توانید زودتر تمامش کنید، مگر این که در قرارداد آمده باشد.',
          'اتاق پیش صاحب‌خانه‌ای که خودش هم آنجا زندگی می‌کند (hospita): دائمی است، ولی ۹ ماه اول دورهٔ آزمایشی است و صاحب‌خانه در آن مدت راحت‌تر می‌تواند تمامش کند.',
          'اجاره از مستأجر دیگر (onderhuur): بخواهید اجازهٔ کتبی مالک را نشانتان بدهد.',
          'اقامت کوتاه (short stay)، نگهبانی خانهٔ خالی (antikraak) و امانت (bruikleen): امنیت کم یا هیچ. برای مدت کوتاه خوب است، نه برای خانهٔ اصلی. گاهی از اقامت کوتاه برای دور زدن قانون استفاده می‌کنند.',
        ],
      },
      links: [
        CONTRACTS,
        { url: 'https://www.woonbond.nl/thema/huren-recht/campuscontract/', title: { en: 'Campus contract (Dutch)', fa: 'قرارداد دانشجویی (به هلندی)' } },
        { url: 'https://www.juridischloket.nl/wonen-en-buren/huurwoning/onderhuur/', title: { en: 'Subletting (Dutch)', fa: 'اجارهٔ دست دوم (به هلندی)' } },
      ],
    },
    {
      id: 'temporary',
      title: { en: 'My contract is temporary. Is that allowed?', fa: 'قراردادم موقت است. مجاز است؟' },
      steps: {
        en: [
          'Look for the reason in the contract. If there is none, or it is not one of the reasons in the law, you probably have a permanent contract.',
          'See who wrote to you about the end. The landlord has to remind you in writing, between 3 months and 1 month before the end date. No reminder in time? Then the contract becomes permanent.',
          'Do not sign a second temporary contract or a paper that you will leave before you have asked for advice.',
          'You want to leave early yourself? With a normal temporary contract you can, with the usual notice period.',
        ],
        fa: [
          'دلیل موقت بودن را در قرارداد پیدا کنید. اگر دلیلی نیست یا جزو دلیل‌های قانون نیست، قرارداد شما احتمالاً دائمی است.',
          'ببینید دربارهٔ پایان قرارداد نامه گرفته‌اید یا نه. صاحب‌خانه باید بین ۳ ماه تا ۱ ماه قبل از تاریخ پایان، کتبی یادآوری کند. به‌موقع خبر نداد؟ پس قرارداد دائمی می‌شود.',
          'قبل از مشورت، قرارداد موقت دوم یا کاغذی را که می‌گوید خانه را ترک می‌کنید امضا نکنید.',
          'خودتان می‌خواهید زودتر بروید؟ در قرارداد موقت عادی می‌توانید، با همان مهلت معمول.',
        ],
      },
      links: [
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/huurwoning-zoeken/wanneer-kan-ik-tijdelijk-huren',
          title: { en: 'When a temporary contract is allowed (Dutch)', fa: 'قرارداد موقت کی مجاز است (به هلندی)' },
        },
        {
          url: 'https://www.juridischloket.nl/wonen-en-buren/huurwoning/vast-of-tijdelijk-huurcontract/',
          title: { en: 'Permanent or temporary? (Dutch)', fa: 'دائمی یا موقت؟ (به هلندی)' },
        },
      ],
      see: [LEGAL_DESK],
    },
    {
      id: 'together',
      title: { en: 'Living together with a partner or housemates', fa: 'زندگی با همسر یا هم‌خانه' },
      points: {
        en: [
          'Married or registered partners who live at the address are co-tenants (medehuurder) by law. You do not have to arrange anything.',
          'Not married? Ask the landlord together, in writing. If you have lived there together for 2 years, a judge can also decide it.',
          'Without that, the one who is not on the contract may have to leave when the other goes.',
          'With housemates on one contract you are all responsible for it, also for the whole rent. If you move out, you stay a tenant until your name is off the contract.',
        ],
        fa: [
          'همسر یا شریک ثبت‌شده که در همان آدرس زندگی می‌کند، طبق قانون هم‌مستأجر (medehuurder) است. لازم نیست کاری بکنید.',
          'ازدواج نکرده‌اید؟ با هم و کتبی از صاحب‌خانه بخواهید. اگر ۲ سال آنجا با هم زندگی کرده‌اید، قاضی هم می‌تواند تصمیم بگیرد.',
          'بدون آن، کسی که نامش در قرارداد نیست شاید با رفتن نفر دیگر مجبور شود خانه را ترک کند.',
          'اگر چند هم‌خانه در یک قرارداد هستید، همه با هم مسئول آن هستید، حتی مسئول کل اجاره. اگر بروید هم تا وقتی نامتان در قرارداد است مستأجر می‌مانید.',
        ],
      },
      links: [{ url: 'https://www.juridischloket.nl/wonen-en-buren/samenwonen/medehuurder/', title: { en: 'Co-tenancy, with a sample letter (Dutch)', fa: 'هم‌مستأجر شدن، با نمونهٔ نامه (به هلندی)' } }],
    },
    {
      id: 'rent',
      title: { en: 'Is my rent too high, or going up too much?', fa: 'اجاره‌ام زیاد است یا زیاد بالا می‌رود؟' },
      points: {
        en: [
          'Do the free Rent Check in your first weeks. In the private sector you have 6 months from the start of the contract to have the rent lowered. In social and mid-price housing, and for a room, you can do it at any time.',
          'The rent may go up once a year. The government sets the maximum every year, also for the private sector. Too much? Object in writing, and quickly.',
          'Service costs are for things such as energy, cleaning or furniture. The landlord may only ask what it really costs, and sends you an overview every year before 1 July.',
          'If your contract is signed on or after 1 January 2027, only the kinds of service costs in the law are allowed. Older contracts keep the old rules.',
          'One price for everything (all-in)? Ask the landlord to split it into basic rent and service costs. Only then can you check it.',
        ],
        fa: [
          'در هفته‌های اول بررسی رایگان اجاره (Rent Check) را انجام دهید. در بخش آزاد، از شروع قرارداد ۶ ماه وقت دارید که اجاره را پایین بیاورید. در خانهٔ اجتماعی و میان‌قیمت و برای اتاق، هر وقت بخواهید می‌شود.',
          'اجاره سالی یک بار می‌تواند بالا برود. دولت هر سال سقف آن را تعیین می‌کند، برای بخش آزاد هم همین‌طور. زیاد است؟ زود و کتبی اعتراض کنید.',
          'هزینهٔ خدمات (servicekosten) برای چیزهایی مثل انرژی، نظافت یا مبلمان است. صاحب‌خانه فقط خرج واقعی را می‌تواند بگیرد و هر سال قبل از ۱ ژوئیه صورت‌حساب می‌دهد.',
          'اگر قرارداد را از ۱ ژانویهٔ ۲۰۲۷ به بعد امضا کرده‌اید، فقط هزینه‌هایی که در قانون آمده مجاز است. برای قراردادهای قدیمی‌تر، قانون قبلی می‌ماند.',
          'یک قیمت برای همه چیز (all-in)؟ از صاحب‌خانه بخواهید آن را به اجارهٔ پایه و هزینهٔ خدمات تقسیم کند. فقط آن وقت می‌توانید بررسی‌اش کنید.',
        ],
      },
      links: [
        {
          url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/17/maximale-huurverhoging-2027-vrije-sector-41-middenhuur-52-en-sociale-sector-37',
          title: { en: 'Maximum rent increase in 2027 (Dutch)', fa: 'سقف افزایش اجاره در ۲۰۲۷ (به هلندی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/woning-huren/waarom-betaal-ik-servicekosten-en-kosten-voor-gas-water-en-elektriciteit',
          title: { en: 'Which service costs are allowed (Dutch)', fa: 'کدام هزینه‌های خدمات مجاز است (به هلندی)' },
        },
      ],
      see: [{ href: '/how#rent-too-high', title: { en: 'The Rent Check, step by step', fa: 'بررسی اجاره، قدم به قدم' } }],
    },
    {
      id: 'repairs',
      title: { en: 'Something is broken', fa: 'چیزی خراب است' },
      text: {
        en: [
          'Mould, leaks or broken heating are for the landlord. Small things, such as a light bulb, are for you. Report it in writing with photos, and keep paying the full rent.',
          'Nothing happens after 6 weeks? In social and mid-price housing the Huurcommissie can lower your rent until it is repaired. In the private sector it only gives advice, and only if that is agreed in the contract. A judge can force the landlord to repair.',
        ],
        fa: [
          'کپک، نشتی یا خرابی گرمایش با صاحب‌خانه است. چیزهای کوچک، مثل لامپ، با شماست. کتبی و با عکس خبر بدهید و اجاره را کامل بپردازید.',
          'بعد از ۶ هفته خبری نشد؟ در خانهٔ اجتماعی و میان‌قیمت، کمیسیون اجاره (Huurcommissie) می‌تواند تا وقت تعمیر اجاره را کم کند. در بخش آزاد فقط نظر می‌دهد، آن هم اگر در قرارداد توافق شده باشد. قاضی می‌تواند صاحب‌خانه را به تعمیر مجبور کند.',
        ],
      },
      links: [
        {
          url: 'https://www.huurcommissie.nl/documenten/modelbrief/11/03/modelbrief-gebreken-aan-de-woning',
          title: { en: 'Sample letter (Dutch)', fa: 'نمونهٔ نامه (به هلندی)' },
        },
      ],
      see: [{ href: '/how#home-defects', title: { en: 'What to do when the landlord does not repair', fa: 'وقتی صاحب‌خانه تعمیر نمی‌کند' } }],
    },
    {
      id: 'threats',
      title: { en: 'The landlord comes in, or threatens me', fa: 'صاحب‌خانه سرزده می‌آید یا تهدید می‌کند' },
      points: {
        en: [
          'The landlord may only come in with your permission, except in an emergency such as a burst pipe. Coming in without permission is a crime.',
          'Changing the lock, cutting off gas, water or electricity, or putting your things outside is not allowed either.',
          'Write down what happens with dates, and keep messages and photos. Write to the landlord that it has to stop.',
          'Call the police: 112 in danger, \u20660900-8844\u2069 if it is not urgent. Also report it to the gemeente, which can fine the landlord.',
        ],
        fa: [
          'صاحب‌خانه فقط با اجازهٔ شما می‌تواند وارد شود، مگر در شرایط اضطراری مثل ترکیدن لوله. ورود بدون اجازه جرم است.',
          'عوض کردن قفل، قطع کردن گاز، آب یا برق، یا بیرون گذاشتن وسایل شما هم مجاز نیست.',
          'هر اتفاق را با تاریخ بنویسید و پیام‌ها و عکس‌ها را نگه دارید. به صاحب‌خانه بنویسید که باید این کار را تمام کند.',
          'به پلیس زنگ بزنید: در خطر ۱۱۲، و اگر فوری نیست \u20660900-8844\u2069. به شهرداری هم گزارش بدهید؛ شهرداری می‌تواند صاحب‌خانه را جریمه کند.',
        ],
      },
      links: [{ url: 'https://www.huurteamleeuwarden.nl/intimidatie-en-bedreiging/', title: { en: 'Threats by a landlord (Dutch)', fa: 'تهدید از طرف صاحب‌خانه (به هلندی)' } }],
      see: [REPORTS],
    },
    {
      id: 'arrears',
      title: { en: 'I cannot pay the rent', fa: 'نمی‌توانم اجاره را بپردازم' },
      steps: {
        en: [
          'Call or write to the landlord at once. Ask to pay in parts, and get the agreement in writing.',
          'Ask the gemeente for free help with debts (schuldhulpverlening). The landlord must report your debt to the gemeente too.',
          'You got a summons (dagvaarding)? Get a lawyer, and go to the hearing. The judge can still give you time.',
          'Only a judge can have you put out of your home. This usually happens from 3 months of unpaid rent, sometimes sooner.',
        ],
        fa: [
          'همان اول به صاحب‌خانه زنگ بزنید یا بنویسید. بخواهید قسطی بپردازید و توافق را کتبی بگیرید.',
          'از شهرداری کمک رایگان برای بدهی (schuldhulpverlening) بخواهید. صاحب‌خانه هم باید بدهی شما را به شهرداری خبر بدهد.',
          'احضاریهٔ دادگاه (dagvaarding) گرفته‌اید؟ وکیل بگیرید و به جلسه بروید. قاضی هنوز می‌تواند به شما وقت بدهد.',
          'فقط قاضی می‌تواند حکم تخلیه بدهد. این معمولاً از ۳ ماه اجارهٔ عقب‌افتاده پیش می‌آید، گاهی هم زودتر.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/debts-and-collection/debt-collection-and-payment-arrears/what-can-i-do-if-i-have-unpaid-rent-%28arrears%29/',
          title: { en: 'What to do about unpaid rent', fa: 'با اجارهٔ عقب‌افتاده چه کنیم (به انگلیسی)' },
        },
      ],
      see: [LEGAL_DESK],
    },
    {
      id: 'end',
      title: { en: 'How does the contract end?', fa: 'قرارداد چطور تمام می‌شود؟' },
      text: {
        en: [
          'You want to leave: send a registered letter (aangetekende brief). You need no reason. The notice period is as long as the time between two payments, so usually one month, and never more than 3 months.',
          'Your landlord wants you to leave: that is much harder. The landlord needs a reason from the law and must write to you 3 to 6 months before. Selling the home is not a reason: your contract goes on with the new owner.',
          'You do not agree? Then say so in writing. Only a judge can end the contract, and you may stay until then. Never sign that you agree without advice.',
        ],
        fa: [
          'شما می‌خواهید بروید: یک نامهٔ سفارشی (aangetekende brief) بفرستید. دلیل لازم نیست. مهلت خبر دادن به اندازهٔ فاصلهٔ دو پرداخت است، یعنی معمولاً یک ماه، و هیچ‌وقت بیشتر از ۳ ماه نیست.',
          'صاحب‌خانه می‌خواهد شما بروید: این خیلی سخت‌تر است. باید دلیلی داشته باشد که در قانون هست و ۳ تا ۶ ماه قبل به شما بنویسد. فروش خانه دلیل نیست: قرارداد شما با مالک تازه ادامه پیدا می‌کند.',
          'موافق نیستید؟ پس کتبی بگویید. فقط قاضی می‌تواند قرارداد را تمام کند و تا آن وقت می‌توانید بمانید. هیچ‌وقت بدون مشورت امضا نکنید که موافق هستید.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/wonen-en-buren/huurwoning/huur-opzeggen/',
          title: { en: 'Ending your contract, with a sample letter (Dutch)', fa: 'تمام کردن قرارداد، با نمونهٔ نامه (به هلندی)' },
        },
        {
          url: 'https://www.juridischloket.nl/wonen-en-buren/huurwoning/huurcontract-opzeggen-door-verhuurder/',
          title: { en: 'When the landlord ends it (Dutch)', fa: 'وقتی صاحب‌خانه قرارداد را تمام می‌کند (به هلندی)' },
        },
      ],
      see: [
        { href: '/how#deposit-back', title: { en: 'How to get your deposit back', fa: 'چطور ودیعه را پس بگیرم' } },
        { href: '/how#move-house', title: { en: 'What to arrange when you move', fa: 'کارهای لازم موقع اسباب‌کشی' } },
      ],
    },
  ],
}
