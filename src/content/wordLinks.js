/**
 * Finds the words in a running text that the site explains: on the words page (/words) or as a question (/how).
 *
 * A Dutch word links by itself, by its `term`. The table below adds the other ways to say it, and says which phrases
 * lead to a question. Keep phrases telling: "work" or "school" alone is in every text and leads nowhere useful.
 */
import { wordEntry } from './entries.js'
import { HOWTO, howToEntry, howToPath } from './howTo.js'
import { wordsIn } from './persian.js'
import { WORDS } from './words.js'

/** `ask` is the question that is offered under the explanation of the word. */
export const WORD_PHRASES = {
  aanslag: { en: ['tax assessment', 'tax bill'], fa: ['برگهٔ مالیات'] },
  bezwaar: { en: ['objection', 'object to a decision', 'object to the decision'], fa: ['اعتراض به تصمیم', 'نامهٔ اعتراض'] },
  aanmaning: { ask: 'cannot-pay' },
  betalingsregeling: { en: ['payment arrangement', 'payment plan'], fa: ['قسط‌بندی', 'پرداخت قسطی'], ask: 'cannot-pay' },
  incassobureau: { en: ['debt collector', 'collection agency', 'debt collection agency'], fa: ['شرکت وصول طلب', 'شرکت وصول بدهی'], ask: 'cannot-pay' },
  boete: { en: ['traffic fine'], fa: ['جریمه'] },
  'automatische-incasso': { en: ['direct debit'], fa: ['برداشت خودکار'] },
  bsn: { en: ['citizen service number'], fa: ['شمارهٔ شهروندی', 'شمارهٔ خدمات شهروندی'], ask: 'bsn' },
  digid: { fa: ['دیجی‌دی'], ask: 'digid' },
  gemeente: { en: ['municipality', 'municipalities', 'town hall', 'city hall'], fa: ['شهرداری'], ask: 'register' },
  brp: { en: ['personal records database'], ask: 'register' },
  ind: { en: ['immigration and naturalisation service', 'immigration service'], fa: ['ادارهٔ مهاجرت'] },
  mvv: { en: ['provisional residence permit', 'entry visa'], fa: ['ویزای ورود'] },
  belastingdienst: { en: ['tax office', 'tax administration', 'tax authorities'], fa: ['ادارهٔ مالیات'], ask: 'tax-return' },
  toeslagen: { en: ['toeslag'], fa: ['کمک‌هزینهٔ دولتی', 'کمک‌هزینهٔ دولت'], ask: 'benefits' },
  'gemeentelijke-belastingen': { en: ['local taxes', 'municipal taxes'], fa: ['مالیات محلی'] },
  huisarts: { en: ['GP', 'family doctor', 'general practitioner'], fa: ['پزشک خانواده'], ask: 'find-gp' },
  huisartsenpost: { en: ['out-of-hours GP', 'out-of-hours doctor'], fa: ['پزشک شب و آخر هفته'], ask: 'ill-now' },
  verwijzing: { en: ['referral'], fa: ['معرفی‌نامه'], ask: 'specialist' },
  'eigen-risico': { en: ['deductible'], fa: ['فرانشیز'] },
  'kale-huur': { en: ['basic rent', 'bare rent'], ask: 'rent-too-high' },
  servicekosten: { en: ['service costs', 'service charges'], fa: ['هزینهٔ خدمات'] },
  borg: { en: ['security deposit', 'deposit'], fa: ['پول ودیعه', 'ودیعه'], ask: 'deposit-back' },
  opzegtermijn: { en: ['notice period'], fa: ['مهلت فسخ'] },
  huurcommissie: { en: ['rent tribunal'], fa: ['کمیسیون اجاره'], ask: 'rent-too-high' },
  loonstrook: { en: ['payslip', 'pay slip'], fa: ['فیش حقوقی', 'فیش حقوق'] },
  'bruto-netto': { en: ['gross salary', 'net salary', 'gross pay', 'net pay'], fa: ['حقوق ناخالص', 'حقوق خالص'] },
  vakantiegeld: { en: ['holiday allowance', 'holiday pay'], fa: ['پول تعطیلات'] },
  proeftijd: { en: ['trial period', 'probation period', 'probationary period'], fa: ['دورهٔ آزمایشی'] },
  cao: { en: ['collective labour agreement', 'collective agreement'], fa: ['قرارداد جمعی'] },
  jaaropgaaf: { en: ['annual statement'] },
  bedenktijd: { en: ['cooling-off period'] },
}

export const QUESTION_PHRASES = {
  register: {
    en: ['register with the municipality', 'register at the municipality', 'register with your municipality', 'registering with the municipality', 'register your address', 'register at the town hall'],
    fa: ['ثبت‌نام در شهرداری', 'در شهرداری ثبت‌نام'],
  },
  'bank-account': { en: ['bank account'], fa: ['حساب بانکی'] },
  'learn-dutch': {
    en: ['learn Dutch', 'learning Dutch', 'Dutch course', 'Dutch lessons', 'Dutch classes'],
    fa: ['یاد گرفتن هلندی', 'یادگیری هلندی', 'هلندی یاد بگیرید', 'کلاس هلندی', 'کلاس زبان هلندی', 'یاد گرفتن زبان هلندی'],
  },
  specialist: { en: ['medical specialist'], fa: ['پزشک متخصص'] },
  dentist: { en: ['dentist', 'tandarts'], fa: ['دندان‌پزشک'] },
  'health-insurance': { en: ['health insurance', 'zorgverzekering'], fa: ['بیمهٔ درمانی', 'بیمهٔ درمان'] },
  pregnant: { en: ['midwife', 'pregnant', 'verloskundige'], fa: ['باردار', 'بارداری'] },
  'find-home': {
    en: ['find a home', 'find a place to live', 'finding a home', 'housing search', 'rental market', 'rental agency', 'rental agencies'],
    fa: ['بازار اجاره', 'خانهٔ اجاره‌ای', 'بنگاه اجاره', 'پیدا کردن خانه'],
  },
  'home-defects': { en: ['overdue maintenance', 'defects in the home'], fa: ['تعمیر خانه'] },
  'rent-too-high': { en: ['rent check', 'huurprijscheck', 'rent increase'], fa: ['افزایش اجاره', 'بررسی اجاره'] },
  'move-house': { en: ['moving house', 'change of address'], fa: ['اسباب‌کشی', 'تغییر آدرس'] },
  'find-job': { en: ['find a job', 'find work', 'finding work', 'finding a job', 'finding employment', 'job search'], fa: ['پیدا کردن کار', 'کار پیدا کردن'] },
  benefits: {
    en: ['zorgtoeslag', 'huurtoeslag', 'kinderopvangtoeslag', 'healthcare allowance', 'healthcare benefit', 'rent benefit', 'housing benefit', 'childcare benefit'],
    fa: ['کمک‌هزینهٔ درمان', 'کمک‌هزینهٔ اجاره', 'کمک‌هزینهٔ مهدکودک'],
  },
  'tax-return': { en: ['tax return', 'income tax'], fa: ['اظهارنامهٔ مالیاتی', 'اظهارنامه', 'مالیات بر درآمد'] },
  'cannot-pay': { en: ['debts', 'cannot pay'], fa: ['بدهی'] },
  'start-business': {
    en: ['start a business', 'start your own business', 'self-employed', 'freelancer', 'zzp', 'KVK', 'Chamber of Commerce'],
    fa: ['اتاق بازرگانی', 'فریلنسر', 'خوداشتغال', 'کسب‌وکار خودتان'],
  },
  school: { en: ['primary school', 'secondary school', 'primary education', 'primary and secondary education', 'basisschool'], fa: ['دبستان', 'دبیرستان'] },
  childcare: { en: ['childcare', 'daycare', 'kinderopvang'], fa: ['مهدکودک'] },
  'child-benefit': { en: ['child benefit', 'kinderbijslag'], fa: ['کمک‌هزینهٔ فرزند'] },
  'register-birth': { en: ['register the birth', 'birth registration'], fa: ['ثبت تولد'] },
  'bring-family': { en: ['family reunification', 'bring your family'], fa: ['پیوستن خانواده', 'الحاق خانواده'] },
  'public-transport': { en: ['public transport', 'OV-chipkaart', 'OVpay'], fa: ['حمل‌ونقل عمومی', 'وسایل نقلیهٔ عمومی'] },
  'driving-licence': { en: ['driving licence', 'driving license', "driver's license"], fa: ['گواهینامهٔ رانندگی', 'گواهینامهٔ خارجی', 'گواهینامهٔ هلندی'] },
  'extend-permit': {
    en: ['extend your residence permit', 'renew your residence permit', 'extend your permit'],
    fa: ['تمدید اقامت', 'تمدید کارت اقامت', 'تمدید اجازهٔ اقامت'],
  },
  legalise: { en: ['legalised', 'legalisation', 'legalise', 'apostille', 'sworn translator', 'sworn translation'], fa: ['آپوستیل', 'مترجم رسمی', 'ترجمهٔ رسمی'] },
  diploma: {
    en: ['diploma evaluation', 'credential evaluation', 'diplomawaardering', 'foreign diploma', 'qualifications recognised', 'qualifications recognized', 'Nuffic', 'IDW'],
    fa: ['ارزیابی مدرک', 'تأیید مدرک تحصیلی', 'مدرک خارجی'],
  },
  'become-dutch': { en: ['naturalisation', 'Dutch citizenship', 'Dutch nationality', 'Dutch citizen'], fa: ['تابعیت هلند', 'تابعیت هلندی', 'شهروند هلند'] },
  'phone-number': { en: ['SIM card', 'prepaid SIM', 'Dutch phone number'], fa: ['سیم‌کارت', 'شمارهٔ هلندی'] },
  'no-address': { en: ['briefadres', 'correspondence address'], fa: ['آدرس پستی'] },
  'send-money': { en: ['send money abroad', 'money transfer'], fa: ['انتقال پول', 'حوالهٔ پول'] },
  'bring-pet': { en: ['your pet', 'pets'], fa: ['حیوان خانگی'] },
  'travel-europe': { en: ['Schengen area'], fa: ['منطقهٔ شنگن'] },
  'permit-late': { en: ['return visa', 'residence endorsement'], fa: ['ویزای بازگشت'] },
  'leave-nl': { en: ['deregister', 'leave the Netherlands'], fa: ['ترک هلند'] },
}

const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** The vowel marks and half spaces of Persian are often left out, and "GP" is not "gp" in another word. */
const pattern = (phrase) =>
  Array.from(phrase.replace(/[\u064b-\u065f]/g, ''))
    .map((letter) => (/[\s\u200c]/.test(letter) ? '[\\s\\u200c]*' : /[\u0600-\u06ff]/.test(letter) ? `${letter}[\\u064b-\\u065f]?` : escaped(letter)))
    .join('')

// Not inside a longer word, nor in an address such as digid.nl or info@ind.nl.
const START = '(?<![\\p{L}\\p{N}\\u200c./@-])'
const END = "(?:s|\\u200c?(?:های|هایی|ها|ی|ام|تان|شان|مان))?(?![\\p{L}\\p{N}\\u200c@]|[.-]\\p{L})"

const keyOf = (phrase) => phrase.replace(/[\u064b-\u065f\s\u200c]/g, '').toLowerCase()

function build(language) {
  const questions = new Map(HOWTO.map((item) => [item.id, { ...howToEntry(item, language), href: howToPath(item.id) }]))
  const phrases = []
  const add = (entry, list = []) => list.forEach((phrase) => phrases.push({ phrase, entry }))
  // A Dutch or English word can stand in a Persian text too.
  const said = (item) => [...(item?.en ?? []), ...(language === 'fa' ? (item?.fa ?? []) : [])]

  for (const item of wordsIn(WORDS, language)) {
    const more = WORD_PHRASES[item.id]
    const entry = { ...wordEntry(item, language), href: `/words#${item.id}`, ask: questions.get(more?.ask) ?? null }
    add(entry, [...item.term.split(' / '), ...said(more)])
  }
  for (const [id, item] of Object.entries(QUESTION_PHRASES)) if (questions.has(id)) add(questions.get(id), said(item))

  // The longest phrase wins: "security deposit" before "deposit". Each phrase is a group, so a match says which it is.
  phrases.sort((a, b) => b.phrase.length - a.phrase.length)
  const find = new RegExp(`${START}(?:${phrases.map(({ phrase }) => `(${pattern(phrase)})`).join('|')})${END}`, 'giu')
  return { phrases, find }
}

const built = {}

/** More links than this in one paragraph make it hard to read. A word left out here links at its next mention. */
const MOST = 2

/**
 * Each text in parts: `{ text }` or `{ text, entry }`. Only the first mention of an entry has it, over all the texts
 * together, so that a page does not fill with links. Call it after the Persian texts have loaded.
 */
export function linkWords(texts, language = 'en') {
  const { phrases, find } = (built[language] ??= build(language === 'fa' ? 'fa' : 'en'))
  const seen = new Set()
  return texts.map((text) => {
    const parts = []
    let from = 0
    let links = 0
    for (const match of text.matchAll(find)) {
      const { entry } = phrases[match.findIndex((group, index) => index > 0 && group !== undefined) - 1]
      if (links === MOST) break
      if (seen.has(entry.href)) continue
      links += 1
      seen.add(entry.href)
      if (match.index > from) parts.push({ text: text.slice(from, match.index) })
      parts.push({ text: match[0], entry })
      from = match.index + match[0].length
    }
    if (from < text.length) parts.push({ text: text.slice(from) })
    return parts
  })
}

/** The same phrase twice would lead to whichever comes first. */
export function doublePhrases(language) {
  const owners = new Map()
  for (const { phrase, entry } of build(language).phrases) {
    const key = keyOf(phrase)
    owners.set(key, (owners.get(key) ?? new Set()).add(entry.href))
  }
  return [...owners].filter(([, hrefs]) => hrefs.size > 1).map(([key]) => key)
}
