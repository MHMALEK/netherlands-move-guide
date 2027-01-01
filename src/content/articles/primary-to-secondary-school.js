/**
 * The dates are those of the school year 2026-2027. Each autumn: read the timeline page of the new year
 * (rijksoverheid.nl, "Tijdlijn schooladvies") and change #dates, the short lines and `checked`.
 */
const ADVICE = 'https://www.rijksoverheid.nl/themas/onderwijs/schooladvies-en-doorstroomtoets-basisschool'
const PARENTS = 'https://oudersenonderwijs.nl'

export default {
  slug: 'primary-to-secondary-school',
  checked: '2027-01-01',
  title: { en: 'To secondary school: how does my child get a level?', fa: 'رفتن به دبیرستان: سطح بچه‌ام چطور معلوم می‌شود؟' },
  summary: {
    en: 'Group 8: the school’s advice, the test, the dates of 2027, and what to do if you do not agree.',
    fa: 'گروه ۸: نظر مدرسه، آزمون، تاریخ‌های ۲۰۲۷، و کاری که در صورت مخالفت می‌کنید.',
  },
  short: {
    en: [
      'In group 8, around age 12, the primary school advises a level: vmbo, havo or vwo. The secondary school has to follow that advice.',
      'In January you hear the first advice. In January or February your child does a test (doorstroomtoets).',
      'A higher test result raises the advice. A lower one does not bring it down.',
      'In 2027 you register from 25 to 31 March. Visit schools in the winter before.',
      'New here? Ask whether the advice looks at what your child can do, and not only at the language. Later your child can still move up.',
    ],
    fa: [
      'در گروه ۸، حدود ۱۲ سالگی، دبستان یک سطح پیشنهاد می‌دهد: vmbo، havo یا vwo. دبیرستان باید این نظر را قبول کند.',
      'در ژانویه نظر اول را می‌شنوید. در ژانویه یا فوریه بچه آزمون می‌دهد (doorstroomtoets).',
      'نتیجهٔ بالاتر، نظر مدرسه را بالا می‌برد. نتیجهٔ پایین‌تر آن را پایین نمی‌آورد.',
      'در ۲۰۲۷ از ۲۵ تا ۳۱ مارس ثبت‌نام می‌کنید. در زمستانِ قبلش از مدرسه‌ها بازدید کنید.',
      'تازه آمده‌اید؟ بپرسید آیا نظر مدرسه به توانایی بچه نگاه می‌کند، نه فقط به زبان. بعداً هم بچه می‌تواند به سطح بالاتر برود.',
    ],
  },
  read: [
    {
      url: { en: 'https://www.refugeehelp.nl/en/status-holder/article/100232', fa: 'https://www.refugeehelp.nl/fa/status-holder/article/100232' },
      title: { en: 'Secondary school (RefugeeHelp)', fa: 'دبیرستان (به فارسی)' },
    },
    { url: `${PARENTS}/kennisbank/naar-de-middelbare-school/schooladvies/`, title: { en: 'The advice, explained for parents (in Dutch)', fa: 'نظر مدرسه، توضیح برای پدر و مادرها (به هلندی)' } },
  ],
  also: 'secondary school high school middle school middelbare school voortgezet onderwijs group 8 groep 8 schooladvies school advice doorstroomtoets cito test exam vmbo havo vwo gymnasium level mbo brugklas registration open day lottery loting دبیرستان راهنمایی کلاس هشتم گروه هشت مشاوره مدرسه آزمون پایان دبستان سطح تحصیلی مدرسه متوسطه',
  sections: [
    {
      id: 'dates',
      title: { en: 'What happens when, in 2027?', fa: 'در ۲۰۲۷ کی چه می‌شود؟' },
      points: {
        en: [
          '10 to 31 January: you get the provisional advice, usually in a talk with the teacher.',
          '25 January to 12 February: your child does the doorstroomtoets at school.',
          'Before 24 March: you get the final advice.',
          '25 to 31 March: you register at a secondary school. Some regions open earlier, but that gives you no better chance.',
          'By 12 May: you hear whether there is a place. Sometimes it takes longer, until 9 June.',
          'Winter: open days at the secondary schools. Look on their websites for the dates.',
        ],
        fa: [
          '۱۰ تا ۳۱ ژانویه: نظر موقت را می‌گیرید، معمولاً در گفت‌وگو با معلم.',
          '۲۵ ژانویه تا ۱۲ فوریه: بچه در مدرسه آزمون doorstroomtoets می‌دهد.',
          'قبل از ۲۴ مارس: نظر نهایی را می‌گیرید.',
          '۲۵ تا ۳۱ مارس: در دبیرستان ثبت‌نام می‌کنید. بعضی منطقه‌ها زودتر باز می‌کنند، ولی شانس شما بیشتر نمی‌شود.',
          'تا ۱۲ مه: خبر می‌دهند جا هست یا نه. گاهی تا ۹ ژوئن طول می‌کشد.',
          'زمستان: روزهای بازدید دبیرستان‌ها. تاریخ‌ها را در سایت هر مدرسه ببینید.',
        ],
      },
      links: [{ url: `${ADVICE}/tijdlijn-schooladvies-2027`, title: { en: 'The official timeline for 2027 (in Dutch)', fa: 'تاریخ‌های رسمی ۲۰۲۷ (به هلندی)' } }],
    },
    {
      id: 'advice',
      title: { en: 'How does the school decide on the advice?', fa: 'مدرسه چطور نظر می‌دهد؟' },
      text: {
        en: [
          'The teachers look at several years: results, how your child works, and what your child is interested in. The advice is one level, or two next to each other, such as vmbo-tl and havo.',
          'The test comes after that. Is the result higher? Then the school must raise the advice, unless it can explain that this is not good for your child.',
          'A secondary school may not ask for an extra test or refuse your child because of the level. Only special schools, for example for bilingual lessons or sport, may set more conditions.',
        ],
        fa: [
          'معلم‌ها به چند سال نگاه می‌کنند: نتیجه‌ها، روش کار بچه و علاقه‌هایش. نظر آن‌ها یک سطح است، یا دو سطح کنار هم، مثل vmbo-tl و havo.',
          'آزمون بعد از آن است. نتیجه بالاتر بود؟ پس مدرسه باید نظر را بالا ببرد، مگر توضیح بدهد که برای بچه خوب نیست.',
          'دبیرستان اجازه ندارد آزمون اضافه بخواهد یا بچه را به خاطر سطح رد کند. فقط مدرسه‌های ویژه، مثلاً دوزبانه یا ورزشی، می‌توانند شرط بیشتری بگذارند.',
        ],
      },
      links: [{ url: `${ADVICE}/toelating-voortgezet-onderwijs-gebaseerd-op-definitief-schooladvies`, title: { en: 'The rules for the advice (in Dutch)', fa: 'قانون‌های نظر مدرسه (به هلندی)' } }],
    },
    {
      id: 'newcomers',
      title: { en: 'We have not been here long', fa: 'مدت کوتاهی است که اینجاییم' },
      points: {
        en: [
          'Here for 4 years or less, and not enough Dutch yet? Then the school may decide, after talking with you, that your child does not have to do the test. If you want, your child may still do it.',
          'Newcomers often get an advice that is too low, says LOWAN, the support centre for newcomer education. Dutch is still growing, so it hides what a child can do.',
          'Show the teacher old school reports. Ask how your child does in maths, and how fast the Dutch has grown.',
          'Ask for an advice with two levels, and look for a school with a mixed first year. That leaves the door open.',
          'Just arrived at age 11 or 12? Ask whether group 8 or the newcomer school (ISK) fits better.',
        ],
        fa: [
          '۴ سال یا کمتر اینجا بوده و هلندی‌اش هنوز کافی نیست؟ پس مدرسه بعد از صحبت با شما می‌تواند تصمیم بگیرد که آزمون لازم نیست. اگر بخواهید، باز هم می‌تواند آزمون بدهد.',
          'LOWAN، مرکز پشتیبانی آموزش تازه‌واردها، می‌گوید تازه‌واردها اغلب نظر پایین‌تر از توانشان می‌گیرند. هلندی هنوز در حال رشد است و توانایی بچه را پنهان می‌کند.',
          'کارنامه‌های قبلی را به معلم نشان بدهید. بپرسید ریاضی بچه چطور است و هلندی‌اش چقدر سریع بهتر شده.',
          'نظر با دو سطح بخواهید و دنبال مدرسه‌ای با سال اول ترکیبی باشید. این‌طور راه باز می‌ماند.',
          'در ۱۱ یا ۱۲ سالگی تازه رسیده؟ بپرسید گروه ۸ بهتر است یا مدرسهٔ تازه‌واردها (ISK).',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/schooladvies-en-doorstroomtoets-basisschool/wanneer-geen-doorstroomtoets-maken', title: { en: 'When the test is not needed (in Dutch)', fa: 'کی آزمون لازم نیست (به هلندی)' } },
        { url: 'https://www.lowan.nl/po/kwaliteitszorg/doorstroom-vo/', title: { en: 'LOWAN: newcomers and the advice (in Dutch)', fa: 'LOWAN: تازه‌واردها و نظر مدرسه (به هلندی)' } },
      ],
      see: [{ href: '/articles/child-new-to-dutch-school#isk', title: { en: 'What is ISK?', fa: 'ISK چیست؟' } }],
    },
    {
      id: 'disagree',
      title: { en: 'I do not agree with the advice', fa: 'با نظر مدرسه موافق نیستم' },
      steps: {
        en: [
          'Talk with the teacher as soon as you can, in January. Write down your questions and ask which results led to the advice.',
          'Then talk with the head teacher. Ask whether an advice with two levels is possible.',
          'Wait for the test. A higher result gives you a strong reason.',
          'Talk with the secondary school. It may place your child higher if you ask, but it does not have to.',
          'You can complain if the school did not follow its own rules. How to do that is in the school guide (schoolgids).',
          'Not sure? Ouders & Onderwijs gives free advice to parents: \u2066088-6050101\u2069.',
        ],
        fa: [
          'هر چه زودتر، همان ژانویه، با معلم صحبت کنید. سؤال‌ها را بنویسید و بپرسید کدام نتیجه‌ها به این نظر رسیده است.',
          'بعد با مدیر صحبت کنید. بپرسید نظر با دو سطح ممکن است یا نه.',
          'منتظر آزمون بمانید. نتیجهٔ بالاتر دلیل محکمی است.',
          'با دبیرستان صحبت کنید. اگر بخواهید می‌تواند بچه را در سطح بالاتر بگذارد، ولی مجبور نیست.',
          'اگر مدرسه قانون خودش را رعایت نکرده، می‌توانید شکایت کنید. روشش در دفترچهٔ مدرسه (schoolgids) هست.',
          'مطمئن نیستید؟ Ouders & Onderwijs به پدر و مادرها رایگان مشاوره می‌دهد: \u2066088-6050101\u2069.',
        ],
      },
      links: [
        { url: `${PARENTS}/kennisbank/naar-de-middelbare-school/schooladvies/niet-eens-met-het-schooladvies/`, title: { en: 'If you do not agree (in Dutch)', fa: 'اگر موافق نیستید (به هلندی)' } },
        { url: `${PARENTS}/`, title: { en: 'Ask Ouders & Onderwijs (in Dutch)', fa: 'پرسیدن از Ouders & Onderwijs (به هلندی)' } },
      ],
    },
    {
      id: 'choose',
      title: { en: 'How do I choose and register?', fa: 'چطور انتخاب و ثبت‌نام کنم؟' },
      steps: {
        en: [
          'Look at schools that have the level of the advice. Is there a mixed first year, and how long is the bike ride?',
          'Go to open days with your child. In some towns children can also follow a few trial lessons.',
          'Compare schools on Scholen op de kaart: results, size and what other parents think.',
          'Ask the primary school how registering works in your region. Often you list several schools. At a popular school a lottery (loting) can decide.',
          'Register between 25 and 31 March, with the form or code from the primary school.',
        ],
        fa: [
          'مدرسه‌هایی را ببینید که سطح پیشنهادی را دارند. سال اول ترکیبی دارند؟ با دوچرخه چقدر راه است؟',
          'با بچه به روزهای بازدید بروید. در بعضی شهرها بچه‌ها می‌توانند چند درس آزمایشی هم بگذرانند.',
          'مدرسه‌ها را در Scholen op de kaart مقایسه کنید: نتیجه‌ها، اندازه و نظر پدر و مادرهای دیگر.',
          'از دبستان بپرسید ثبت‌نام در منطقهٔ شما چطور است. اغلب چند مدرسه را فهرست می‌کنید. در مدرسهٔ پرطرفدار ممکن است قرعه‌کشی (loting) باشد.',
          'بین ۲۵ و ۳۱ مارس ثبت‌نام کنید، با فرم یا کدی که دبستان می‌دهد.',
        ],
      },
      links: [{ url: 'https://scholenopdekaart.nl/', title: { en: 'Scholen op de kaart (in Dutch)', fa: 'Scholen op de kaart (به هلندی)' } }],
      see: [{ href: '/articles/dutch-education-system-explained#levels', title: { en: 'What are vmbo, havo and vwo?', fa: 'vmbo، havo و vwo یعنی چه؟' } }],
    },
    {
      id: 'later',
      title: { en: 'Can my child change level later?', fa: 'بعداً می‌شود سطح را عوض کرد؟' },
      points: {
        en: [
          'In the first years: yes, with good marks. The school decides, so talk about it early.',
          'With a vmbo-gl or vmbo-tl diploma and one extra exam subject, your child can go on to havo. Choose that subject in time.',
          'With a havo diploma your child can go on to vwo, or to hbo.',
          'With an mbo diploma of level 4 your child can go on to hbo.',
        ],
        fa: [
          'در سال‌های اول: بله، با نمره‌های خوب. مدرسه تصمیم می‌گیرد، پس زود مطرحش کنید.',
          'با دیپلم vmbo-gl یا vmbo-tl و یک درس امتحانی اضافه، بچه می‌تواند به havo برود. آن درس را به‌موقع انتخاب کنید.',
          'با دیپلم havo می‌تواند به vwo یا hbo برود.',
          'با مدرک mbo سطح ۴ می‌تواند به hbo برود.',
        ],
      },
      links: [
        { url: 'https://www.nuffic.nl/en/education-systems/the-netherlands/primary-and-secondary-education', title: { en: 'The diplomas and what comes after', fa: 'مدرک‌ها و راه بعد از آن‌ها (به انگلیسی)' } },
        { url: 'https://www.nieuwsbrievenminocw.nl/actueel/nieuws/2021/07/07/doorstroomrecht-voor-leerlingen-met-een-vmbo-gl-tl--of-havodiploma', title: { en: 'The right to move up (in Dutch)', fa: 'حق رفتن به سطح بالاتر (به هلندی)' } },
      ],
    },
  ],
}
