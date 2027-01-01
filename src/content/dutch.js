/**
 * Learning Dutch from the first word to the integration diploma: what to do, and when. A plan of its own, because it counts
 * to an exam and not from the day someone arrived. The why stands in the articles, each step links to one with `see`.
 * After the diploma it hands over to /stay. `rule` is an official time limit, never a suggestion of ours.
 * All text is `{ en, fa }`, without amounts of money.
 * Check again each January: the waiting time for results, and what changes in the integration law.
 */
import { stepIn } from './paths.js'

export const DUTCH_STORAGE_KEY = 'hometo.checklist.v1.dutch'
export const DUTCH_CHECKED = '2027-01-01'
export const DUTCH_TITLE = { en: 'Learning Dutch, up to the exam', fa: 'یادگیری هلندی، تا امتحان' }

const DUO = 'https://www.inburgeren.nl'
const see = (path, en, fa) => ({ href: `/articles/${path}`, title: { en, fa } })

/** What is different per person. Read, not ticked. */
export const DUTCH_KINDS = [
  {
    id: 'partner',
    title: { en: 'You came for your partner or family', fa: 'برای همسر یا خانواده آمده‌اید' },
    text: {
      en: 'Is your partner Dutch, or here for good? Then you usually have to integrate within 3 years, mostly at level B1. You choose the course and pay it yourself, or with a loan from DUO.',
      fa: 'همسرتان هلندی یا اینجا ماندگار است؟ پس معمولاً باید در ۳ سال inburgering را بگذرانید، بیشتر در سطح B1. کلاس را خودتان انتخاب و پرداخت می‌کنید، یا با وام DUO.',
    },
    link: { url: `${DUO}/en/integration-in-the-netherlands/`, title: { en: 'DUO: integration', fa: 'DUO: inburgering (به انگلیسی)' } },
  },
  {
    id: 'asylum',
    title: { en: 'You have an asylum permit', fa: 'اقامت پناهندگی دارید' },
    text: {
      en: 'You have to integrate, and the municipality arranges and pays the course. You get no fine for being late, but you do have to go on.',
      fa: 'باید inburgering را بگذرانید و شهرداری کلاس را ترتیب می‌دهد و پولش را می‌پردازد. برای دیر کردن جریمه نمی‌شوید، ولی باید ادامه بدهید.',
    },
    link: { url: `${DUO}/en/paying-for-integration/`, title: { en: 'DUO: who pays', fa: 'DUO: چه کسی می‌پردازد (به انگلیسی)' } },
  },
  {
    id: 'work-study',
    title: { en: 'You came for work or study', fa: 'برای کار یا تحصیل آمده‌اید' },
    text: {
      en: 'You do not have to, and neither does your partner. Want to stay longer than 5 years? Then both of you usually need the exam at level A2 for permanent residence or a passport. Start in your first year, without pressure.',
      fa: 'نه شما مجبورید و نه همسرتان. می‌خواهید بیشتر از ۵ سال بمانید؟ پس معمولاً هر دو برای اقامت دائم یا پاسپورت به امتحان سطح A2 نیاز دارید. از سال اول بدون فشار شروع کنید.',
    },
    link: {
      url: 'https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/civic-integration-for-more-secure-residence-permit',
      title: { en: 'IND: the exam for a stronger permit', fa: 'IND: امتحان برای اقامت قوی‌تر (به انگلیسی)' },
    },
  },
  {
    id: 'eu',
    title: { en: 'You are an EU citizen', fa: 'شهروند اتحادیهٔ اروپا هستید' },
    text: {
      en: 'You never have to. Only for a Dutch passport do you usually need the exam. In your first 3 years here you can borrow money for a course from DUO.',
      fa: 'هیچ‌وقت مجبور نیستید. فقط برای پاسپورت هلندی معمولاً امتحان لازم است. در ۳ سال اول اینجا می‌توانید برای کلاس از DUO وام بگیرید.',
    },
    link: { url: `${DUO}/inburgeren-betalen/lenen-bij-duo.jsp`, title: { en: 'DUO: borrowing (in Dutch)', fa: 'DUO: وام گرفتن (به هلندی)' } },
  },
]

export const DUTCH_STAGES = [
  {
    id: 'before',
    title: { en: 'Before you come', fa: 'قبل از آمدن' },
    note: { en: 'Already here? Skip this part.', fa: 'همین حالا اینجا هستید؟ از این بخش رد شوید.' },
    steps: [
      {
        id: 'dutch-abroad',
        title: { en: 'Coming for your partner? See if you need the exam abroad', fa: 'پیش همسر می‌آیید؟ ببینید امتحان خارج لازم است یا نه' },
        summary: { en: 'Many people do not, because of their nationality or their partner’s permit.', fa: 'خیلی‌ها لازم ندارند، به خاطر ملیت خودشان یا اقامت همسرشان.' },
        howTo: {
          en: 'Coming for work or study? Then you do not need it.\n\nDo you need it? Learn with the free official package, register with DUO, and make an appointment at the Dutch embassy.',
          fa: 'برای کار یا تحصیل می‌آیید؟ پس لازم نیست.\n\nلازم دارید؟ با بستهٔ رسمی رایگان بخوانید، در DUO ثبت‌نام کنید و از سفارت هلند وقت بگیرید.',
        },
        officialLink: { url: 'https://ind.nl/en/civic-integration-exam-abroad', title: { en: 'IND: the exam abroad', fa: 'IND: امتحان خارج از هلند (به انگلیسی)' } },
        see: see('integration-exam-abroad', 'The exam abroad: who, what and how', 'امتحان خارج: چه کسی، چه چیزی و چطور'),
      },
      {
        id: 'dutch-abroad-visa',
        title: { en: 'Passed the exam abroad? Apply for your visa', fa: 'امتحان خارج را قبول شدید؟ برای ویزا درخواست بدهید' },
        summary: { en: 'The result does not stay valid for long.', fa: 'نتیجه مدت زیادی معتبر نیست.' },
        rule: { en: 'Within 1 year of the result', fa: 'تا ۱ سال بعد از نتیجه' },
        howTo: {
          en: 'Send the PDF with the result along with the application. Collect your other papers while you learn, because those take time too.',
          fa: 'PDF نتیجه را با درخواست بفرستید. مدارک دیگر را همان وقتی که درس می‌خوانید جمع کنید، چون آن‌ها هم وقت می‌برد.',
        },
        officialLink: { url: 'https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner', title: { en: 'IND: permit for a partner', fa: 'IND: اقامت همسر (به انگلیسی)' } },
        see: { href: '/partner', title: { en: 'Plan: coming for your partner', fa: 'برنامه: آمدن پیش همسر' } },
      },
      {
        id: 'dutch-first-words',
        title: { en: 'Learn your first words at home', fa: 'اولین کلمه‌ها را در خانه یاد بگیرید' },
        summary: { en: 'Good for everyone. 15 minutes a day is enough.', fa: 'برای همه خوب است. روزی ۱۵ دقیقه کافی است.' },
        howTo: {
          en: 'Numbers, days, greeting, shopping, your name and address. With these your first weeks are easier.',
          fa: 'عددها، روزها، سلام و احوال‌پرسی، خرید، اسم و آدرس خودتان. با همین‌ها هفته‌های اول راحت‌تر می‌شود.',
        },
        officialLink: { url: 'https://english.naarnederland.nl/self-study-package', title: { en: 'Free self-study package', fa: 'بستهٔ خودآموز رایگان (به انگلیسی)' } },
        see: see('learn-dutch#online', 'Free at home, online', 'رایگان در خانه، اینترنتی'),
      },
    ],
  },
  {
    id: 'start',
    title: { en: 'Your first months here', fa: 'ماه‌های اول در هلند' },
    note: { en: 'First find out if you have to. Then choose a course.', fa: 'اول ببینید مجبورید یا نه. بعد کلاس انتخاب کنید.' },
    steps: [
      {
        id: 'dutch-must',
        title: { en: 'Find out if you have to integrate', fa: 'ببینید باید inburgering را بگذرانید یا نه' },
        summary: { en: 'If you have to, DUO sends you a letter.', fa: 'اگر باید، DUO نامه می‌فرستد.' },
        howTo: {
          en: 'The letter can take up to 8 weeks after you have a BSN, a permit and a registered address. Do you think you have to, and is there no letter after that? Ask DUO.\n\nIf you do not have to, you choose your own speed.',
          fa: 'نامه ممکن است تا ۸ هفته بعد از گرفتن BSN، اقامت و ثبت آدرس طول بکشد. فکر می‌کنید باید، و بعد از آن نامه‌ای نیامده؟ از DUO بپرسید.\n\nاگر مجبور نیستید، سرعت را خودتان انتخاب می‌کنید.',
        },
        officialLink: { url: `${DUO}/en/integration-in-the-netherlands/`, title: { en: 'DUO: integration', fa: 'DUO: inburgering (به انگلیسی)' } },
        see: see('do-i-have-to-integrate', 'Who has to, and who does not?', 'چه کسی باید و چه کسی نه؟'),
      },
      {
        id: 'dutch-plan',
        title: { en: 'Got the letter? Make your plan with the municipality', fa: 'نامه آمد؟ با شهرداری برنامه بنویسید' },
        summary: { en: 'A talk, a test, and then a plan (PIP) with your route and exams.', fa: 'یک گفت‌وگو، یک آزمون، و بعد برنامه‌ای (PIP) با مسیر و امتحان‌های شما.' },
        rule: { en: 'You have 3 years. A second letter gives the start date', fa: '۳ سال وقت دارید. نامهٔ دوم تاریخ شروع را می‌گوید' },
        howTo: {
          en: 'Say what you want: which work, which study, and what makes learning hard, such as children or illness. Bring your diplomas.\n\nPut the end date in your phone, and a reminder a year before.',
          fa: 'بگویید چه می‌خواهید: چه کاری، چه درسی، و چه چیزی یادگیری را سخت می‌کند، مثل بچه یا بیماری. مدرک‌های تحصیلی را ببرید.\n\nتاریخ پایان را در گوشی بگذارید، با یادآوری از یک سال قبل.',
        },
        officialLink: { url: `${DUO}/en/integration-in-the-netherlands/`, title: { en: 'DUO: the letter and the plan', fa: 'DUO: نامه و برنامه (به انگلیسی)' } },
        see: see('do-i-have-to-integrate#routes', 'What happens, and which route?', 'چه می‌شود و کدام مسیر؟'),
      },
      {
        id: 'dutch-course',
        title: { en: 'Start with lessons', fa: 'کلاس را شروع کنید' },
        summary: { en: 'Free near your home, or at a school. Both together works best.', fa: 'رایگان نزدیک خانه، یا در مدرسهٔ زبان. هر دو با هم بهتر است.' },
        howTo: {
          en: 'Ask at the library or Taalhuis what is free for you. For a school, compare two or three and take a trial lesson.\n\nDo you have to integrate? First your plan, then the contract with a school.',
          fa: 'در کتابخانه یا Taalhuis بپرسید چه چیزی برای شما رایگان است. برای مدرسه، دو سه تا را مقایسه کنید و جلسهٔ آزمایشی بروید.\n\nباید inburgering را بگذرانید؟ اول برنامه، بعد قرارداد با مدرسه.',
        },
        officialLink: { url: 'https://www.zoekinburgerschool.nl/', title: { en: 'Find an approved school (in Dutch)', fa: 'مدرسهٔ تأییدشده پیدا کنید (به هلندی)' } },
        see: see('learn-dutch#school', 'How do I choose a school?', 'چطور مدرسه انتخاب کنم؟'),
      },
    ],
  },
  {
    id: 'learn',
    title: { en: 'While you learn', fa: 'وقتی یاد می‌گیرید' },
    note: { en: 'For most people 1 to 3 years.', fa: 'برای بیشتر مردم ۱ تا ۳ سال.' },
    steps: [
      {
        id: 'dutch-speak',
        title: { en: 'Speak Dutch every week', fa: 'هر هفته هلندی حرف بزنید' },
        summary: { en: 'With a volunteer, at work or in the neighbourhood.', fa: 'با یک داوطلب، سر کار یا در محله.' },
        howTo: {
          en: 'A language coach is free or costs little, near you or online.\n\nAsk people to keep speaking Dutch with you, and choose one place where you never switch to English.',
          fa: 'مربی زبان رایگان است یا هزینهٔ کمی دارد، نزدیک خانه یا اینترنتی.\n\nاز مردم بخواهید با شما هلندی حرف بزنند، و یک جا را انتخاب کنید که هیچ‌وقت به انگلیسی برنگردید.',
        },
        officialLink: { url: 'https://www.hetbegintmettaal.nl/nieuwkomers/', title: { en: 'Find a language coach (in Dutch)', fa: 'مربی زبان پیدا کنید (به هلندی)' } },
        see: see('learn-dutch#speak', 'How do I get people to speak Dutch with me?', 'چطور با مردم هلندی حرف بزنم؟'),
      },
      {
        id: 'dutch-try',
        title: { en: 'Try a practice exam', fa: 'یک امتحان تمرینی بدهید' },
        summary: { en: 'Free and online. You see which part needs the most work.', fa: 'رایگان و اینترنتی. می‌بینید کدام بخش بیشتر کار دارد.' },
        howTo: {
          en: 'Do it after a few months, and again each half year. Is level A2 easy? Then think about B1.',
          fa: 'بعد از چند ماه بدهید، و هر نیم سال دوباره. سطح A2 آسان است؟ پس به B1 فکر کنید.',
        },
        officialLink: { url: `${DUO}/examen-doen/oefenen.jsp`, title: { en: 'DUO: practice exams (in Dutch)', fa: 'DUO: امتحان تمرینی (به هلندی)' } },
        see: see('integration-exam#practise', 'How do I practise, and am I ready?', 'چطور تمرین کنم و آماده‌ام؟'),
      },
      {
        id: 'dutch-extra-time',
        title: { en: 'Running late? Ask for extra time', fa: 'دیر می‌شود؟ وقت اضافه بخواهید' },
        summary: { en: 'Only if you have to integrate. For example after illness or a baby.', fa: 'فقط اگر مجبور به inburgering هستید. مثلاً بعد از بیماری یا بچه‌دار شدن.' },
        howTo: {
          en: 'Do not wait for the last months. Keep proof, such as a letter from your school or your child’s birth certificate.',
          fa: 'منتظر ماه‌های آخر نمانید. مدرک نگه دارید، مثل نامهٔ مدرسهٔ زبان یا سند تولد بچه.',
        },
        officialLink: { url: `${DUO}/en/extra-time/`, title: { en: 'DUO: extra time', fa: 'DUO: وقت اضافه (به انگلیسی)' } },
        see: see('do-i-have-to-integrate#late', 'I will not make it in 3 years', 'به ۳ سال نمی‌رسم'),
      },
    ],
  },
  {
    id: 'exam',
    title: { en: 'The exams', fa: 'امتحان‌ها' },
    note: { en: 'Start about a year before you need the diploma. This is our suggestion, not a rule.', fa: 'حدود یک سال قبل از زمانی که دیپلم لازم دارید شروع کنید. این پیشنهاد ماست، نه قانون.' },
    steps: [
      {
        id: 'dutch-list',
        title: { en: 'Write down which exams you need', fa: 'بنویسید کدام امتحان‌ها لازم است' },
        summary: { en: 'Mijn Inburgering shows your parts and level.', fa: 'Mijn Inburgering بخش‌ها و سطح شما را نشان می‌دهد.' },
        howTo: {
          en: 'Do you not have to integrate? Then it is usually 4 language exams at A2, society (KNM) and work (ONA).\n\nCheck if a diploma or your job lets you skip a part.',
          fa: 'مجبور به inburgering نیستید؟ پس معمولاً ۴ امتحان زبان در سطح A2، جامعه (KNM) و کار (ONA) است.\n\nببینید مدرک تحصیلی یا کارتان شما را از بخشی معاف می‌کند یا نه.',
        },
        officialLink: { url: `${DUO}/en/taking-the-integration-exam/`, title: { en: 'DUO: which exams', fa: 'DUO: کدام امتحان‌ها (به انگلیسی)' } },
        see: see('integration-exam#which', 'Which exams do I need?', 'من به کدام امتحان‌ها نیاز دارم؟'),
      },
      {
        id: 'dutch-register',
        title: { en: 'Register, part by part', fa: 'بخش به بخش ثبت‌نام کنید' },
        summary: { en: 'It can take more than 6 weeks before there is a place.', fa: 'ممکن است بیشتر از ۶ هفته طول بکشد تا جا باشد.' },
        howTo: {
          en: 'Do speaking, writing and ONA early: for those you wait longest. About 16 weeks for the result of speaking and writing at A2.\n\nThat leaves time to do a part again.',
          fa: 'حرف زدن، نوشتن و ONA را زود بدهید: برای این‌ها بیشتر از همه صبر می‌کنید. نتیجهٔ حرف زدن و نوشتن در A2 حدود ۱۶ هفته طول می‌کشد.\n\nاین‌طور برای دوباره امتحان دادن هم وقت می‌ماند.',
        },
        officialLink: { url: `${DUO}/en/taking-the-integration-exam/registering.jsp`, title: { en: 'DUO: registering', fa: 'DUO: ثبت‌نام (به انگلیسی)' } },
        see: see('integration-exam#register', 'Registering, and the day itself', 'ثبت‌نام و روز امتحان'),
      },
    ],
  },
  {
    id: 'after',
    title: { en: 'After you pass', fa: 'بعد از قبولی' },
    note: { en: 'The diploma counts for permanent residence and for the passport.', fa: 'دیپلم هم برای اقامت دائم و هم برای پاسپورت حساب است.' },
    steps: [
      {
        id: 'dutch-diploma',
        title: { en: 'Download your diploma and keep it', fa: 'دیپلم را دانلود کنید و نگه دارید' },
        summary: { en: 'It is digital and free, in Mijn Diploma’s.', fa: 'دیجیتال و رایگان است، در Mijn Diploma’s.' },
        howTo: {
          en: 'You need it again when you apply, perhaps years later. Put it on your CV as well.',
          fa: 'موقع درخواست دوباره لازم می‌شود، شاید سال‌ها بعد. در رزومه هم بنویسید.',
        },
        officialLink: { url: `${DUO}/examen-doen/diploma.jsp`, title: { en: 'DUO: the diploma (in Dutch)', fa: 'DUO: دیپلم (به هلندی)' } },
        see: see('integration-exam#result', 'The result and the diploma', 'نتیجه و دیپلم'),
      },
      {
        id: 'dutch-stay',
        title: { en: 'Look at permanent residence and the passport', fa: 'اقامت دائم و پاسپورت را ببینید' },
        summary: { en: 'The exam is one condition. Your years here and your income count too.', fa: 'امتحان یکی از شرط‌هاست. سال‌های زندگی اینجا و درآمد هم مهم است.' },
        howTo: {
          en: 'Most people can apply after 5 years in a row. Our other plan takes you through it step by step.',
          fa: 'بیشتر مردم بعد از ۵ سال پیاپی می‌توانند درخواست بدهند. برنامهٔ دیگر ما قدم به قدم آن را نشان می‌دهد.',
        },
        officialLink: {
          url: 'https://ind.nl/en/replace-extend-renew-and-change/permanent-residency/permanent-residence-permit',
          title: { en: 'IND: permanent residence', fa: 'IND: اقامت دائم (به انگلیسی)' },
        },
        see: { href: '/stay', title: { en: 'Plan: permanent residence and Dutch passport', fa: 'برنامه: اقامت دائم و پاسپورت هلندی' } },
      },
    ],
  },
].map((stage) => ({ ...stage, steps: stage.steps.map((step) => ({ ...step, checkedOn: DUTCH_CHECKED })) }))

export const DUTCH_STEPS = DUTCH_STAGES.flatMap((stage) => stage.steps)

export const dutchStages = (language) => DUTCH_STAGES.map((stage) => ({ ...stage, steps: stage.steps.map((step) => stepIn(step, language)) }))
