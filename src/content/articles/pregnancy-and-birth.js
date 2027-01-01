import { refugeeHelp } from '../refugeeHelp.js'

export default {
  slug: 'pregnancy-and-birth',
  checked: '2027-01-01',
  title: {
    en: 'Pregnant here: who helps you, and what does it cost?',
    fa: 'بارداری در هلند: چه کسی کمک می‌کند و چقدر خرج دارد؟',
  },
  summary: {
    en: 'The midwife, tests, where to give birth, help at home after the birth, and what to do if you are not sure.',
    fa: 'ماما، آزمایش‌ها، محل زایمان، کمک در خانه بعد از زایمان، و اگر مطمئن نیستید چه کنید.',
  },
  short: {
    en: [
      'Call a midwife (verloskundige) as soon as you know, best before 9 weeks. No referral needed.',
      'You see a hospital doctor only if there is a medical reason. That is normal here.',
      'Arrange maternity care at home (kraamzorg) early, before week 16. Places run out.',
      'Midwife and kraamzorg do not count for your eigen risico. For kraamzorg you pay a part per hour.',
      'Blood loss, pain, or a worry? Call your midwife, also at night.',
    ],
    fa: [
      'همین که فهمیدید به ماما (verloskundige) زنگ بزنید، بهتر است قبل از هفتهٔ ۹. معرفی‌نامه لازم نیست.',
      'پزشک بیمارستان را فقط وقتی می‌بینید که دلیل پزشکی باشد. اینجا عادی است.',
      'پرستار زایمان در خانه (kraamzorg) را زود بگیرید، قبل از هفتهٔ ۱۶. جا پر می‌شود.',
      'ماما و kraamzorg جزو eigen risico نیست. برای kraamzorg ساعتی مبلغی می‌دهید.',
      'خون‌ریزی، درد یا نگرانی دارید؟ به ماما زنگ بزنید، شب هم.',
    ],
  },
  read: [
    refugeeHelp(100346, 'What to arrange when you are pregnant', 'کارهای دورهٔ بارداری'),
    {
      url: 'https://www.thuisarts.nl/zwanger/ik-ben-zwanger-belangrijke-adviezen',
      title: { en: 'Pregnant: advice by the GPs (in Dutch)', fa: 'توصیه‌های پزشکان خانواده در بارداری (به هلندی)' },
    },
  ],
  also: 'pregnant zwanger midwife verloskundige birth bevalling kraamzorg maternity nurse echo ultrasound scan nipt home birth hospital epidural consultatiebureau baby postnatal depression abortion abortus unplanned حامله بارداری ماما زایمان سونوگرافی آزمایش غربالگری سزارین نوزاد واکسن افسردگی بعد از زایمان سقط ناخواسته',
  sections: [
    {
      id: 'first-weeks',
      title: { en: 'The first weeks', fa: 'هفته‌های اول' },
      points: {
        en: [
          'Look for a midwife near you and make an appointment yourself. You may change if it does not feel right.',
          'Take folic acid (foliumzuur) until week 10, and vitamin D. You buy them without a prescription.',
          'No alcohol and no smoking. Your GP can help you stop.',
          'You use medicine, also herbs or cream? Ask your midwife, GP or pharmacist before you go on or stop.',
          'Tell the midwife about earlier pregnancies, illnesses and operations. Bring papers if you have them.',
          'You had a caesarean before, or have for example diabetes? Then the hospital may look after you from the start.',
        ],
        fa: [
          'یک مامای نزدیک پیدا کنید و خودتان وقت بگیرید. اگر با او راحت نیستید می‌توانید عوضش کنید.',
          'تا هفتهٔ ۱۰ اسیدفولیک (foliumzuur) بخورید، و ویتامین D. بدون نسخه می‌خرید.',
          'نه الکل و نه سیگار. پزشک خانواده می‌تواند در ترک کمک کند.',
          'دارو می‌خورید، حتی گیاهی یا کرم؟ قبل از ادامه دادن یا قطع کردن از ماما، پزشک یا داروخانه بپرسید.',
          'از بارداری‌ها، بیماری‌ها و عمل‌های قبلی به ماما بگویید. اگر مدرک دارید ببرید.',
          'قبلاً سزارین شده‌اید یا مثلاً دیابت دارید؟ شاید از اول زیر نظر بیمارستان باشید.',
        ],
      },
      links: [{ url: 'https://www.thuisarts.nl/zwanger/ik-ben-zwanger-belangrijke-adviezen', title: { en: 'Food, medicines and check-ups (in Dutch)', fa: 'غذا، دارو و معاینه‌ها (به هلندی)' } }],
      see: [{ href: '/how#pregnant', title: { en: 'In short: what to do now', fa: 'کوتاه: حالا چه کار کنم' } }],
    },
    {
      id: 'tests',
      title: { en: 'Scans and tests', fa: 'سونوگرافی و آزمایش' },
      points: {
        en: [
          'The first scan, between about 10 and 14 weeks, shows how far you are. A blood test looks for infections that can be treated.',
          'Two tests are a free choice: the NIPT, a blood test from week 10, and a scan around week 20. They look for some conditions of the baby.',
          'You do not have to do them. Your midwife explains them first, and you may say no.',
          'These two tests are free. Other tests can count for your eigen risico, so ask.',
          'A scan “for fun” (pretecho) is not paid.',
        ],
        fa: [
          'سونوگرافی اول، حدود هفتهٔ ۱۰ تا ۱۴، نشان می‌دهد چند هفته‌اید. آزمایش خون دنبال عفونت‌هایی می‌گردد که درمان دارند.',
          'دو آزمایش به انتخاب شماست: NIPT که آزمایش خون از هفتهٔ ۱۰ است، و سونوگرافی حدود هفتهٔ ۲۰. دنبال بعضی بیماری‌های جنین می‌گردند.',
          'مجبور نیستید انجام بدهید. ماما اول توضیح می‌دهد و می‌توانید نه بگویید.',
          'این دو آزمایش رایگان است. آزمایش‌های دیگر شاید جزو eigen risico شود، پس بپرسید.',
          'سونوگرافی تفریحی (pretecho) را بیمه نمی‌دهد.',
        ],
      },
      links: [{ url: 'https://www.pns.nl/en', title: { en: 'All tests before and after the birth', fa: 'همهٔ آزمایش‌های قبل و بعد از تولد (به انگلیسی)' } }],
    },
    {
      id: 'birth',
      title: { en: 'Where do I give birth?', fa: 'کجا زایمان کنم؟' },
      points: {
        en: [
          'If all goes well, you choose: at home, in a birth centre or in the hospital with your midwife. Nobody can force you to do it at home.',
          'No medical reason, but you choose the hospital or a birth centre? You pay a part yourself. Ask how much beforehand.',
          'With a medical reason you go to the hospital, and that part falls away. Then there can be a bed for more days too.',
          'You want pain relief, such as an epidural? Tell your midwife early. It is only possible in the hospital.',
          'Write your wishes down, also about language, food, religion and who is with you (geboorteplan).',
          'Often you go home within a day. That is normal.',
        ],
        fa: [
          'اگر همه‌چیز خوب باشد، خودتان انتخاب می‌کنید: خانه، مرکز زایمان یا بیمارستان با مامای خودتان. کسی نمی‌تواند شما را مجبور به زایمان در خانه کند.',
          'دلیل پزشکی ندارید ولی بیمارستان یا مرکز زایمان را انتخاب می‌کنید؟ بخشی با خودتان است. از قبل بپرسید چقدر.',
          'با دلیل پزشکی به بیمارستان می‌روید و آن بخش را نمی‌دهید. آن وقت شاید چند روز هم بمانید.',
          'بی‌حسی می‌خواهید، مثل اپیدورال؟ زود به ماما بگویید. فقط در بیمارستان ممکن است.',
          'خواسته‌هایتان را بنویسید، دربارهٔ زبان، غذا، دین و همراهتان هم (geboorteplan).',
          'بیشتر وقت‌ها ظرف یک روز به خانه می‌روید. عادی است.',
        ],
      },
      links: [{ url: 'https://www.zorginstituutnederland.nl/verzekerde-zorg/v/verloskundige-zorg-zvw', title: { en: 'What the insurance pays (in Dutch)', fa: 'بیمه پول چه چیزی را می‌دهد (به هلندی)' } }],
    },
    {
      id: 'kraamzorg',
      title: { en: 'Kraamzorg: help at home after the birth', fa: 'Kraamzorg: کمک در خانه بعد از زایمان' },
      points: {
        en: [
          'A maternity nurse comes to your home in the first 8 days or so. She checks you and the baby, and shows you how to feed and care.',
          'You have a right to at least 24 hours, and often about 45 to 49 in total. With a good reason it can be more.',
          'Sign up around week 12. Ask your midwife which organisations are good near you, and your insurer which ones it pays in full.',
          'You pay a part per hour. Some extra insurances pay it back.',
          'You do not feel at ease with her? You may ask for someone else.',
          'Did not arrange it in time? Call your insurer. They help you look.',
        ],
        fa: [
          'حدود ۸ روز اول یک پرستار به خانه می‌آید. شما و نوزاد را معاینه می‌کند و شیر دادن و مراقبت را یاد می‌دهد.',
          'دست‌کم ۲۴ ساعت حق شماست و بیشتر وقت‌ها روی هم ۴۵ تا ۴۹ ساعت است. با دلیل خوب بیشتر هم می‌شود.',
          'حدود هفتهٔ ۱۲ ثبت‌نام کنید. از ماما بپرسید کدام سازمان خوب است و از بیمه بپرسید پول کدام را کامل می‌دهد.',
          'ساعتی مبلغی می‌دهید. بعضی بیمه‌های تکمیلی آن را پس می‌دهند.',
          'با پرستار راحت نیستید؟ می‌توانید کس دیگری بخواهید.',
          'به‌موقع نگرفته‌اید؟ به بیمه زنگ بزنید. در پیدا کردن کمک می‌کنند.',
        ],
      },
      links: [
        { url: 'https://deverloskundige.nl/themas/praktische-zaken/kraamzorg-regelen', title: { en: 'Arranging kraamzorg (in Dutch)', fa: 'گرفتن kraamzorg (به هلندی)' } },
        { url: 'https://www.zorginstituutnederland.nl/verzekerde-zorg/k/kraamzorg-zvw', title: { en: 'Hours and costs (in Dutch)', fa: 'ساعت‌ها و هزینه (به هلندی)' } },
      ],
    },
    {
      id: 'after',
      title: { en: 'After the birth', fa: 'بعد از زایمان' },
      points: {
        en: [
          'Register the baby within 3 days, and add the baby to your insurance within 4 months. It is free.',
          'In the first week the baby gets a heel prick and a hearing test, at home and for free.',
          'The well-baby clinic (consultatiebureau) writes to you by itself. It checks growth and gives the vaccinations, for free, until about 4 years.',
          'Working? You have at least 16 weeks of leave, and your partner has leave too.',
          'Crying a lot in the first days is normal. Still sad, empty or afraid after 2 weeks? Call your GP or midwife. It happens often, and it can be treated.',
        ],
        fa: [
          'تا ۳ روز نوزاد را ثبت کنید، و تا ۴ ماه او را به بیمه‌تان اضافه کنید. رایگان است.',
          'در هفتهٔ اول از پاشنهٔ نوزاد خون می‌گیرند و شنوایی‌اش را آزمایش می‌کنند، در خانه و رایگان.',
          'مرکز سلامت کودک (consultatiebureau) خودش خبر می‌دهد. رشد را بررسی می‌کند و واکسن می‌زند، رایگان، تا حدود ۴ سالگی.',
          'شاغل هستید؟ دست‌کم ۱۶ هفته مرخصی دارید و همسرتان هم مرخصی دارد.',
          'گریهٔ زیاد در روزهای اول عادی است. بعد از ۲ هفته هنوز غمگین، خالی یا ترسیده‌اید؟ به پزشک یا ماما زنگ بزنید. زیاد پیش می‌آید و درمان دارد.',
        ],
      },
      links: [
        refugeeHelp(100353, 'What to arrange after the birth', 'کارهای بعد از زایمان'),
        { url: 'https://rijksvaccinatieprogramma.nl/en/what-is-national-immunisation-programme/how-it-works', title: { en: 'How vaccinations work', fa: 'واکسن‌ها چطور است (به انگلیسی)' } },
        { url: 'https://www.thuisarts.nl/depressie-na-bevalling/ik-heb-depressie-na-mijn-bevalling', title: { en: 'Depression after a birth (in Dutch)', fa: 'افسردگی بعد از زایمان (به هلندی)' } },
      ],
      see: [
        { href: '/how#register-birth', title: { en: 'Register a birth', fa: 'ثبت تولد نوزاد' } },
        { href: '/articles/working-netherlands-complete-guide#family', title: { en: 'Leave for parents', fa: 'مرخصی پدر و مادر' } },
      ],
    },
    {
      id: 'not-sure',
      title: { en: 'Pregnant, and not sure what you want', fa: 'باردارید و مطمئن نیستید چه می‌خواهید' },
      points: {
        en: [
          'You decide. You can talk about it in confidence with your GP, a midwife or a clinic. Do it soon, so you keep all options.',
          'Free and also anonymous, day and night: Fiom on \u20660800-6160\u2069, or by chat.',
          'You can go to an abortion clinic without a referral. Until week 9 some GPs can also help with medicine.',
          'If you live or work here, it is usually free. A foreign student, or someone here for a short time or without papers, may have to pay. Ask the clinic.',
        ],
        fa: [
          'تصمیم با خودتان است. می‌توانید محرمانه با پزشک خانواده، ماما یا کلینیک حرف بزنید. زود این کار را بکنید تا همهٔ راه‌ها باز بماند.',
          'رایگان و بدون نام هم می‌شود، شبانه‌روزی: Fiom با شمارهٔ \u20660800-6160\u2069 یا چت.',
          'برای کلینیک سقط جنین معرفی‌نامه لازم نیست. تا هفتهٔ ۹ بعضی پزشکان خانواده هم می‌توانند با دارو کمک کنند.',
          'اگر اینجا زندگی یا کار می‌کنید، معمولاً رایگان است. دانشجوی خارجی یا کسی که کوتاه اینجاست یا مدرک اقامت ندارد، شاید باید پول بدهد. از کلینیک بپرسید.',
        ],
      },
      links: [
        { url: 'https://fiom.nl/ongewenst-zwanger/contact-informatiepunt-onbedoelde-zwangerschap', title: { en: 'Fiom: call or chat (in Dutch)', fa: 'Fiom: تماس یا چت (به هلندی)' } },
        { url: 'https://www.government.nl/topics/abortion/question-and-answer/i-am-thinking-about-getting-an-abortion-what-should-i-do', title: { en: 'Your options, by the government', fa: 'راه‌های شما، از دولت هلند (به انگلیسی)' } },
      ],
    },
  ],
}
