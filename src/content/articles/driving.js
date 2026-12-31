import { refugeeHelp } from '../refugeeHelp.js'

/** Short summary with the best pages to read. Each page was read on the day in `checked`. */
export default {
  slug: 'driving',
  checked: '2026-12-31',
  title: { en: 'Driving licence and driving', fa: 'گواهینامه و رانندگی' },
  summary: {
    en: 'How long your foreign licence works, whether you can exchange it, and the best pages about lessons, rules, cars and accidents.',
    fa: 'گواهینامهٔ خارجی تا کی اعتبار دارد، عوض می‌شود یا نه، و بهترین صفحه‌ها دربارهٔ آموزش، قوانین، ماشین و تصادف.',
  },
  short: {
    en: [
      'With a licence from outside the EU and EFTA you may drive for 185 days after you move here.',
      'A licence from Iran cannot be exchanged, unless you have the expat scheme (30% ruling).',
      'No exchange? You take the theory and driving tests at CBR. The theory test is also in English.',
      'Every car needs insurance, road tax and usually an APK inspection.',
    ],
    fa: [
      'با گواهینامهٔ خارج از اتحادیهٔ اروپا و EFTA تا ۱۸۵ روز بعد از آمدن به هلند می‌توانید رانندگی کنید.',
      'گواهینامهٔ ایران عوض نمی‌شود، مگر اینکه طرح اکسپت (30% ruling) داشته باشید.',
      'عوض نمی‌شود؟ امتحان آیین‌نامه و رانندگی را در CBR می‌دهید. آیین‌نامه به انگلیسی هم هست.',
      'هر ماشین بیمه، مالیات خودرو و معمولاً معاینهٔ فنی (APK) لازم دارد.',
    ],
  },
  also: 'driving licence license rijbewijs rdw cbr theory exam car insurance apk wegenbelasting road tax accident fine 30% ruling Iran Iranian licence گواهینامه گواهی‌نامه رانندگی آیین نامه ماشین خودرو بیمه معاینه فنی تصادف جریمه تبدیل گواهینامه ایرانی',
  sections: [
    {
      id: 'foreign-licence',
      title: { en: 'Your foreign licence', fa: 'گواهینامهٔ خارجی شما' },
      text: {
        en: [
          'It depends on the country that issued the licence. After the 185 days you may not drive, even if your exchange is still being handled.',
          'Licences from the EU, EFTA and a short list of countries can be exchanged through your gemeente. With the expat scheme that works for any country. The licence must still be valid, and you need a health certificate from CBR, so start early.',
        ],
        fa: [
          'به کشور صادرکننده بستگی دارد. بعد از ۱۸۵ روز نباید رانندگی کنید، حتی اگر درخواست تعویض هنوز در جریان باشد.',
          'گواهینامهٔ اتحادیهٔ اروپا، EFTA و چند کشور دیگر از راه شهرداری عوض می‌شود. با طرح اکسپت، گواهینامهٔ هر کشوری عوض می‌شود. گواهینامه باید هنوز معتبر باشد و تأییدیهٔ سلامت از CBR لازم است، پس زود شروع کنید.',
        ],
      },
      links: [
        {
          url: 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/exchanging-a-foreign-driving-licence',
          title: { en: 'RDW: countries and steps for exchanging', fa: 'RDW: کشورها و مراحل تعویض (به انگلیسی)' },
        },
        {
          url: 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/driving-with-a-foreign-driving-licence',
          title: { en: 'RDW: how long you may drive', fa: 'RDW: تا کی می‌توانید رانندگی کنید (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'dutch-licence',
      title: { en: 'Getting a Dutch licence', fa: 'گرفتن گواهینامهٔ هلندی' },
      text: {
        en: ['You take both tests, also if you have driven for years.'],
        fa: ['باید هر دو امتحان را بدهید، حتی اگر سال‌ها رانندگی کرده‌اید.'],
      },
      steps: {
        en: [
          'Choose a driving school (rijschool).',
          'Pass the theory test. For a language other than Dutch or English, book an approved interpreter at least 2 weeks before.',
          'Fill in the health declaration on Mijn CBR early, because it can take time.',
          'Pass the driving test, then apply for the licence at your gemeente.',
        ],
        fa: [
          'یک آموزشگاه رانندگی (rijschool) انتخاب کنید.',
          'در آیین‌نامه قبول شوید. برای زبانی غیر از هلندی و انگلیسی، دست‌کم ۲ هفته قبل مترجم تأییدشده رزرو کنید.',
          'فرم سلامت را زود در Mijn CBR پر کنید، چون ممکن است زمان ببرد.',
          'در امتحان رانندگی قبول شوید و بعد گواهینامه را از شهرداری درخواست کنید.',
        ],
      },
      links: [
        refugeeHelp(100430, 'How to get a licence', 'چطور گواهینامه بگیرید'),
        {
          url: 'https://www.cbr.nl/nl/veelgestelde-vragen/kan-ik-het-theorie-examen-in-een-andere-taal-doen',
          title: { en: 'CBR: theory test in another language', fa: 'CBR: آیین‌نامه به زبان دیگر (به انگلیسی و هلندی)' },
        },
        {
          url: 'https://www.cbr.nl/nl/rijbewijs-halen/auto/je-autorijbewijs-halen/stappenplan',
          title: { en: 'CBR: all steps (in Dutch)', fa: 'CBR: همهٔ مراحل (به هلندی)' },
        },
      ],
    },
    {
      id: 'rules',
      title: { en: 'Rules that surprise newcomers', fa: 'قانون‌هایی که تازه‌واردها را غافلگیر می‌کند' },
      points: {
        en: [
          'No signs or lights? Traffic from the right goes first, cyclists too.',
          'White triangles on the road (haaientanden) mean you give way.',
          'When you turn, cyclists and pedestrians who go straight on have priority.',
          'Never hold a phone while you drive or cycle.',
        ],
        fa: [
          'تابلو یا چراغ نیست؟ کسی که از راست می‌آید اول می‌رود، دوچرخه هم همین‌طور.',
          'مثلث‌های سفید روی زمین (haaientanden) یعنی شما باید راه بدهید.',
          'وقتی می‌پیچید، دوچرخه و پیاده‌ای که مستقیم می‌رود حق تقدم دارد.',
          'موقع رانندگی یا دوچرخه‌سواری هیچ‌وقت گوشی دستتان نگیرید.',
        ],
      },
      text: {
        en: ['Cyclists are everywhere and often have priority.'],
        fa: ['دوچرخه همه جا هست و خیلی وقت‌ها حق تقدم دارد.'],
      },
      links: [
        refugeeHelp(100129, 'Traffic rules, parking and breakdowns', 'قوانین رانندگی، پارک و خرابی ماشین'),
        {
          url: 'https://www.government.nl/documents/2024/02/09/participating-in-dutch-traffic',
          title: { en: 'Participating in Dutch Traffic, short guide', fa: 'راهنمای کوتاه ترافیک هلند (به انگلیسی)' },
        },
      ],
      see: [{ href: '/tips#bike-rules', title: { en: 'Bike rules', fa: 'قانون‌های دوچرخه' } }],
    },
    {
      id: 'car',
      title: { en: 'Buying a car', fa: 'خرید ماشین' },
      text: {
        en: [
          'Once a car is in your name, the insurance, road tax and inspection are your job, also when the car stands still. Third-party insurance (WA) pays for damage to others, not to your own car.',
        ],
        fa: [
          'وقتی ماشین به نام شما شد، بیمه، مالیات و معاینهٔ فنی با شماست، حتی اگر ماشین پارک باشد. بیمهٔ شخص ثالث (WA) خسارت دیگران را می‌دهد، نه ماشین خودتان را.',
        ],
      },
      links: [
        {
          url: 'https://www.rdw.nl/en/buying-a-car/transfer-registration-number-to-a-persons-name',
          title: { en: 'RDW: putting a car in your name', fa: 'RDW: به نام زدن ماشین (به انگلیسی)' },
        },
        {
          url: 'https://government.nl/topics/vehicles/taking-out-compulsory-third-party-liability-insurance-for-a-motor-vehicle',
          title: { en: 'Required insurance', fa: 'بیمهٔ اجباری (به انگلیسی)' },
        },
        {
          url: 'https://www.rdw.nl/particulier/voertuigen/auto/apk/over-de-apk',
          title: { en: 'RDW: APK inspection (in Dutch)', fa: 'RDW: معاینهٔ فنی APK (به هلندی)' },
        },
      ],
    },
    {
      id: 'accident-and-fines',
      title: { en: 'Accidents and fines', fa: 'تصادف و جریمه' },
      points: {
        en: [
          'Someone hurt? Call \u2066112\u2069. Never leave without giving your details, also after a small bump.',
          'Only damage? Fill in the accident form together, on paper or with Mobiel Schade Melden.',
          'A traffic fine goes to the owner of the car. You can appeal within 6 weeks, and do not have to pay while the appeal runs.',
        ],
        fa: [
          'کسی آسیب دیده؟ با \u2066112\u2069 تماس بگیرید. هیچ‌وقت بدون دادن مشخصات خود نروید، حتی بعد از یک برخورد کوچک.',
          'فقط خسارت مالی است؟ فرم تصادف را با هم پر کنید، روی کاغذ یا با Mobiel Schade Melden.',
          'جریمهٔ رانندگی به نام صاحب ماشین می‌آید. تا ۶ هفته می‌توانید اعتراض کنید و تا پایان اعتراض لازم نیست بپردازید.',
        ],
      },
      text: {
        en: ['Stay calm, make it safe and take photos.'],
        fa: ['آرام باشید، جای امن بروید و عکس بگیرید.'],
      },
      links: [
        {
          url: 'https://www.politie.nl/informatie/ik-ben-betrokken-bij-een-verkeersongeval.-wat-moet-ik-doen.html',
          title: { en: 'Police: after an accident (in Dutch)', fa: 'پلیس: بعد از تصادف (به هلندی)' },
        },
        {
          url: 'https://www.cjib.nl/en/do-you-disagree-traffic-fine',
          title: { en: 'CJIB: disagree with a traffic fine', fa: 'CJIB: اعتراض به جریمه (به انگلیسی)' },
        },
      ],
      see: [{ href: '/letters', title: { en: 'I got a Dutch letter', fa: 'نامهٔ هلندی گرفتم' } }],
    },
  ],
}
