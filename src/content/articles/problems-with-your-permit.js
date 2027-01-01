export default {
  slug: 'problems-with-your-permit',
  checked: '2027-01-01',
  title: {
    en: 'Something goes wrong with my permit. What can I do?',
    fa: 'برای اقامتم مشکلی پیش آمده. چه کار کنم؟',
  },
  summary: {
    en: 'Refused, no answer, an expired card or passport, or a change in your life: what to do first, and who helps for free.',
    fa: 'رد شدن، جواب نگرفتن، تمام شدن کارت یا پاسپورت، یا تغییر در زندگی: اول چه کنید و چه کسی رایگان کمک می‌کند.',
  },
  short: {
    en: [
      'Look for the last day in the letter, and do something before that day. After it there is often nothing to be done.',
      'Refused? Object (bezwaar) with the IND. Say why, and add proof.',
      'Not allowed to wait here for the answer? Then call a lawyer today: you have 24 hours to go to court.',
      'Tell the IND about a change within 4 weeks, but ask for advice first.',
      'The Juridisch Loket gives free legal advice, also for your own case.',
    ],
    fa: [
      'آخرین روز را در نامه پیدا کنید و قبل از آن کاری بکنید. بعد از آن روز اغلب دیگر کاری نمی‌شود کرد.',
      'رد شده‌اید؟ به IND اعتراض کنید (bezwaar). بنویسید چرا و مدرک بگذارید.',
      'اجازه ندارید اینجا منتظر جواب بمانید؟ پس همین امروز به وکیل زنگ بزنید: برای رفتن به دادگاه ۲۴ ساعت وقت دارید.',
      'تغییرها را تا ۴ هفته به IND خبر بدهید، ولی اول مشورت بگیرید.',
      'Juridisch Loket مشاورهٔ حقوقی رایگان می‌دهد، دربارهٔ وضعیت خود شما هم.',
    ],
  },
  also: 'permit refused rejected rejection objection appeal bezwaar beroep late delay ingebrekestelling expired visa problem lawyer رد شدن ویزا اقامت اعتراض وکیل دیر شدن جواب IND منقضی مشکل اقامت ریجکت',
  sections: [
    {
      id: 'refused',
      title: { en: 'My application is refused', fa: 'درخواستم رد شده است' },
      steps: {
        en: [
          'Read why. Is a paper missing or an income too low? Sometimes a new, complete application is faster than an objection. You do pay again.',
          'Write an objection letter: your name and address, the date, which decision, why you disagree, and your signature. Add a copy of the decision and your proof.',
          'Send it before the date in the decision, by post or by the secure email of the IND. Need more time for proof? Send the letter now and the proof later.',
          'Your sponsor, a lawyer or someone else with your written permission can do this for you.',
          'Still no? Then you can go to court. The letter says how. Get a lawyer for that.',
        ],
        fa: [
          'دلیل را بخوانید. مدرکی کم بوده یا درآمد کافی نبوده؟ گاهی یک درخواست تازه و کامل از اعتراض سریع‌تر است. ولی باید دوباره هزینه بدهید.',
          'نامهٔ اعتراض بنویسید: نام و آدرس، تاریخ، کدام تصمیم، چرا موافق نیستید، و امضا. کپی تصمیم و مدارکتان را بگذارید.',
          'قبل از تاریخی که در تصمیم نوشته شده بفرستید، با پست یا ایمیل امن IND. برای مدرک وقت بیشتری لازم دارید؟ نامه را الان بفرستید و مدرک را بعداً.',
          'اسپانسر شما، وکیل یا هر کسی که اجازهٔ کتبی شما را دارد می‌تواند این کار را انجام دهد.',
          'باز هم نه؟ پس می‌توانید به دادگاه بروید. در نامه نوشته شده چطور. برای آن وکیل بگیرید.',
        ],
      },
      links: [
        { url: 'https://ind.nl/en/after-your-application/object-to-or-appeal-decision', title: { en: 'IND: objecting to a decision', fa: 'IND: اعتراض به تصمیم (به انگلیسی)' } },
        {
          url: 'https://ind.nl/en/residence-permits/short-stay/object-to-decision-on-schengen-or-transit-visa',
          title: { en: 'IND: a refused Schengen visa', fa: 'IND: رد شدن ویزای شنگن (به انگلیسی)' },
        },
      ],
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
    },
    {
      id: 'wait-here',
      title: { en: 'May I stay here while I object?', fa: 'تا جواب اعتراض می‌توانم اینجا بمانم؟' },
      text: {
        en: [
          'The decision says so. If you may, ask the IND for a sticker in your passport that proves it.',
          'If you may not, you can ask the court to let you stay until the answer. You must do that within 24 hours of getting the decision. Call a lawyer straight away.',
        ],
        fa: [
          'در خود تصمیم نوشته شده است. اگر می‌توانید، از IND برچسب پاسپورت بخواهید که این را ثابت کند.',
          'اگر نمی‌توانید، می‌شود از دادگاه خواست که تا آمدن جواب بمانید. این کار را باید تا ۲۴ ساعت بعد از گرفتن تصمیم انجام دهید. فوراً به وکیل زنگ بزنید.',
        ],
      },
      links: [
        {
          url: 'https://ind.nl/en/appointment-for-residence-endorsement-sticker',
          title: { en: 'IND: the sticker', fa: 'IND: برچسب پاسپورت (به انگلیسی)' },
        },
      ],
      see: [{ href: '/how#permit-late', title: { en: 'May I work and travel while I wait?', fa: 'تا جواب بیاید می‌توانم کار و سفر کنم؟' } }],
    },
    {
      id: 'no-answer',
      title: { en: 'The last day has passed and the IND says nothing', fa: 'آخرین روز گذشته و IND جوابی نداده' },
      steps: {
        en: [
          'Check the date in the letter you got when you applied. Was there a later letter that gave the IND more time?',
          'Call the IND and ask whether something is missing.',
          'Then send the IND a notice of default (ingebrekestelling). The IND then has 2 weeks to decide.',
          'Still nothing? You can go to court. The judge can give the IND a new last day. A lawyer helps with this.',
        ],
        fa: [
          'تاریخ را در نامه‌ای که بعد از درخواست گرفته‌اید ببینید. آیا بعداً نامه‌ای آمده که به IND وقت بیشتری داده باشد؟',
          'به IND زنگ بزنید و بپرسید چیزی کم است یا نه.',
          'بعد برای IND اخطار تأخیر (ingebrekestelling) بفرستید. از آن روز IND دو هفته وقت دارد تصمیم بگیرد.',
          'باز هم خبری نیست؟ می‌توانید به دادگاه بروید. قاضی می‌تواند برای IND مهلت تازه بگذارد. وکیل در این کار کمک می‌کند.',
        ],
      },
      links: [
        {
          url: 'https://ind.nl/en/service-and-contact/contact-with-ind/ind-late-with-decision',
          title: { en: 'IND: if we are late', fa: 'IND: اگر دیر کنیم (به انگلیسی)' },
        },
        { url: 'https://ind.nl/en/after-your-application/decision-periods', title: { en: 'IND: how long it may take', fa: 'IND: چقدر می‌تواند طول بکشد (به انگلیسی)' } },
      ],
    },
    {
      id: 'expired',
      title: { en: 'My card or passport has expired', fa: 'کارت یا پاسپورتم تمام شده است' },
      text: {
        en: [
          'Card: apply today. If the IND gets your application within 4 weeks after the end date, you can usually avoid a gap in your years. If it is more than 2 years ago, you start again with a new application.',
          'Passport: get a new one from your own embassy. A residence card is not a travel document, and you need both to travel.',
          'Does your country not give you a passport? Ask your gemeente whether you can get a passport for foreign nationals (vreemdelingenpaspoort).',
        ],
        fa: [
          'کارت: همین امروز درخواست بدهید. اگر درخواست تا ۴ هفته بعد از تاریخ پایان به IND برسد، معمولاً در سال‌های اقامتتان فاصله نمی‌افتد. اگر بیشتر از ۲ سال گذشته، باید با درخواست تازه از اول شروع کنید.',
          'پاسپورت: از سفارت کشور خودتان پاسپورت تازه بگیرید. کارت اقامت مدرک سفر نیست و برای سفر هر دو لازم است.',
          'کشورتان به شما پاسپورت نمی‌دهد؟ از شهرداری بپرسید می‌توانید پاسپورت اتباع خارجی (vreemdelingenpaspoort) بگیرید یا نه.',
        ],
      },
      links: [
        {
          url: 'https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/travelling-with-a-residence-permit-and-a-return-visa',
          title: { en: 'IND: what you need to travel', fa: 'IND: برای سفر چه لازم است (به انگلیسی)' },
        },
      ],
      see: [
        { href: '/how#extend-permit', title: { en: 'How do I extend my permit?', fa: 'چطور اقامتم را تمدید کنم؟' } },
        { href: '/how#lost-permit', title: { en: 'I lost my residence card', fa: 'کارت اقامتم گم شده' } },
      ],
    },
    {
      id: 'life-changes',
      title: { en: 'I lost my job, or we separated', fa: 'کارم را از دست داده‌ام یا جدا شده‌ایم' },
      text: {
        en: [
          'You do not have to leave the same day, and there is often another permit you can ask for. Do it while your card is still valid: you then need no new entry visa.',
          'Is there violence at home? You can get a permit of your own, also without your partner’s help. In danger now? Call 112.',
        ],
        fa: [
          'لازم نیست همان روز بروید و اغلب اقامت دیگری هست که می‌توانید بخواهید. تا کارت معتبر است این کار را بکنید: در این صورت ویزای ورود تازه لازم نیست.',
          'در خانه خشونت هست؟ می‌توانید اقامت مستقل بگیرید، بدون کمک همسرتان هم. الان در خطر هستید؟ به ۱۱۲ زنگ بزنید.',
        ],
      },
      links: [
        {
          url: 'https://ind.nl/en/replace-extend-renew-and-change/change/change-residence-purpose',
          title: { en: 'IND: changing to another permit', fa: 'IND: تبدیل به اقامت دیگر (به انگلیسی)' },
        },
      ],
      see: [
        { href: '/how#permit-job-lost', title: { en: 'If I lose my job', fa: 'اگر کارم را از دست بدهم' } },
        { href: '/how#permit-separated', title: { en: 'If we separate', fa: 'اگر جدا شویم' } },
        { href: '/help#safe-home', title: { en: 'Help with violence at home', fa: 'کمک در برابر خشونت خانگی' } },
      ],
    },
    {
      id: 'abroad',
      title: { en: 'I was abroad for a long time', fa: 'مدت زیادی خارج از هلند بوده‌ام' },
      text: {
        en: [
          'With most permits it becomes a risk after 6 months abroad in a row, or more than 4 months a year for 3 years. The IND can then decide that you no longer live here.',
          'Some permits have other limits, such as the one for highly skilled migrants. Must you go for long, for example for a sick parent? Ask the IND before you leave and keep proof.',
        ],
        fa: [
          'با بیشتر اقامت‌ها، بیشتر از ۶ ماه پشت سر هم در خارج، یا بیشتر از ۴ ماه در سال برای ۳ سال پیاپی، خطر دارد. IND ممکن است بگوید دیگر اینجا زندگی نمی‌کنید.',
          'بعضی اقامت‌ها حد دیگری دارند، مثل نیروی متخصص. باید مدت زیادی بروید، مثلاً برای پدر یا مادر بیمار؟ قبل از رفتن از IND بپرسید و مدرک نگه دارید.',
        ],
      },
      links: [
        {
          url: 'https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/main-residency',
          title: { en: 'IND: how long you can be away', fa: 'IND: چقدر می‌توانید خارج باشید (به انگلیسی)' },
        },
      ],
    },
  ],
}
