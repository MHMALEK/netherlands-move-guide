import { refugeeHelp } from '../refugeeHelp.js'

const CBR = 'https://www.cbr.nl/nl'

/** The full way to a Dutch car licence. Each page was read on the day in `checked`. */
export default {
  slug: 'get-dutch-driving-licence',
  checked: '2027-01-01',
  title: { en: 'Getting a Dutch driving licence, from theory to driving test', fa: 'گرفتن گواهینامهٔ هلندی، از آیین‌نامه تا امتحان رانندگی' },
  summary: {
    en: 'A timeline, the theory test, languages, choosing a driving school, the driving test, what you pay for, and what to do when something goes wrong.',
    fa: 'تایم‌لاین، آیین‌نامه، زبان امتحان‌ها، انتخاب آموزشگاه، امتحان رانندگی، هزینه‌ها، و اینکه اگر مشکلی پیش آمد چه کنید.',
  },
  short: {
    en: [
      'Order: theory test, health declaration, lessons, driving test, then the licence at your gemeente. Lessons can start before the theory test.',
      'The theory test is in Dutch or English, or with an approved interpreter. The driving test is in Dutch, and you can bring an interpreter.',
      'Count on 3 to 6 months. Experienced drivers need fewer lessons than beginners, but almost always some.',
      'Your theory result is valid for 1.5 years. You have to pass the driving test within that time.',
      'Compare schools in the Rijschoolzoeker of CBR, and do not pay a large package in advance.',
    ],
    fa: [
      'ترتیب کار: آیین‌نامه، فرم سلامت، کلاس رانندگی، امتحان رانندگی، و بعد گرفتن گواهینامه از شهرداری. کلاس را قبل از آیین‌نامه هم می‌شود شروع کرد.',
      'آیین‌نامه به هلندی یا انگلیسی است، یا با مترجم تأییدشده. امتحان رانندگی به هلندی است و می‌توانید مترجم بیاورید.',
      'روی ۳ تا ۶ ماه حساب کنید. رانندهٔ باتجربه کمتر از تازه‌کار کلاس لازم دارد، ولی تقریباً همیشه چند جلسه لازم است.',
      'قبولی آیین‌نامه ۱٫۵ سال اعتبار دارد. باید در همین مدت در امتحان رانندگی قبول شوید.',
      'آموزشگاه‌ها را در Rijschoolzoeker سایت CBR مقایسه کنید و پول یک بستهٔ بزرگ را یک‌جا پیش‌پرداخت نکنید.',
    ],
  },
  read: [
    refugeeHelp(100430, 'How to get your licence in the Netherlands', 'چطور در هلند گواهینامه بگیرید'),
    { url: 'https://dutchreview.com/expat/dutch-driving-licence-drivers-license-in-the-netherlands/', title: { en: 'DutchReview: getting a licence as an international', fa: 'DutchReview: گواهینامه برای خارجی‌ها (به انگلیسی)' } },
  ],
  also: 'driving licence license rijbewijs halen cbr theory exam practical exam driving test driving school lessons rijschool rijles interpreter english persian farsi waiting time tussentijdse toets automatic cost fail retake گواهینامه گواهی‌نامه آیین نامه امتحان رانندگی شهری آموزشگاه رانندگی کلاس رانندگی مربی مترجم فارسی انگلیسی زمان انتظار هزینه رد شدن امتحان مجدد اتومات دنده',
  sections: [
    {
      id: 'timeline',
      title: { en: 'Timeline: what to do, and when', fa: 'تایم‌لاین: چه کاری، چه زمانی' },
      steps: {
        en: [
          'Month 1: register at the gemeente, get DigiD, and start learning the theory. Book the theory test on Mijn CBR at once, so you have a date to work towards.',
          'Month 1 or 2: take a trial lesson at two or three schools. Ask each one how many lessons you need.',
          'Month 2: take the theory test, and fill in the health declaration. CBR answers within 4 weeks, or later if a doctor has to look at it.',
          'Month 2 to 4: take lessons. Authorise the school on Mijn CBR, so it can book the driving test. Ask early about dates, because you may have to wait weeks.',
          'When you have done about two thirds of your lessons: take the interim test (tussentijdse toets), if you want to practise the real thing.',
          'Month 4 to 6: take the driving test. The day after you pass, apply for the licence at your gemeente.',
          'Collect the licence. Only then may you drive alone, if your foreign licence no longer works here.',
        ],
        fa: [
          'ماه ۱: در شهرداری ثبت‌نام کنید، DigiD بگیرید و خواندن آیین‌نامه را شروع کنید. همان موقع در Mijn CBR وقت امتحان بگیرید تا یک تاریخ مشخص داشته باشید.',
          'ماه ۱ یا ۲: در دو یا سه آموزشگاه جلسهٔ آزمایشی بگیرید. از هر کدام بپرسید چند جلسه لازم دارید.',
          'ماه ۲: امتحان آیین‌نامه بدهید و فرم سلامت را پر کنید. CBR تا ۴ هفته جواب می‌دهد، یا دیرتر اگر نظر پزشک لازم باشد.',
          'ماه ۲ تا ۴: کلاس بروید. در Mijn CBR به آموزشگاه اجازه بدهید تا بتواند وقت امتحان رانندگی بگیرد. زود دربارهٔ تاریخ‌ها بپرسید، چون شاید چند هفته منتظر بمانید.',
          'وقتی حدود دوسوم کلاس‌ها را رفته‌اید: اگر می‌خواهید فضای امتحان واقعی را تجربه کنید، آزمون میانی (tussentijdse toets) بدهید.',
          'ماه ۴ تا ۶: امتحان رانندگی بدهید. از روز بعد از قبولی، گواهینامه را از شهرداری درخواست کنید.',
          'گواهینامه را تحویل بگیرید. اگر گواهینامهٔ خارجی‌تان دیگر اینجا اعتبار ندارد، فقط بعد از آن می‌توانید تنها رانندگی کنید.',
        ],
      },
      text: {
        en: ['The months are an estimate. DutchReview says 3 to 6 months for most internationals, and it depends on how often you take lessons and on the waiting time in your town.'],
        fa: ['این ماه‌ها تخمینی است. DutchReview برای بیشتر خارجی‌ها ۳ تا ۶ ماه می‌گوید، و به تعداد کلاس‌ها و زمان انتظار در شهر شما بستگی دارد.'],
      },
      links: [
        { url: `${CBR}/rijbewijs-halen/auto/je-autorijbewijs-halen/stappenplan`, title: { en: 'CBR: all steps (in Dutch)', fa: 'CBR: همهٔ مراحل (به هلندی)' } },
        { url: `${CBR}/service/nl/wanneer-theorie-en-praktijkexamen-auto`, title: { en: 'CBR: waiting times now, per town (in Dutch)', fa: 'CBR: زمان انتظار فعلی در هر شهر (به هلندی)' } },
        { url: 'https://dutchreview.com/expat/how-long-to-get-a-dutch-driving-licence/', title: { en: 'DutchReview: how long it takes', fa: 'DutchReview: چقدر طول می‌کشد (به انگلیسی)' } },
      ],
    },
    {
      id: 'who-can-start',
      title: { en: 'What you need before you start', fa: 'قبل از شروع چه لازم دارید؟' },
      points: {
        en: [
          'Age: 16 for the theory test, 16.5 for lessons, 17 for the driving test. Until you are 18 you drive only with a registered coach.',
          'DigiD, to book the theory test, fill in the health declaration and authorise your school.',
          'A valid passport, ID card or residence permit, with the same name and date of birth as at the gemeente. If they differ, CBR does not let you take the test.',
          'For the licence itself: a residence permit, if you have no EU or EFTA nationality, and at least 185 days of living in the Netherlands.',
        ],
        fa: [
          'سن: ۱۶ سال برای آیین‌نامه، ۱۶ سال و نیم برای کلاس، ۱۷ سال برای امتحان رانندگی. تا ۱۸ سالگی فقط با همراه ثبت‌شده رانندگی می‌کنید.',
          'DigiD، برای گرفتن وقت آیین‌نامه، پر کردن فرم سلامت و اجازه دادن به آموزشگاه.',
          'پاسپورت، کارت شناسایی یا کارت اقامت معتبر، با همان نام و تاریخ تولدی که شهرداری دارد. اگر فرق داشته باشد، CBR اجازهٔ امتحان نمی‌دهد.',
          'برای خود گواهینامه: کارت اقامت، اگر تابعیت اتحادیهٔ اروپا یا EFTA ندارید، و دست‌کم ۱۸۵ روز زندگی در هلند.',
        ],
      },
      links: [{ url: 'https://www.rdw.nl/het-rijbewijs/rijbewijs-halen/hoe-werkt-het-halen-van-een-rijbewijs', title: { en: 'RDW: conditions for a licence (in Dutch)', fa: 'RDW: شرایط گرفتن گواهینامه (به هلندی)' } }],
      see: [{ href: '/articles/exchange-driving-licence', title: { en: 'Can I exchange my foreign licence instead?', fa: 'می‌توانم گواهینامهٔ خارجی‌ام را عوض کنم؟' } }],
    },
    {
      id: 'theory',
      title: { en: 'The theory test', fa: 'امتحان آیین‌نامه' },
      points: {
        en: [
          '50 questions in 30 minutes. You pass with 44 or more right. You also get 2 trial questions that do not count.',
          'In English it costs a little extra. Choose the English car theory test when you book.',
          'In Persian or another language: book the test with interpreter at CBR, then book the interpreter yourself at one of the agencies on the CBR list, at least 2 weeks before. You cannot bring your own. You get 45 minutes.',
          'Need more time to read? There is also a test with extra time, in Dutch and in English.',
          'Learn from a recent book or app, because rules change. Do practice tests until you pass them easily. Some Dutch words are not translated in the English test, so learn that list on the CBR site.',
          'Book on Mijn CBR itself. Other sites that look like CBR charge extra.',
          'You get the result right away. If you fail, you can book again.',
        ],
        fa: [
          '۵۰ سؤال در ۳۰ دقیقه. با ۴۴ جواب درست یا بیشتر قبول می‌شوید. ۲ سؤال آزمایشی هم هست که حساب نمی‌شود.',
          'به انگلیسی کمی گران‌تر است. موقع گرفتن وقت، آیین‌نامهٔ ماشین به انگلیسی را انتخاب کنید.',
          'به فارسی یا زبان دیگر: در CBR امتحان با مترجم را رزرو کنید و بعد خودتان دست‌کم ۲ هفته قبل، از یکی از دفترهای فهرست CBR مترجم بگیرید. مترجم خودتان را نمی‌توانید بیاورید. ۴۵ دقیقه وقت دارید.',
          'برای خواندن وقت بیشتری لازم دارید؟ امتحان با وقت اضافه هم هست، به هلندی و انگلیسی.',
          'از کتاب یا اپ جدید بخوانید، چون قوانین عوض می‌شود. آن‌قدر آزمون تمرینی بزنید که راحت قبول شوید. بعضی کلمه‌های هلندی در امتحان انگلیسی ترجمه نمی‌شود، پس فهرستشان را از سایت CBR یاد بگیرید.',
          'فقط در خود Mijn CBR وقت بگیرید. سایت‌های دیگری که شبیه CBR هستند پول بیشتری می‌گیرند.',
          'نتیجه را همان موقع می‌گیرید. اگر رد شدید، می‌توانید دوباره وقت بگیرید.',
        ],
      },
      links: [
        { url: `${CBR}/rijbewijs-halen/auto/theorie-examen-auto/hoe-gaat-het-theorie-examen-auto`, title: { en: 'CBR: how the theory test goes (in Dutch)', fa: 'CBR: آیین‌نامه چطور برگزار می‌شود (به هلندی)' } },
        { url: `${CBR}/veelgestelde-vragen/kan-ik-het-theorie-examen-in-een-andere-taal-doen`, title: { en: 'CBR: theory test in another language', fa: 'CBR: آیین‌نامه به زبان دیگر (به انگلیسی و هلندی)' } },
        { url: `${CBR}/service/nl/reservering-examens-en-rijtesten/tolken-voor-theorie-examens-en-praktijkexamens`, title: { en: 'CBR: approved interpreter agencies', fa: 'CBR: دفترهای مترجم تأییدشده (به انگلیسی و هلندی)' } },
      ],
    },
    {
      id: 'health',
      title: { en: 'The health declaration', fa: 'فرم سلامت' },
      text: {
        en: [
          'This is a list of questions on Mijn CBR (Gezondheidsverklaring). Without approval your school cannot book the driving test, so do it early. Most healthy people hear quickly that they are fit to drive.',
          'Answer honestly, also about medicines and illness. CBR may then ask for a doctor, whom you pay yourself. The approval is valid for 1 year, so do not do it long before you need it.',
        ],
        fa: [
          'این یک فهرست سؤال در Mijn CBR است (Gezondheidsverklaring). بدون تأیید آن، آموزشگاه نمی‌تواند وقت امتحان رانندگی بگیرد، پس زود انجامش دهید. بیشتر افراد سالم زود جواب می‌گیرند.',
          'صادقانه جواب دهید، دربارهٔ دارو و بیماری هم. شاید CBR نظر پزشک بخواهد که هزینه‌اش با خودتان است. تأییدیه ۱ سال اعتبار دارد، پس خیلی زودتر از نیاز هم نگیرید.',
        ],
      },
      links: [{ url: `${CBR}/rijbewijs-halen/auto/gezondheidsverklaring-autorijbewijs/gezondheidsverklaring-invullen-voor-autorijbewijs`, title: { en: 'CBR: how the declaration works (in Dutch)', fa: 'CBR: فرم سلامت چطور کار می‌کند (به هلندی)' } }],
    },
    {
      id: 'school',
      title: { en: 'Choosing a driving school', fa: 'انتخاب آموزشگاه رانندگی' },
      points: {
        en: [
          'Look up the school in the Rijschoolzoeker of CBR. It shows how many people pass the first time. About half pass on average. A school with very few tests, or with many learners who do not speak Dutch, can have a percentage that says little.',
          'Ask for an instructor who speaks your language. That instructor can also be your interpreter at the driving test. Search for "rijschool Engels" or "rijschool Perzisch" with the name of your town.',
          'Take a trial lesson and say that you already drive. Ask for an honest number of lessons, in writing.',
          'Ask how long one lesson is, whether the test and a retake are in the price, how soon they can plan lessons, and whether you get money back when you stop.',
          'Pay per lesson or in small parts. Schools have gone bankrupt with the money of their learners. A package that sounds too good usually is.',
          'Check the instructor’s pass (WRM-pas), and whether the school is a member of BOVAG, FAM or VRB. With a BOVAG school you can take a complaint to the disputes committee.',
        ],
        fa: [
          'آموزشگاه را در Rijschoolzoeker سایت CBR پیدا کنید. آنجا می‌بینید چند درصد بار اول قبول می‌شوند. میانگین حدود نصف است. درصد آموزشگاهی که امتحان کمی داشته یا شاگردهای زیادی دارد که هلندی بلد نیستند، شاید چیز زیادی نگوید.',
          'مربی‌ای بخواهید که زبان شما را بلد باشد. همان مربی می‌تواند در امتحان رانندگی مترجم شما هم باشد. «rijschool Engels» یا «rijschool Perzisch» را با نام شهرتان جست‌وجو کنید.',
          'یک جلسهٔ آزمایشی بگیرید و بگویید که رانندگی بلدید. بخواهید تعداد واقعی جلسه‌ها را کتبی بگویند.',
          'بپرسید هر جلسه چند دقیقه است، امتحان و امتحان مجدد در قیمت هست یا نه، چقدر زود می‌توانند کلاس بگذارند، و اگر انصراف دهید پولتان را پس می‌دهند یا نه.',
          'جلسه‌ای یا در چند بخش کوچک بپردازید. آموزشگاه‌هایی بوده‌اند که با پول شاگردها ورشکست شده‌اند. بسته‌ای که زیادی خوب به نظر می‌رسد، معمولاً خوب نیست.',
          'کارت مربی (WRM-pas) را ببینید و بپرسید آموزشگاه عضو BOVAG، FAM یا VRB هست یا نه. از آموزشگاه عضو BOVAG می‌توانید به کمیسیون حل اختلاف شکایت کنید.',
        ],
      },
      text: {
        en: [
          'Beginners take about 41 hours of lessons on average. DutchReview expects 10 to 20 hours for people who have driven for years. You may not practise with a friend or partner: without a valid licence you only drive with an instructor.',
          'Manual or automatic? If you take the test in an automatic, you may only drive automatics afterwards (code 78 on your licence).',
        ],
        fa: [
          'تازه‌کارها به‌طور میانگین حدود ۴۱ ساعت کلاس می‌روند. DutchReview برای کسی که سال‌ها رانندگی کرده ۱۰ تا ۲۰ ساعت می‌گوید. با دوست یا همسر نمی‌توانید تمرین کنید: بدون گواهینامهٔ معتبر فقط با مربی رانندگی می‌کنید.',
          'دنده‌ای یا اتومات؟ اگر با ماشین اتومات امتحان بدهید، بعد از آن فقط ماشین اتومات می‌توانید برانید (کد 78 روی گواهینامه).',
        ],
      },
      links: [
        { url: `${CBR}/rijschoolzoeker`, title: { en: 'CBR: find and compare driving schools (in Dutch)', fa: 'CBR: پیدا کردن و مقایسهٔ آموزشگاه‌ها (به هلندی)' } },
        { url: 'https://www.cbr.nl/rijbewijstips/autorijles-pakket-of-losse-rijlessen/', title: { en: 'CBR: package or single lessons? (in Dutch)', fa: 'CBR: بسته یا جلسه‌ای؟ (به هلندی)' } },
        { url: 'https://www.cbr.nl/rijbewijstips/klacht-over-rijschool', title: { en: 'CBR: changing schools and complaints (in Dutch)', fa: 'CBR: عوض کردن آموزشگاه و شکایت (به هلندی)' } },
        { url: `${CBR}/veelgestelde-vragen/wat-betekent-code-78`, title: { en: 'CBR: licence for automatics only (in Dutch)', fa: 'CBR: گواهینامهٔ فقط اتومات (به هلندی)' } },
      ],
    },
    {
      id: 'driving-test',
      title: { en: 'The driving test', fa: 'امتحان رانندگی' },
      text: {
        en: [
          'It takes 55 minutes, with about 35 minutes of driving. Your school books it and you use the school’s car. It does not have to be in your own town, so ask where there is a place sooner.',
          'The test is in Dutch. For another language your school must say so when booking. The interpreter is either your own instructor or a sworn interpreter with a pass. Family or friends are not allowed. Set the navigation to your language before you start.',
        ],
        fa: [
          '۵۵ دقیقه طول می‌کشد و حدود ۳۵ دقیقهٔ آن رانندگی است. آموزشگاه وقت می‌گیرد و با ماشین آموزشگاه امتحان می‌دهید. لازم نیست در شهر خودتان باشد، پس بپرسید کجا زودتر جا دارد.',
          'امتحان به هلندی است. برای زبان دیگر، آموزشگاه باید موقع رزرو بگوید. مترجم یا مربی خودتان است یا مترجم رسمی که کارت دارد. خانواده و دوستان اجازه ندارند. قبل از شروع، زبان مسیریاب را روی زبان خودتان بگذارید.',
        ],
      },
      points: {
        en: [
          'Bring your valid ID and the self-evaluation form (Zelfreflectie), filled in. There is an English version.',
          'First you read a number plate from about 25 metres and answer a few questions about the car.',
          'Then you drive, partly with navigation: crossings, roundabouts, joining and leaving the motorway, overtaking, and manoeuvres such as parking or turning round.',
          'Small mistakes are allowed. The examiner looks at the whole picture: safe, independent, and with an eye for others.',
          'Often wrong, says CBR: too fast towards a crossing, looking too late, and passing too close to cyclists and parked cars.',
        ],
        fa: [
          'کارت شناسایی معتبر و فرم خودارزیابی (Zelfreflectie) پرشده را بیاورید. نسخهٔ انگلیسی هم دارد.',
          'اول پلاک ماشینی را از حدود ۲۵ متری می‌خوانید و به چند سؤال دربارهٔ ماشین جواب می‌دهید.',
          'بعد رانندگی می‌کنید، بخشی با مسیریاب: تقاطع، میدان، ورود به اتوبان و خروج از آن، سبقت، و حرکت‌هایی مثل پارک یا دور زدن.',
          'اشتباه کوچک اشکالی ندارد. ممتحن کل رانندگی را می‌بیند: امن، مستقل و با توجه به دیگران.',
          'اشتباه‌های رایج به گفتهٔ CBR: سرعت زیاد نزدیک تقاطع، دیر نگاه کردن، و رد شدن از فاصلهٔ خیلی کم کنار دوچرخه و ماشین پارک‌شده.',
        ],
      },
      links: [
        { url: `${CBR}/rijbewijs-halen/auto/praktijkexamen-auto/hoe-gaat-het-praktijkexamen-auto`, title: { en: 'CBR: how the driving test goes, with film (in Dutch)', fa: 'CBR: امتحان رانندگی چطور است، با فیلم (به هلندی)' } },
        { url: `${CBR}/veelgestelde-vragen/mag-ik-een-tolk-meenemen-naar-mijn-praktijkexamen`, title: { en: 'CBR: interpreter at the driving test', fa: 'CBR: مترجم در امتحان رانندگی (به انگلیسی و هلندی)' } },
        { url: `${CBR}/rijbewijs-halen/auto/praktijkexamen-auto/tussentijdse-toets-doen`, title: { en: 'CBR: the interim test (in Dutch)', fa: 'CBR: آزمون میانی (به هلندی)' } },
      ],
    },
    {
      id: 'costs',
      title: { en: 'What you pay for', fa: 'برای چه چیزهایی پول می‌دهید؟' },
      points: {
        en: [
          'Lessons: by far the largest part. Compare the price per hour, not per lesson.',
          'Theory test, with extra for English, extra time or an interpreter. The interpreter is paid separately.',
          'Health declaration, and a doctor if CBR asks for one.',
          'Driving test: the CBR price plus what the school charges for the car and instructor. The interim test costs about the same.',
          'The licence itself, at the gemeente. Each gemeente sets its own price.',
        ],
        fa: [
          'کلاس‌ها: بزرگ‌ترین بخش هزینه. قیمت هر ساعت را مقایسه کنید، نه هر جلسه.',
          'آیین‌نامه، با هزینهٔ اضافه برای انگلیسی، وقت بیشتر یا مترجم. پول مترجم جداست.',
          'فرم سلامت، و پزشک اگر CBR بخواهد.',
          'امتحان رانندگی: قیمت CBR به‌اضافهٔ پولی که آموزشگاه برای ماشین و مربی می‌گیرد. آزمون میانی تقریباً همان‌قدر است.',
          'خود گواهینامه، در شهرداری. هر شهرداری قیمت خودش را دارد.',
        ],
      },
      text: {
        en: ['CBR has new prices every 1 January. Check the list, so you can see what your school adds.'],
        fa: ['قیمت‌های CBR هر سال از ۱ ژانویه عوض می‌شود. فهرست را ببینید تا بفهمید آموزشگاه چقدر رویش می‌گذارد.'],
      },
      links: [{ url: `${CBR}/service/nl/artikel/tarieven-2027`, title: { en: 'CBR: all prices for 2027 (in Dutch)', fa: 'CBR: همهٔ قیمت‌های ۲۰۲۷ (به هلندی)' } }],
    },
    {
      id: 'problems',
      title: { en: 'When something goes wrong', fa: 'اگر مشکلی پیش آمد' },
      points: {
        en: [
          'You failed the driving test: you can try again after 2 weeks. Practise the points on the result form first. If the examiner stopped the test for danger, you wait at least 15 weeks.',
          'You are very nervous: ask for the test for people with fear of failure (faalangstexamen). You get more time and may take a break.',
          'No test dates: ask about other towns and about places that become free.',
          'Your theory result is about to expire: you can take a new theory test from 3 months before the end date.',
          'You are not happy with the school: withdraw the authorisation on Mijn CBR and give it to a new school. A test that is already booked has to be cancelled at least 2 weeks before.',
          'The school does not pay back or does not answer: write to them first, and then ask ConsuWijzer for help.',
        ],
        fa: [
          'در امتحان رانندگی رد شدید: بعد از ۲ هفته می‌توانید دوباره امتحان دهید. اول روی نکته‌های برگهٔ نتیجه کار کنید. اگر ممتحن امتحان را به خاطر خطر قطع کرده باشد، دست‌کم ۱۵ هفته صبر می‌کنید.',
          'خیلی استرس دارید: امتحان مخصوص اضطراب (faalangstexamen) بخواهید. وقت بیشتری دارید و می‌توانید استراحت کنید.',
          'وقت امتحان نیست: دربارهٔ شهرهای دیگر و جاهایی که خالی می‌شود بپرسید.',
          'اعتبار آیین‌نامه رو به پایان است: از ۳ ماه قبل از تاریخ پایان می‌توانید دوباره آیین‌نامه بدهید.',
          'از آموزشگاه راضی نیستید: اجازهٔ آن را در Mijn CBR پس بگیرید و به آموزشگاه جدید بدهید. امتحانی که رزرو شده باید دست‌کم ۲ هفته قبل لغو شود.',
          'آموزشگاه پول را پس نمی‌دهد یا جواب نمی‌دهد: اول کتبی بنویسید و بعد از ConsuWijzer کمک بخواهید.',
        ],
      },
      links: [
        { url: `${CBR}/veelgestelde-vragen/wanneer-mag-ik-herexamen-doen`, title: { en: 'CBR: taking the test again (in Dutch)', fa: 'CBR: امتحان مجدد (به هلندی)' } },
        { url: `${CBR}/rijbewijs-halen/auto/praktijkexamen-auto/extreem-zenuwachtig-of-faalangst-voor-je-rijexamen`, title: { en: 'CBR: test for nervous people (in Dutch)', fa: 'CBR: امتحان برای کسانی که استرس دارند (به هلندی)' } },
      ],
    },
    {
      id: 'after',
      title: { en: 'After you pass', fa: 'بعد از قبولی' },
      points: {
        en: [
          'From the day after the test, apply at your gemeente with your ID and a colour passport photo. Do not wait long.',
          'Is it your first licence? Then you are a beginner for 5 years: almost no alcohol (0.2 per mille, others 0.5), and penalty points for serious offences. At 2 points CBR tests you again. Did you have a licence abroad? Ask CBR if this also applies to you.',
          'The licence is valid for 10 years, or shorter for older people or for medical reasons.',
        ],
        fa: [
          'از روز بعد از امتحان، با کارت شناسایی و عکس رنگی پاسپورتی به شهرداری بروید. خیلی صبر نکنید.',
          'اولین گواهینامهٔ شماست؟ پس ۵ سال رانندهٔ تازه‌کار هستید: تقریباً بدون الکل (۰٫۲ در هزار، برای بقیه ۰٫۵)، و نمرهٔ منفی برای تخلف‌های جدی. با ۲ نمرهٔ منفی، CBR دوباره شما را امتحان می‌کند. قبلاً در کشور دیگری گواهینامه داشته‌اید؟ از CBR بپرسید این قانون شامل شما هم می‌شود یا نه.',
          'گواهینامه ۱۰ سال اعتبار دارد، یا کمتر برای افراد مسن‌تر یا به دلیل پزشکی.',
        ],
      },
      links: [
        { url: `${CBR}/rijbewijs-halen/auto/rijbewijs-aanvragen`, title: { en: 'CBR: applying for the licence (in Dutch)', fa: 'CBR: درخواست گواهینامه (به هلندی)' } },
        { url: `${CBR}/rijbewijs-halen/auto/rijbewijs-aanvragen/beginnersrijbewijs`, title: { en: 'CBR: rules for beginners (in Dutch)', fa: 'CBR: قوانین رانندهٔ تازه‌کار (به هلندی)' } },
      ],
      see: [{ href: '/articles/driving', title: { en: 'Traffic rules, buying a car and accidents', fa: 'قوانین رانندگی، خرید ماشین و تصادف' } }],
    },
  ],
}
