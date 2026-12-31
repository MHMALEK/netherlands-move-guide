import { refugeeHelp } from '../refugeeHelp.js'

/** Short summary with the best pages to read. Each page was read on the day in `checked`. */
export default {
  slug: 'dutch-rules',
  checked: '2026-12-31',
  title: { en: 'Dutch laws newcomers should know', fa: 'قانون‌هایی که تازه‌وارد باید بداند' },
  summary: {
    en: 'The laws that most often surprise newcomers, your rights with the police and the government, and where to get free legal help.',
    fa: 'قانون‌هایی که بیشتر از همه تازه‌واردها را غافلگیر می‌کند، حق شما در برابر پلیس و دولت، و جایی که کمک حقوقی رایگان می‌دهد.',
  },
  short: {
    en: [
      'From 14 years old you must be able to show ID when the police have a reason to ask.',
      'You may not buy, keep or set off fireworks. Only small ones such as sparklers (category F1) are allowed.',
      'Everyone is equal before the law: women and men, every religion, every orientation.',
      'You do not agree with a government decision? You usually have 6 weeks to object.',
    ],
    fa: [
      'از ۱۴ سالگی، وقتی پلیس دلیلی برای پرسیدن دارد باید بتوانید مدرک شناسایی نشان بدهید.',
      'خرید، نگه‌داشتن و روشن کردن آتش‌بازی ممنوع است. فقط نوع کوچک مثل فشفشهٔ دستی (گروه F1) آزاد است.',
      'همه در برابر قانون برابرند: زن و مرد، هر دین و هر گرایشی.',
      'با تصمیم یک ادارهٔ دولتی مخالفید؟ معمولاً ۶ هفته برای اعتراض وقت دارید.',
    ],
  },
  read: [
    {
      url: {
        en: 'https://www.refugeehelp.nl/en/status-holder/131',
        fa: 'https://www.refugeehelp.nl/fa/status-holder/131',
      },
      title: { en: 'Practical matters and rules (RefugeeHelp)', fa: 'امور عملی و قوانین، چند مقاله (به فارسی)' },
    },
  ],
  also: 'law laws rules rights police fine id fireworks alcohol drugs smoking weed cannabis discrimination lawyer vote objection bezwaar neighbours noise vuurwerk قانون قوانین حقوق پلیس جریمه مدرک شناسایی آتش بازی الکل مواد مخدر سیگار گل ماریجوانا تبعیض وکیل رأی انتخابات اعتراض همسایه سروصدا',
  sections: [
    {
      id: 'everyday',
      title: { en: 'In the street and at home', fa: 'در خیابان و خانه' },
      text: {
        en: ['These are the rules that newcomers most often do not know.'],
        fa: ['این‌ها قانون‌هایی است که تازه‌واردها بیشتر از همه نمی‌دانند.'],
      },
      points: {
        en: [
          'Alcohol, cigarettes and vapes: only from 18. Shops ask for ID.',
          'Smoking is not allowed inside public buildings, cafés and restaurants.',
          'Drugs are illegal. A small amount of cannabis for yourself is usually not prosecuted, but police can take it. Growing it can cost you your rental home.',
          'Hitting children is not allowed, also not to raise them.',
          'Neighbours: normal living sounds are part of life. Too much noise? Talk first, then ask your landlord or free neighbourhood mediation (buurtbemiddeling).',
        ],
        fa: [
          'الکل، سیگار و ویپ: فقط از ۱۸ سالگی. فروشگاه مدرک می‌خواهد.',
          'سیگار کشیدن داخل ساختمان‌های عمومی، کافه و رستوران ممنوع است.',
          'مواد مخدر غیرقانونی است. برای مقدار کم حشیش و ماری‌جوانا برای مصرف خودتان معمولاً پرونده تشکیل نمی‌شود، ولی پلیس می‌تواند آن را بگیرد. کاشتن آن ممکن است خانهٔ اجاره‌ای را از شما بگیرد.',
          'کتک زدن بچه ممنوع است، برای تربیت هم.',
          'همسایه: صدای عادی زندگی طبیعی است. سروصدا زیاد است؟ اول حرف بزنید، بعد از صاحبخانه یا میانجی رایگان محله (buurtbemiddeling) کمک بخواهید.',
        ],
      },
      links: [
        {
          url: 'https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/vuurwerk/regels-vuurwerk',
          title: { en: 'Fireworks rules (in Dutch)', fa: 'قانون آتش‌بازی (به هلندی)' },
        },
        {
          url: 'https://www.government.nl/themes/family-health-and-care/drugs/toleration-policy-regarding-soft-drugs-and-coffee-shops',
          title: { en: 'Soft drugs and coffee shops', fa: 'مواد سبک و کافی‌شاپ‌ها (به انگلیسی)' },
        },
        {
          url: 'https://www.nji.nl/kindermishandeling/wet-en-regelgeving',
          title: { en: 'No violence in raising children (in Dutch)', fa: 'ممنوعیت خشونت در تربیت بچه (به هلندی)' },
        },
        {
          url: 'https://www.rijksoverheid.nl/onderwerpen/leefbaarheid/vraag-en-antwoord/wat-moet-ik-doen-bij-burenoverlast',
          title: { en: 'Trouble with neighbours (in Dutch)', fa: 'مشکل با همسایه (به هلندی)' },
        },
      ],
    },
    {
      id: 'police',
      title: { en: 'The police', fa: 'پلیس' },
      text: {
        en: [
          'Police, and inspectors on public transport, may ask for ID if they have a reason. Without ID you can get a fine.',
          'Are you suspected of something? You may stay silent, have a lawyer and have an interpreter. Do not sign a report you do not understand.',
        ],
        fa: [
          'پلیس و بازرس وسایل نقلیهٔ عمومی اگر دلیلی داشته باشند می‌توانند مدرک شناسایی بخواهند. بدون مدرک ممکن است جریمه شوید.',
          'به چیزی متهم شده‌اید؟ حق دارید سکوت کنید و وکیل و مترجم داشته باشید. گزارشی را که نمی‌فهمید امضا نکنید.',
        ],
      },
      links: [
        {
          url: 'https://www.juridischloket.nl/en/police-and-justice/justice/what-are-my-rights-and-duties-during-police-questioning/',
          title: { en: 'Your rights when police question you', fa: 'حقوق شما هنگام بازجویی پلیس (به انگلیسی)' },
        },
        {
          url: 'https://www.government.nl/themes/justice-security-and-defence/identification-documents/compulsory-identification',
          title: { en: 'When you must show ID', fa: 'کی باید مدرک نشان بدهید (به انگلیسی)' },
        },
      ],
      see: [{ href: '/urgent-help', title: { en: 'Call the police', fa: 'تماس با پلیس' } }],
    },
    {
      id: 'equal',
      title: { en: 'Equal treatment and freedom', fa: 'برابری و آزادی' },
      text: {
        en: [
          'You may believe, say and demonstrate for what you want, but calling for hatred or violence is a crime. Two women or two men can marry.',
          'Are you refused a job, home or service because of your origin, religion, sex or orientation? That is discrimination. Reporting it is free.',
        ],
        fa: [
          'در عقیده، حرف زدن و تظاهرات آزادید، ولی دعوت به نفرت یا خشونت جرم است. دو زن یا دو مرد می‌توانند با هم ازدواج کنند.',
          'به خاطر اصالت، دین، جنسیت یا گرایش به شما کار، خانه یا خدمات نمی‌دهند؟ این تبعیض است. گزارش دادن رایگان است.',
        ],
      },
      links: [
        {
          url: 'https://www.government.nl/themes/migration-and-travel/discrimination/prohibition-of-discrimination',
          title: { en: 'What counts as discrimination', fa: 'تبعیض یعنی چه (به انگلیسی)' },
        },
        {
          url: 'https://prodemos.nl/app/uploads/2022/12/PV-Engels-2016.pdf',
          title: { en: 'ProDemos: core values of Dutch society', fa: 'ProDemos: ارزش‌های اصلی جامعهٔ هلند (به انگلیسی)' },
        },
      ],
      see: [{ href: '/help#discrimination', title: { en: 'Where to report discrimination', fa: 'گزارش تبعیض' } }],
    },
    {
      id: 'object',
      title: { en: 'You do not agree with a decision', fa: 'با تصمیمی موافق نیستید' },
      text: {
        en: [
          'You can object (bezwaar) to a decision of the gemeente, the tax office or IND. The letter says how and until when. The usual limit is 6 weeks, sometimes shorter, so check the date first.',
        ],
        fa: [
          'می‌توانید به تصمیم شهرداری، ادارهٔ مالیات یا IND اعتراض (bezwaar) کنید. در نامه نوشته چطور و تا کی. مهلت معمول ۶ هفته است و گاهی کمتر، پس اول تاریخ را ببینید.',
        ],
      },
      links: [
        {
          url: 'https://www.government.nl/themes/government-and-democracy/objections-complaints-and-appeals/objecting-to-a-decision-made-by-a-public-authority',
          title: { en: 'Objecting to a government decision', fa: 'اعتراض به تصمیم دولت (به انگلیسی)' },
        },
      ],
      see: [{ href: '/words#bezwaar', title: { en: 'What is bezwaar?', fa: 'bezwaar چیست؟' } }],
    },
    {
      id: 'legal-help',
      title: { en: 'Free or cheap legal help', fa: 'کمک حقوقی رایگان یا ارزان' },
      text: {
        en: [
          'Juridisch Loket gives free advice to people with a low income. Call \u20660800-8020\u2069 or walk in. Need a lawyer? The state may pay part of the cost. Do you have legal insurance or a union? Ask them first.',
        ],
        fa: [
          'Juridisch Loket به کسانی که درآمد کم دارند رایگان مشاوره می‌دهد. به \u20660800-8020\u2069 زنگ بزنید یا حضوری بروید. وکیل لازم دارید؟ شاید دولت بخشی از هزینه را بدهد. بیمهٔ حقوقی دارید یا عضو سندیکا هستید؟ اول از آن‌ها بپرسید.',
        ],
      },
      links: [
        refugeeHelp(100472, 'Finding free or cheap legal help', 'پیدا کردن کمک حقوقی رایگان یا ارزان'),
        {
          url: 'https://www.juridischloket.nl/en/how-we-work/need-a-lawyer/',
          title: { en: 'Juridisch Loket: need a lawyer?', fa: 'Juridisch Loket: وکیل لازم دارید؟ (به انگلیسی)' },
        },
      ],
      see: [{ href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } }],
    },
    {
      id: 'vote',
      title: { en: 'You may vote sooner than you think', fa: 'زودتر از آنچه فکر می‌کنید حق رأی دارید' },
      text: {
        en: [
          'You do not need a Dutch passport to vote for the gemeente council. You have to be 18 or older. EU citizens can when they live here, others after 5 years of legal residence. For the water board a valid permit is enough. The polling card comes by post.',
        ],
        fa: [
          'برای رأی دادن در انتخابات شورای شهر گذرنامهٔ هلندی لازم نیست. باید دست‌کم ۱۸ سال داشته باشید. شهروند اتحادیهٔ اروپا با زندگی در اینجا می‌تواند و بقیه بعد از ۵ سال اقامت قانونی. برای ادارهٔ آب (waterschap) اقامت معتبر کافی است. کارت رأی با پست می‌آید.',
        ],
      },
      links: [
        {
          url: 'https://english.kiesraad.nl/elections/elections-of-the-municipal-council',
          title: { en: 'Electoral Council: municipal elections', fa: 'شورای انتخابات: انتخابات شهر (به انگلیسی)' },
        },
      ],
    },
  ],
}
