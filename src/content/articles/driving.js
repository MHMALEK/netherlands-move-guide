import { refugeeHelp } from '../refugeeHelp.js'

/** Short summary with the best pages to read. Each page was read on the day in `checked`. */
export default {
  slug: 'driving',
  checked: '2026-12-31',
  title: { en: 'Driving in the Netherlands: rules, car and accidents', fa: 'رانندگی در هلند: قوانین، ماشین و تصادف' },
  summary: {
    en: 'The traffic rules that surprise newcomers, what you need when you buy a car, and what to do after an accident or a fine.',
    fa: 'قانون‌هایی که تازه‌واردها را غافلگیر می‌کند، کارهای لازم موقع خرید ماشین، و اینکه بعد از تصادف یا جریمه چه کنید.',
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
      id: 'licence',
      title: { en: 'Your licence', fa: 'گواهینامهٔ شما' },
      text: {
        en: ['A licence from outside the EU and EFTA works for 185 days after you move. After that you exchange it, if you can, or take the Dutch tests. Each way has its own page.'],
        fa: ['گواهینامهٔ خارج از اتحادیهٔ اروپا و EFTA تا ۱۸۵ روز بعد از آمدن اعتبار دارد. بعد از آن، اگر ممکن باشد عوضش می‌کنید، وگرنه امتحان هلند را می‌دهید. هر راه صفحهٔ خودش را دارد.'],
      },
      see: [
        { href: '/articles/exchange-driving-licence', title: { en: 'Can I exchange my foreign licence?', fa: 'می‌توانم گواهینامهٔ خارجی‌ام را عوض کنم؟' } },
        { href: '/articles/get-dutch-driving-licence', title: { en: 'Getting a Dutch licence, step by step', fa: 'گرفتن گواهینامهٔ هلندی، قدم به قدم' } },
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
