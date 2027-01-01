const RDW_EXCHANGE = 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/exchanging-a-foreign-driving-licence'
const RDW_DRIVE = 'https://www.rdw.nl/en/driving-licence/foreign-driving-licence/driving-with-a-foreign-driving-licence'

/** Who can exchange a foreign licence, who cannot, and how. Each page was read on the day in `checked`. */
export default {
  slug: 'exchange-driving-licence',
  checked: '2027-01-01',
  title: { en: 'Your foreign driving licence: how long it works and who can exchange it', fa: 'گواهینامهٔ خارجی: تا کی اعتبار دارد و چه کسی می‌تواند عوضش کند' },
  summary: {
    en: 'The 185 days, the countries that can exchange, what the expat scheme changes for a licence from Iran, and every step at the gemeente.',
    fa: 'قانون ۱۸۵ روز، کشورهایی که گواهینامه‌شان عوض می‌شود، تأثیر طرح اکسپت برای گواهینامهٔ ایران، و همهٔ مراحل در شهرداری.',
  },
  short: {
    en: [
      'A licence from outside the EU and EFTA works for the first 185 days after you move. After that you need a Dutch one.',
      'A licence from Iran can be exchanged only if the expat scheme (30% ruling) applies to you or to someone in your household.',
      'Without the scheme you take the Dutch theory and driving tests, even with years of experience.',
      'Start the exchange in your first weeks: the health check at CBR can take months, and the licence must still be valid.',
      'You hand in your foreign licence and do not get it back.',
    ],
    fa: [
      'گواهینامهٔ خارج از اتحادیهٔ اروپا و EFTA تا ۱۸۵ روز بعد از آمدن به هلند اعتبار دارد. بعد از آن گواهینامهٔ هلندی لازم است.',
      'گواهینامهٔ ایران فقط وقتی عوض می‌شود که طرح اکسپت (30% ruling) شامل شما یا یکی از اعضای خانهٔ شما باشد.',
      'بدون این طرح باید امتحان آیین‌نامه و رانندگی هلند را بدهید، حتی با سال‌ها تجربه.',
      'تعویض را در همان هفته‌های اول شروع کنید: بررسی سلامت در CBR گاهی چند ماه طول می‌کشد و گواهینامه باید هنوز معتبر باشد.',
      'گواهینامهٔ خارجی را تحویل می‌دهید و پس نمی‌گیرید.',
    ],
  },
  read: [{ url: RDW_EXCHANGE, title: { en: 'RDW: exchanging a foreign driving licence', fa: 'RDW: تعویض گواهینامهٔ خارجی (به انگلیسی)' } }],
  also: 'exchange convert swap foreign licence license iran iranian licence 30% ruling 27% expat scheme highly skilled migrant kennismigrant rijbewijs omwisselen rdw 185 days six months international driving permit health certificate gezondheidsverklaring تعویض تبدیل گواهینامه گواهی‌نامه ایرانی گواهینامه ایران بین المللی ۱۸۵ روز شش ماه طرح اکسپت هایلی اسکیل رولینگ',
  sections: [
    {
      id: 'how-long',
      title: { en: 'How long may you drive on it?', fa: 'تا کی می‌توانید با آن رانندگی کنید؟' },
      points: {
        en: [
          'Licence from outside the EU and EFTA: 185 days after you move to the Netherlands, if the licence is still valid. Waiting for the exchange does not give you extra time.',
          'Car licence from an EU or EFTA country: until 15 years after it was issued, as long as it is valid. Issued more than 15 years ago? Then 2 years after you move.',
          'EU or EFTA licence that you got while you already lived here: you may not drive on it. Exchange it first.',
          'Ukrainian licence with temporary protection: you may keep driving on it, also after it expires.',
          'Only visiting, and living abroad? You may drive on your own licence.',
        ],
        fa: [
          'گواهینامهٔ خارج از اتحادیهٔ اروپا و EFTA: تا ۱۸۵ روز بعد از آمدن به هلند، اگر خود گواهینامه هنوز معتبر باشد. در انتظار تعویض بودن این زمان را بیشتر نمی‌کند.',
          'گواهینامهٔ ماشین از اتحادیهٔ اروپا یا EFTA: تا ۱۵ سال بعد از صدور، تا وقتی معتبر است. بیشتر از ۱۵ سال پیش صادر شده؟ پس تا ۲ سال بعد از آمدن.',
          'گواهینامهٔ اتحادیهٔ اروپا یا EFTA که وقتی ساکن هلند بوده‌اید گرفته‌اید: با آن نباید رانندگی کنید. اول عوضش کنید.',
          'گواهینامهٔ اوکراین با حمایت موقت: می‌توانید با آن رانندگی کنید، حتی بعد از تمام شدن اعتبارش.',
          'فقط مهمان هستید و در کشور دیگری زندگی می‌کنید؟ با گواهینامهٔ خودتان می‌توانید رانندگی کنید.',
        ],
      },
      text: {
        en: ['If the vehicle types on your licence are not shown as A, B, C, D or E, RDW advises an international driving permit next to it. You can only get that in the country that issued your licence, so arrange it before you leave. It does not replace your licence and does not make the 185 days longer.'],
        fa: ['اگر نوع وسیلهٔ نقلیه روی گواهینامهٔ شما با حروف A، B، C، D یا E نوشته نشده، RDW توصیه می‌کند گواهینامهٔ بین‌المللی هم همراهتان باشد. آن را فقط در کشور صادرکننده می‌دهند، پس قبل از سفر بگیرید. این مدرک جای گواهینامه را نمی‌گیرد و ۱۸۵ روز را بیشتر نمی‌کند.'],
      },
      links: [{ url: RDW_DRIVE, title: { en: 'RDW: driving with a foreign licence', fa: 'RDW: رانندگی با گواهینامهٔ خارجی (به انگلیسی)' } }],
    },
    {
      id: 'who-can',
      title: { en: 'Who can exchange, and who cannot?', fa: 'چه کسی می‌تواند عوض کند و چه کسی نه؟' },
      points: {
        en: [
          'Yes: every EU or EFTA licence, also an expired one.',
          'Yes, mostly only for a car: Great Britain, Northern Ireland, Japan, South Korea, Taiwan, Israel, Singapore, Andorra, Monaco, Alberta and Québec in Canada, and a few small areas. RDW has the full list.',
          'Yes, from any country: people with the expat scheme, and people who had a Dutch licence before that was valid after 30 June 1985.',
          'No, without the expat scheme: all other countries, such as Iran, Afghanistan, Turkey, India and the United States.',
        ],
        fa: [
          'بله: همهٔ گواهینامه‌های اتحادیهٔ اروپا و EFTA، حتی اگر اعتبارشان تمام شده باشد.',
          'بله، بیشترشان فقط برای ماشین: بریتانیا، ایرلند شمالی، ژاپن، کرهٔ جنوبی، تایوان، اسرائیل، سنگاپور، آندورا، موناکو، آلبرتا و کبک در کانادا، و چند منطقهٔ کوچک. فهرست کامل در سایت RDW است.',
          'بله، از هر کشوری: کسانی که طرح اکسپت دارند، و کسانی که قبلاً گواهینامهٔ هلندی داشته‌اند که بعد از ۳۰ ژوئن ۱۹۸۵ معتبر بوده است.',
          'نه، اگر طرح اکسپت نداشته باشید: بقیهٔ کشورها، مثل ایران، افغانستان، ترکیه، هند و آمریکا.',
        ],
      },
      text: {
        en: [
          'For a licence from outside the EU and EFTA you must also have lived in that country for at least 185 days in the year you got it.',
          'You must be registered at a gemeente and, without an EU or EFTA nationality, have a residence permit. While you are waiting for a new permit, you cannot exchange.',
        ],
        fa: [
          'برای گواهینامهٔ خارج از اتحادیهٔ اروپا و EFTA باید در سالی که آن را گرفته‌اید، دست‌کم ۱۸۵ روز در همان کشور زندگی کرده باشید.',
          'باید در شهرداری ثبت‌نام شده باشید و اگر تابعیت اتحادیهٔ اروپا یا EFTA ندارید، کارت اقامت داشته باشید. تا وقتی منتظر اقامت جدید هستید، تعویض ممکن نیست.',
        ],
      },
      links: [{ url: RDW_EXCHANGE, title: { en: 'RDW: full list of countries', fa: 'RDW: فهرست کامل کشورها (به انگلیسی)' } }],
    },
    {
      id: 'expat-scheme',
      title: { en: 'With the expat scheme (30% ruling)', fa: 'با طرح اکسپت (30% ruling)' },
      text: {
        en: [
          'The expat scheme is a tax benefit for people hired from abroad. If it applies to you, you can exchange a valid licence from any country, without a test. A highly skilled migrant permit alone is not enough: you need the decision from the tax office. Your employer asks for it together with you.',
          'From 1 January 2027 the tax-free part is at most 27% for most people, so you may also see the name 27% ruling. The RDW page still gives the licence exchange as part of the scheme.',
          'Family members who live with you can exchange too. The minister confirmed this in a letter in December 2025, but the RDW page does not mention it. Ask your gemeente which proof they want.',
        ],
        fa: [
          'طرح اکسپت یک تخفیف مالیاتی برای کسانی است که از خارج استخدام شده‌اند. اگر شامل شما باشد، می‌توانید گواهینامهٔ معتبر هر کشوری را بدون امتحان عوض کنید. فقط داشتن اقامت نیروی متخصص کافی نیست: تأییدیهٔ ادارهٔ مالیات لازم است. کارفرما آن را همراه شما درخواست می‌کند.',
          'از ۱ ژانویهٔ ۲۰۲۷ بخش بدون مالیات برای بیشتر افراد حداکثر ۲۷٪ است، پس شاید نام 27% ruling را هم ببینید. در صفحهٔ RDW تعویض گواهینامه هنوز جزو این طرح است.',
          'اعضای خانواده که با شما زندگی می‌کنند هم می‌توانند عوض کنند. وزیر این را در نامه‌ای در دسامبر ۲۰۲۵ تأیید کرده، ولی صفحهٔ RDW چیزی از آن نمی‌گوید. از شهرداری بپرسید چه مدرکی می‌خواهد.',
        ],
      },
      links: [
        { url: 'https://zoek.officielebekendmakingen.nl/kst-29398-1196.html', title: { en: 'Letter from the minister, with the family rule (in Dutch)', fa: 'نامهٔ وزیر دربارهٔ حق خانواده (به هلندی)' } },
        { url: 'https://ondernemersplein.overheid.nl/wetswijzigingen/vergoeding-30-procent-regeling-expats-wordt-27-procent/', title: { en: 'What changed in the scheme in 2027 (in Dutch)', fa: 'تغییر این طرح در ۲۰۲۷ (به هلندی)' } },
        { url: 'https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/coming-to-work-in-the-netherlands-30-percent-facility', title: { en: 'Tax office: who gets the scheme', fa: 'ادارهٔ مالیات: چه کسی این طرح را می‌گیرد (به انگلیسی)' } },
      ],
    },
    {
      id: 'steps',
      title: { en: 'Exchanging, step by step', fa: 'مراحل تعویض' },
      steps: {
        en: [
          'In your first week: register at the gemeente and apply for DigiD. Check the end date on your licence, because an expired one from outside the EU cannot be exchanged.',
          'Right after that: fill in the health declaration (Gezondheidsverklaring) on Mijn CBR. CBR advises doing this 6 months before you may no longer drive, which is almost at once when you have only 185 days.',
          'With the expat scheme: ask your employer when the decision from the tax office (Beschikking expatregeling) will be there.',
          'Licence in letters that are not used in the Netherlands? Have it translated by a sworn translator, the embassy or the consulate.',
          'Go to the gemeente with your licence, a colour passport photo, your passport or ID, your residence permit and the papers above. You fill in the form and pay there. Papers from CBR can follow later.',
          'RDW sends a letter within 15 working days if all is complete. 5 working days later you can collect your Dutch licence.',
        ],
        fa: [
          'هفتهٔ اول: در شهرداری ثبت‌نام کنید و DigiD بگیرید. تاریخ پایان گواهینامه را ببینید، چون گواهینامهٔ تاریخ‌گذشتهٔ خارج از اتحادیهٔ اروپا عوض نمی‌شود.',
          'بلافاصله بعد از آن: فرم سلامت (Gezondheidsverklaring) را در Mijn CBR پر کنید. CBR می‌گوید ۶ ماه قبل از پایان اجازهٔ رانندگی این کار را بکنید. وقتی فقط ۱۸۵ روز دارید، یعنی تقریباً همان اول.',
          'طرح اکسپت دارید؟ از کارفرما بپرسید تأییدیهٔ ادارهٔ مالیات (Beschikking expatregeling) کی آماده می‌شود.',
          'گواهینامه با خطی نوشته شده که در هلند استفاده نمی‌شود؟ آن را به مترجم رسمی، سفارت یا کنسولگری بدهید تا ترجمه کند.',
          'با گواهینامه، عکس رنگی پاسپورتی، پاسپورت یا کارت شناسایی، کارت اقامت و مدارک بالا به شهرداری بروید. فرم را همان‌جا پر می‌کنید و هزینه را می‌دهید. مدرک CBR را بعداً هم می‌شود داد.',
          'اگر همه چیز کامل باشد، RDW تا ۱۵ روز کاری نامه می‌فرستد. ۵ روز کاری بعد می‌توانید گواهینامهٔ هلندی را بگیرید.',
        ],
      },
      links: [
        { url: 'https://www.cbr.nl/nl/rijden-en-uw-gezondheid/buitenlands-rijbewijs-omwisselen', title: { en: 'CBR: health declaration for an exchange (in Dutch)', fa: 'CBR: فرم سلامت برای تعویض (به هلندی)' } },
        { url: 'https://www.rdw.nl/en/driving-licence/applying-or-renewing/medical-exam', title: { en: 'RDW: about the health certificate', fa: 'RDW: دربارهٔ تأییدیهٔ سلامت (به انگلیسی)' } },
      ],
    },
    {
      id: 'problems',
      title: { en: 'Common problems', fa: 'مشکلات رایج' },
      points: {
        en: [
          'The 185 days are over and the exchange is not ready: stop driving until you have the Dutch licence. Driving without a valid licence is an offence, and your insurer may not pay for damage.',
          'You have handed in your licence and want to drive within the 185 days: you can get a fine because you cannot show it. RDW says the chance is small and the choice is yours. Do not drive abroad then.',
          'You need your old licence when you travel home: ask there about a new copy before you hand it in, because you do not get it back.',
          'CBR asks for a doctor: make that appointment at once. The whole health check can take up to 4 months.',
          'The gemeente says no and you think that is wrong: show them the RDW page, or call RDW yourself.',
        ],
        fa: [
          '۱۸۵ روز تمام شده و تعویض آماده نیست: تا گرفتن گواهینامهٔ هلندی رانندگی نکنید. رانندگی بدون گواهینامهٔ معتبر جرم است و شاید بیمه خسارت را ندهد.',
          'گواهینامه را تحویل داده‌اید و هنوز در همان ۱۸۵ روز هستید: ممکن است جریمه شوید، چون نمی‌توانید آن را نشان دهید. RDW می‌گوید احتمالش کم است و تصمیم با شماست. در این مدت در کشور دیگر رانندگی نکنید.',
          'برای سفر به کشور خودتان گواهینامهٔ قبلی را لازم دارید: قبل از تحویل، آنجا دربارهٔ المثنی بپرسید، چون آن را پس نمی‌گیرید.',
          'CBR نظر پزشک می‌خواهد: فوراً وقت بگیرید. کل بررسی سلامت گاهی تا ۴ ماه طول می‌کشد.',
          'شهرداری قبول نمی‌کند و فکر می‌کنید اشتباه است: صفحهٔ RDW را نشان دهید یا خودتان به RDW زنگ بزنید.',
        ],
      },
      links: [
        { url: RDW_EXCHANGE, title: { en: 'RDW: driving during the exchange', fa: 'RDW: رانندگی در زمان تعویض (به انگلیسی)' } },
        { url: 'https://www.om.nl/onderwerpen/v/verkeer/handhaving/rijbewijs', title: { en: 'Public prosecutor: driving without a valid licence (in Dutch)', fa: 'دادستانی: رانندگی بدون گواهینامهٔ معتبر (به هلندی)' } },
      ],
    },
    {
      id: 'no-exchange',
      title: { en: 'Yours cannot be exchanged?', fa: 'گواهینامهٔ شما عوض نمی‌شود؟' },
      text: {
        en: ['Use the 185 days well: start with the theory in your first month, so you can take the driving test before they end or soon after.'],
        fa: ['از ۱۸۵ روز خوب استفاده کنید: از ماه اول آیین‌نامه بخوانید تا بتوانید قبل از پایان این مدت یا کمی بعد از آن امتحان رانندگی بدهید.'],
      },
      see: [{ href: '/articles/get-dutch-driving-licence', title: { en: 'Getting a Dutch licence, from theory to driving test', fa: 'گرفتن گواهینامهٔ هلندی، از آیین‌نامه تا امتحان رانندگی' } }],
    },
  ],
}
