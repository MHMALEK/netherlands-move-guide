/**
 * The exams in the Netherlands. Fees and waiting times from inburgeren.nl and staatsexamensnt2.nl, needed level from ind.nl.
 * The Nt2 diploma frees someone from the whole exam for naturalisation, but not for permanent residence (IND form 7616).
 * Check again each January: the fees, the 16 weeks for speaking and writing, and whether B1 for the passport became law
 * (on 1 January 2027 it was only a plan; the House asked for a proposal before April 2027).
 */
const DUO = 'https://www.inburgeren.nl'
const NT2 = 'https://www.staatsexamensnt2.nl'

export default {
  slug: 'integration-exam',
  checked: '2027-01-01',
  figures: 2027,
  title: { en: 'The integration exam: parts, level, cost and results', fa: 'امتحان اینبورخرینگ: بخش‌ها، سطح، هزینه و نتیجه' },
  summary: {
    en: 'Which exams you take for permanent residence or a passport, how to register and practise, and how long it takes.',
    fa: 'برای اقامت دائم یا پاسپورت چه امتحان‌هایی می‌دهید، چطور ثبت‌نام و تمرین می‌کنید و چقدر طول می‌کشد.',
  },
  short: {
    en: [
      'The exam is not one day. It is 4 language exams, an exam about Dutch society (KNM), and something about work (ONA or MAP).',
      'For permanent residence and the passport level A2 is enough now. If you have to integrate since 2022, your own plan may ask B1.',
      'All parts together cost €250 to €290. You pay per part, so you can spread them.',
      'The result of speaking and writing takes about 16 weeks. Start about a year before you need the diploma.',
      'Failed one part? You only do that part again.',
    ],
    fa: [
      'امتحان یک روز نیست. ۴ امتحان زبان، یک امتحان دربارهٔ جامعهٔ هلند (KNM)، و بخشی دربارهٔ کار (ONA یا MAP) است.',
      'الان برای اقامت دائم و پاسپورت سطح A2 کافی است. اگر از ۲۰۲۲ به بعد مجبور به inburgering شده‌اید، شاید برنامهٔ خودتان B1 بخواهد.',
      'همهٔ بخش‌ها با هم ۲۵۰ تا ۲۹۰ یورو است. برای هر بخش جدا می‌پردازید، پس می‌توانید پخش کنید.',
      'نتیجهٔ حرف زدن و نوشتن حدود ۱۶ هفته طول می‌کشد. حدود یک سال قبل از زمانی که دیپلم لازم دارید شروع کنید.',
      'یک بخش را رد شدید؟ فقط همان بخش را دوباره می‌دهید.',
    ],
  },
  read: [{ url: `${DUO}/en/taking-the-integration-exam/`, title: { en: 'DUO: which exams do I take?', fa: 'DUO: کدام امتحان‌ها را بدهم؟ (به انگلیسی)' } }],
  also: 'inburgeringsexamen civic integration exam inburgering test A2 B1 B2 KNM ONA MAP PVT nt2 staatsexamen practice exam register price fee result diploma naturalisation permanent residence passport reading writing listening speaking آزمون هلندی امتحان زبان امتحان ادغام نمونه سؤال ثبت‌نام امتحان هزینه امتحان نتیجه دیپلم پاسپورت اقامت دائم خواندن نوشتن شنیدن صحبت کردن',
  sections: [
    {
      id: 'parts',
      title: { en: 'The parts at level A2', fa: 'بخش‌ها در سطح A2' },
      points: {
        en: [
          'Reading: 65 minutes, on a computer. Listening: 45 minutes, on a computer.',
          'Speaking: 35 minutes. You talk to a computer, not to a person.',
          'Writing: 40 minutes, with pen and paper.',
          'Knowledge of Dutch society (KNM): 45 minutes, about work, health care, school, rules and history.',
          'Work (ONA): you fill in cards about your work plans and have a talk, or follow a course of 64 hours.',
          'Did you work here as an employee for at least 48 hours a month, in 6 of the last 12 months? Then ask DUO to skip ONA.',
        ],
        fa: [
          'خواندن: ۶۵ دقیقه، با کامپیوتر. شنیدن: ۴۵ دقیقه، با کامپیوتر.',
          'حرف زدن: ۳۵ دقیقه. با کامپیوتر حرف می‌زنید، نه با آدم.',
          'نوشتن: ۴۰ دقیقه، با خودکار و کاغذ.',
          'شناخت جامعهٔ هلند (KNM): ۴۵ دقیقه، دربارهٔ کار، درمان، مدرسه، قانون و تاریخ.',
          'کار (ONA): کارت‌هایی دربارهٔ برنامهٔ کاری خود پر می‌کنید و گفت‌وگو دارید، یا یک دورهٔ ۶۴ ساعته می‌روید.',
          'در ۱۲ ماه گذشته دست‌کم ۶ ماه، ماهی حداقل ۴۸ ساعت کارمند بوده‌اید؟ پس از DUO بخواهید ONA را حذف کند.',
        ],
      },
      links: [
        { url: `${DUO}/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp`, title: { en: 'What is in the language exams (in Dutch)', fa: 'در امتحان‌های زبان چه می‌آید (به هلندی)' } },
        { url: `${DUO}/minder-of-geen-examens/vrijstelling-orientatie-op-de-nederlandse-arbeidsmarkt.jsp`, title: { en: 'When you can skip ONA (in Dutch)', fa: 'کی ONA لازم نیست (به هلندی)' } },
      ],
    },
    {
      id: 'which',
      title: { en: 'Which exams do I need?', fa: 'من به کدام امتحان‌ها نیاز دارم؟' },
      points: {
        en: [
          'You do not have to integrate, but want permanent residence or the passport: the 4 language exams at A2, KNM and ONA.',
          'You have to integrate, and DUO’s date is in 2022 or later: what is in your plan (PIP). Usually B1, KNM, and two parts at the municipality (PVT and MAP).',
          'You had to integrate before 2022: A2, KNM, and for most people ONA and PVT. Look in Mijn Inburgering.',
          'Z-route certificate: enough for permanent residence, but by itself not for the passport.',
          'The diploma you get is valid for both permanent residence and the passport.',
        ],
        fa: [
          'مجبور نیستید ولی اقامت دائم یا پاسپورت می‌خواهید: ۴ امتحان زبان در سطح A2، KNM و ONA.',
          'مجبورید و تاریخ DUO در ۲۰۲۲ یا بعد از آن است: هر چه در برنامهٔ شما (PIP) نوشته. معمولاً B1، KNM و دو بخش در شهرداری (PVT و MAP).',
          'قبل از ۲۰۲۲ مجبور شده‌اید: A2، KNM و برای بیشتر مردم ONA و PVT. در Mijn Inburgering ببینید.',
          'گواهی مسیر Z: برای اقامت دائم کافی است، ولی به‌تنهایی برای پاسپورت نه.',
          'دیپلمی که می‌گیرید هم برای اقامت دائم و هم برای پاسپورت معتبر است.',
        ],
      },
      links: [
        { url: `${DUO}/en/taking-the-integration-exam/`, title: { en: 'DUO: your exams', fa: 'DUO: امتحان‌های شما (به انگلیسی)' } },
        { url: 'https://ind.nl/en/dutch-citizenship/civic-integration-for-naturalisation', title: { en: 'IND: the exam for the passport', fa: 'IND: امتحان برای پاسپورت (به انگلیسی)' } },
      ],
      see: [
        { href: '/articles/do-i-have-to-integrate', title: { en: 'Do I have to integrate?', fa: 'آیا باید inburgering را بگذرانم؟' } },
        { href: '/stay', title: { en: 'Plan: permanent residence and Dutch passport', fa: 'برنامه: اقامت دائم و پاسپورت هلندی' } },
      ],
    },
    {
      id: 'b1',
      title: { en: 'A2 or the state exam Nt2 (B1 or B2)?', fa: 'A2 یا امتحان دولتی Nt2 (سطح B1 یا B2)؟' },
      points: {
        en: [
          'A2 is the shortest way to permanent residence and the passport today.',
          'Nt2 programme I is B1, programme II is B2. Employers and schools know this diploma.',
          'Passport: with a full Nt2 diploma you do not need any other exam.',
          'Permanent residence: the Nt2 diploma alone is not enough. It replaces the language exams, but you still need the other parts.',
          'The government wants to ask B1 for the passport. There is no law and no date yet, and today A2 counts.',
        ],
        fa: [
          'امروز A2 کوتاه‌ترین راه به اقامت دائم و پاسپورت است.',
          'Nt2 برنامهٔ I سطح B1 و برنامهٔ II سطح B2 است. کارفرماها و مدرسه‌ها این دیپلم را می‌شناسند.',
          'پاسپورت: با دیپلم کامل Nt2 امتحان دیگری لازم نیست.',
          'اقامت دائم: دیپلم Nt2 به‌تنهایی کافی نیست. جای امتحان‌های زبان را می‌گیرد، ولی بخش‌های دیگر باز هم لازم است.',
          'دولت می‌خواهد برای پاسپورت B1 بخواهد. هنوز نه قانونی هست و نه تاریخی، و امروز A2 حساب است.',
        ],
      },
      links: [
        { url: `${NT2}/`, title: { en: 'State exam Nt2 (in Dutch)', fa: 'امتحان دولتی Nt2 (به هلندی)' } },
        { url: 'https://ind.nl/en/forms/7616.pdf', title: { en: 'IND form: what counts for permanent residence (PDF)', fa: 'فرم IND: برای اقامت دائم چه چیزی حساب است (PDF به انگلیسی)' } },
      ],
    },
    {
      id: 'cost',
      title: { en: 'What does it cost?', fa: 'چقدر هزینه دارد؟' },
      points: {
        en: [
          'Each language exam at A2 and KNM: €50. Those five together: €250.',
          'ONA: €40. Everything together then costs €290.',
          'State exam Nt2: €50 for each part, €200 for all four.',
          'PVT and MAP at the municipality are free if you have to integrate since 2022.',
          'With an asylum permit under the law of 2021, your first 2 tries at each exam are free. Not if you choose a lower level than in your plan.',
          'Every new try costs the same again.',
        ],
        fa: [
          'هر امتحان زبان در A2 و KNM: ۵۰ یورو. این پنج تا با هم: ۲۵۰ یورو.',
          'ONA: ۴۰ یورو. پس همه با هم ۲۹۰ یورو می‌شود.',
          'امتحان دولتی Nt2: هر بخش ۵۰ یورو، هر چهار بخش ۲۰۰ یورو.',
          'PVT و MAP در شهرداری رایگان است، اگر از ۲۰۲۲ به بعد مجبور به inburgering شده‌اید.',
          'با اقامت پناهندگی در قانون ۲۰۲۱، ۲ بار اول هر امتحان رایگان است. اگر سطحی پایین‌تر از برنامهٔ خودتان انتخاب کنید، نه.',
          'هر بار دوباره امتحان دادن همین هزینه را دارد.',
        ],
      },
      links: [{ url: `${DUO}/en/paying-for-integration/`, title: { en: 'DUO: the prices', fa: 'DUO: قیمت‌ها (به انگلیسی)' } }],
      see: [{ href: '/articles/learn-dutch#who-pays', title: { en: 'Who pays for the course?', fa: 'پول کلاس را چه کسی می‌دهد؟' } }],
    },
    {
      id: 'practise',
      title: { en: 'How do I practise, and am I ready?', fa: 'چطور تمرین کنم و آماده‌ام؟' },
      steps: {
        en: [
          'Do the free practice exams on inburgeren.nl. They look like the real ones. Use a computer, not a phone.',
          'Passing them easily twice? Then you are probably ready. Not sure? Ask your teacher.',
          'Start with the part you are best at. One pass gives courage, and you do not have to do that part again.',
          'Practise speaking to a computer out loud, and writing by hand.',
          'For KNM: read about ordinary life here. Questions are about what you do, not only facts.',
        ],
        fa: [
          'امتحان‌های تمرینی رایگان در inburgeren.nl را بدهید. شبیه امتحان واقعی است. با کامپیوتر بدهید، نه با موبایل.',
          'دو بار راحت قبول می‌شوید؟ پس احتمالاً آماده‌اید. مطمئن نیستید؟ از معلم بپرسید.',
          'با بخشی شروع کنید که در آن بهترید. یک قبولی دلگرمی می‌دهد و لازم نیست آن بخش را دوباره بدهید.',
          'بلند حرف زدن با کامپیوتر و نوشتن با دست را تمرین کنید.',
          'برای KNM: دربارهٔ زندگی معمولی اینجا بخوانید. سؤال‌ها دربارهٔ رفتار شماست، نه فقط دانستنی‌ها.',
        ],
      },
      links: [
        { url: `${DUO}/examen-doen/oefenen.jsp`, title: { en: 'Free practice exams A2 and KNM (in Dutch)', fa: 'امتحان تمرینی رایگان A2 و KNM (به هلندی)' } },
        { url: `${NT2}/voorbereiden/examens-oefenen`, title: { en: 'Free practice exams Nt2 (in Dutch)', fa: 'امتحان تمرینی رایگان Nt2 (به هلندی)' } },
      ],
      see: [
        { href: '/articles/culture-and-daily-life', title: { en: 'Culture and daily life', fa: 'فرهنگ و زندگی روزمره' } },
        { href: '/articles/who-is-who', title: { en: 'Who does what in the Netherlands', fa: 'چه سازمانی چه کاری می‌کند' } },
      ],
    },
    {
      id: 'register',
      title: { en: 'Registering, and the day itself', fa: 'ثبت‌نام و روز امتحان' },
      steps: {
        en: [
          'A2, KNM and ONA: log in to Mijn Inburgering with your DigiD, choose a day and a place, and pay.',
          'Register early. It can take more than 6 weeks before there is a place.',
          'You can move or cancel for free until 1 week before.',
          'Nt2: you register in Mijn DUO. It opens about 8 weeks before the exam and fills quickly.',
          'Bring a valid ID and the letter, and be early. Phones and smartwatches are not allowed during the exam.',
        ],
        fa: [
          'A2، KNM و ONA: با DigiD وارد Mijn Inburgering شوید، روز و جا را انتخاب و پرداخت کنید.',
          'زود ثبت‌نام کنید. ممکن است بیشتر از ۶ هفته طول بکشد تا جا باشد.',
          'تا ۱ هفته قبل می‌توانید رایگان جابه‌جا یا لغو کنید.',
          'Nt2: در Mijn DUO ثبت‌نام می‌کنید. حدود ۸ هفته قبل از امتحان باز می‌شود و زود پر می‌شود.',
          'کارت شناسایی معتبر و نامه را ببرید و زود برسید. موبایل و ساعت هوشمند در امتحان ممنوع است.',
        ],
      },
      links: [
        { url: `${DUO}/en/taking-the-integration-exam/registering.jsp`, title: { en: 'DUO: registering', fa: 'DUO: ثبت‌نام (به انگلیسی)' } },
        { url: `${NT2}/aanmelden/aanmelden-bij-duo`, title: { en: 'Registering for Nt2 (in Dutch)', fa: 'ثبت‌نام Nt2 (به هلندی)' } },
      ],
      see: [{ href: '/how#digid', title: { en: 'How do I get a DigiD?', fa: 'چطور DigiD بگیرم؟' } }],
    },
    {
      id: 'result',
      title: { en: 'The result and the diploma', fa: 'نتیجه و دیپلم' },
      points: {
        en: [
          'Speaking and writing at A2: about 16 weeks. The other parts: usually within 8 weeks.',
          'Nt2: about 3 to 8 weeks, depending on the part.',
          'Is your time of 3 years running out because of a late result at A2? DUO adds 6 months by itself.',
          'ONA takes longest, because there are two rounds: first your cards, then the talk. Start with it in time.',
          'Passed everything? You get a digital diploma in Mijn Diploma’s, for free. You need it when you apply for permanent residence or the passport.',
        ],
        fa: [
          'حرف زدن و نوشتن در A2: حدود ۱۶ هفته. بقیهٔ بخش‌ها: معمولاً تا ۸ هفته.',
          'Nt2: حدود ۳ تا ۸ هفته، بسته به بخش.',
          'مهلت ۳ ساله به خاطر دیر آمدن نتیجهٔ A2 تمام می‌شود؟ DUO خودش ۶ ماه اضافه می‌کند.',
          'ONA بیشتر از همه طول می‌کشد، چون دو مرحله دارد: اول کارت‌ها، بعد گفت‌وگو. به موقع شروعش کنید.',
          'همه را قبول شدید؟ دیپلم دیجیتال را رایگان در Mijn Diploma’s می‌گیرید. برای درخواست اقامت دائم یا پاسپورت لازم است.',
        ],
      },
      links: [
        { url: `${DUO}/en/taking-the-integration-exam/results.jsp`, title: { en: 'DUO: results', fa: 'DUO: نتیجه‌ها (به انگلیسی)' } },
        { url: `${DUO}/examen-doen/diploma.jsp`, title: { en: 'DUO: the diploma (in Dutch)', fa: 'DUO: دیپلم (به هلندی)' } },
      ],
      see: [{ href: '/stay', title: { en: 'Now permanent residence or the passport', fa: 'حالا اقامت دائم یا پاسپورت' } }],
    },
  ],
}
