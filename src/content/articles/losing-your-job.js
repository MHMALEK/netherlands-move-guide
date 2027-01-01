import { refugeeHelp } from '../refugeeHelp.js'

export default {
  slug: 'losing-your-job',
  checked: '2027-01-01',
  title: { en: 'Ill, dismissed or without work: what now?', fa: 'بیمار، اخراج‌شده یا بیکار: حالا چه کنم؟' },
  summary: {
    en: 'What to do in the first days, which money you can get, and what it means for your residence permit.',
    fa: 'در روزهای اول چه کنید، چه پولی می‌توانید بگیرید و این برای اجازهٔ اقامت شما چه معنایی دارد.',
  },
  short: {
    en: [
      'Do not sign anything on the day itself. Say: “I want to have this read first.”',
      'Never resign or agree to leave while you are ill. You can lose your sickness benefit.',
      'Ask for unemployment benefit (WW) from 1 week before until 1 week after your first day without work.',
      'Is your residence permit linked to this job? Tell the IND within 4 weeks.',
      'No right to WW, and little money? Go to your municipality at once. Help starts from the day you ask.',
    ],
    fa: [
      'همان روز هیچ چیزی را امضا نکنید. بگویید: «اول می‌خواهم کسی این را بخواند.»',
      'وقتی بیمارید هیچ‌وقت استعفا ندهید و با رفتن موافقت نکنید. ممکن است حقوق بیماری را از دست بدهید.',
      'حقوق بیکاری (WW) را از ۱ هفته قبل تا ۱ هفته بعد از اولین روز بیکاری درخواست کنید.',
      'اجازهٔ اقامت شما به این کار وصل است؟ تا ۴ هفته به IND خبر بدهید.',
      'حق WW ندارید و پولتان کم است؟ فوری به شهرداری بروید. کمک از روزی شروع می‌شود که درخواست می‌دهید.',
    ],
  },
  read: [
    refugeeHelp(100587, 'When an employer may dismiss you', 'کارفرما کی می‌تواند اخراج کند'),
    refugeeHelp(100620, 'Benefits if you do not work', 'کمک‌هزینه‌ها وقتی کار نمی‌کنید'),
    {
      url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/what-do-i-need-to-do-if-i-am-dismissed/',
      title: { en: 'Dismissed: what to do, by Juridisch Loket', fa: 'اخراج شدید: چه کنید، از Juridisch Loket (به انگلیسی)' },
    },
  ],
  also: 'dismissal fired redundancy resign quit unemployment benefit ww uwv sick ill ziektewet wia bijstand social assistance settlement agreement vaststellingsovereenkomst vso transition payment transitievergoeding ontslag werkloos اخراج استعفا بیکاری بیمه بیکاری بیماری حقوق بیماری تسویه حساب پایان قرارداد',
  sections: [
    {
      id: 'ill',
      title: { en: 'I am ill and cannot work', fa: 'بیمارم و نمی‌توانم کار کنم' },
      points: {
        en: [
          'Tell your employer the same day, and the agency too. Say when you think you can come back, not what you have. They may not ask.',
          'You get at least 70% of your pay for up to 2 years, and in the first year at least the minimum wage. One or two days at the start can be unpaid.',
          'Longer ill? You talk to the company doctor (bedrijfsarts), and make a plan with your employer within 8 weeks. Work along with it, or your pay can stop.',
          'You do not agree with the company doctor? Ask for another one. The employer pays. Or ask the UWV for its opinion, for a fee.',
          'Your contract ends while you are ill? You can get sickness benefit (Ziektewet) from the UWV.',
          'Still ill after 2 years? Then the UWV looks at a disability benefit (WIA). It writes to you in time.',
        ],
        fa: [
          'همان روز به کارفرما خبر بدهید و به بنگاه هم. بگویید فکر می‌کنید کی برمی‌گردید، نه اینکه بیماری‌تان چیست. اجازه ندارند بپرسند.',
          'تا ۲ سال دست‌کم ۷۰٪ حقوق را می‌گیرید و سال اول کمتر از حداقل دستمزد نمی‌شود. یک یا دو روز اول ممکن است بدون حقوق باشد.',
          'طولانی شد؟ با پزشک شرکت (bedrijfsarts) صحبت می‌کنید و تا ۸ هفته با کارفرما برنامه می‌نویسید. همکاری کنید، وگرنه ممکن است حقوق قطع شود.',
          'نظر پزشک شرکت را قبول ندارید؟ پزشک دیگری بخواهید. هزینه با کارفرماست. یا با پرداخت هزینه نظر UWV را بخواهید.',
          'قرارداد در زمان بیماری تمام می‌شود؟ می‌توانید از UWV حقوق بیماری (Ziektewet) بگیرید.',
          'بعد از ۲ سال هنوز بیمارید؟ آن وقت UWV حقوق ازکارافتادگی (WIA) را بررسی می‌کند. خودش به‌موقع نامه می‌فرستد.',
        ],
      },
      links: [
        { url: 'https://www.juridischloket.nl/en/work-and-income/illness-and-pregnancy/do-i-get-pay-if-i-am-ill/', title: { en: 'Pay when you are ill', fa: 'حقوق در زمان بیماری (به انگلیسی)' } },
        { url: 'https://www.uwv.nl/en/individuals/sickness-benefit/qualifiying', title: { en: 'UWV: sickness benefit', fa: 'UWV: حقوق بیماری (به انگلیسی)' } },
      ],
      see: [{ href: '/say', title: { en: 'Ready sentences in Dutch for your employer', fa: 'جمله‌های آمادهٔ هلندی برای کارفرما' } }],
    },
    {
      id: 'dismissed',
      title: { en: 'May my employer dismiss me?', fa: 'کارفرما می‌تواند اخراجم کند؟' },
      points: {
        en: [
          'In the probation period: yes, from one day to the next, but not because you are ill, pregnant or because of who you are.',
          'A temporary contract ends by itself on the end date. The employer does not need a reason.',
          'In all other cases the employer needs a good reason, and your agreement or permission from the UWV or a judge.',
          'The UWV asks for your side. You have 14 days to answer, so answer at once.',
          'Normally you may not be dismissed in the first 2 years of an illness, or from pregnancy until 6 weeks after your leave.',
          'You do not agree with a dismissal? You have only 2 months to go to a judge. Call the Juridisch Loket in the first week.',
        ],
        fa: [
          'در دورهٔ آزمایشی: بله، از امروز به فردا، ولی نه به خاطر بیماری، بارداری یا هویت شما.',
          'قرارداد موقت در تاریخ پایان خودش تمام می‌شود. کارفرما دلیل لازم ندارد.',
          'در بقیهٔ موارد کارفرما دلیل خوب لازم دارد، و موافقت شما یا اجازهٔ UWV یا قاضی.',
          'UWV نظر شما را هم می‌پرسد. ۱۴ روز برای جواب وقت دارید، پس فوری جواب بدهید.',
          'معمولاً در ۲ سال اول بیماری، و از بارداری تا ۶ هفته بعد از مرخصی، نمی‌توانند اخراجتان کنند.',
          'اخراج را قبول ندارید؟ فقط ۲ ماه برای رفتن پیش قاضی وقت دارید. همان هفتهٔ اول به Juridisch Loket زنگ بزنید.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/what-do-i-need-to-do-if-i-am-dismissed/',
          title: { en: 'Juridisch Loket: you are dismissed', fa: 'Juridisch Loket: اخراج شده‌اید (به انگلیسی)' },
        },
        { url: 'https://www.uwv.nl/en/individuals/dismissal-and-redundancy/your-rights', title: { en: 'UWV: your rights', fa: 'UWV: حقوق شما (به انگلیسی)' } },
      ],
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
    },
    {
      id: 'agreement',
      title: { en: 'They want me to sign an agreement', fa: 'می‌خواهند توافق‌نامه امضا کنم' },
      text: {
        en: ['With a vaststellingsovereenkomst (VSO) you and your employer end the contract together. You never have to sign one. Even “OK, fine” in an email or WhatsApp can count as a yes.'],
        fa: ['با vaststellingsovereenkomst (VSO) شما و کارفرما با هم قرارداد را تمام می‌کنید. هیچ‌وقت مجبور نیستید امضا کنید. حتی «باشه» در ایمیل یا WhatsApp ممکن است موافقت حساب شود.'],
      },
      steps: {
        en: [
          'Take it home. 7 to 14 days to think is normal.',
          'Let the Juridisch Loket, your union or a lawyer read it. Employers often pay part of a lawyer: ask.',
          'Check for WW that it says: the employer took the first step, there is no urgent reason (dringende reden), and the end date follows your full notice period.',
          'Ask at least for the amount of the transition payment, your remaining holiday days and the holiday pay.',
          'Are you ill, or does your residence permit depend on the job? Do not sign before you have had advice on exactly that.',
          'Signed and sorry? You can take it back within 2 weeks, in writing. It is 3 weeks if the agreement does not mention this right.',
        ],
        fa: [
          'ببرید خانه. ۷ تا ۱۴ روز فکر کردن عادی است.',
          'بدهید Juridisch Loket، اتحادیه یا وکیل بخواند. کارفرما اغلب بخشی از هزینهٔ وکیل را می‌دهد: بپرسید.',
          'برای WW ببینید نوشته باشد: پیشنهاد از طرف کارفرما بوده، دلیل فوری (dringende reden) وجود ندارد، و تاریخ پایان با مهلت کامل شما می‌خواند.',
          'دست‌کم به اندازهٔ transitievergoeding، مرخصی‌های مانده و پول تعطیلات را بخواهید.',
          'بیمارید یا اجازهٔ اقامت شما به این کار وصل است؟ قبل از گرفتن مشورت دربارهٔ همین موضوع امضا نکنید.',
          'امضا کردید و پشیمان شدید؟ تا ۲ هفته می‌توانید کتبی پس بگیرید. اگر این حق در توافق‌نامه نوشته نشده، ۳ هفته.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/what-do-i-need-to-pay-attention-to-in-a-settlement-agreement-(termination-agreement)/',
          title: { en: 'What to look for in the agreement', fa: 'در توافق‌نامه به چه چیزی دقت کنید (به انگلیسی)' },
        },
        {
          url: 'https://www.uwv.nl/en/individuals/dismissal-and-redundancy/if-you-agree-to-your-dismissal-or-redundancy',
          title: { en: 'UWV: what it means for your benefit', fa: 'UWV: اثر آن بر حقوق بیکاری (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'last-pay',
      title: { en: 'What does my employer still owe me?', fa: 'کارفرما هنوز چه چیزی به من بدهکار است؟' },
      points: {
        en: [
          'Your pay until the last day, the holiday days you did not use and the holiday pay so far.',
          'A transition payment (transitievergoeding): one third of a gross month’s pay for each year, from the first day. Also when a temporary contract is not continued. Not if you leave yourself.',
          'Not paid? Ask for it in writing, and go to a judge within 3 months at the latest.',
          'Notice: the employer has 1 month if you worked there less than 5 years, and more after that. You normally have 1 month.',
          'Fired on the spot (ontslag op staande voet)? Your pay stops at once and WW is usually refused. Write the same day that you do not agree, and get legal help.',
        ],
        fa: [
          'حقوق تا روز آخر، روزهای مرخصی استفاده‌نشده و پول تعطیلات تا آن روز.',
          'پرداخت پایان کار (transitievergoeding): یک‌سوم حقوق ناخالص ماهانه برای هر سال، از روز اول. وقتی قرارداد موقت ادامه پیدا نکند هم همین‌طور. اگر خودتان بروید نه.',
          'ندادند؟ کتبی بخواهید و حداکثر تا ۳ ماه پیش قاضی بروید.',
          'مهلت خبر دادن: اگر کمتر از ۵ سال آنجا کار کرده‌اید، کارفرما باید ۱ ماه قبل خبر بدهد و بعد از آن بیشتر. برای شما معمولاً ۱ ماه است.',
          'همان لحظه اخراج شدید (ontslag op staande voet)؟ حقوق فوری قطع می‌شود و WW معمولاً رد می‌شود. همان روز بنویسید که قبول ندارید و کمک حقوقی بگیرید.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/do-i-have-a-right-to-a-transition-payment/',
          title: { en: 'The transition payment', fa: 'پرداخت پایان کار (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'leave',
      title: { en: 'I want to leave myself', fa: 'خودم می‌خواهم بروم' },
      points: {
        en: [
          'First have the new job in writing. If you resign, you usually get no unemployment benefit.',
          'Permanent contract: give notice in writing, normally 1 month. It usually counts from the first day of the next month.',
          'Temporary contract: you may only leave early if the contract or CAO says so, in the probation period, or if your employer agrees in writing.',
          'Is your residence permit linked to this job? First ask the IND what changes.',
        ],
        fa: [
          'اول کار تازه را کتبی داشته باشید. اگر استعفا بدهید معمولاً حقوق بیکاری نمی‌گیرید.',
          'قرارداد دائمی: کتبی خبر بدهید، معمولاً ۱ ماه قبل. این مدت معمولاً از اول ماه بعد حساب می‌شود.',
          'قرارداد موقت: فقط وقتی زودتر می‌روید که در قرارداد یا CAO نوشته باشد، در دورهٔ آزمایشی باشید، یا کارفرما کتبی قبول کند.',
          'اجازهٔ اقامت شما به این کار وصل است؟ اول از IND بپرسید چه چیزی عوض می‌شود.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/work-and-income/dismissal/what-do-i-need-to-check-if-i-want-to-leave-my-job/',
          title: { en: 'Before you leave your job', fa: 'قبل از ترک کار (به انگلیسی)' },
        },
        { url: 'https://www.uwv.nl/en/individuals/dismissal-and-redundancy/if-you-resign', title: { en: 'UWV: if you resign', fa: 'UWV: اگر استعفا بدهید (به انگلیسی)' } },
      ],
    },
    {
      id: 'benefit',
      title: { en: 'Unemployment benefit (WW)', fa: 'حقوق بیکاری (WW)' },
      points: {
        en: [
          'You need: work in at least 26 of the last 36 weeks, and you lost at least 5 hours a week, not by your own choice.',
          'You get 75% of your last pay for 2 months, then 70%, up to a maximum. It lasts at least 3 months, and longer if you worked for more years.',
          'Apply at uwv.nl with your DigiD. Keep looking for work in the meantime, and write down what you did.',
          'Every month you tell the UWV what you earned. Normally you do 4 things every 4 weeks to find work, such as applying.',
          'Going away, or starting a business? Ask the UWV first. Without asking you may have to pay money back.',
        ],
        fa: [
          'شرط‌ها: در ۳۶ هفتهٔ آخر دست‌کم ۲۶ هفته کار کرده باشید و دست‌کم ۵ ساعت در هفته را از دست داده باشید، نه به خواست خودتان.',
          '۲ ماه ۷۵٪ آخرین حقوق و بعد ۷۰٪ می‌گیرید، تا یک سقف. دست‌کم ۳ ماه است و اگر سال‌های بیشتری کار کرده باشید طولانی‌تر.',
          'با DigiD در uwv.nl درخواست بدهید. در همین مدت دنبال کار بگردید و کارهایی را که می‌کنید یادداشت کنید.',
          'هر ماه به UWV می‌گویید چقدر درآمد داشتید. معمولاً هر ۴ هفته ۴ کار برای پیدا کردن شغل انجام می‌دهید، مثل فرستادن درخواست.',
          'سفر می‌روید یا می‌خواهید کسب‌وکار شروع کنید؟ اول از UWV بپرسید. وگرنه شاید مجبور شوید پول را پس بدهید.',
        ],
      },
      links: [
        { url: 'https://www.uwv.nl/en/individuals/unemployment-benefit/about', title: { en: 'UWV: about WW', fa: 'UWV: دربارهٔ WW (به انگلیسی)' } },
        { url: 'https://www.uwv.nl/en/individuals/unemployment-benefit/applying-for', title: { en: 'UWV: apply', fa: 'UWV: درخواست (به انگلیسی)' } },
      ],
      see: [{ href: '/job', title: { en: 'Your job, step by step, to tick off', fa: 'کار شما، قدم به قدم، با تیک زدن' } }, { href: '/how#digid', title: { en: 'How do I get a DigiD?', fa: 'چطور DigiD بگیرم؟' } }],
    },
    {
      id: 'no-benefit',
      title: { en: 'No WW, or my permit depends on the job', fa: 'WW ندارم یا اقامتم به کارم وصل است' },
      points: {
        en: [
          'Social assistance (bijstand): for people with too little income and savings. Apply at once at your municipality or werk.nl. It decides within 8 weeks, and you can ask for an advance after 4.',
          'Under 27? You usually first have to look for work or school yourself for 4 weeks. Report on the first day all the same.',
          'With some residence permits, asking for bijstand can have consequences for your right to stay. Ask the IND or a lawyer first. Rent and healthcare allowances (toeslagen) do not have this risk.',
          'Is your permit for work with this employer? Tell the IND within 4 weeks. A highly skilled migrant has up to 3 months to find a new job, or up to 6 after 2 years with this permit, but never longer than the permit itself.',
          'Your pay changes, so your toeslagen may go up. Change your income at Dienst Toeslagen.',
          'Bills you cannot pay? Ask for help early. It is free.',
        ],
        fa: [
          'کمک معیشتی (bijstand): برای کسانی که درآمد و پس‌انداز خیلی کم دارند. فوری در شهرداری یا werk.nl درخواست بدهید. تا ۸ هفته تصمیم می‌گیرند و بعد از ۴ هفته می‌توانید پیش‌پرداخت بخواهید.',
          'زیر ۲۷ سال هستید؟ معمولاً اول باید ۴ هفته خودتان دنبال کار یا تحصیل بگردید. با این حال همان روز اول خبر بدهید.',
          'با بعضی اجازه‌های اقامت، درخواست bijstand ممکن است بر حق اقامت شما اثر بگذارد. اول از IND یا وکیل بپرسید. کمک‌هزینهٔ اجاره و درمان (toeslagen) این خطر را ندارد.',
          'اقامت شما برای کار با همین کارفرماست؟ تا ۴ هفته به IND خبر بدهید. مهاجر متخصص تا ۳ ماه برای پیدا کردن کار تازه وقت دارد، یا بعد از ۲ سال با این اقامت تا ۶ ماه، ولی نه بیشتر از اعتبار خود اقامت.',
          'درآمدتان عوض می‌شود، پس شاید toeslagen بیشتر شود. درآمد را در Dienst Toeslagen عوض کنید.',
          'نمی‌توانید قبض‌ها را بدهید؟ زود کمک بخواهید. رایگان است.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/work-and-income/unemployment-and-social-assistance/am-i-entitled-to-social-assistance/',
          title: { en: 'Do I have a right to bijstand?', fa: 'حق bijstand دارم؟ (به انگلیسی)' },
        },
        { url: 'https://ind.nl/en/benefits-from-public-funds', title: { en: 'IND: benefits and your permit', fa: 'IND: کمک‌هزینه و اقامت شما (به انگلیسی)' } },
        { url: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant', title: { en: 'IND: unemployed as a highly skilled migrant', fa: 'IND: بیکار شدن مهاجر متخصص (به انگلیسی)' } },
        { url: 'https://ind.nl/en/report-changes-in-situation', title: { en: 'IND: reporting a change', fa: 'IND: خبر دادن تغییر (به انگلیسی)' } },
      ],
      see: [
        { href: '/how#permit-job-lost', title: { en: 'My permit when I lose my job', fa: 'اقامتم وقتی بیکار شوم' } },
        { href: '/how#cannot-pay', title: { en: 'I cannot pay my bills', fa: 'نمی‌توانم قبض‌ها را بدهم' } },
        { href: '/help#geldfit', title: { en: 'Free help with money', fa: 'کمک رایگان برای پول' } },
      ],
    },
  ],
}
