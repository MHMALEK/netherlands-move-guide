export default {
  slug: 'urgent-medical-help',
  checked: '2027-01-01',
  title: {
    en: 'It cannot wait: 112, the GP or the hospital?',
    fa: 'نمی‌شود صبر کرد: ۱۱۲، پزشک خانواده یا بیمارستان؟',
  },
  summary: {
    en: 'Who to call by day and at night, what they ask you, and what it costs.',
    fa: 'روز و شب به کی زنگ بزنید، چه می‌پرسند و چقدر خرج دارد.',
  },
  short: {
    en: [
      'A life is in danger: call \u2066112\u2069. Day and night.',
      'Urgent, on a weekday from 8 to 17: call your own GP. There is a button for emergencies.',
      'Urgent in the evening, at night or at the weekend: call the out-of-hours GP (huisartsen-spoedpost).',
      'Call before you go. Without a call you can be sent back or wait for hours.',
      'Not sure how bad it is? Call anyway. That is what they are there for.',
    ],
    fa: [
      'جان کسی در خطر است: به \u2066112\u2069 زنگ بزنید. شبانه‌روزی.',
      'فوری است و روز کاری از ۸ تا ۱۷ است: به پزشک خانوادهٔ خودتان زنگ بزنید. برای موارد فوری یک دکمهٔ جدا دارد.',
      'فوری است و عصر، شب یا آخر هفته است: به پزشک شب و آخر هفته (huisartsen-spoedpost) زنگ بزنید.',
      'قبل از رفتن زنگ بزنید. بدون تلفن شاید برگردانده شوید یا ساعت‌ها منتظر بمانید.',
      'نمی‌دانید چقدر جدی است؟ باز هم زنگ بزنید. کارشان همین است.',
    ],
  },
  read: [
    {
      url: 'https://www.thuisarts.nl/dutch-healthcare/in-case-of-emergency',
      title: { en: 'In case of emergency, by the GPs', fa: 'در موقعیت اضطراری، از پزشکان خانواده (به انگلیسی)' },
    },
  ],
  also: 'emergency 112 ambulance hospital spoedeisende hulp seh eerste hulp huisartsenpost spoedpost night weekend heart attack stroke accident first aid emergency room er a&e cost ambulance bill اورژانس آمبولانس بیمارستان شب آخر هفته سکته قلبی مغزی تصادف هزینه اورژانس کشیک',
  sections: [
    {
      id: 'call-112',
      title: { en: 'When is it 112?', fa: 'کی باید به ۱۱۲ زنگ بزنم؟' },
      points: {
        en: [
          'Someone does not wake up, does not breathe well or loses a lot of blood.',
          'Heavy pressure on the chest, with sweating or feeling sick.',
          'Suddenly a crooked mouth, a weak arm or strange speech. That can be a stroke. Write down when it began, and give no food or drink.',
          'A bad accident, or someone who wants to end their life now.',
          'These are examples, not a full list. In doubt about a life? Call.',
        ],
        fa: [
          'کسی بیدار نمی‌شود، خوب نفس نمی‌کشد یا خون زیادی از دست می‌دهد.',
          'فشار سنگین روی سینه، همراه عرق یا حالت تهوع.',
          'ناگهان دهان کج می‌شود، یک دست ضعیف می‌شود یا حرف زدن عجیب می‌شود. شاید سکتهٔ مغزی باشد. ساعت شروعش را بنویسید و خوراکی و نوشیدنی ندهید.',
          'تصادف بد، یا کسی که همین حالا می‌خواهد به زندگی‌اش پایان بدهد.',
          'این‌ها مثال است، نه فهرست کامل. اگر شک دارید جان کسی در خطر است، زنگ بزنید.',
        ],
      },
      links: [
        { url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/alarmnummer-112/wanneer-112-bellen', title: { en: 'When to call 112 (in Dutch)', fa: 'کی به ۱۱۲ زنگ بزنیم (به هلندی)' } },
        { url: 'https://www.thuisarts.nl/beroerte/ik-heb-beroerte', title: { en: 'Signs of a stroke (in Dutch)', fa: 'نشانه‌های سکتهٔ مغزی (به هلندی)' } },
      ],
    },
    {
      id: 'what-to-say',
      title: { en: 'What do I say on the phone?', fa: 'پشت تلفن چه بگویم؟' },
      points: {
        en: [
          'On 112: say “ambulance”, then the town, the street and the number. English is fine. Do not hang up first.',
          'At the GP or the out-of-hours GP: your name, date of birth and insurance, and then what is wrong.',
          'The assistant asks many questions to see how urgent it is. That is not a way to keep you out.',
          'Say it clearly: “It is getting worse”, “I have never had this pain before”, “I cannot walk”.',
          'You get advice, a call back, an appointment or a doctor at home. Ask: “When do I have to call again?”',
        ],
        fa: [
          'به ۱۱۲: بگویید «ambulance»، بعد شهر، خیابان و پلاک. انگلیسی مشکلی ندارد. اول شما قطع نکنید.',
          'به پزشک خانواده یا پزشک شب: نام، تاریخ تولد و بیمه، و بعد اینکه چه شده.',
          'دستیار سؤال‌های زیادی می‌پرسد تا بفهمد چقدر فوری است. برای رد کردن شما نیست.',
          'روشن بگویید: «دارد بدتر می‌شود»، «هیچ‌وقت چنین دردی نداشته‌ام»، «نمی‌توانم راه بروم».',
          'یا راهنمایی می‌کنند، یا دوباره زنگ می‌زنند، یا وقت می‌دهند، یا پزشک به خانه می‌آید. بپرسید: «کی باید دوباره زنگ بزنم؟»',
        ],
      },
      see: [{ href: '/how#ill-now', title: { en: 'I am ill: who do I call?', fa: 'مریض شده‌ام: به کی زنگ بزنم؟' } }],
    },
    {
      id: 'hospital',
      title: { en: 'Can I go straight to the hospital?', fa: 'می‌توانم مستقیم به بیمارستان بروم؟' },
      points: {
        en: [
          'Better not, unless a doctor or 112 sends you. The emergency department (SEH) is for serious cases.',
          'The out-of-hours GP is often in the same building. They send you on if it is needed.',
          'The most serious case goes first, not who came first. So waiting can take long.',
          'Take your ID, your insurance card and a list of your medicines.',
        ],
        fa: [
          'بهتر است نه، مگر پزشک یا ۱۱۲ شما را بفرستد. اورژانس بیمارستان (SEH) برای موارد جدی است.',
          'پزشک شب بیشتر وقت‌ها در همان ساختمان است. اگر لازم باشد شما را می‌فرستد.',
          'اول کسی می‌رود که حالش بدتر است، نه کسی که زودتر آمده. پس انتظار می‌تواند طولانی باشد.',
          'کارت شناسایی، کارت بیمه و فهرست داروهایتان را ببرید.',
        ],
      },
      links: [{ url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/eerstelijnszorg/huisartsenpost-spoedeisende-hulp', title: { en: 'Out-of-hours GP or hospital (in Dutch)', fa: 'پزشک شب یا بیمارستان (به هلندی)' } }],
    },
    {
      id: 'costs',
      title: { en: 'What does it cost me?', fa: 'چقدر برایم خرج دارد؟' },
      points: {
        en: [
          'The GP and the out-of-hours GP: nothing extra with Dutch insurance. It does not count for your eigen risico.',
          'The hospital emergency department and the ambulance: these count for your eigen risico, so a bill can come.',
          'You never pay more than what is left of your eigen risico this year. Under 18 you pay none.',
          'Do not let this stop you when it is serious.',
        ],
        fa: [
          'پزشک خانواده و پزشک شب: با بیمهٔ هلندی پول اضافه ندارد. جزو eigen risico نیست.',
          'اورژانس بیمارستان و آمبولانس: جزو eigen risico است، پس شاید صورت‌حساب بیاید.',
          'هیچ‌وقت بیشتر از باقی‌ماندهٔ eigen risico امسال نمی‌دهید. زیر ۱۸ سال هیچ نمی‌دهد.',
          'وقتی وضع جدی است، نگذارید این جلوی شما را بگیرد.',
        ],
      },
      see: [{ href: '/articles/health-insurance-explained#own-share', title: { en: 'Insured, and still a bill?', fa: 'بیمه دارم، چرا صورت‌حساب می‌آید؟' } }],
    },
    {
      id: 'no-insurance',
      title: { en: 'I have no GP or no insurance yet', fa: 'هنوز پزشک خانواده یا بیمه ندارم' },
      points: {
        en: [
          'In an emergency you are helped first. Call 112, the nearest GP or the out-of-hours GP.',
          'Without a GP of your own, you may have to pay at once. Keep the bill and send it to your insurer.',
          'Visiting, or insured abroad? Call your insurer. An EU health card covers care that cannot wait.',
          'No papers or no money? You have a right to the care you need. Doctors of the World helps you find it, free and in confidence.',
        ],
        fa: [
          'در موقعیت اضطراری اول کمکتان می‌کنند. به ۱۱۲، نزدیک‌ترین پزشک خانواده یا پزشک شب زنگ بزنید.',
          'اگر پزشک خانوادهٔ خودتان را ندارید، شاید باید همان‌جا پول بدهید. صورت‌حساب را نگه دارید و برای بیمه بفرستید.',
          'مهمان هستید یا بیمهٔ خارجی دارید؟ به بیمه‌تان زنگ بزنید. کارت درمانی اروپا درمانی را که نمی‌شود عقب انداخت پوشش می‌دهد.',
          'مدرک اقامت یا پول ندارید؟ حق دارید درمان لازم را بگیرید. «پزشکان جهان» رایگان و محرمانه کمک می‌کند آن را پیدا کنید.',
        ],
      },
      links: [{ url: 'https://doktersvandewereld.org/contact/need-help/', title: { en: 'Doctors of the World: need help?', fa: 'پزشکان جهان: کمک لازم دارید؟ (به انگلیسی)' } }],
      see: [{ href: '/help#doctors-of-the-world', title: { en: 'Care without insurance', fa: 'درمان بدون بیمه' } }],
    },
  ],
}
