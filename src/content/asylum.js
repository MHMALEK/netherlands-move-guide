/**
 * The order of an asylum procedure in the Netherlands, for applications from 12 June 2026, when the rules changed.
 * General information only: what happens in one case is for the lawyer. No dates are calculated here.
 * All text is `{ en, fa }`. `rule` is a legal time limit. Every claim follows the linked page or a page named in the text.
 */
import { stepIn } from './paths.js'

export const ASYLUM_STORAGE_KEY = 'hometo.checklist.v1.asylum'

const CHECKED = '2026-12-30'
const APPLY = 'https://ind.nl/en/residence-permits/asylum/apply-for-asylum-in-the-netherlands'
const APPLY_LINK = { url: APPLY, title: { en: 'IND: apply for asylum', fa: 'صفحهٔ IND: درخواست پناهندگی' } }

/** Shown above the plan, open for everyone. */
export const ASYLUM_HELP = [
  {
    id: 'lawyer',
    title: { en: 'Your lawyer', fa: 'وکیل شما' },
    text: {
      en: 'Usually free and arranged for you. Ask your lawyer first about anything in your own case.',
      fa: 'معمولاً رایگان است و برای شما تعیین می‌شود. هر سؤالی دربارهٔ پروندهٔ خودتان را اول از وکیل بپرسید.',
    },
    href: 'https://www.refugeehelp.nl/en/asylum-seeker/article/100496-this-is-what-the-lawyer-does-for-you-during-the-asylum-process',
  },
  {
    id: 'vluchtelingenwerk',
    title: { en: 'VluchtelingenWerk (Dutch Council for Refugees)', fa: 'VluchtelingenWerk (سازمان حمایت از پناهندگان)' },
    text: {
      en: 'Free help in many reception centres and towns. It is not part of the government.',
      fa: 'کمک رایگان در خیلی از کمپ‌ها و شهرها. بخشی از دولت نیست.',
    },
    href: 'https://www.vluchtelingenwerk.nl/en/locations',
  },
  {
    id: 'refugeehelp',
    title: { en: 'RefugeeHelp', fa: 'RefugeeHelp' },
    text: {
      en: 'Clear information for each part of the procedure, in several languages.',
      fa: 'اطلاعات روشن دربارهٔ هر مرحله، به چند زبان.',
    },
    href: 'https://www.refugeehelp.nl/en',
  },
]

export const UKRAINE_NOTE = {
  text: {
    en: 'Did you flee from Ukraine? Other rules apply. You do not go to Ter Apel, but register at a town hall.',
    fa: 'از اوکراین آمده‌اید؟ قانون‌های دیگری برای شماست. به Ter Apel نمی‌روید و در شهرداری ثبت‌نام می‌کنید.',
  },
  link: {
    url: 'https://ind.nl/en/ukraine/temporary-protection-directive-ukraine',
    title: { en: 'IND: Ukraine', fa: 'صفحهٔ IND: اوکراین' },
  },
}

export const ASYLUM_STAGES = [
  {
    id: 'apply',
    title: { en: 'Apply for asylum', fa: 'درخواست پناهندگی' },
    note: { en: 'the first days', fa: 'روزهای اول' },
    steps: [
      {
        id: 'asylum-report',
        title: { en: 'Report in person', fa: 'حضوری خودتان را معرفی کنید' },
        summary: {
          en: 'You can only apply in the Netherlands, in person. It is free.',
          fa: 'فقط داخل هلند و حضوری می‌توانید درخواست بدهید. رایگان است.',
        },
        deadline: { en: 'As soon as you are in the Netherlands.', fa: 'همین که وارد هلند شدید.' },
        howTo: {
          en: 'You came by land, or you are already in the country: go to the application centre in Ter Apel.\n\nYou came by plane or boat and have not passed border control: tell the border police (Koninklijke Marechaussee) that you want to ask for asylum. You apply at Schiphol.\n\nYou are under 18 and without your parents: go to Ter Apel. Nidos gives you a guardian.',
          fa: 'از راه زمین آمده‌اید یا همین حالا داخل کشور هستید: به مرکز درخواست در Ter Apel بروید.\n\nبا هواپیما یا کشتی آمده‌اید و از کنترل مرز رد نشده‌اید: به پلیس مرزی (Koninklijke Marechaussee) بگویید که پناهندگی می‌خواهید. درخواست شما در اسخیپول (Schiphol) ثبت می‌شود.\n\nزیر ۱۸ سال هستید و پدر و مادرتان همراهتان نیستند: به Ter Apel بروید. سازمان Nidos برای شما سرپرست تعیین می‌کند.',
        },
        officialLink: APPLY_LINK,
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-first-days',
        title: { en: 'Check everything that is written about you', fa: 'هر چیزی را که دربارهٔ شما نوشته می‌شود بررسی کنید' },
        summary: {
          en: 'The first part takes at most 3 days. What is written down now counts later.',
          fa: 'مرحلهٔ اول حداکثر ۳ روز طول می‌کشد. چیزی که حالا نوشته می‌شود بعداً مهم است.',
        },
        howTo: {
          en: 'You answer questions on a tablet, hand in documents, and sign your application.\n\nYou get a form with what they wrote about you. Is a name, a date or a country wrong? Say so before you sign.\n\nYou do not understand something: ask for an interpreter or for more explanation.\n\nIND staff with a green key cord give free general legal information. They do not advise on your own case.\n\nYou get a temporary document. Keep it with you until you have the W-document.',
          fa: 'روی تبلت به سؤال‌ها جواب می‌دهید، مدارک را تحویل می‌دهید و درخواست را امضا می‌کنید.\n\nفرمی می‌گیرید که اطلاعات شما در آن نوشته شده. اسم، تاریخ یا کشور اشتباه است؟ قبل از امضا بگویید.\n\nچیزی را نمی‌فهمید: مترجم یا توضیح بیشتر بخواهید.\n\nکارمندان IND با بند گردن سبز، اطلاعات حقوقی عمومی و رایگان می‌دهند. دربارهٔ پروندهٔ خود شما مشاوره نمی‌دهند.\n\nیک مدرک موقت می‌گیرید. تا وقتی W-document را بگیرید همراهتان باشد.',
        },
        officialLink: APPLY_LINK,
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-documents',
        title: { en: 'Hand in your documents and keep copies', fa: 'مدارک را تحویل بدهید و کپی نگه دارید' },
        summary: {
          en: 'Everything that shows who you are and what happened can help.',
          fa: 'هر چیزی که نشان بدهد چه کسی هستید و چه اتفاقی افتاده می‌تواند کمک کند.',
        },
        howTo: {
          en: 'Give the originals to IND in the first days. Make copies or photos of everything before that.\n\nDocuments that come later go through your lawyer, or by registered mail.\n\nDocuments in another language than Dutch, English, French or German need a translation. Ask your lawyer about this first.\n\nYou have no documents: tell IND why.',
          fa: 'اصل مدارک را همان روزهای اول به IND بدهید. قبل از آن از همه کپی یا عکس بگیرید.\n\nمدارکی که بعداً می‌رسد از راه وکیل یا با پست سفارشی فرستاده می‌شود.\n\nمدارکی که به هلندی، انگلیسی، فرانسوی یا آلمانی نیست ترجمه لازم دارد. دربارهٔ این اول از وکیل بپرسید.\n\nمدرکی ندارید: دلیلش را به IND بگویید.',
        },
        officialLink: {
          url: 'https://ind.nl/en/documents-for-your-asylum-application',
          title: { en: 'IND: documents for your application', fa: 'صفحهٔ IND: مدارک درخواست' },
        },
        checkedOn: CHECKED,
      },
    ],
  },
  {
    id: 'wait',
    title: { en: 'Interview and waiting', fa: 'مصاحبه و انتظار' },
    note: { en: 'IND decides within 6 months, and can add at most 6 more', fa: 'IND تا ۶ ماه تصمیم می‌گیرد و حداکثر ۶ ماه دیگر می‌تواند اضافه کند' },
    steps: [
      {
        id: 'asylum-lawyer',
        title: { en: 'Prepare the interview with your lawyer', fa: 'با وکیل برای مصاحبه آماده شوید' },
        summary: {
          en: 'In the standard procedure a lawyer is arranged for you, and meets you before the interview.',
          fa: 'در روند معمول، وکیلی برای شما تعیین می‌شود و قبل از مصاحبه شما را می‌بیند.',
        },
        deadline: { en: 'Before the interview.', fa: 'قبل از مصاحبه.' },
        howTo: {
          en: 'Tell your lawyer the whole story, also what is hard to talk about. What you tell them stays between you.\n\nThere are several procedures, and some are faster. Ask your lawyer: which procedure am I in, and which dates do I have to know?\n\nWrite down their name, phone number and email.',
          fa: 'همهٔ ماجرا را به وکیل بگویید، حتی چیزهایی که گفتنش سخت است. حرف‌های شما پیش او می‌ماند.\n\nچند نوع روند وجود دارد و بعضی سریع‌ترند. از وکیل بپرسید: پروندهٔ من در کدام روند است و کدام تاریخ‌ها را باید بدانم؟\n\nاسم، تلفن و ایمیل وکیل را بنویسید.',
        },
        officialLink: {
          url: 'https://www.refugeehelp.nl/en/asylum-seeker/article/100496-this-is-what-the-lawyer-does-for-you-during-the-asylum-process',
          title: { en: 'RefugeeHelp: what your lawyer does', fa: 'RefugeeHelp: وکیل چه کار می‌کند' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-interview',
        title: { en: 'Go to the interview and check the report', fa: 'به مصاحبه بروید و گزارش آن را بررسی کنید' },
        summary: {
          en: 'IND asks why you left. An independent interpreter translates.',
          fa: 'IND می‌پرسد چرا کشورتان را ترک کردید. یک مترجم مستقل ترجمه می‌کند.',
        },
        howTo: {
          en: 'You do not understand the interpreter well: say so at once.\n\nYou do not know an answer: say that you do not know. Do not guess.\n\nAfterwards you get a report. Go through it with your lawyer, who sends the corrections to IND. Ask your lawyer until which day that is possible.',
          fa: 'حرف مترجم را خوب نمی‌فهمید: همان لحظه بگویید.\n\nجوابی را نمی‌دانید: بگویید نمی‌دانم. حدس نزنید.\n\nبعد از مصاحبه گزارش آن را می‌گیرید. آن را با وکیل مرور کنید. وکیل اصلاح‌ها را برای IND می‌فرستد. از او بپرسید تا چه روزی وقت دارید.',
        },
        officialLink: APPLY_LINK,
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-work',
        title: { en: 'Find out whether you may work', fa: 'ببینید اجازهٔ کار دارید یا نه' },
        summary: {
          en: 'Often you can, once your application has been running for 6 months. Not everyone can.',
          fa: 'اغلب وقتی ۶ ماه از درخواست گذشته باشد می‌توانید. ولی نه برای همه.',
        },
        deadline: { en: 'From 6 months after your application.', fa: 'از ۶ ماه بعد از درخواست.' },
        howTo: {
          en: 'Your employer has to get a work permit (TWV) from UWV first. You need a valid W-document.\n\nSince 12 June 2026 some people may not work, for example people from a country that is seen as safe, or whose application another EU country has to handle.\n\nTell COA what you earn. You may have to pay part of it for your reception.\n\nVolunteer work is possible earlier, if the organisation has the right UWV form.',
          fa: 'کارفرما باید اول از UWV اجازهٔ کار (TWV) بگیرد. شما هم W-document معتبر لازم دارید.\n\nاز ۱۲ ژوئن ۲۰۲۶ بعضی‌ها اجازهٔ کار ندارند. مثلاً کسانی که از کشوری می‌آیند که «امن» حساب می‌شود، یا کسانی که کشور دیگری در اتحادیهٔ اروپا باید به پرونده‌شان رسیدگی کند.\n\nدرآمدتان را به COA بگویید. ممکن است بخشی از هزینهٔ اقامت در کمپ را بپردازید.\n\nکار داوطلبانه زودتر هم ممکن است، اگر آن سازمان فرم لازم را از UWV داشته باشد.',
        },
        officialLink: {
          url: 'https://www.rijksoverheid.nl/onderwerpen/asielbeleid/vraag-en-antwoord/mogen-asielzoekers-werken',
          title: { en: 'Government: may asylum seekers work? (Dutch)', fa: 'صفحهٔ دولت: کار در زمان انتظار (هلندی)' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-bsn',
        title: { en: 'Wait for the letter about your BSN', fa: 'منتظر نامهٔ مربوط به BSN بمانید' },
        summary: {
          en: 'You are registered after 6 months in the Netherlands, or earlier if you get a permit.',
          fa: 'بعد از ۶ ماه ماندن در هلند ثبت می‌شوید، یا زودتر اگر اقامت بگیرید.',
        },
        howTo: {
          en: 'You get an invitation by itself. You do not have to call or go there.\n\nTake your documents to that appointment, also birth and marriage certificates if you have them.',
          fa: 'دعوت‌نامه خودش می‌آید. لازم نیست زنگ بزنید یا مراجعه کنید.\n\nمدارکتان را به آن قرار ببرید. اگر شناسنامه و سند ازدواج دارید آن‌ها را هم ببرید.',
        },
        officialLink: {
          url: 'https://ind.nl/en/about-us/background-articles/registration-at-a-brp-registration-centre',
          title: { en: 'IND: registration and BSN', fa: 'صفحهٔ IND: ثبت‌نام و BSN' },
        },
        checkedOn: CHECKED,
      },
    ],
  },
  {
    id: 'permit',
    title: { en: 'If you get a permit', fa: 'اگر اقامت گرفتید' },
    note: { en: 'the first one has the shortest time limit', fa: 'کار اول کوتاه‌ترین مهلت را دارد' },
    steps: [
      {
        id: 'asylum-family',
        title: { en: 'Apply for your family to come', fa: 'برای آمدن خانواده درخواست بدهید' },
        summary: {
          en: 'With refugee status you have to apply within 3 months. Do not wait until all papers are there.',
          fa: 'اگر وضعیت شما «پناهنده» است باید تا ۳ ماه درخواست بدهید. منتظر کامل شدن مدارک نمانید.',
        },
        rule: { en: 'With refugee status: within 3 months of the decision', fa: 'با وضعیت پناهنده: تا ۳ ماه بعد از تصمیم' },
        deadline: {
          en: 'With refugee status: within 3 months of the positive decision. With subsidiary protection other rules apply.',
          fa: 'با وضعیت پناهنده: تا ۳ ماه بعد از جواب مثبت. برای حمایت فرعی قانون دیگری هست.',
        },
        howTo: {
          en: 'First look at which status you have. It is in the decision. For decisions since 12 June 2026 it is also on the back of your card: “vluchteling” (refugee) or “subsidiair beschermde” (subsidiary protection).\n\nRefugee: apply within 3 months, also when documents are missing or you do not know where your family is. You can send documents later.\n\nSubsidiary protection: IND can only say yes once your own positive decision is 2 years old, and you need enough income and a home of your own. If you are alone and under 18, only the 2 years count.\n\nIt is for the partner you are legally married to and for children under 18. If you were under 18 yourself: your parents, and brothers and sisters under 18. For others, ask your lawyer.\n\nAsk VluchtelingenWerk or your lawyer to help you in the first week after the decision.',
          fa: 'اول ببینید وضعیت شما کدام است. در نامهٔ تصمیم نوشته شده. اگر تصمیم بعد از ۱۲ ژوئن ۲۰۲۶ بوده، پشت کارت هم هست: «vluchteling» یعنی پناهنده و «subsidiair beschermde» یعنی حمایت فرعی.\n\nپناهنده: تا ۳ ماه درخواست بدهید، حتی اگر مدارک کم است یا نمی‌دانید خانواده‌تان کجاست. مدارک را بعداً هم می‌توانید بفرستید.\n\nحمایت فرعی: IND فقط وقتی می‌تواند جواب مثبت بدهد که ۲ سال از جواب مثبت خودتان گذشته باشد. درآمد کافی و خانهٔ مستقل هم لازم است. اگر تنها و زیر ۱۸ سال هستید، فقط شرط ۲ سال برای شماست.\n\nاین درخواست برای همسری است که رسماً با او ازدواج کرده‌اید و بچه‌های زیر ۱۸ سال. اگر خودتان زیر ۱۸ سال بوده‌اید: پدر و مادر، و خواهر و برادر زیر ۱۸ سال. برای بقیه از وکیل بپرسید.\n\nدر همان هفتهٔ اول بعد از تصمیم، از VluchtelingenWerk یا وکیل کمک بخواهید.',
        },
        officialLink: {
          url: 'https://ind.nl/en/residence-permits/asylum/asylum-family-reunification',
          title: { en: 'IND: asylum family reunification', fa: 'صفحهٔ IND: پیوستن خانواده' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-first-things',
        title: { en: 'Arrange the first things while you are at COA', fa: 'تا در کمپ COA هستید کارهای اول را انجام بدهید' },
        summary: {
          en: 'Residence card, registration, DigiD, bank account and child benefit.',
          fa: 'کارت اقامت، ثبت‌نام، DigiD، حساب بانکی و کمک‌هزینهٔ فرزند.',
        },
        deadline: { en: 'Before you move to your own home.', fa: 'قبل از رفتن به خانهٔ خودتان.' },
        howTo: {
          en: 'Collect your residence card from IND when the letter comes. Everyone in the family collects their own.\n\nThen: registration (BRP) and BSN, DigiD, and a bank account.\n\nYou have children: apply for child benefit (kinderbijslag) at once.\n\nYou live at COA and get a letter or a fine from the CAK or CJIB about health insurance: take it to the Infobalie. COA handles it.',
          fa: 'وقتی نامه آمد، کارت اقامت را از IND بگیرید. هر عضو خانواده باید خودش کارتش را بگیرد.\n\nبعد: ثبت‌نام (BRP) و BSN، DigiD و حساب بانکی.\n\nبچه دارید: همان موقع برای کمک‌هزینهٔ فرزند (kinderbijslag) درخواست بدهید.\n\nدر کمپ COA هستید و از CAK یا CJIB نامه یا جریمه دربارهٔ بیمه آمد: آن را به Infobalie ببرید. COA به آن رسیدگی می‌کند.',
        },
        officialLink: {
          url: 'https://www.mycoa.nl/en/my-future/i-have-a-residence-permit/what-should-i-arrange/you-must-arrange-this-immediately',
          title: { en: 'MyCOA: arrange this immediately', fa: 'MyCOA: کارهای فوری' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-home',
        title: { en: 'Get a home in a municipality', fa: 'خانه گرفتن در یک شهر' },
        summary: {
          en: 'COA links you to a municipality, and the municipality offers you one home.',
          fa: 'COA شما را به یک شهرداری معرفی می‌کند و شهرداری یک خانه پیشنهاد می‌دهد.',
        },
        howTo: {
          en: 'Tell COA early about work, study, family or medical care that ties you to a place. They ask about it in a conversation.\n\nYou can only refuse the home for a good reason that COA accepts. Refusing without one can have serious consequences, so talk to VluchtelingenWerk or your lawyer before you say no.\n\nIt can take months.',
          fa: 'اگر کار، تحصیل، خانواده یا درمان شما به شهر خاصی وابسته است، زود به COA بگویید. در یک گفت‌وگو دربارهٔ آن می‌پرسند.\n\nخانه را فقط با دلیل خوبی که COA بپذیرد می‌توانید رد کنید. رد کردن بدون دلیل پیامد جدی دارد. پس قبل از گفتن نه، با VluchtelingenWerk یا وکیل صحبت کنید.\n\nممکن است چند ماه طول بکشد.',
        },
        officialLink: {
          url: 'https://www.mycoa.nl/en/my-future/i-have-a-residence-permit/moving-into-your-own-accommodation',
          title: { en: 'MyCOA: your own home', fa: 'MyCOA: خانهٔ خودتان' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-move',
        title: { en: 'Move from the centre to your home', fa: 'از کمپ به خانه بروید' },
        summary: {
          en: 'On the day you leave, your own insurance has to start.',
          fa: 'از روزی که از کمپ می‌روید باید بیمهٔ خودتان شروع شود.',
        },
        rule: { en: 'Usually within 2 weeks of signing the rental contract', fa: 'معمولاً تا ۲ هفته بعد از امضای قرارداد اجاره' },
        deadline: {
          en: 'You usually have 2 weeks to move after you sign the rental contract.',
          fa: 'بعد از امضای قرارداد اجاره معمولاً ۲ هفته برای اسباب‌کشی وقت دارید.',
        },
        howTo: {
          en: 'Take out Dutch health insurance that starts on the day you leave COA.\n\nRegister your new address with the municipality.\n\nYou have no income: apply for social assistance (bijstand) at the municipality right away. It counts from the day you apply. Ask about a loan or help for furniture too.\n\nApply for rent allowance (huurtoeslag) and healthcare allowance (zorgtoeslag). COA helps you with this.\n\nAsk VluchtelingenWerk who helps you in your new town.',
          fa: 'بیمهٔ درمانی هلندی بگیرید که از روز رفتن از COA شروع شود.\n\nآدرس تازه را در شهرداری (gemeente) ثبت کنید.\n\nدرآمد ندارید: همان موقع از شهرداری کمک معیشتی (bijstand) بخواهید. از روز درخواست حساب می‌شود. دربارهٔ وام یا کمک برای وسایل خانه هم بپرسید.\n\nبرای کمک‌هزینهٔ اجاره (huurtoeslag) و بیمه (zorgtoeslag) درخواست بدهید. COA کمک می‌کند.\n\nاز VluchtelingenWerk بپرسید در شهر تازه چه کسی به شما کمک می‌کند.',
        },
        officialLink: {
          url: 'https://www.refugeehelp.nl/en/status-holder/article/100005-you-move-from-the-reception-centre-into-your-home',
          title: { en: 'RefugeeHelp: moving to your home', fa: 'RefugeeHelp: رفتن به خانه' },
        },
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-integration',
        title: { en: 'Civic integration (inburgering)', fa: 'دورهٔ ادغام (inburgering)' },
        summary: {
          en: 'Learning Dutch and how things work here. DUO writes to you.',
          fa: 'یاد گرفتن زبان هلندی و آشنایی با جامعه. DUO برای شما نامه می‌فرستد.',
        },
        rule: { en: '3 years, from the date in the DUO letter', fa: '۳ سال، از تاریخی که در نامهٔ DUO نوشته' },
        deadline: {
          en: 'You have 3 years. The second letter from DUO gives the start date.',
          fa: '۳ سال وقت دارید. تاریخ شروع در نامهٔ دوم DUO نوشته شده است.',
        },
        howTo: {
          en: 'The municipality invites you for a talk and makes a plan with you (PIP). Tell them about your work, your diplomas and your health.\n\nIf something stops you from learning, such as illness, tell the municipality and DUO early.',
          fa: 'شهرداری شما را برای گفت‌وگو دعوت می‌کند و با شما برنامه‌ای (PIP) می‌نویسد. از کار، مدرک تحصیلی و وضعیت سلامتی‌تان بگویید.\n\nاگر چیزی مثل بیماری جلوی یادگیری شما را می‌گیرد، زود به شهرداری و DUO بگویید.',
        },
        officialLink: {
          url: 'https://www.inburgeren.nl/en/integration-in-the-netherlands/',
          title: { en: 'DUO: civic integration', fa: 'صفحهٔ DUO: inburgering' },
        },
        see: { href: '/dutch', title: { en: 'Plan: Dutch, up to the exam', fa: 'برنامه: هلندی، تا امتحان' } },
        checkedOn: CHECKED,
      },
      {
        id: 'asylum-renew',
        title: { en: 'Extend your permit in time', fa: 'اقامت را به‌موقع تمدید کنید' },
        summary: {
          en: 'The end date is on your card. The permit is given for 3 years.',
          fa: 'تاریخ پایان روی کارت نوشته شده. اقامت برای ۳ سال داده می‌شود.',
        },
        rule: { en: 'Before the end date on your card', fa: 'قبل از تاریخ پایان روی کارت' },
        deadline: {
          en: 'You can apply from 3 months before the end date. Do it before that date.',
          fa: 'از ۳ ماه قبل از تاریخ پایان می‌توانید درخواست بدهید. قبل از آن تاریخ انجام بدهید.',
        },
        howTo: {
          en: 'You want to travel: with a refugee passport you may not go to the country you fled from. Talk to a lawyer before you go there in any other way, or stay abroad for a long time. It can affect your permit.',
          fa: 'می‌خواهید سفر کنید: با پاسپورت پناهندگی اجازه ندارید به کشوری که از آن فرار کرده‌اید بروید. قبل از این‌که از راه دیگری به آنجا بروید یا مدت طولانی خارج از هلند بمانید، با وکیل صحبت کنید. ممکن است روی اقامت شما اثر بگذارد.',
        },
        officialLink: {
          url: 'https://ind.nl/en/your-asylum-residence-permit',
          title: { en: 'IND: your asylum permit', fa: 'صفحهٔ IND: اقامت پناهندگی شما' },
        },
        checkedOn: CHECKED,
      },
    ],
  },
  {
    id: 'refused',
    title: { en: 'If IND says no', fa: 'اگر جواب IND منفی بود' },
    note: { en: 'the time is short, so call your lawyer the same day', fa: 'وقت کم است، همان روز به وکیل زنگ بزنید' },
    steps: [
      {
        id: 'asylum-appeal',
        title: { en: 'Call your lawyer about an appeal', fa: 'برای اعتراض به وکیل زنگ بزنید' },
        summary: {
          en: 'A court can look at the decision. Your lawyer sends the appeal.',
          fa: 'دادگاه می‌تواند تصمیم را بررسی کند. وکیل اعتراض (beroep) را می‌فرستد.',
        },
        rule: { en: 'Usually 1 or 2 weeks. The letter gives the exact time', fa: 'معمولاً ۱ یا ۲ هفته. مدت دقیق در نامه نوشته شده' },
        deadline: {
          en: 'Usually 1 week in the faster procedures and 2 weeks in the others. The decision letter says what counts for you.',
          fa: 'در روندهای سریع معمولاً ۱ هفته و در بقیه ۲ هفته. مدتی که برای شماست در نامهٔ تصمیم نوشته شده.',
        },
        howTo: {
          en: 'Send your lawyer the letter the same day.\n\nAsk: until which day can we appeal, and may I stay in the Netherlands while the court decides? The answer to that is not always yes.\n\nAn appeal in an asylum case is free.\n\nYou can also appeal if you got subsidiary protection but think you should have refugee status.\n\nYou cannot reach your lawyer: go to VluchtelingenWerk at once.',
          fa: 'همان روز نامه را برای وکیل بفرستید.\n\nبپرسید: تا چه روزی می‌توانیم اعتراض کنیم؟ و آیا تا جواب دادگاه می‌توانم در هلند بمانم؟ جواب این سؤال همیشه مثبت نیست.\n\nاعتراض در پروندهٔ پناهندگی رایگان است.\n\nاگر حمایت فرعی گرفته‌اید ولی فکر می‌کنید باید وضعیت پناهنده داشته باشید، برای آن هم می‌توانید اعتراض کنید.\n\nوکیل جواب نمی‌دهد: فوراً پیش VluchtelingenWerk بروید.',
        },
        officialLink: {
          url: 'https://www.refugeehelp.nl/en/asylum-seeker/article/100146-if-the-ind-rejects-your-asylum-application-you-can-appeal-to-the-court',
          title: { en: 'RefugeeHelp: appeal to the court', fa: 'RefugeeHelp: اعتراض در دادگاه' },
        },
        checkedOn: CHECKED,
      },
    ],
  },
]

export const ASYLUM_STEPS = ASYLUM_STAGES.flatMap((stage) => stage.steps)

export const asylumStages = (language) =>
  ASYLUM_STAGES.map((stage) => ({ ...stage, steps: stage.steps.map((step) => stepIn(step, language)) }))
