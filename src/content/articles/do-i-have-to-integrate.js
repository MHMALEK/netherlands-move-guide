/**
 * Who has to integrate. Wet inburgering 2021, art. 3, and Besluit inburgering 2021, art. 2.2 (the temporary purposes).
 * That list is not the IND list of temporary purposes for naturalisation: a highly skilled migrant is temporary here and not there.
 * Turkish citizens: rijksoverheid.nl (have to since 1 January 2022). The English government.nl page that exempts them is older.
 * Check again: the fines each January, and in 2027 the new extra time for people who work 28 hours or have no childcare
 * (announced 5 November 2026 for the first half of 2027, not in force on 1 January 2027).
 */
const DUO = 'https://www.inburgeren.nl/en'
const START = `${DUO}/integration-in-the-netherlands`

export default {
  slug: 'do-i-have-to-integrate',
  checked: '2027-01-01',
  figures: 2027,
  title: { en: 'Inburgering: do I have to do the integration exam?', fa: 'اینبورخرینگ (inburgering): آیا باید امتحان بدهم؟' },
  summary: {
    en: 'Who has to, who does not, the three routes, extra time, and the fine if you are late.',
    fa: 'چه کسی باید، چه کسی لازم نیست، سه مسیر، وقت اضافه، و جریمهٔ دیر کردن.',
  },
  short: {
    en: [
      'Usually yes, if you came for a partner or family who lives here for good, or have an asylum permit. DUO writes to you.',
      'Usually no, if you are an EU citizen, or came for work or study. The same goes for the family of someone who is here for work or study.',
      'Do you not have to? For permanent residence or a Dutch passport you usually still need the exam later.',
      'If you have to, you get 3 years. First the municipality makes a plan with you.',
      'Not going to make it? Ask for extra time before the 3 years end. It can save you a fine.',
    ],
    fa: [
      'معمولاً بله، اگر برای همسر یا خانواده‌ای آمده‌اید که اینجا ماندگار است، یا اقامت پناهندگی دارید. DUO به شما نامه می‌دهد.',
      'معمولاً نه، اگر شهروند اتحادیهٔ اروپا هستید یا برای کار یا تحصیل آمده‌اید. خانوادهٔ کسی که برای کار یا تحصیل اینجاست هم همین‌طور.',
      'مجبور نیستید؟ برای اقامت دائم یا پاسپورت هلندی معمولاً بعداً باز هم به امتحان نیاز دارید.',
      'اگر مجبور باشید ۳ سال وقت دارید. اول شهرداری با شما برنامه می‌نویسد.',
      'به موقع نمی‌رسید؟ قبل از تمام شدن ۳ سال وقت اضافه بخواهید. شاید جلوی جریمه را بگیرد.',
    ],
  },
  read: [{ url: `${DUO}/`, title: { en: 'DUO: integration, with a plan you make yourself', fa: 'سایت DUO دربارهٔ inburgering (به انگلیسی، بخشی به فارسی)' } }],
  also: 'inburgering inburgeren civic integration obligation duty exempt exemption DUO letter PIP B1 route onderwijsroute Z-route fine boete extra time highly skilled migrant partner family asylum EU citizen Turkish turkey اینبورخرینگ اینبرخرینگ ادغام اجباری معاف معافیت نامه DUO جریمه وقت اضافه هایلی اسکیلد همسر پناهنده ترکیه مهلت',
  sections: [
    {
      id: 'yes',
      title: { en: 'Who has to?', fa: 'چه کسی باید؟' },
      points: {
        en: [
          'You are between 18 and the state pension age (AOW), not an EU, EEA or Swiss citizen, and have a permit to stay for good.',
          'In practice: you joined a partner or family member who is Dutch or lives here for good, or you have an asylum permit.',
          'Spiritual leaders who come here to work, such as an imam or a pastor, have to as well.',
          'Turkish citizens have to since 2022. Did you already live here with a permit on 1 January 2022? Then not.',
          'You did not need the exam abroad because of your nationality, for example American or British? You may still have to integrate here.',
          'The letter from DUO decides. It can come up to 8 weeks after you have a BSN, a permit and a registered address.',
        ],
        fa: [
          'بین ۱۸ سال و سن بازنشستگی (AOW) هستید، شهروند اتحادیهٔ اروپا، EEA یا سوئیس نیستید، و اقامت برای ماندن دارید.',
          'در عمل: پیش همسر یا خانواده‌ای آمده‌اید که هلندی است یا اینجا ماندگار است، یا اقامت پناهندگی دارید.',
          'رهبران دینی که برای کار می‌آیند، مثل امام یا کشیش، هم باید بگذرانند.',
          'شهروندان ترکیه از ۲۰۲۲ باید بگذرانند. در ۱ ژانویهٔ ۲۰۲۲ با اقامت اینجا بودید؟ پس نه.',
          'به خاطر ملیت، مثلاً آمریکایی یا بریتانیایی، امتحان خارج را لازم نداشتید؟ شاید اینجا باز هم باید inburgering را بگذرانید.',
          'نامهٔ DUO تعیین می‌کند. ممکن است تا ۸ هفته بعد از گرفتن BSN، اقامت و ثبت آدرس برسد.',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/immigratie-naar-nederland/moet-ik-als-nieuwkomer-inburgeren', title: { en: 'Government: who has to? (in Dutch)', fa: 'دولت هلند: چه کسی باید؟ (به هلندی)' } },
        { url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/immigratie-naar-nederland/inburgeren-turkse-nationaliteit', title: { en: 'With Turkish nationality (in Dutch)', fa: 'با تابعیت ترکیه (به هلندی)' } },
      ],
      see: [{ href: '/letters', title: { en: 'I got a letter: what does it want?', fa: 'نامه گرفته‌ام: چه می‌خواهد؟' } }],
    },
    {
      id: 'no',
      title: { en: 'Who does not have to?', fa: 'چه کسی لازم نیست؟' },
      points: {
        en: [
          'EU, EEA and Swiss citizens, and family who live here with them under EU law.',
          'You are here for work or study: highly skilled migrant, EU Blue Card, employee, own business, researcher, orientation year, student.',
          'You are the partner or child of someone with such a permit.',
          'You lived here for 8 years or longer at school age, or have a Dutch diploma from education in Dutch.',
          'If your permit changes, this can change too. For example: you were a student, and now you stay with your Dutch partner.',
        ],
        fa: [
          'شهروندان اتحادیهٔ اروپا، EEA و سوئیس، و خانواده‌ای که طبق قانون اروپا با آن‌ها اینجا زندگی می‌کند.',
          'برای کار یا تحصیل اینجا هستید: هایلی اسکیلد، بلوکارت، کارمند، کسب‌وکار خودتان، پژوهشگر، سال جست‌وجوی کار، دانشجو.',
          'همسر یا فرزند کسی با چنین اقامتی هستید.',
          'در سن مدرسه ۸ سال یا بیشتر اینجا زندگی کرده‌اید، یا مدرک هلندی از آموزش به زبان هلندی دارید.',
          'اگر اقامت شما عوض شود، این هم ممکن است عوض شود. مثلاً دانشجو بودید و حالا پیش همسر هلندی خود می‌مانید.',
        ],
      },
      links: [
        { url: 'https://ind.nl/en/temporary-residence-purposes-under-the-civic-integration-act', title: { en: 'IND: the list of permits that count as temporary here', fa: 'IND: فهرست اقامت‌هایی که اینجا موقت حساب می‌شود (به انگلیسی)' } },
        { url: `${DUO}/fewer-or-no-exams/`, title: { en: 'DUO: fewer or no exams', fa: 'DUO: امتحان کمتر یا بدون امتحان (به انگلیسی)' } },
      ],
    },
    {
      id: 'later',
      title: { en: 'I do not have to. Should I do it anyway?', fa: 'مجبور نیستم. باز هم امتحان بدهم؟' },
      points: {
        en: [
          'Do you want to stay longer than 5 years? Then yes. For permanent residence and for the passport the exam is usually needed, whatever brought you here.',
          'You do it in your own time: no 3 years, no plan with the municipality, no fine.',
          'You take the exams at level A2, or higher if you want.',
          'You pay yourself. A DUO loan is possible until 3 years after you registered at the municipality.',
          'Only planning to stay a few years? The exam is not needed, but the language still helps.',
        ],
        fa: [
          'می‌خواهید بیشتر از ۵ سال بمانید؟ پس بله. برای اقامت دائم و پاسپورت معمولاً امتحان لازم است، دلیل آمدنتان هر چه باشد.',
          'با سرعت خودتان انجام می‌دهید: بدون ۳ سال مهلت، بدون برنامه با شهرداری، بدون جریمه.',
          'امتحان‌ها را در سطح A2 می‌دهید، یا بالاتر اگر بخواهید.',
          'هزینه با خودتان است. تا ۳ سال بعد از ثبت‌نام در شهرداری وام DUO ممکن است.',
          'فقط چند سال می‌مانید؟ امتحان لازم نیست، ولی زبان باز هم کمک می‌کند.',
        ],
      },
      links: [{ url: 'https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/civic-integration-for-more-secure-residence-permit', title: { en: 'IND: the exam for a stronger permit', fa: 'IND: امتحان برای اقامت قوی‌تر (به انگلیسی)' } }],
      see: [
        { href: '/stay', title: { en: 'Plan: permanent residence and Dutch passport', fa: 'برنامه: اقامت دائم و پاسپورت هلندی' } },
        { href: '/articles/integration-exam', title: { en: 'Which exams, and what they cost', fa: 'کدام امتحان‌ها و با چه هزینه‌ای' } },
      ],
    },
    {
      id: 'routes',
      title: { en: 'I have to: what happens, and which route?', fa: 'باید بگذرانم: چه می‌شود و کدام مسیر؟' },
      points: {
        en: [
          'This is for everyone who has to since 1 January 2022. Before that date the older law of 2013 counts. Mijn Inburgering shows which one is yours.',
          'You have a talk with the municipality and do a test that shows how easily you learn. Then you get your plan (PIP). Your 3 years start the day after its date.',
          'B1 route: Dutch at level B1, often next to work. Is it too hard after 600 hours of lessons? Then some parts can become A2.',
          'Education route: mostly for young people who want to study here. Dutch at B1 or higher, and school subjects.',
          'Z-route: for people who find learning very hard. 800 hours of Dutch, at level A1. With an asylum permit also 800 hours of taking part, such as volunteering. You get a certificate, not a diploma.',
          'With each route you also learn about living and working here, and sign a statement about Dutch values (PVT).',
        ],
        fa: [
          'این برای همهٔ کسانی است که از ۱ ژانویهٔ ۲۰۲۲ به بعد باید بگذرانند. قبل از آن قانون قدیمی ۲۰۱۳ حساب است. Mijn Inburgering نشان می‌دهد کدام مال شماست.',
          'با شهرداری گفت‌وگو دارید و آزمونی می‌دهید که نشان می‌دهد چقدر راحت یاد می‌گیرید. بعد برنامهٔ شما (PIP) آماده می‌شود. ۳ سال از فردای تاریخ آن شروع می‌شود.',
          'مسیر B1: هلندی در سطح B1، اغلب کنار کار. بعد از ۶۰۰ ساعت کلاس هنوز خیلی سخت است؟ پس بعضی بخش‌ها می‌تواند A2 شود.',
          'مسیر تحصیلی (onderwijsroute): بیشتر برای جوان‌هایی که می‌خواهند اینجا درس بخوانند. هلندی در سطح B1 یا بالاتر، و درس‌های مدرسه.',
          'مسیر Z: برای کسانی که یادگیری برایشان خیلی سخت است. ۸۰۰ ساعت هلندی، در سطح A1. با اقامت پناهندگی ۸۰۰ ساعت مشارکت هم هست، مثل کار داوطلبانه. گواهی می‌گیرید، نه دیپلم.',
          'در هر مسیر با زندگی و کار در اینجا هم آشنا می‌شوید و بیانیه‌ای دربارهٔ ارزش‌های هلند (PVT) امضا می‌کنید.',
        ],
      },
      links: [{ url: `${START}/`, title: { en: 'DUO: the letter, the plan and the routes', fa: 'DUO: نامه، برنامه و مسیرها (به انگلیسی)' } }],
      see: [{ href: '/dutch', title: { en: 'Plan: from your first word to the diploma', fa: 'برنامه: از اولین کلمه تا دیپلم' } }],
    },
    {
      id: 'late',
      title: { en: 'I will not make it in 3 years', fa: 'به ۳ سال نمی‌رسم' },
      points: {
        en: [
          'You may get extra time, for example because of illness, a baby, a death in the family, a course to learn to read and write, or when the school or municipality was late.',
          'You took many lessons and passed at least 2 of the 4 language exams? That can count too. Ask for it yourself, and keep proof.',
          'Working 28 hours or more a week, or no place in childcare: the government wants to give extra time for that in the first half of 2027. It is not possible yet.',
          'Too late without a good reason: a fine of at most €1,000 for your route, and €340 each for the two parts at the municipality (PVT and MAP).',
          'Lessons at an approved school, exams you tried and exams you passed can all make the fine lower. After a fine you still have to finish.',
          'With an asylum permit DUO cannot fine you. You do have to go on.',
        ],
        fa: [
          'شاید وقت اضافه بگیرید، مثلاً به خاطر بیماری، بچه‌دار شدن، فوت در خانواده، کلاس سوادآموزی، یا وقتی مدرسه یا شهرداری دیر کرده است.',
          'کلاس زیاد رفته‌اید و دست‌کم ۲ تا از ۴ امتحان زبان را قبول شده‌اید؟ این هم می‌تواند حساب شود. خودتان درخواست بدهید و مدرک نگه دارید.',
          'هفته‌ای ۲۸ ساعت یا بیشتر کار می‌کنید، یا جای مهدکودک نیست: دولت می‌خواهد در نیمهٔ اول ۲۰۲۷ برای این هم وقت اضافه بدهد. هنوز ممکن نیست.',
          'دیر شدن بدون دلیل خوب: حداکثر ۱٬۰۰۰ یورو جریمه برای مسیر، و ۳۴۰ یورو برای هر کدام از دو بخش شهرداری (PVT و MAP).',
          'کلاس در مدرسهٔ تأییدشده، امتحان‌هایی که داده‌اید و آن‌هایی که قبول شده‌اید جریمه را کمتر می‌کند. بعد از جریمه هم باید تمامش کنید.',
          'با اقامت پناهندگی DUO نمی‌تواند شما را جریمه کند. ولی باید ادامه بدهید.',
        ],
      },
      links: [
        { url: `${DUO}/extra-time/`, title: { en: 'DUO: extra time', fa: 'DUO: وقت اضافه (به انگلیسی)' } },
        { url: `${START}/fines.jsp`, title: { en: 'DUO: fines, also under the older law', fa: 'DUO: جریمه‌ها، با قانون قدیمی هم (به انگلیسی)' } },
      ],
    },
    {
      id: 'cannot',
      title: { en: 'I am ill, or I really cannot pass', fa: 'بیمارم، یا واقعاً قبول نمی‌شوم' },
      points: {
        en: [
          'A serious illness or disability can free you from some or all exams. A doctor chosen for this examines you.',
          'Lived here 10 years and worked 5 of them, and your Dutch is good? You may not need the exams. DUO talks with you first.',
          'For permanent residence or the passport: after 600 hours at an approved school and 3 tries at every exam, DUO can advise that you did enough. The IND decides.',
          'Being freed by DUO is not always enough for the passport. Ask the municipality before you count on it.',
        ],
        fa: [
          'بیماری یا معلولیت جدی می‌تواند شما را از بعضی یا همهٔ امتحان‌ها معاف کند. پزشکی که برای این کار تعیین شده شما را معاینه می‌کند.',
          '۱۰ سال اینجا زندگی کرده‌اید و ۵ سال آن را کار کرده‌اید و هلندی شما خوب است؟ شاید امتحان لازم نباشد. DUO اول با شما گفت‌وگو می‌کند.',
          'برای اقامت دائم یا پاسپورت: بعد از ۶۰۰ ساعت در مدرسهٔ تأییدشده و ۳ بار شرکت در هر امتحان، DUO می‌تواند بنویسد که تلاش کافی کرده‌اید. تصمیم با IND است.',
          'معافیت DUO همیشه برای پاسپورت کافی نیست. قبل از حساب کردن روی آن از شهرداری بپرسید.',
        ],
      },
      links: [
        { url: `${DUO}/fewer-or-no-exams/`, title: { en: 'DUO: fewer or no exams', fa: 'DUO: امتحان کمتر یا بدون امتحان (به انگلیسی)' } },
        { url: `${START}/stronger-residence-permit.jsp`, title: { en: 'DUO: when the exam is too hard', fa: 'DUO: وقتی امتحان خیلی سخت است (به انگلیسی)' } },
      ],
    },
  ],
}
