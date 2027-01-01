/**
 * The subjects on /articles, in the order the site shows them. Every article is in exactly one.
 * This list keeps the site calm while it grows: new articles and plan pages go here, not on Home.
 * The rules for new guides are in docs/guides.md.
 *
 * A subject: { id, picture, title, text, plans, articles }.
 *   `text`      a few words about what is inside, so someone can choose without opening it.
 *   `plans`     pages with steps to tick or questions to answer about this subject, `{ href, title }`. They come first.
 *   `articles`  slugs, the question most people have first.
 */
export const MOST_ARTICLES = 6

export const SUBJECTS = [
  {
    id: 'residence',
    picture: 'permit',
    title: { en: 'Visa, residence and passport', fa: 'ویزا، اقامت و پاسپورت' },
    text: { en: 'Which permit, how to get it and how to stay', fa: 'کدام اقامت، چطور می‌گیرید و چطور می‌مانید' },
    plans: [
      { href: '/what-to-bring', title: { en: 'Check: which documents do I bring?', fa: 'بررسی: کدام مدارک را ببرم؟' } },
      { href: '/permits', title: { en: 'All visas and permits: which one fits you?', fa: 'همهٔ ویزاها و اقامت‌ها: کدام به شما می‌خورد؟' } },
      { href: '/permits/compare', title: { en: 'Highly skilled, Blue Card or ordinary permit?', fa: 'هایلی اسکیلد، بلوکارت یا اقامت معمولی؟' } },
      { href: '/ind', title: { en: 'Plan: your residence permit', fa: 'برنامه: گرفتن اقامت' } },
      { href: '/stay', title: { en: 'Plan: permanent residence and Dutch passport', fa: 'برنامه: اقامت دائم و پاسپورت هلندی' } },
    ],
    articles: ['understanding-dutch-immigration-process', 'problems-with-your-permit', 'dutch-passport-and-nationality'],
  },
  {
    id: 'dutch',
    picture: 'say',
    title: { en: 'Learning Dutch and the exam', fa: 'یادگیری هلندی و امتحان آن' },
    text: { en: 'Free and paid lessons, who has to integrate, the exams', fa: 'کلاس رایگان و پولی، inburgering برای چه کسی است، امتحان‌ها' },
    plans: [{ href: '/dutch', title: { en: 'Plan: Dutch, from your first word to the diploma', fa: 'برنامه: هلندی، از اولین کلمه تا دیپلم' } }],
    articles: ['learn-dutch', 'do-i-have-to-integrate', 'integration-exam', 'integration-exam-abroad'],
  },
  {
    id: 'home',
    picture: 'key',
    title: { en: 'Renting and buying a home', fa: 'اجاره و خرید خانه' },
    text: { en: 'Finding a place, the contract, costs and problems', fa: 'پیدا کردن خانه، قرارداد، هزینه و مشکلات' },
    plans: [{ href: '/housing', title: { en: 'Plan: renting or buying, step by step', fa: 'برنامه: اجاره یا خرید، قدم به قدم' } }],
    articles: ['finding-first-home-netherlands', 'renting-rights-and-contracts', 'buying-a-home'],
  },
  {
    id: 'work',
    picture: 'work',
    title: { en: 'Work and business', fa: 'کار و کسب‌وکار' },
    text: { en: 'A job, your contract and rights, your own company', fa: 'پیدا کردن کار، قرارداد و حقوق شما، شرکت خودتان' },
    plans: [{ href: '/job', title: { en: 'Plan: a job, from search to the last day', fa: 'برنامه: کار، از جست‌وجو تا روز آخر' } }],
    articles: ['find-a-job', 'work-contracts', 'working-netherlands-complete-guide', 'losing-your-job', 'foreign-diploma', 'start-business'],
  },
  {
    id: 'health',
    picture: 'health',
    title: { en: 'Health care and insurance', fa: 'درمان و بیمه' },
    text: { en: 'Insurance, the GP, emergencies, dentist, pregnancy, mental health', fa: 'بیمه، پزشک خانواده، اورژانس، دندان، بارداری، سلامت روان' },
    articles: ['health-insurance-explained', 'gp-not-taken-seriously', 'urgent-medical-help', 'dentist-medicines-glasses', 'pregnancy-and-birth', 'mental-health'],
  },
  {
    id: 'money',
    picture: 'tax',
    title: { en: 'Money, allowances and tax', fa: 'پول، کمک‌هزینه و مالیات' },
    text: { en: 'Cost of living, allowances, bills and debts, your tax return', fa: 'هزینهٔ زندگی، کمک‌هزینه‌ها، قبض و بدهی، اظهارنامه' },
    plans: [{ href: '/allowances', title: { en: 'Check: which allowances can I get?', fa: 'بررسی: کدام کمک‌هزینه به من می‌رسد؟' } }],
    articles: ['cost-of-living', 'which-allowances', 'allowance-pay-back', 'bills-and-debts', 'taxes'],
  },
  {
    id: 'family',
    picture: 'family',
    title: { en: 'Children, school and family', fa: 'بچه‌ها، مدرسه و خانواده' },
    text: { en: 'Childcare, school, marriage and divorce', fa: 'مهدکودک، مدرسه، ازدواج و طلاق' },
    articles: [
      'childcare-and-costs',
      'dutch-education-system-explained',
      'child-new-to-dutch-school',
      'primary-to-secondary-school',
      'family-and-marriage',
    ],
  },
  {
    id: 'getting-around',
    picture: 'taxi',
    title: { en: 'Driving', fa: 'گواهینامه و رانندگی' },
    text: { en: 'Your licence, lessons, rules and accidents', fa: 'گواهینامه، آموزش، قوانین و تصادف' },
    articles: ['exchange-driving-licence', 'get-dutch-driving-licence', 'driving'],
  },
  {
    id: 'daily-life',
    picture: 'canal_houses',
    title: { en: 'Friends, daily life and laws', fa: 'دوست، زندگی روزمره و قانون' },
    text: { en: 'Meeting people, how people do things, rules, organisations', fa: 'آشنا شدن با مردم، عادت‌ها، قانون‌ها، سازمان‌ها' },
    articles: ['make-friends', 'culture-and-daily-life', 'dutch-rules', 'who-is-who'],
  },
]

export const subjectOf = (slug) => SUBJECTS.find(({ articles }) => articles.includes(slug))
