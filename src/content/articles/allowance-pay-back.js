/** Look up each January: the interest, and the small amount that need not be paid back (for a final calculation of that year). */
const T = 'https://www.belastingdienst.nl/wps/wcm/connect'
const HOW = `${T}/bldcontenten/belastingdienst/individuals/benefits/how_do_benefits_work`
const OBJECT = `${T}/bldcontentnl/belastingdienst/prive/toeslagen/hoe_werken_toeslagen/niet_met_ons_eens_toeslagen/bezwaar_maken`

export default {
  slug: 'allowance-pay-back',
  checked: '2027-01-01',
  figures: 2027,
  title: { en: 'I have to pay back an allowance (toeslag). What now?', fa: 'باید کمک‌هزینه (toeslag) را پس بدهم. چه کار کنم؟' },
  summary: {
    en: 'Why it happens, how to pay in parts, what to do when that is too much, and how to object.',
    fa: 'چرا پیش می‌آید، چطور قسطی بدهید، اگر باز هم زیاد بود چه کنید، و چطور اعتراض کنید.',
  },
  short: {
    en: [
      'This happens to many people. Usually the income was higher than the one you reported. It is not a fine.',
      'You may pay in parts, in at most 24 months. Pay the first part in time, and the plan starts by itself.',
      'Is that still too much? Ask for a personal plan. They look at what you can really pay.',
      'Is it wrong? Call first, and object within 6 weeks.',
      'Do not leave the letter. They can take the money from your other allowances.',
    ],
    fa: [
      'برای خیلی‌ها پیش می‌آید. معمولاً چون درآمد بیشتر از چیزی بوده که خبر داده‌اید. این جریمه نیست.',
      'می‌توانید قسطی بدهید، حداکثر در ۲۴ ماه. قسط اول را به‌موقع بدهید، برنامه خودش شروع می‌شود.',
      'باز هم زیاد است؟ برنامهٔ شخصی بخواهید. نگاه می‌کنند واقعاً چقدر می‌توانید بدهید.',
      'اشتباه است؟ اول زنگ بزنید و تا ۶ هفته اعتراض کنید.',
      'نامه را رها نکنید. ممکن است پول را از کمک‌هزینه‌های دیگرتان کم کنند.',
    ],
  },
  also: 'pay back repay repayment terugbetalen terugvordering toeslag toeslagen allowance benefit too much payment plan debt dienst toeslagen definitieve berekening objection bezwaar پس دادن کمک هزینه برگرداندن پول یارانه بدهی به دولت قسط اعتراض نامه toeslagen زیادی گرفته‌ام',
  sections: [
    {
      id: 'why',
      title: { en: 'Why do I have to pay back?', fa: 'چرا باید پس بدهم؟' },
      points: {
        en: [
          'You get an advance, based on the income you reported. After the year they look at your real income.',
          'You earned more, moved, or someone came to live with you, and it was not reported.',
          'You used fewer hours of childcare than you reported.',
          'Did you get too little? Then you get the rest.',
          'The final calculation in 2027 is at most €124 too much? Then you do not pay it back. This is per allowance, and only for the final calculation.',
        ],
        fa: [
          'پول پیش‌پیش و بر اساس درآمدی که خبر داده‌اید می‌آید. بعد از پایان سال درآمد واقعی را نگاه می‌کنند.',
          'درآمدتان بیشتر شده، خانه عوض کرده‌اید یا کسی به خانه آمده، و خبر نداده‌اید.',
          'ساعت مهدکودک کمتر از چیزی بوده که خبر داده‌اید.',
          'کمتر گرفته‌اید؟ پس بقیه‌اش را می‌گیرید.',
          'در محاسبهٔ نهایی که در ۲۰۲۷ می‌آید حداکثر ۱۲۴ یورو زیادی گرفته‌اید؟ پس لازم نیست پس بدهید. این برای هر کمک‌هزینه جداست و فقط برای محاسبهٔ نهایی است.',
        ],
      },
      links: [{ url: `${T}/nl/toeslag-terugbetalen/content/klein-bedrag-aan-toeslag-terugbetalen`, title: { en: 'Small amounts (in Dutch)', fa: 'مبلغ‌های کم (به هلندی)' } }],
      see: [{ href: '/letters', title: { en: 'What does my letter say?', fa: 'نامه‌ام چه می‌گوید؟' } }],
    },
    {
      id: 'in-parts',
      title: { en: 'Paying in parts, up to 24 months', fa: 'پرداخت قسطی، تا ۲۴ ماه' },
      steps: {
        en: [
          'Look in the letter for the smallest amount per month and the last date.',
          'Pay that first part before the date. The plan then starts by itself. You do not have to ask.',
          'Set up a standing order at your bank. They do not take the money themselves.',
          'You pay 4.3% interest a year. So pay faster if you can.',
          'Do you still get allowances? You can also ask them to take it off those.',
        ],
        fa: [
          'در نامه کمترین مبلغ ماهانه و آخرین مهلت را پیدا کنید.',
          'قسط اول را قبل از آن تاریخ بدهید. برنامه خودش شروع می‌شود. لازم نیست درخواست بدهید.',
          'در بانک پرداخت ماهانهٔ خودکار بگذارید. خودشان پول را برنمی‌دارند.',
          'سالی ۴٫۳٪ بهره می‌دهید. پس اگر می‌توانید زودتر بدهید.',
          'هنوز کمک‌هزینه می‌گیرید؟ می‌توانید بخواهید از همان کم کنند.',
        ],
      },
      links: [
        { url: `${HOW}/i_cannot_pay_back_my_benefit_in_one_lump_sum/i_cannot_pay_back_my_benefit_in_one_lump_sum`, title: { en: 'Paying back in parts', fa: 'پس دادن قسطی (به انگلیسی)' } },
        { url: `${T}/nl/toeslag-terugbetalen/content/kan-ik-een-betalingsregeling-krijgen`, title: { en: 'The rules and the interest (in Dutch)', fa: 'قانون‌ها و بهره (به هلندی)' } },
      ],
    },
    {
      id: 'too-much',
      title: { en: 'Even that is too much for me', fa: 'همین هم برایم زیاد است' },
      points: {
        en: [
          'Ask for a personal plan (persoonlijke betalingsregeling), online, by post or at a tax office desk.',
          'You send your income, savings, fixed costs and debts, and those of your partner.',
          'You do not have to pay back while they decide. That takes up to 8 weeks, and sometimes longer.',
          'You paid every part of the plan? Then you usually do not have to pay what is left.',
          'They will still look at savings, a second car or a second home.',
        ],
        fa: [
          'برنامهٔ شخصی (persoonlijke betalingsregeling) بخواهید، اینترنتی، با پست یا پشت باجهٔ ادارهٔ مالیات.',
          'درآمد، پس‌انداز، هزینه‌های ثابت و بدهی‌های خودتان و شریک زندگی‌تان را می‌فرستید.',
          'تا وقتی تصمیم می‌گیرند لازم نیست پس بدهید. تا ۸ هفته طول می‌کشد و گاهی بیشتر.',
          'همهٔ قسط‌های برنامه را داده‌اید؟ پس معمولاً لازم نیست باقی‌مانده را بدهید.',
          'ولی پس‌انداز، ماشین دوم یا خانهٔ دوم را هم در نظر می‌گیرند.',
        ],
      },
      links: [{ url: `${T}/nl/toeslag-terugbetalen/content/persoonlijke-betalingsregeling-toeslagen`, title: { en: 'Ask for a personal plan (in Dutch)', fa: 'درخواست برنامهٔ شخصی (به هلندی)' } }],
    },
    {
      id: 'object',
      title: { en: 'I think it is wrong', fa: 'فکر می‌کنم اشتباه است' },
      points: {
        en: [
          'Call Dienst Toeslagen first: \u20660800-0543\u2069, free. A mistake can often be solved by phone.',
          'Not solved? Object in writing (bezwaar) within 6 weeks of the date on the letter. Send it by post, with proof.',
          'You usually do not have to pay while they look at it. If you lose, you pay interest over that time.',
          'The amount is right, but you cannot pay? Then do not object. Ask to pay in parts.',
          'Too late for an objection? You can still ask them to look at it again (herzien).',
        ],
        fa: [
          'اول به Dienst Toeslagen زنگ بزنید: \u20660800-0543\u2069، رایگان. خیلی وقت‌ها اشتباه با تلفن حل می‌شود.',
          'حل نشد؟ تا ۶ هفته بعد از تاریخ نامه کتبی اعتراض کنید (bezwaar). با پست و همراه مدرک بفرستید.',
          'معمولاً تا وقتی بررسی می‌کنند لازم نیست پول بدهید. اگر حق با شما نباشد، برای آن مدت بهره می‌دهید.',
          'مبلغ درست است ولی نمی‌توانید بدهید؟ پس اعتراض نکنید. پرداخت قسطی بخواهید.',
          'برای اعتراض دیر شده؟ باز هم می‌توانید بخواهید دوباره نگاه کنند (herzien).',
        ],
      },
      links: [{ url: `${OBJECT}/hoe-maak-ik-bezwaar-tegen-een-definitieve-berekening`, title: { en: 'How to object, with the form (in Dutch)', fa: 'روش اعتراض، با فرم (به هلندی)' } }],
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal advice', fa: 'مشاورهٔ حقوقی رایگان' } }],
    },
    {
      id: 'prevent',
      title: { en: 'How do I prevent it next time?', fa: 'دفعهٔ بعد چطور پیش نیاید؟' },
      points: {
        en: [
          'Report a change within 4 weeks in Mijn toeslagen: new pay, a new job, more or fewer hours.',
          'Also report when someone moves in or out, you marry or separate, or your hours of childcare change.',
          'Look every January if the income for the new year is still right.',
          'You came during the year, or your pay goes up later? Count the whole year, not one month times 12.',
          'Put an amount that looks too high aside. It may have to go back.',
        ],
        fa: [
          'تغییر را تا ۴ هفته در Mijn toeslagen خبر بدهید: حقوق تازه، کار تازه، ساعت کار بیشتر یا کمتر.',
          'آمدن یا رفتن هم‌خانه، ازدواج یا جدایی، و تغییر ساعت مهدکودک را هم خبر بدهید.',
          'هر ژانویه ببینید درآمد سال تازه هنوز درست است یا نه.',
          'وسط سال آمده‌اید یا حقوقتان بعداً بالا می‌رود؟ کل سال را حساب کنید، نه یک ماه ضرب در ۱۲.',
          'اگر مبلغی زیادی به نظر می‌رسد، کنارش بگذارید. شاید باید پس بدهید.',
        ],
      },
      links: [{ url: `${HOW}/i_want_to_submit_a_change/i_want_to_submit_a_change`, title: { en: 'Reporting a change', fa: 'خبر دادن تغییر (به انگلیسی)' } }],
      see: [
        { href: '/articles/which-allowances', title: { en: 'Which allowances can I get?', fa: 'چه کمک‌هزینه‌هایی می‌توانم بگیرم؟' } },
        { href: '/articles/bills-and-debts', title: { en: 'More bills than I can pay', fa: 'قبض‌ها بیشتر از توان من است' } },
      ],
    },
  ],
}
