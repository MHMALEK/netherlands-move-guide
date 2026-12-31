import { refugeeHelp } from '../refugeeHelp.js'

/** Short summary with the best pages to read. Each page was read on the day in `checked`. */
export default {
  slug: 'family-and-marriage',
  checked: '2026-12-31',
  title: { en: 'Marriage, divorce and family', fa: 'ازدواج، طلاق و خانواده' },
  summary: {
    en: 'Marrying here, registering a marriage from abroad, who owns what, divorce and your permit, and help when home is not safe.',
    fa: 'ازدواج در هلند، ثبت ازدواج خارج، تقسیم دارایی، طلاق و اقامت، و کمک وقتی خانه امن نیست.',
  },
  short: {
    en: [
      'Only a marriage at the gemeente counts for the law. A religious ceremony comes after it, never before.',
      'Married abroad and living here? You must register that marriage with your gemeente. It is free.',
      'What you owned or owed before the marriage usually stays yours. The rest you share, unless a notary wrote something else.',
      'A divorce goes through a lawyer and the court, and it can affect your residence permit.',
    ],
    fa: [
      'فقط ازدواج در شهرداری قانونی است. مراسم مذهبی باید بعد از آن باشد، نه قبل.',
      'خارج از هلند ازدواج کرده‌اید و اینجا زندگی می‌کنید؟ باید آن را در شهرداری ثبت کنید. رایگان است.',
      'دارایی و بدهی قبل از ازدواج معمولاً مال خودتان می‌ماند. بقیه مشترک است، مگر در دفترخانه قرار دیگری نوشته باشید.',
      'طلاق با وکیل و دادگاه انجام می‌شود و ممکن است روی اقامت شما اثر بگذارد.',
    ],
  },
  also: 'wedding marry marriage certificate divorce registered partnership cohabitation prenuptial notary custody children religious nikah domestic violence trouwen scheiden huwelijk ازدواج عقد نکاح طلاق سند ازدواج مهریه حضانت همخانه دفترخانه خشونت خانگی شناسنامه',
  sections: [
    {
      id: 'marry',
      title: { en: 'Marrying in the Netherlands', fa: 'ازدواج در هلند' },
      text: {
        en: [
          'You both have to be 18 or older and not married to anyone else. Tell the gemeente at least 2 weeks before, and bring 2 to 4 witnesses.',
          'Are you from outside the EU, or did you live abroad? Ask the gemeente for its document list early. It can include a certificate that you are unmarried and a declaration that this is not a marriage for a permit.',
          'You can also choose a registered partnership, which is nearly the same, or a cohabitation contract.',
        ],
        fa: [
          'هر دو باید دست‌کم ۱۸ سال داشته باشید و با کس دیگری ازدواج نکرده باشید. دست‌کم ۲ هفته قبل به شهرداری خبر بدهید و ۲ تا ۴ شاهد بیاورید.',
          'اهل خارج از اتحادیهٔ اروپا هستید یا خارج از هلند زندگی کرده‌اید؟ زود از شهرداری فهرست مدارک را بخواهید. ممکن است گواهی تجرد (ongehuwdverklaring) و اعلام اینکه ازدواج فقط برای اقامت نیست هم بخواهند.',
          'راه دیگر، شراکت ثبت‌شده (geregistreerd partnerschap) است که تقریباً همان ازدواج است، یا قرارداد زندگی مشترک (samenlevingscontract).',
        ],
      },
      links: [
        refugeeHelp(100335, 'Ways to make a relationship official', 'راه‌های رسمی کردن رابطه'),
        {
          url: 'https://www.netherlandsworldwide.nl/marry/documents-marriage-netherlands',
          title: { en: 'Documents for marrying here', fa: 'مدارک ازدواج در هلند (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'foreign-marriage',
      title: { en: 'A marriage or certificate from abroad', fa: 'ازدواج و مدارک خارج از هلند' },
      text: {
        en: [
          'Register the marriage with your own gemeente. The certificate often has to be translated and legalised in the country where it was made, and the order differs per country.',
          'From Iran: translate into English in Iran first, then legalise the translation there, last at the Dutch embassy in Tehran. The Iranian embassy in The Hague cannot replace this for birth and marriage certificates.',
        ],
        fa: [
          'ازدواج را در شهرداری محل زندگی خودتان ثبت کنید. سند اغلب باید در همان کشور ترجمه و تأیید شود و ترتیب کار در هر کشور فرق می‌کند.',
          'از ایران: اول در ایران به انگلیسی ترجمه می‌شود، بعد ترجمه همان‌جا تأیید می‌شود و آخر در سفارت هلند در تهران. برای شناسنامه و سند ازدواج، سفارت ایران در لاهه جای این کار را نمی‌گیرد.',
        ],
      },
      links: [
        {
          url: 'https://www.netherlandsworldwide.nl/legalisation/foreign-documents/iran',
          title: { en: 'Documents from Iran, step by step', fa: 'مدارک ایران، قدم به قدم (به انگلیسی)' },
        },
        {
          url: 'https://www.netherlandsworldwide.nl/marry/registering-foreign-marriage-in-the-netherlands',
          title: { en: 'Registering a foreign marriage', fa: 'ثبت ازدواج خارجی (به انگلیسی)' },
        },
      ],
      see: [
        { href: '/how#legalise', title: { en: 'Legalise and translate documents', fa: 'تأیید و ترجمهٔ مدارک' } },
        { href: '/bring-family', title: { en: 'Bring your family', fa: 'آوردن خانواده' } },
      ],
    },
    {
      id: 'property',
      title: { en: 'Who owns what', fa: 'چه چیزی مال کیست' },
      text: {
        en: [
          'If you marry under Dutch rules since 2018, you share what you earn, buy and owe during the marriage. Gifts and inheritances stay with the person who got them. Want it another way, for example because one of you has a business? A notary writes a prenuptial agreement, also after the wedding.',
          'Did you marry abroad? Other rules can apply. Ask a notary.',
        ],
        fa: [
          'اگر از سال ۲۰۱۸ به بعد طبق قانون هلند ازدواج کرده باشید، درآمد، خرید و بدهی دوران ازدواج مشترک است. هدیه و ارث مال کسی است که گرفته. طور دیگری می‌خواهید، مثلاً چون یکی کسب‌وکار دارد؟ دفترخانه (notaris) قرارداد مالی (huwelijkse voorwaarden) می‌نویسد، بعد از عروسی هم می‌شود.',
          'خارج از هلند ازدواج کرده‌اید؟ ممکن است قانون دیگری حاکم باشد. از دفترخانه بپرسید.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/family-and-relationships/relationships/what-is-marriage-under-a-limited-or-a-general-community-of-property-regime/',
          title: { en: 'Juridisch Loket: what you share', fa: 'Juridisch Loket: چه چیزی مشترک است (به انگلیسی)' },
        },
        {
          url: 'https://www.juridischloket.nl/en/family-and-relationships/relationships/what-do-i-arrange-in-a-prenuptial-agreement/',
          title: { en: 'Juridisch Loket: prenuptial agreement', fa: 'Juridisch Loket: قرارداد مالی ازدواج (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'divorce',
      title: { en: 'Divorce', fa: 'طلاق' },
      text: {
        en: ['You need a lawyer, but if you agree on everything one lawyer for both is enough. You can divorce even if your partner refuses or cannot be reached.'],
        fa: ['وکیل لازم است، ولی اگر سر همه چیز توافق دارید یک وکیل برای هر دو کافی است. حتی اگر همسرتان نخواهد یا پیدا نشود، طلاق ممکن است.'],
      },
      points: {
        en: [
          'Children? You make a parenting plan together. Normally both parents keep responsibility for the children.',
          'Is your permit based on your partner? Tell IND within 4 weeks and ask in time which other permit fits you.',
          'Low income? You may get a lawyer at a reduced price. Call Juridisch Loket free on \u20660800-8020\u2069.',
        ],
        fa: [
          'بچه دارید؟ با هم برنامهٔ سرپرستی (ouderschapsplan) می‌نویسید. معمولاً مسئولیت بچه‌ها با هر دو می‌ماند.',
          'اقامت شما به همسرتان وابسته است؟ تا ۴ هفته به IND خبر بدهید و زود بپرسید کدام اقامت دیگر مناسب شماست.',
          'درآمد کمی دارید؟ شاید وکیل با هزینهٔ کمتر بگیرید. رایگان به Juridisch Loket زنگ بزنید: \u20660800-8020\u2069.',
        ],
      },
      links: [
        refugeeHelp(100336, 'Divorce and an asylum permit', 'طلاق و اقامت پناهندگی'),
        {
          url: 'https://www.juridischloket.nl/en/family-and-relationships/divorce/how-do-i-get-divorced/',
          title: { en: 'Juridisch Loket: divorce step by step', fa: 'Juridisch Loket: طلاق قدم به قدم (به انگلیسی)' },
        },
        {
          url: 'https://ind.nl/en/replace-extend-renew-and-change/change/change-residence-purpose',
          title: { en: 'IND: change your permit', fa: 'IND: عوض کردن نوع اقامت (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'safe',
      title: { en: 'When home is not safe', fa: 'وقتی خانه امن نیست' },
      text: {
        en: [
          'Violence, threats, locking someone up and forcing someone to marry are crimes, also inside a family. In danger: call \u2066112\u2069. For advice, day and night, free and also anonymous: Veilig Thuis, \u20660800-2000\u2069.',
          'Are you afraid to lose your permit if you leave? Victims can apply for their own permit. Ask for help first.',
        ],
        fa: [
          'خشونت، تهدید، زندانی کردن و مجبور کردن به ازدواج جرم است، در خانواده هم. در خطر هستید: با \u2066112\u2069 تماس بگیرید. برای مشورت، شبانه‌روزی، رایگان و حتی بدون گفتن اسم: Veilig Thuis، \u20660800-2000\u2069.',
          'می‌ترسید با رفتن، اقامتتان را از دست بدهید؟ قربانی خشونت می‌تواند برای خودش درخواست اقامت بدهد. اول کمک بگیرید.',
        ],
      },
      links: [
        refugeeHelp(100680, 'What to do about domestic violence', 'در خشونت خانگی چه کار کنید'),
        {
          url: 'https://ind.nl/en/residence-permits/other-residence-permits/residence-permit-honour-based-or-domestic-violence',
          title: { en: 'IND: permit for victims of violence', fa: 'IND: اقامت برای قربانی خشونت (به انگلیسی)' },
        },
      ],
      see: [{ href: '/help#safe-home', title: { en: 'Help when home is not safe', fa: 'کمک وقتی خانه امن نیست' } }],
    },
  ],
}
