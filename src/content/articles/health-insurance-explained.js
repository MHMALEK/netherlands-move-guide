export default {
  slug: 'health-insurance-explained',
  checked: '2027-01-01',
  title: {
    en: 'Health insurance: which one, and what do you still pay yourself?',
    fa: 'بیمهٔ درمانی: کدام را بگیرم و چه چیزی را باز هم خودم می‌دهم؟',
  },
  summary: {
    en: 'Who needs it, how to choose, why a bill can still come, and what to do if you cannot pay.',
    fa: 'چه کسی لازم دارد، چطور انتخاب کنید، چرا باز هم صورت‌حساب می‌آید و اگر پول نداشتید چه کنید.',
  },
  short: {
    en: [
      'You live or work here? Take out Dutch basic insurance within 4 months of arriving. Only studying, without a job? Then usually not.',
      'The basic package is the same at every insurer, and every insurer must accept you. So compare the price, and which hospitals are fully paid.',
      'You pay the first part of your yearly costs yourself (eigen risico). The GP is never part of it.',
      'Extra insurance is a choice. Most people do not need much of it.',
      'Low income? Ask for healthcare benefit (zorgtoeslag). It does not come by itself.',
    ],
    fa: [
      'اینجا زندگی یا کار می‌کنید؟ تا ۴ ماه بعد از ورود بیمهٔ پایهٔ هلندی بگیرید. فقط درس می‌خوانید و کار ندارید؟ پس معمولاً نه.',
      'بستهٔ پایه در همهٔ بیمه‌ها یکی است و هر بیمه‌ای باید شما را قبول کند. پس قیمت را مقایسه کنید و اینکه پول کدام بیمارستان‌ها را کامل می‌دهد.',
      'بخش اول هزینهٔ درمان هر سال با خودتان است (eigen risico). پزشک خانواده هیچ‌وقت جزو آن نیست.',
      'بیمهٔ تکمیلی اختیاری است. بیشتر مردم به مقدار زیادی از آن نیاز ندارند.',
      'درآمدتان کم است؟ کمک‌هزینهٔ درمان (zorgtoeslag) را درخواست کنید. خودش نمی‌آید.',
    ],
  },
  read: [
    {
      url: 'https://www.government.nl/topics/health-insurance/standard-health-insurance',
      title: { en: 'The basic insurance, by the government', fa: 'بیمهٔ پایه، از دولت هلند (به انگلیسی)' },
    },
    {
      url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zorgverzekering/eigen-risico-zorgverzekering',
      title: { en: 'The eigen risico this year (in Dutch)', fa: 'مبلغ eigen risico امسال (به هلندی)' },
    },
  ],
  also: 'zorgverzekering insurer premium deductible excess eigen risico eigen bijdrage own contribution additional extra insurance aanvullende verzekering switch change insurer zorgtoeslag cak fine skgz complaint naturapolis student orientation year ehic بیمه درمان فرانشیز حق بیمه بیمه تکمیلی عوض کردن بیمه جریمه صورت حساب دانشجو',
  sections: [
    {
      id: 'who',
      title: { en: 'Do I need Dutch insurance?', fa: 'بیمهٔ هلندی لازم دارم؟' },
      points: {
        en: [
          'You come to live or work here: yes, within 4 months. In time, it covers you from the day you arrived, and you pay from that day too.',
          'Only studying, or in an orientation year without work: usually not allowed. You need private insurance or the health card of your EU country.',
          'You take a job next to your study, even a small one: then you must take out Dutch insurance. For a paid internship, ask the SVB.',
          'Your employer is in another country, or you are self-employed: other rules can apply. Ask the SVB.',
          'Waiting for a decision on asylum: you cannot take it out yet. In a reception centre your care is arranged in another way.',
          'Children under 18 are insured for free, but you have to register them. A new baby: within 4 months.',
        ],
        fa: [
          'برای زندگی یا کار آمده‌اید: بله، تا ۴ ماه. اگر به‌موقع بگیرید، از روز ورود بیمه‌اید و پولش را هم از همان روز می‌دهید.',
          'فقط درس می‌خوانید، یا در سال جست‌وجوی کار هستید و کار ندارید: معمولاً اجازه ندارید. بیمهٔ خصوصی یا کارت درمانی کشور اروپایی خودتان را لازم دارید.',
          'کنار درس کار می‌گیرید، حتی کم: باید بیمهٔ هلندی بگیرید. برای کارآموزی با حقوق از SVB بپرسید.',
          'کارفرمایتان در کشور دیگری است، یا خوداشتغال هستید: شاید قانون دیگری داشته باشید. از SVB بپرسید.',
          'منتظر جواب پناهندگی هستید: هنوز نمی‌توانید بگیرید. در کمپ، درمان شما جور دیگری تأمین می‌شود.',
          'بچه‌های زیر ۱۸ سال رایگان بیمه می‌شوند، ولی باید ثبت‌نامشان کنید. نوزاد: تا ۴ ماه.',
        ],
      },
      links: [
        { url: 'https://www.svb.nl/en/the-wlz-scheme/assessment-of-your-wlz-insurance-position/apply-for-an-assessment-of-your-wlz-insurance-position', title: { en: 'Ask the SVB if you must be insured (free)', fa: 'از SVB بپرسید باید بیمه شوید یا نه (رایگان، به انگلیسی)' } },
        { url: 'https://www.studyinnl.org/plan-your-stay/health-insurance', title: { en: 'Insurance for students', fa: 'بیمه برای دانشجوها (به انگلیسی)' } },
      ],
      see: [{ href: '/how#health-insurance', title: { en: 'How to get insured', fa: 'روش گرفتن بیمه' } }],
    },
    {
      id: 'choose',
      title: { en: 'How do I choose?', fa: 'چطور انتخاب کنم؟' },
      points: {
        en: [
          'The care in the basic package is set by law. Your age or illness may not change the price.',
          'With a cheap policy (often natura), you can pay part of the bill at a hospital without a contract. Check that the hospital near you is on the list.',
          'With a combination policy you have more choice for some kinds of care. It costs more per month.',
          'You can choose a higher eigen risico for a lower price per month. Only do this if you could pay that amount tomorrow.',
          'You take it out online or by phone. You need your BSN and a bank account.',
        ],
        fa: [
          'درمان‌های بستهٔ پایه را قانون تعیین می‌کند. سن یا بیماری شما نباید قیمت را عوض کند.',
          'با بیمهٔ ارزان (بیشتر از نوع natura) شاید بخشی از پول بیمارستانی را که با بیمه قرارداد ندارد خودتان بدهید. ببینید بیمارستان نزدیک شما در فهرست هست یا نه.',
          'با بیمهٔ ترکیبی (combinatie) برای بعضی درمان‌ها انتخاب بیشتری دارید. ماهانه گران‌تر است.',
          'می‌توانید eigen risico را بالاتر بگیرید تا ماهانه کمتر بدهید. فقط وقتی این کار را بکنید که همین فردا بتوانید آن مبلغ را بدهید.',
          'آنلاین یا با تلفن می‌گیرید. BSN و حساب بانکی لازم دارید.',
        ],
      },
      links: [{ url: 'https://www.skgz.nl/checklist', title: { en: 'Checklist for choosing, by SKGZ (in Dutch)', fa: 'چک‌لیست انتخاب بیمه، از SKGZ (به هلندی)' } }],
    },
    {
      id: 'own-share',
      title: { en: 'I am insured. Why do I still get a bill?', fa: 'بیمه دارم. چرا باز هم صورت‌حساب می‌آید؟' },
      points: {
        en: [
          'Eigen risico: from 18 years you pay the first part of your care each year. After that the insurer pays. In January it starts again.',
          'It counts for: the hospital, the emergency department, an ambulance, blood tests, most medicines and a psychologist.',
          'It does not count for: the GP, the out-of-hours GP, the midwife, maternity care at home and district nursing.',
          'Eigen bijdrage is something else: a fixed part you pay for some care, such as hearing aids or maternity care at home. It comes on top.',
          'Some care is not in the basic package at all, such as most dental care for adults. Then you pay everything yourself.',
          'A bill that is too high at once? Ask your insurer to pay in parts.',
        ],
        fa: [
          'Eigen risico: از ۱۸ سالگی هر سال بخش اول هزینهٔ درمان را خودتان می‌دهید. بعد از آن بیمه می‌دهد. ژانویه از نو شروع می‌شود.',
          'شامل این‌هاست: بیمارستان، اورژانس، آمبولانس، آزمایش خون، بیشتر داروها و روان‌شناس.',
          'شامل این‌ها نیست: پزشک خانواده، پزشک شب و آخر هفته، ماما، پرستار زایمان در خانه و پرستار محله.',
          'Eigen bijdrage چیز دیگری است: سهم ثابتی که برای بعضی درمان‌ها می‌دهید، مثل سمعک یا پرستار زایمان در خانه. این جدا از eigen risico است.',
          'بعضی درمان‌ها اصلاً در بستهٔ پایه نیست، مثل بیشتر کارهای دندان برای بزرگسالان. آن وقت همه‌اش با خودتان است.',
          'مبلغ یک‌جا زیاد است؟ از بیمه بخواهید قسطی بدهید.',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zorgverzekering/eigen-risico-zorgverzekering', title: { en: 'What counts, and how much this year (in Dutch)', fa: 'چه چیزی حساب می‌شود و امسال چقدر است (به هلندی)' } },
        { url: 'https://www.rijksoverheid.nl/onderwerpen/zorgverzekering/vraag-en-antwoord/wanneer-eigen-bijdrage-zorgverzekering', title: { en: 'Care with an eigen bijdrage (in Dutch)', fa: 'درمان‌هایی که eigen bijdrage دارند (به هلندی)' } },
      ],
    },
    {
      id: 'extra',
      title: { en: 'Do I need extra insurance?', fa: 'بیمهٔ تکمیلی لازم دارم؟' },
      points: {
        en: [
          'You may also skip it. It is for things like the dentist, physiotherapy or glasses.',
          'First add up what you expect to need this year. Compare that with the price per year and the most the insurer pays.',
          'Look for a waiting time. Sometimes you get nothing in the first months for a big treatment.',
          'Here an insurer may ask about your health and refuse you. For the basic insurance it may not.',
          'You can have the basic and the extra insurance at two different insurers.',
        ],
        fa: [
          'می‌توانید اصلاً نگیرید. برای چیزهایی مثل دندان‌پزشک، فیزیوتراپی یا عینک است.',
          'اول حساب کنید امسال چه چیزی لازم دارید. بعد آن را با قیمت سالانه و بیشترین مبلغی که بیمه می‌دهد مقایسه کنید.',
          'ببینید دورهٔ انتظار دارد یا نه. گاهی در ماه‌های اول برای درمان‌های بزرگ چیزی نمی‌دهند.',
          'اینجا بیمه می‌تواند از سلامتی شما بپرسد و شما را قبول نکند. در بیمهٔ پایه اجازهٔ این کار را ندارد.',
          'می‌توانید بیمهٔ پایه و تکمیلی را از دو شرکت مختلف بگیرید.',
        ],
      },
      see: [{ href: '/articles/dentist-medicines-glasses', title: { en: 'Dentist, medicines and glasses: who pays?', fa: 'دندان، دارو و عینک: چه کسی پول می‌دهد؟' } }],
    },
    {
      id: 'switch',
      title: { en: 'Can I change my insurer?', fa: 'می‌توانم بیمه را عوض کنم؟' },
      points: {
        en: [
          'Yes, once a year. In November you get the new price and rules. Read them, also if you want to stay.',
          'Take out the new policy by 31 December. The new insurer then ends the old one for you.',
          'Or end it yourself by 31 December, and take a new one before 1 February. It then starts from 1 January.',
          'Already in treatment? Ask the new insurer first if it pays for your hospital or therapist.',
          'Behind with your payments? Then you usually cannot change yet.',
        ],
        fa: [
          'بله، سالی یک بار. در نوامبر قیمت و شرایط تازه می‌آید. بخوانید، حتی اگر می‌خواهید بمانید.',
          'تا ۳۱ دسامبر بیمهٔ تازه را بگیرید. شرکت تازه خودش بیمهٔ قبلی را لغو می‌کند.',
          'یا خودتان تا ۳۱ دسامبر لغو کنید و قبل از ۱ فوریه بیمهٔ تازه بگیرید. آن وقت از ۱ ژانویه حساب می‌شود.',
          'وسط درمان هستید؟ اول از بیمهٔ تازه بپرسید پول بیمارستان یا درمانگر شما را می‌دهد یا نه.',
          'پرداخت عقب‌افتاده دارید؟ پس معمولاً هنوز نمی‌توانید عوض کنید.',
        ],
      },
      links: [{ url: 'https://www.government.nl/documents/question-and-answer/health-insurance/when-and-how-can-i-change-my-health-insurance', title: { en: 'Changing your health insurance', fa: 'عوض کردن بیمهٔ درمانی (به انگلیسی)' } }],
    },
    {
      id: 'cannot-pay',
      title: { en: 'I have little money, or I am behind', fa: 'پولم کم است یا پرداختم عقب افتاده' },
      points: {
        en: [
          'With a low income you can get zorgtoeslag every month. You need to be 18, have Dutch insurance and not have much savings.',
          'Your income goes up in the year? Change it at once, or you pay money back later.',
          'Cannot pay this month? Call your insurer now and ask to pay in parts. Do not wait for the letters.',
          'After 6 months without paying, the CAK takes over. You then pay more per month, until your debt is arranged.',
          'You stay insured for basic care, also with a debt. So do not stay away from the doctor.',
          'Your municipality may have a cheaper insurance for low incomes (gemeentepolis). Ask for it.',
        ],
        fa: [
          'با درآمد کم می‌توانید هر ماه zorgtoeslag بگیرید. باید ۱۸ سال داشته باشید، بیمهٔ هلندی داشته باشید و پس‌انداز زیادی نداشته باشید.',
          'درآمدتان وسط سال بیشتر شد؟ فوری تغییرش دهید، وگرنه بعداً باید پول پس بدهید.',
          'این ماه نمی‌توانید بدهید؟ همین حالا به بیمه زنگ بزنید و بخواهید قسطی بدهید. منتظر نامه‌ها نمانید.',
          'بعد از ۶ ماه پرداخت نکردن، کار به CAK می‌رسد. آن وقت تا وقتی بدهی مرتب شود، ماهانه بیشتر می‌دهید.',
          'با بدهی هم برای درمان پایه بیمه می‌مانید. پس به خاطر آن از رفتن پیش پزشک نترسید.',
          'شاید شهرداری شما برای درآمد کم بیمهٔ ارزان‌تری داشته باشد (gemeentepolis). بپرسید.',
        ],
      },
      links: [
        { url: 'https://www.juridischloket.nl/schulden-en-incasso/incasso-en-betalingsachterstand/zorgpremie-achterstand/', title: { en: 'Behind with your insurance (in Dutch)', fa: 'عقب‌افتادن پول بیمه (به هلندی)' } },
      ],
      see: [
        { href: '/articles/which-allowances#health', title: { en: 'Zorgtoeslag: up to which income?', fa: 'zorgtoeslag: تا چه درآمدی؟' } },
        { href: '/how#cannot-pay', title: { en: 'I cannot pay my bills', fa: 'نمی‌توانم قبض‌هایم را بدهم' } },
      ],
    },
    {
      id: 'problem',
      title: { en: 'A letter from the CAK, or a fight with the insurer', fa: 'نامه از CAK یا اختلاف با بیمه' },
      points: {
        en: [
          'The CAK writes that you are not insured? You have 3 months to take out insurance, or you get a fine.',
          'You think you do not need it, for example as a student? Ask the SVB for a Wlz assessment right away, and send the answer to the CAK.',
          'The insurer does not pay? Ask why in writing, and complain to the insurer first.',
          'No solution? SKGZ gives free, independent advice: \u20660800-6464644\u2069.',
        ],
        fa: [
          'CAK نوشته بیمه ندارید؟ ۳ ماه وقت دارید بیمه بگیرید، وگرنه جریمه می‌شوید.',
          'فکر می‌کنید لازم ندارید، مثلاً چون دانشجو هستید؟ فوری از SVB بخواهید وضعیتتان را بررسی کند (Wlz assessment) و جوابش را برای CAK بفرستید.',
          'بیمه پول را نمی‌دهد؟ کتبی دلیلش را بپرسید و اول به خود بیمه شکایت کنید.',
          'حل نشد؟ SKGZ رایگان و بی‌طرف راهنمایی می‌کند: \u20660800-6464644\u2069.',
        ],
      },
      links: [
        { url: 'https://www.skgz.nl/english', title: { en: 'SKGZ: free help with your insurer', fa: 'SKGZ: کمک رایگان در اختلاف با بیمه (به انگلیسی)' } },
        { url: 'https://www.svb.nl/en/the-wlz-scheme/a-letter-from-the-cak/if-you-have-received-a-letter-from-the-cak', title: { en: 'SVB: a letter from the CAK', fa: 'SVB: نامه از CAK (به انگلیسی)' } },
      ],
    },
  ],
}
