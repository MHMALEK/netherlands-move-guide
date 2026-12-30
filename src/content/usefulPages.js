/** Pages that help at any moment, whichever guide someone is in. The most urgent comes first. */
export const USEFUL_PAGES = [
  {
    id: 'urgent-help',
    href: '/urgent-help',
    short: { en: 'Urgent help', fa: 'کمک فوری', fr: 'Urgences' },
    title: { en: 'Urgent help', fa: 'کمک فوری', fr: 'Aide urgente' },
    summary: {
      en: 'Police, a doctor after hours, a lost passport',
      fa: 'پلیس، پزشک خارج از ساعت کاری، گم شدن پاسپورت',
      fr: 'Police, médecin de garde, passeport perdu',
    },
  },
  {
    id: 'words',
    href: '/words',
    short: { en: 'Words', fa: 'کلمه‌ها', fr: 'Mots' },
    title: { en: 'Words on Dutch letters', fa: 'کلمه‌های نامه‌های هلندی', fr: 'Mots des courriers néerlandais' },
    summary: {
      en: 'What BSN, gemeente or toeslagen means',
      fa: 'معنی BSN، gemeente یا toeslagen',
      fr: 'Ce que veulent dire BSN, gemeente ou toeslagen',
    },
  },
  {
    id: 'help',
    href: '/help',
    short: { en: 'Free help', fa: 'کمک رایگان', fr: 'Aide gratuite' },
    title: { en: 'Who can help me?', fa: 'از کی کمک بگیرم؟', fr: 'Qui peut m’aider ?' },
    summary: {
      en: 'Free help near you: legal advice, letters, refugees, learning Dutch',
      fa: 'کمک رایگان نزدیک شما: مشاورهٔ حقوقی، نامه‌ها، پناهندگی، یادگیری هلندی',
      fr: 'Aide gratuite près de chez vous : droit, courriers, réfugiés, néerlandais',
    },
  },
  {
    id: 'scams',
    href: '/scams',
    short: { en: 'Scams', fa: 'کلاهبرداری', fr: 'Arnaques' },
    title: { en: 'Common scams', fa: 'کلاهبرداری‌های رایج', fr: 'Arnaques courantes' },
    summary: {
      en: 'Fake rentals, fake government messages, sales at the door',
      fa: 'خانهٔ اجاره‌ای جعلی، پیام دولتی جعلی، فروش دم در',
      fr: 'Fausses locations, faux messages officiels, vente à domicile',
    },
  },
  {
    id: 'apps',
    href: '/apps',
    short: { en: 'Apps', fa: 'اپ‌ها', fr: 'Applis' },
    title: { en: 'Dutch apps', fa: 'اپ‌های هلندی', fr: 'Applications néerlandaises' },
    summary: {
      en: 'The apps people here use, by topic',
      fa: 'اپ‌هایی که اینجا استفاده می‌شوند، بر اساس موضوع',
      fr: 'Les applications utilisées ici, par sujet',
    },
  },
  {
    id: 'websites',
    href: '/websites',
    short: { en: 'Websites', fa: 'سایت‌ها', fr: 'Sites' },
    title: { en: 'Websites', fa: 'وب‌سایت‌ها', fr: 'Sites web' },
    summary: {
      en: 'Useful sites for daily life',
      fa: 'سایت‌های مفید برای زندگی روزمره',
      fr: 'Sites utiles au quotidien',
    },
  },
  {
    id: 'government',
    href: '/government',
    short: { en: 'Government', fa: 'دولتی', fr: 'Officiel' },
    title: { en: 'Government pages', fa: 'صفحه‌های دولتی', fr: 'Pages officielles' },
    summary: {
      en: 'The official pages in one list',
      fa: 'صفحه‌های رسمی در یک فهرست',
      fr: 'Les pages officielles en une liste',
    },
  },
  {
    id: 'articles',
    href: '/articles',
    short: { en: 'Articles', fa: 'مقاله‌ها', fr: 'Articles' },
    title: { en: 'Articles', fa: 'مقاله‌ها', fr: 'Articles' },
    summary: {
      en: 'Longer reads about living here',
      fa: 'نوشته‌های بلندتر دربارهٔ زندگی در هلند',
      fr: 'Textes plus longs sur la vie ici',
    },
  },
]

const RENTAL_SCAMS = {
  href: '/scams#rental-fraud',
  title: {
    en: 'Before you pay: rental fraud',
    fa: 'قبل از پرداخت پول: کلاهبرداری اجاره',
    fr: 'Avant de payer : fraude à la location',
  },
}
const DOCTOR = {
  href: '/urgent-help#after-hours-doctor',
  title: {
    en: 'When the practice is closed',
    fa: 'وقتی مطب بسته است',
    fr: 'Quand le cabinet est fermé',
  },
}
const page = (id) => USEFUL_PAGES.find((item) => item.id === id)

/** The page that helps with a settle-in step, by its Sanity title. */
const PAGE_FOR_STEP = {
  'Temporary accommodation': RENTAL_SCAMS,
  'Find long-term housing': RENTAL_SCAMS,
  'GP registration': DOCTOR,
  'Municipality registration': page('words'),
  'Get Dutch health insurance': page('words'),
  'Salary and tax basics': page('words'),
  'Dutch apps': page('apps'),
  'Transport basics': page('apps'),
  'Furniture / shopping': page('apps'),
  'Buying essentials': page('apps'),
}

export function pageForStep(stepTitle) {
  return PAGE_FOR_STEP[stepTitle?.trim()] ?? null
}

export function inLanguage(text, language) {
  return text[language] ?? text.en
}
