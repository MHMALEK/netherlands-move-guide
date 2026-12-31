import { refugeeHelp } from '../refugeeHelp.js'

const TAX = 'https://www.belastingdienst.nl/wps/wcm/connect'

/** Short summary with the best pages to read. Each page was read on the day in `checked`. */
export default {
  slug: 'taxes',
  checked: '2026-12-31',
  title: { en: 'Tax in the Netherlands, in plain words', fa: 'مالیات در هلند، به زبان ساده' },
  summary: {
    en: 'What is taken from your pay, when you file a tax return, the year you arrived, and income or savings in another country.',
    fa: 'چه چیزی از حقوقتان کم می‌شود، کی اظهارنامه می‌دهید، سالی که آمده‌اید، و درآمد یا پس‌انداز در کشور دیگر.',
  },
  short: {
    en: [
      'Your employer takes the tax from your pay every month. You do not have to send it yourself.',
      'Let only one employer at a time apply the tax discount (loonheffingskorting).',
      'Once a year you file a tax return. For the year you arrived you may get money back, so check it.',
      'If you live here, you also declare income, savings and homes outside the Netherlands.',
    ],
    fa: [
      'کارفرما هر ماه مالیات را از حقوقتان کم می‌کند. لازم نیست خودتان بپردازید.',
      'هم‌زمان فقط یک کارفرما باید تخفیف مالیاتی (loonheffingskorting) را حساب کند.',
      'سالی یک بار اظهارنامه می‌دهید. برای سالی که آمده‌اید شاید پولی پس بگیرید، پس حتماً بررسی کنید.',
      'اگر در هلند زندگی می‌کنید، درآمد، پس‌انداز و خانهٔ خارج از هلند را هم اعلام می‌کنید.',
    ],
  },
  read: [refugeeHelp(100119, 'Paying taxes, short overview', 'پرداخت مالیات، توضیح کوتاه')],
  also: 'tax taxes income tax wage tax payslip return refund box 3 savings foreign income iran house loonheffing loonheffingskorting aangifte belasting M form مالیات مالیات حقوق اظهارنامه برگشت مالیات درآمد خارج خانه در ایران حساب بانکی ایران پس انداز ادارهٔ مالیات',
  sections: [
    {
      id: 'pay',
      title: { en: 'Tax on your pay', fa: 'مالیات روی حقوق' },
      text: {
        en: [
          'The amount in a job offer is almost always before tax (bruto). What arrives in your account is netto. The more you earn, the higher the rate on the last part.',
          'When you start a job, the employer asks whether to apply the loonheffingskorting. With one job, say yes. With two jobs at the same time, choose one. If both apply it, you may have to pay back later.',
        ],
        fa: [
          'مبلغی که در پیشنهاد کار می‌نویسند تقریباً همیشه قبل از مالیات (bruto) است. آنچه به حسابتان می‌آید netto است. هر چه درآمد بیشتر باشد، نرخ مالیات بخش آخر آن بالاتر است.',
          'وقتی کار را شروع می‌کنید، کارفرما می‌پرسد loonheffingskorting حساب شود یا نه. اگر یک کار دارید، بگویید بله. اگر هم‌زمان دو کار دارید، یکی را انتخاب کنید. اگر هر دو حساب کنند، شاید بعداً باید پول پس بدهید.',
        ],
      },
      links: [
        {
          url: `${TAX}/nl/jongeren/content/ik-heb-verschillende-banen`,
          title: { en: 'Tax office: more than one job (in Dutch)', fa: 'ادارهٔ مالیات: چند شغل (به هلندی)' },
        },
      ],
      see: [{ href: '/words#loonstrook', title: { en: 'Reading your payslip', fa: 'فیش حقوقی را بخوانید' } }],
    },
    {
      id: 'return',
      title: { en: 'The yearly tax return', fa: 'اظهارنامهٔ سالانه' },
      text: {
        en: [
          'If you get a letter (aangiftebrief), you have to file, even if you earned little. The letter has the last date, usually 1 May. No letter? Look in Mijn Belastingdienst anyway, because you may get money back.',
          'Much is filled in already. Check it, because you are responsible for what you send. Did you make a mistake? Correct it as soon as you see it.',
        ],
        fa: [
          'اگر نامه (aangiftebrief) بگیرید، باید اظهارنامه بدهید، حتی با درآمد کم. آخرین مهلت در نامه است و معمولاً ۱ مه. نامه نگرفته‌اید؟ باز هم در Mijn Belastingdienst نگاه کنید، چون شاید پولی پس بگیرید.',
          'خیلی چیزها از قبل پر شده است. آن را بررسی کنید، چون مسئول چیزی که می‌فرستید خودتان هستید. اشتباه کردید؟ همین که فهمیدید اصلاح کنید.',
        ],
      },
      links: [
        refugeeHelp(100710, 'Avoiding a fine for a wrong tax return', 'جلوگیری از جریمهٔ اظهارنامهٔ اشتباه'),
        {
          url: `${TAX}/en/individuals/content/filing-an-online-tax-return-in-4-steps`,
          title: { en: 'Tax office: filing online in 4 steps', fa: 'ادارهٔ مالیات: اظهارنامه در ۴ قدم (به انگلیسی)' },
        },
      ],
      see: [{ href: '/how#tax-return', title: { en: 'How do I file my tax return?', fa: 'چطور اظهارنامه بدهم؟' } }],
    },
    {
      id: 'arrival-year',
      title: { en: 'The year you arrived', fa: 'سالی که به هلند آمدید' },
      text: {
        en: [
          'You lived here for only part of that year, so you use a separate return for it, online or on paper (M form). It can take the tax office longer to handle.',
          'Do you get bijstand? Ask your gemeente first, because it can count a refund as income.',
        ],
        fa: [
          'در آن سال فقط بخشی از سال اینجا بوده‌اید، پس اظهارنامهٔ جداگانه‌ای دارد، اینترنتی یا کاغذی (فرم M). رسیدگی به آن ممکن است بیشتر طول بکشد.',
          'bijstand می‌گیرید؟ اول از شهرداری بپرسید، چون ممکن است پول برگشتی را درآمد حساب کند.',
        ],
      },
      links: [
        {
          url: `${TAX}/en/individuals/content/partly-living-outside-the-netherlands-m-tax-return`,
          title: { en: 'Tax office: return for the year you moved', fa: 'ادارهٔ مالیات: اظهارنامهٔ سال مهاجرت (به انگلیسی)' },
        },
        {
          url: `${TAX}/en/individuals/content/immigration-checklist-what-do-i-need-to-know`,
          title: { en: 'Tax office: checklist for newcomers', fa: 'ادارهٔ مالیات: فهرست کارهای تازه‌واردها (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'abroad',
      title: { en: 'Income, savings or a home abroad', fa: 'درآمد، پس‌انداز یا خانه در کشور دیگر' },
      text: {
        en: [
          'As a resident you declare your worldwide income. That does not mean you pay twice: the return works out a relief for double tax.',
          'Savings, investments, crypto and a second home go in box 3, also when they are in another country. You pay only above a tax-free amount. Leaving them out on purpose can lead to a high fine. Is it complicated? Ask a tax adviser.',
        ],
        fa: [
          'وقتی ساکن هلند هستید، درآمدتان در همهٔ دنیا را اعلام می‌کنید. ولی این به معنی دو بار مالیات دادن نیست: در اظهارنامه معافیتی برای مالیات دوباره حساب می‌شود.',
          'پس‌انداز، سرمایه‌گذاری، رمزارز و خانهٔ دوم در box 3 می‌آید، حتی اگر در کشور دیگری باشد. فقط برای بخش بالاتر از سقف معافیت مالیات می‌دهید. اگر عمداً ننویسید، ممکن است جریمهٔ سنگینی بگیرید. پیچیده است؟ از مشاور مالیاتی بپرسید.',
        ],
      },
      links: [
        {
          url: `${TAX}/en/individuals/content/deductions-when-living-in-the-netherlands-with-income-from-abroad`,
          title: { en: 'Tax office: income from abroad', fa: 'ادارهٔ مالیات: درآمد خارج از هلند (به انگلیسی)' },
        },
        {
          url: `${TAX}/en/income-in-box-3/content/box-3-provisional-assessment-2026`,
          title: { en: 'Tax office: what counts in box 3', fa: 'ادارهٔ مالیات: چه چیزی در box 3 است (به انگلیسی)' },
        },
      ],
    },
    {
      id: 'cannot-pay',
      title: { en: 'You have to pay and cannot', fa: 'باید بپردازید و نمی‌توانید' },
      text: {
        en: ['Do not wait. You can ask to pay in parts, up to 12 months, even when the last payment date has passed.'],
        fa: ['صبر نکنید. می‌توانید بخواهید قسطی بپردازید، تا ۱۲ ماه، حتی اگر مهلت پرداخت گذشته باشد.'],
      },
      links: [
        {
          url: `${TAX}/en/individuals/content/i-am-unable-to-pay-my-tax-on-time-payment-arrangement`,
          title: { en: 'Tax office: paying in parts', fa: 'ادارهٔ مالیات: پرداخت قسطی (به انگلیسی)' },
        },
      ],
      see: [{ href: '/help#geldfit', title: { en: 'Free help with money', fa: 'کمک رایگان برای مشکل مالی' } }],
    },
  ],
}
