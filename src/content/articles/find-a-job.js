import { refugeeHelp } from '../refugeeHelp.js'

export default {
  slug: 'find-a-job',
  checked: '2027-01-01',
  title: { en: 'Finding a job: where to look, CV, interview and fake offers', fa: 'پیدا کردن کار: کجا بگردیم، رزومه، مصاحبه و آگهی‌های جعلی' },
  summary: {
    en: 'The sites and agencies to start with, how a Dutch application works, and how to see that a job offer is not real.',
    fa: 'سایت‌ها و بنگاه‌هایی که با آن‌ها شروع کنید، درخواست کار در هلند چطور است و چطور بفهمید یک آگهی کار واقعی نیست.',
  },
  short: {
    en: [
      'Check the back of your residence card first. It says whether you may work for anyone, or only with a work permit.',
      'Use three ways at the same time: job sites, agencies and people. Many jobs are never advertised.',
      'A Dutch CV has at most 2 pages, and the letter 1. Write both for this one job.',
      'You never pay for a job. Anyone who asks for money, or sends money through your account, is a scammer.',
      'Do not end your old job or sign a rental contract before the new contract is signed.',
    ],
    fa: [
      'اول پشت کارت اقامت را نگاه کنید. نوشته است که می‌توانید برای هر کسی کار کنید یا فقط با مجوز کار.',
      'هم‌زمان از سه راه بروید: سایت‌های کار، بنگاه‌ها و آدم‌ها. خیلی از کارها هیچ‌وقت آگهی نمی‌شوند.',
      'رزومهٔ هلندی حداکثر ۲ صفحه است و نامه ۱ صفحه. هر دو را مخصوص همان کار بنویسید.',
      'برای کار گرفتن هیچ‌وقت پول نمی‌دهید. کسی که پول می‌خواهد یا از حساب شما پول رد می‌کند کلاهبردار است.',
      'قبل از امضای قرارداد تازه، کار قبلی را تمام نکنید و قرارداد خانه نبندید.',
    ],
  },
  read: [
    refugeeHelp(100576, 'Where to look for work', 'کجا دنبال کار بگردید'),
    refugeeHelp(100359, 'CV, letter and interview', 'رزومه، نامه و مصاحبه'),
    {
      url: 'https://eures.europa.eu/living-and-working/living-and-working-conditions-europe/living-and-working-conditions-netherlands_en',
      title: { en: 'How applying works in the Netherlands, by EURES', fa: 'درخواست کار در هلند چطور است، از EURES (به انگلیسی)' },
    },
    {
      url: 'https://www.thehagueinternationalcentre.nl/relocating/work-in-the-netherlands/finding-a-job',
      title: { en: 'Job sites in English, by The Hague International Centre', fa: 'سایت‌های کار به انگلیسی، از The Hague International Centre (به انگلیسی)' },
    },
  ],
  also: 'job search vacancy vacature cv resume cover letter motivation letter interview sollicitatie sollicitatiegesprek linkedin indeed uitzendbureau recruiter agency werk zoeken job scam fake job رزومه سی‌وی مصاحبه کاریابی آگهی استخدام لینکدین کلاهبرداری کار شغل',
  sections: [
    {
      id: 'allowed',
      title: { en: 'Before you start', fa: 'قبل از شروع' },
      points: {
        en: [
          'May you work? Citizens of the EU, EEA and Switzerland may. Others read the back of their residence card: “Arbeid vrij toegestaan, TWV niet vereist” means any work, for any employer.',
          'Does your card say that a TWV is required? Then tell employers early. They have to get that permit before your first day.',
          'Still abroad and not from the EU? You usually need an employer who arranges the permit. For many jobs that has to be a recognised sponsor (erkend referent). The IND has a public list of them: search there first.',
          'How much Dutch do you need? In care, schools, shops and government, usually a lot. In IT, engineering, research, warehouses, kitchens and cleaning, often less or none. Every level you gain opens more jobs.',
        ],
        fa: [
          'اجازهٔ کار دارید؟ شهروندان اتحادیهٔ اروپا، EEA و سوئیس دارند. بقیه پشت کارت اقامت را بخوانند: «Arbeid vrij toegestaan, TWV niet vereist» یعنی هر کاری، برای هر کارفرمایی.',
          'روی کارت نوشته TWV لازم است؟ پس زود به کارفرما بگویید. او باید قبل از اولین روز کار این مجوز را بگیرد.',
          'هنوز خارج از هلند هستید و شهروند اتحادیه نیستید؟ معمولاً به کارفرمایی نیاز دارید که اجازهٔ اقامت را بگیرد. برای خیلی از کارها او باید اسپانسر رسمی (erkend referent) باشد. IND فهرست عمومی آن‌ها را دارد: اول آنجا بگردید.',
          'چقدر هلندی لازم است؟ در مراقبت و درمان، مدرسه، فروشگاه و اداره‌ها معمولاً زیاد. در IT، مهندسی، پژوهش، انبار، آشپزخانه و نظافت اغلب کمتر یا هیچ. هر سطحی که بالاتر بروید کارهای بیشتری باز می‌شود.',
        ],
      },
      links: [
        { url: 'https://ind.nl/en/public-register-recognised-sponsors', title: { en: 'IND: list of recognised sponsors', fa: 'IND: فهرست اسپانسرهای رسمی (به انگلیسی)' } },
      ],
      see: [
        { href: '/job', title: { en: 'Your job, step by step, to tick off', fa: 'کار شما، قدم به قدم، با تیک زدن' } },
        { href: '/articles/understanding-dutch-immigration-process', title: { en: 'Which residence permit do I need?', fa: 'کدام اجازهٔ اقامت را لازم دارم؟' } },
        { href: '/articles/foreign-diploma', title: { en: 'Using a foreign diploma', fa: 'استفاده از مدرک خارجی' } },
        { href: '/how#learn-dutch', title: { en: 'Learning Dutch', fa: 'یاد گرفتن هلندی' } },
      ],
    },
    {
      id: 'sites',
      title: { en: 'Which sites do I use?', fa: 'از کدام سایت‌ها استفاده کنم؟' },
      text: {
        en: ['Choose two or three, switch on their email alerts, and also look on the site of the company itself. A job that stands only on a chat app is a warning.'],
        fa: ['دو سه تا را انتخاب کنید، خبر ایمیلی آن‌ها را روشن کنید و سایت خود شرکت را هم ببینید. کاری که فقط در یک پیام‌رسان آگهی شده، نشانهٔ خطر است.'],
      },
      points: {
        en: [
          'For everyone: werk.nl (from the government, in Dutch), LinkedIn, Indeed and Nationale Vacaturebank.',
          'Jobs in English: Welcome to NL, IamExpat Jobs, Undutchables and Together Abroad.',
          'Coming from or still in the EU: EURES, with free advisers.',
          'University and research: Academic Transfer.',
          'With a refugee background: RefugeeWork, Refugee Talent Hub and Open Embassy connect you with employers, and some help with the application.',
        ],
        fa: [
          'برای همه: werk.nl (از دولت، به هلندی)، LinkedIn، Indeed و Nationale Vacaturebank.',
          'کار به زبان انگلیسی: Welcome to NL، IamExpat Jobs، Undutchables و Together Abroad.',
          'از اتحادیهٔ اروپا می‌آیید یا هنوز آنجا هستید: EURES، با مشاور رایگان.',
          'دانشگاه و پژوهش: Academic Transfer.',
          'با پیشینهٔ پناهندگی: RefugeeWork، Refugee Talent Hub و Open Embassy شما را به کارفرماها وصل می‌کنند و بعضی در درخواست کار هم کمک می‌کنند.',
        ],
      },
      links: [
        { url: 'https://www.werk.nl', title: { en: 'werk.nl (Dutch)', fa: 'سایت werk.nl (به هلندی)' } },
        { url: 'https://eures.europa.eu/index_en', title: { en: 'EURES, jobs in Europe', fa: 'EURES، کار در اروپا (به انگلیسی)' } },
        { url: 'https://www.welcome-to-nl.nl', title: { en: 'Welcome to NL', fa: 'Welcome to NL (به انگلیسی)' } },
        { url: 'https://www.academictransfer.com/en/', title: { en: 'Academic Transfer', fa: 'Academic Transfer (به انگلیسی)' } },
        { url: 'https://www.refugeetalenthub.com/en/', title: { en: 'Refugee Talent Hub', fa: 'Refugee Talent Hub (به انگلیسی)' } },
      ],
    },
    {
      id: 'people',
      title: { en: 'How do I find jobs that are not advertised?', fa: 'کارهایی را که آگهی نمی‌شوند چطور پیدا کنم؟' },
      text: {
        en: ['EURES says that more than 60% of jobs are filled without a normal advert. Writing first is normal here, and nobody finds it rude.'],
        fa: ['به گفتهٔ EURES بیش از ۶۰٪ کارها بدون آگهی معمولی پر می‌شود. اینکه شما اول پیام بدهید در هلند عادی است و کسی آن را بی‌ادبی نمی‌داند.'],
      },
      steps: {
        en: [
          'Write a list of 20 companies where you could work.',
          'Find someone there on LinkedIn who does the work you want to do. Ask for 15 minutes to hear about the work, not for a job.',
          'Send an open application (open sollicitatie) to the company: what you can do, for which kind of work, and from when.',
          'Go to a job fair (banenmarkt), or ask at the Werkcentrum in your region. It gives free help with work and training.',
          'Volunteer work (vrijwilligerswerk) gives you Dutch, people and a reference. Do you get a benefit, or are you in the asylum procedure? Ask first whether it is allowed.',
        ],
        fa: [
          'فهرستی از ۲۰ شرکت بنویسید که می‌توانید آنجا کار کنید.',
          'در LinkedIn کسی را پیدا کنید که همان کار دلخواه شما را آنجا انجام می‌دهد. ۱۵ دقیقه وقت بخواهید تا از کارش بگوید، نه اینکه کار بخواهید.',
          'درخواست آزاد (open sollicitatie) برای شرکت بفرستید: چه کاری بلدید، برای چه نوع کاری و از چه تاریخی.',
          'به بازار کار (banenmarkt) بروید، یا از Werkcentrum منطقهٔ خودتان بپرسید. آنجا رایگان برای کار و آموزش کمک می‌کنند.',
          'کار داوطلبانه (vrijwilligerswerk) برایتان زبان، آشنا و معرف می‌آورد. کمک‌هزینه می‌گیرید یا در روند پناهندگی هستید؟ اول بپرسید مجاز است یا نه.',
        ],
      },
      links: [{ url: 'https://www.workinnl.nl/en/employment/finding-work/default.aspx', title: { en: 'Finding work, by Work in NL', fa: 'پیدا کردن کار، از Work in NL (به انگلیسی)' } }],
    },
    {
      id: 'agency',
      title: { en: 'How does an employment agency work?', fa: 'بنگاه کاریابی چطور کار می‌کند؟' },
      text: {
        en: [
          'With an uitzendbureau, the agency is your employer and pays you, while you work at another company. It is a quick way to start, often in warehouses, production, offices or care. Randstad, Adecco and Manpower are well known, and there are many small ones.',
          'A recruitment office (werving en selectie) is different: it finds you, and the company itself employs you.',
        ],
        fa: [
          'در uitzendbureau خود بنگاه کارفرمای شماست و حقوق می‌دهد، ولی در شرکت دیگری کار می‌کنید. راه سریعی برای شروع است، اغلب در انبار، تولید، دفتر یا مراقبت. Randstad، Adecco و Manpower شناخته‌شده‌اند و بنگاه‌های کوچک زیادی هم هست.',
          'دفتر استخدام (werving en selectie) فرق دارد: شما را پیدا می‌کند، ولی خود شرکت استخدامتان می‌کند.',
        ],
      },
      points: {
        en: [
          'An agency may never ask you money for finding you a job.',
          'Since 31 December 2026, agency workers have a right to equal or equally good conditions as the people who are employed at the company. Ask what a colleague in the same job gets.',
          'Check that the agency is registered: look it up at KVK with the Waadi check. From 2028 agencies also need a government admission.',
          'You may sign up with several agencies.',
          'Do you get a house through the agency? Ask for a separate rental contract, and what happens to the house when the job ends.',
        ],
        fa: [
          'بنگاه هیچ‌وقت اجازه ندارد برای پیدا کردن کار از شما پول بگیرد.',
          'از ۳۱ دسامبر ۲۰۲۶ کارکنان بنگاه حق دارند شرایطی برابر یا به همان خوبیِ کارمندان خود شرکت داشته باشند. بپرسید همکارتان در همان کار چه می‌گیرد.',
          'ببینید بنگاه ثبت شده است یا نه: آن را در KVK با Waadi-check جست‌وجو کنید. از ۲۰۲۸ بنگاه‌ها به مجوز دولت هم نیاز دارند.',
          'می‌توانید در چند بنگاه هم‌زمان ثبت‌نام کنید.',
          'خانه را هم بنگاه می‌دهد؟ قرارداد اجارهٔ جدا بخواهید و بپرسید اگر کار تمام شود خانه چه می‌شود.',
        ],
      },
      links: [
        { url: 'https://www.workinnl.nl/en/contract-en/types/employement-agency-agreement/default.aspx', title: { en: 'Agency work, by Work in NL', fa: 'کار از طریق بنگاه، از Work in NL (به انگلیسی)' } },
        { url: 'https://www.kvk.nl/waadi/check/', title: { en: 'KVK: Waadi check (Dutch)', fa: 'Waadi-check در KVK (به هلندی)' } },
        { url: 'https://www.toelatinguitleenmarkt.nl/over-de-wtta', title: { en: 'The admission of agencies (Dutch)', fa: 'مجوز بنگاه‌ها (به هلندی)' } },
      ],
      see: [{ href: '/articles/work-contracts#agency', title: { en: 'The agency contract', fa: 'قرارداد بنگاه' } }],
    },
    {
      id: 'cv',
      title: { en: 'What do I put in my CV and letter?', fa: 'در رزومه و نامه چه بنویسم؟' },
      points: {
        en: [
          'CV: at most 2 pages, the newest job first. Say what you did and what came of it, in simple sentences.',
          'Put your languages with their level (A1 to C2), your driving licence, and that you may work in the Netherlands.',
          'A photo, your age and your marital status are not needed.',
          'For a foreign diploma, add the Dutch level if you know it: mbo, hbo or wo.',
          'Letter: 1 page. Why this job, why you, and one example that proves it. Use words from the advert.',
          'Dutch advert? Write in Dutch, and let someone check it. English advert? English is fine.',
          'No answer after 2 weeks? Call or write. That is normal.',
        ],
        fa: [
          'رزومه: حداکثر ۲ صفحه، تازه‌ترین کار اول. با جمله‌های ساده بگویید چه کردید و نتیجه‌اش چه بود.',
          'زبان‌ها را با سطح (A1 تا C2)، گواهینامهٔ رانندگی و اینکه اجازهٔ کار در هلند دارید بنویسید.',
          'عکس، سن و وضعیت تأهل لازم نیست.',
          'برای مدرک خارجی، اگر سطح هلندی آن را می‌دانید اضافه کنید: mbo، hbo یا wo.',
          'نامه: ۱ صفحه. چرا این کار، چرا شما، و یک مثال که آن را نشان بدهد. از کلمه‌های خود آگهی استفاده کنید.',
          'آگهی هلندی است؟ هلندی بنویسید و بدهید کسی نگاه کند. آگهی انگلیسی است؟ انگلیسی خوب است.',
          'بعد از ۲ هفته جواب نیامد؟ زنگ بزنید یا پیام بدهید. این عادی است.',
        ],
      },
      links: [
        {
          url: 'https://access-nl.org/dual-careers-netherlands/working/finding-a-job/how-to-write-cv-and-cover-letter-in-netherlands/',
          title: { en: 'A Dutch CV and letter, by ACCESS', fa: 'رزومه و نامهٔ هلندی، از ACCESS (به انگلیسی)' },
        },
        { url: 'https://europass.europa.eu/en/create-europass-cv', title: { en: 'Make a CV for free, by Europass', fa: 'ساختن رایگان رزومه، از Europass (به انگلیسی)' } },
      ],
      see: [{ href: '/articles/foreign-diploma#level', title: { en: 'Which Dutch level is my diploma?', fa: 'مدرک من چه سطحی در هلند است؟' } }],
    },
    {
      id: 'interview',
      title: { en: 'What happens in an interview?', fa: 'در مصاحبه چه می‌شود؟' },
      text: {
        en: [
          'Expect 2 or 3 talks, often with a future colleague too. Be on time, which means 5 to 10 minutes early. People are direct, and asking critical questions yourself makes a good impression.',
          'The employer may not ask about your health, pregnancy or wish for children, religion, political views or union membership. You do not have to answer, and you do not have to say that you are pregnant. If a health problem makes you unable to do an important part of this job, you do have to say that.',
        ],
        fa: [
          'منتظر ۲ یا ۳ گفت‌وگو باشید، اغلب با یک همکار آینده هم. سر وقت باشید، یعنی ۵ تا ۱۰ دقیقه زودتر. آدم‌ها رک حرف می‌زنند و اگر خودتان هم سؤال جدی بپرسید اثر خوبی دارد.',
          'کارفرما اجازه ندارد دربارهٔ سلامتی، بارداری یا قصد بچه‌دار شدن، دین، نظر سیاسی یا عضویت در اتحادیه بپرسد. لازم نیست جواب بدهید و لازم نیست بگویید باردار هستید. ولی اگر مشکل سلامتی نمی‌گذارد بخش مهمی از همین کار را انجام بدهید، باید آن را بگویید.',
        ],
      },
      points: {
        en: [
          'Ask: how long is the contract, how many hours, is there a CAO, how much holiday, is there a pension, who pays for travel?',
          'Pay: look up the scale in the CAO or the advert first. Ask whether the amount is gross per month, and with or without the 8% holiday pay.',
          'The offer is the moment to talk about pay, hours, working from home and help with moving. After you sign it is much harder.',
          'Get the offer in writing before you end anything else.',
        ],
        fa: [
          'بپرسید: قرارداد چقدر است، چند ساعت، CAO دارد یا نه، چقدر مرخصی، بازنشستگی دارد یا نه، هزینهٔ رفت‌وآمد با کیست؟',
          'حقوق: اول جدول CAO یا آگهی را ببینید. بپرسید مبلغ ناخالص ماهانه است یا نه، و با ۸٪ پول تعطیلات یا بدون آن.',
          'وقت حرف زدن دربارهٔ حقوق، ساعت کار، کار از خانه و کمک برای اسباب‌کشی همان لحظهٔ پیشنهاد است. بعد از امضا خیلی سخت‌تر می‌شود.',
          'قبل از اینکه چیز دیگری را تمام کنید، پیشنهاد را کتبی بگیرید.',
        ],
      },
      links: [
        {
          url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/gelijke-behandeling-op-het-werk/welke-vragen-mogen-niet-gesteld-worden-tijdens-een-sollicitatiegesprek',
          title: { en: 'Questions that are not allowed (Dutch)', fa: 'پرسش‌هایی که مجاز نیست (به هلندی)' },
        },
      ],
      see: [
        { href: '/articles/work-contracts', title: { en: 'Kinds of contract and what to check', fa: 'انواع قرارداد و چیزهایی که باید دید' } },
        { href: '/articles/culture-and-daily-life', title: { en: 'How people work together here', fa: 'اینجا آدم‌ها چطور با هم کار می‌کنند' } },
      ],
    },
    {
      id: 'scams',
      title: { en: 'Is this job offer real?', fa: 'این پیشنهاد کار واقعی است؟' },
      text: {
        en: ['Fake offers often come by WhatsApp, Telegram or a call “from Indeed”: easy work from home, high pay, and you can start today. Stop when you see one of these.'],
        fa: ['پیشنهاد جعلی اغلب از WhatsApp، Telegram یا تماس «از طرف Indeed» می‌آید: کار آسان از خانه، پول زیاد، شروع از همین امروز. با دیدن یکی از این‌ها دست نگه دارید.'],
      },
      points: {
        en: [
          'You have to pay first: for training, a permit, a deposit, or to “unlock” your earnings.',
          'You get money in your account and have to send it on, or you receive parcels for others. This is money laundering, and you can be punished for it yourself.',
          'They want a photo of your passport or your BSN before you have seen anyone. Before you are hired, a copy is not needed.',
          'The email address is not from the company. Look the company up at KVK and call the number on its own site.',
          'Did it happen? Stop contact, call your bank, and report it to the police and the Fraudehelpdesk.',
        ],
        fa: [
          'اول باید پول بدهید: برای آموزش، مجوز، ودیعه یا «آزاد کردن» درآمدتان.',
          'به حسابتان پول می‌آید و باید آن را برای کسی بفرستید، یا بسته‌های دیگران را تحویل می‌گیرید. این پول‌شویی است و خود شما هم ممکن است مجازات شوید.',
          'قبل از اینکه کسی را دیده باشید عکس پاسپورت یا BSN می‌خواهند. قبل از استخدام کپی لازم نیست.',
          'آدرس ایمیل مال شرکت نیست. شرکت را در KVK پیدا کنید و به شمارهٔ سایت خودش زنگ بزنید.',
          'اتفاق افتاده؟ ارتباط را قطع کنید، به بانک زنگ بزنید و به پلیس و Fraudehelpdesk گزارش بدهید.',
        ],
      },
      links: [
        { url: 'https://www.fraudehelpdesk.nl/fraude/ik-krijg-een-baan-aangeboden/', title: { en: 'Fraudehelpdesk: fake jobs (Dutch)', fa: 'Fraudehelpdesk: کار جعلی (به هلندی)' } },
        { url: 'https://veiliginternetten.nl/wat-is-vacaturefraude/', title: { en: 'How job fraud works (Dutch)', fa: 'کلاهبرداری با آگهی کار چطور است (به هلندی)' } },
      ],
      see: [{ href: '/scams', title: { en: 'Other scams', fa: 'کلاهبرداری‌های دیگر' } }],
    },
  ],
}
