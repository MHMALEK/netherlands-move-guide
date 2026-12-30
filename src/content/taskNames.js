/**
 * What a settle-in step is called on the list. Sanity stores nouns ("Flight"), a to-do needs an action.
 * Keyed by the Sanity title, which the rest of the code also matches on. `slug` is the address: /global#step-<slug>.
 */
export const TASK_NAMES = {
  'Visa / permit status': {
    slug: 'visa',
    en: 'Check your visa or residence permit',
    fa: 'ویزا یا اجازهٔ اقامت خود را بررسی کنید',
    fr: 'Vérifier votre visa ou permis de séjour',
  },
  Flight: { slug: 'flight', en: 'Book your flight', fa: 'بلیت پرواز بخرید', fr: 'Réserver votre vol' },
  'Temporary accommodation': {
    slug: 'first-stay',
    en: 'Arrange a place for the first weeks',
    fa: 'برای هفته‌های اول جای موقت پیدا کنید',
    fr: 'Trouver un logement pour les premières semaines',
  },
  'Document checklist': {
    slug: 'documents',
    en: 'Collect your documents',
    fa: 'مدارک خود را جمع کنید',
    fr: 'Rassembler vos documents',
  },
  'What to bring': { slug: 'packing', en: 'Pack what you need', fa: 'وسایل لازم را ببندید', fr: 'Préparer vos bagages' },
  'Employer support checklist': {
    slug: 'employer',
    en: 'Ask your employer what they arrange',
    fa: 'از کارفرما بپرسید چه کارهایی را انجام می‌دهد',
    fr: 'Demander à votre employeur ce qu’il prend en charge',
  },
  'Municipality registration': {
    slug: 'municipality',
    en: 'Register with your municipality',
    fa: 'در شهرداری (gemeente) ثبت‌نام کنید',
    fr: 'S’inscrire à la commune (gemeente)',
  },
  BSN: { slug: 'bsn', en: 'Get your BSN', fa: 'شمارهٔ BSN خود را بگیرید', fr: 'Obtenir votre BSN' },
  'Collect your residence permit (IND)': {
    slug: 'permit-card',
    en: 'Collect your residence permit',
    fa: 'کارت اقامت خود را بگیرید',
    fr: 'Récupérer votre permis de séjour',
  },
  'SIM card': { slug: 'sim', en: 'Get a Dutch SIM card', fa: 'سیم‌کارت هلندی بگیرید', fr: 'Prendre une carte SIM néerlandaise' },
  'Bank account': { slug: 'bank', en: 'Open a bank account', fa: 'حساب بانکی باز کنید', fr: 'Ouvrir un compte bancaire' },
  'Transport basics': {
    slug: 'transport',
    en: 'Learn how to use public transport',
    fa: 'استفاده از حمل‌ونقل عمومی را یاد بگیرید',
    fr: 'Apprendre à utiliser les transports',
  },
  DigiD: { slug: 'digid', en: 'Apply for DigiD', fa: 'برای DigiD درخواست بدهید', fr: 'Demander un DigiD' },
  'Get Dutch health insurance': {
    slug: 'health-insurance',
    en: 'Take out Dutch health insurance',
    fa: 'بیمهٔ درمانی هلندی بگیرید',
    fr: 'Souscrire une assurance maladie néerlandaise',
  },
  'Find long-term housing': {
    slug: 'housing',
    en: 'Find a long-term home',
    fa: 'خانهٔ بلندمدت پیدا کنید',
    fr: 'Trouver un logement durable',
  },
  'Salary and tax basics': {
    slug: 'salary-tax',
    en: 'Understand your salary and tax',
    fa: 'با حقوق و مالیات آشنا شوید',
    fr: 'Comprendre votre salaire et vos impôts',
  },
  'GP registration': {
    slug: 'doctor',
    en: 'Register with a family doctor (GP)',
    fa: 'در مطب پزشک خانواده (huisarts) ثبت‌نام کنید',
    fr: 'S’inscrire chez un médecin (huisarts)',
  },
  'Buying essentials': {
    slug: 'essentials',
    en: 'Buy the essentials',
    fa: 'وسایل ضروری را بخرید',
    fr: 'Acheter l’essentiel',
  },
  'Move into your new home': {
    slug: 'move-in',
    en: 'Move into your new home',
    fa: 'به خانهٔ جدید بروید',
    fr: 'Emménager dans votre logement',
  },
  'Register your permanent address': {
    slug: 'new-address',
    en: 'Report your new address',
    fa: 'آدرس جدید را به شهرداری اطلاع دهید',
    fr: 'Déclarer votre nouvelle adresse',
  },
  'Move your belongings from abroad': {
    slug: 'belongings',
    en: 'Move your belongings from abroad',
    fa: 'وسایل خود را از کشور قبلی بیاورید',
    fr: 'Faire venir vos affaires de l’étranger',
  },
  'Dutch apps': {
    slug: 'apps',
    en: 'Install the apps you need',
    fa: 'اپ‌های لازم را نصب کنید',
    fr: 'Installer les applis utiles',
  },
  'Furniture / shopping': {
    slug: 'furniture',
    en: 'Furnish your home',
    fa: 'وسایل خانه را تهیه کنید',
    fr: 'Meubler votre logement',
  },
  'Social life': { slug: 'people', en: 'Meet people', fa: 'با آدم‌ها آشنا شوید', fr: 'Rencontrer du monde' },
  'Basic Dutch services': {
    slug: 'services',
    en: 'Get to know everyday Dutch services',
    fa: 'با خدمات روزمرهٔ هلند آشنا شوید',
    fr: 'Découvrir les services du quotidien',
  },
  'Expat communities': {
    slug: 'communities',
    en: 'Join a newcomer community',
    fa: 'به یک گروه تازه‌واردها بپیوندید',
    fr: 'Rejoindre une communauté de nouveaux arrivants',
  },
}

const DEADLINE_NAMES = {
  municipality: { fa: 'در شهرداری (gemeente) ثبت‌نام کنید', fr: 'S’inscrire à la commune (gemeente)' },
  'health-insurance': { fa: 'بیمهٔ درمانی هلندی بگیرید', fr: 'Souscrire une assurance maladie néerlandaise' },
  'household-goods': { fa: 'وسایل خانه را بدون عوارض گمرکی وارد کنید', fr: 'Importer vos affaires sans droits de douane' },
  'driving-licence': { fa: 'گواهینامه را به گواهینامهٔ هلندی تبدیل کنید', fr: 'Passer au permis de conduire néerlandais' },
}

const entryFor = (stepTitle) => TASK_NAMES[String(stepTitle ?? '').trim()]

/** A step that was renamed in Sanity, or a stored guide step, keeps its own title. */
export function taskName(step, language = 'en') {
  const entry = entryFor(step?.title)
  return entry?.[language] ?? entry?.en ?? step?.title ?? ''
}

export function taskSlug(step) {
  return entryFor(step?.title)?.slug ?? step?.id ?? ''
}

export function deadlineName(deadline, language = 'en') {
  return DEADLINE_NAMES[deadline.id]?.[language] ?? deadline.title
}

/** `#step-<slug>`, and the older `#step-<id>`. */
export function stepFromHash(hash, steps) {
  if (!hash.startsWith('#step-')) return null
  const wanted = decodeURIComponent(hash.slice('#step-'.length))
  return (steps ?? []).find((step) => taskSlug(step) === wanted || step.id === wanted) ?? null
}

/** The page that explains one task. */
export function taskLink(slug, language = 'en') {
  const entry = Object.values(TASK_NAMES).find((item) => item.slug === slug)
  return entry ? { href: `/topic/${slug}`, title: entry[language] ?? entry.en } : null
}
