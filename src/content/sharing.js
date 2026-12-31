/**
 * What people who already live here share with others: an experience, or a service they offer.
 * A text arrives in Sanity as a draft (`sharedPost`) and shows on the site once the owner publishes it there.
 */

/* global __SHARING_OPEN__ */
/** Without a token on the server nothing can be saved, so then the site does not ask for texts. Set by vite.config.js. */
export const SHARING_OPEN = typeof __SHARING_OPEN__ !== 'undefined' && __SHARING_OPEN__

/** `report` is a note to us about a text that is on the site. It never shows on the site. */
export const SHARE_KINDS = ['experience', 'service', 'report']

export const SHARE_LIMITS = { title: 100, body: 6000, city: 60, name: 60, contact: 200, cost: 120, about: 80 }
export const BODY_MIN = 40

const FIELDS = {
  experience: { required: ['title', 'body'], optional: ['city', 'name'] },
  service: { required: ['title', 'body', 'contact'], optional: ['cost', 'city', 'name'] },
  report: { required: ['body', 'about'], optional: ['contact'] },
}

/** In the order of the form. */
export const fieldsOf = (kind) => [...FIELDS[kind].required, ...FIELDS[kind].optional]
export const isRequired = (kind, field) => FIELDS[kind].required.includes(field)

// Tabs and line ends stay, other control characters go.
// eslint-disable-next-line no-control-regex
const clean = (value) => (typeof value === 'string' ? value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim() : '')

/** The Dutch citizen number passes the "eleven test", so an order number of nine digits rarely looks like one. */
export function hasBsn(text) {
  const latin = text.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
  return (latin.match(/(?<![\d+])\d{4}[ .]?\d{2}[ .]?\d{3}(?!\d)/g) ?? []).some((found) => {
    const digits = found.replace(/\D/g, '')
    // A phone number starts with 0.
    if (digits.startsWith('0')) return false
    const sum = [...digits].reduce((total, digit, index) => total + Number(digit) * (index === 8 ? -1 : 9 - index), 0)
    return sum % 11 === 0
  })
}

/** Where a contact leads: `{ href, text }`, or without `href` when it is not one address or number. */
export function contactLink(contact) {
  const text = clean(contact)
  if (/^[^\s@/:?&]+@[^\s@/:?&]+\.[^\s@/:?&]+$/.test(text)) return { href: `mailto:${text}`, text }
  if (/^\+?[\d\s().-]{8,20}$/.test(text)) return { href: `tel:${text.replace(/[^\d+]/g, '')}`, text }
  const address = /^https?:\/\//i.test(text) ? text : `https://${text}`
  if (!/\s/.test(text) && /^https?:\/\/[^/@:]+\.[^/@:.]{2,}([/?#].*)?$/i.test(address)) return { href: address, text, external: true }
  return { text }
}

/** `{ value }` with only the fields this kind has, or `{ errors: { field: 'missing' | 'short' | 'long' | 'bsn' } }`. */
export function checkShared(input) {
  const kind = SHARE_KINDS.includes(input?.kind) ? input.kind : null
  if (!kind) return { errors: { kind: 'missing' } }
  const errors = {}
  const value = { kind }
  for (const field of fieldsOf(kind)) {
    const text = clean(input[field])
    if (!text) {
      if (isRequired(kind, field)) errors[field] = 'missing'
      continue
    }
    if (text.length > SHARE_LIMITS[field]) errors[field] = 'long'
    else if (field === 'body' && kind !== 'report' && text.length < BODY_MIN) errors[field] = 'short'
    else if (field !== 'contact' && field !== 'about' && hasBsn(text)) errors[field] = 'bsn'
    value[field] = text
  }
  return Object.keys(errors).length ? { errors } : { value }
}

/** The language of a text, for its direction, its font and its place in the list. */
export const textLanguage = (text) => ((text.match(/[\u0600-\u06ff]/g) ?? []).length > text.length / 4 ? 'fa' : 'en')

/** Texts in the reader's language first. Within a language the order stays. */
export const inReadingOrder = (posts, language) => {
  const own = (post) => (textLanguage(post.body) === (language === 'fa' ? 'fa' : 'en') ? 0 : 1)
  return [...posts].sort((a, b) => own(a) - own(b))
}

export const SHARING = {
  title: { en: 'From people who live here', fa: 'از کسانی که اینجا زندگی می‌کنند' },
  intro: {
    en: 'Experiences and services, shared by people who moved here before you.',
    fa: 'تجربه‌ها و خدمات کسانی که پیش از شما به اینجا آمده‌اند.',
  },
  caution: {
    en: 'We read every text before it appears here, but we cannot check every fact or vouch for a service. For rules and deadlines, follow the official page.',
    fa: 'هر نوشته را پیش از نمایش می‌خوانیم، اما نمی‌توانیم همهٔ جزئیات را بررسی کنیم یا خدمات کسی را تضمین کنیم. برای قانون‌ها و مهلت‌ها به صفحهٔ رسمی نگاه کنید.',
  },
  inviteTitle: { en: 'Already living here? Share what you know', fa: 'اینجا زندگی می‌کنید؟ تجربه‌تان را با دیگران در میان بگذارید' },
  inviteText: {
    en: 'What you learned the hard way saves someone else weeks. No account needed.',
    fa: 'چیزی که شما با زحمت یاد گرفته‌اید، هفته‌ها وقت یک نفر دیگر را حفظ می‌کند. حساب لازم نیست.',
  },
  writeExperience: { en: 'Write about your experience', fa: 'تجربه‌تان را بنویسید' },
  writeService: { en: 'Share your service', fa: 'خدماتتان را معرفی کنید' },
  readAll: { en: 'Read what others shared', fa: 'نوشته‌های دیگران را بخوانید' },
  all: { en: 'All', fa: 'همه' },
  experiences: { en: 'Experiences', fa: 'تجربه‌ها' },
  services: { en: 'Services', fa: 'خدمات' },
  oneExperience: { en: 'Experience', fa: 'تجربه' },
  oneService: { en: 'Service', fa: 'خدمات' },
  empty: { en: 'Nothing here yet. Yours can be the first.', fa: 'هنوز چیزی اینجا نیست. نوشتهٔ شما می‌تواند اولین باشد.' },
  loading: { en: 'Loading…', fa: 'در حال باز شدن…' },
  notLoaded: { en: 'The texts could not be loaded. Check your internet and open this page again.', fa: 'نوشته‌ها باز نشدند. اینترنت را بررسی کنید و صفحه را دوباره باز کنید.' },
  more: { en: 'Read all of it', fa: 'همهٔ متن را بخوانید' },
  less: { en: 'Show less', fa: 'کوتاه‌تر' },
  costs: { en: 'Costs:', fa: 'هزینه:' },
  contactAt: { en: 'Contact:', fa: 'تماس:' },
  reportLink: { en: 'Something wrong with this text?', fa: 'این نوشته ایرادی دارد؟' },
  closed: { en: 'Sharing a text is not open yet.', fa: 'فرستادن نوشته هنوز باز نشده است.' },

  formTitle: {
    experience: { en: 'Write about your experience', fa: 'تجربه‌تان را بنویسید' },
    service: { en: 'Share your service', fa: 'خدماتتان را معرفی کنید' },
    report: { en: 'What is wrong with this text?', fa: 'این نوشته چه ایرادی دارد؟' },
  },
  formIntro: {
    experience: { en: 'In English or Persian, short or long.', fa: 'به فارسی یا انگلیسی، کوتاه یا بلند.' },
    service: {
      en: 'For something you do for people who are new here, free or paid. In English or Persian.',
      fa: 'برای کاری که برای تازه‌واردها انجام می‌دهید، رایگان یا با هزینه. به فارسی یا انگلیسی.',
    },
    report: {
      en: 'Tell us what is not right, or ask us to remove your own text.',
      fa: 'بنویسید چه چیزی درست نیست، یا بخواهید نوشتهٔ خودتان را برداریم.',
    },
  },
  kindLabel: { en: 'What do you want to share?', fa: 'چه چیزی را می‌خواهید در میان بگذارید؟' },
  kindExperience: { en: 'An experience', fa: 'یک تجربه' },
  kindService: { en: 'A service', fa: 'خدمات' },
  optional: { en: 'not required', fa: 'اختیاری' },
  labels: {
    experience: {
      title: { en: 'Title', fa: 'عنوان' },
      body: { en: 'Your experience', fa: 'تجربهٔ شما' },
      city: { en: 'City', fa: 'شهر' },
      name: { en: 'Your name', fa: 'نام شما' },
    },
    service: {
      title: { en: 'What do you offer?', fa: 'چه خدماتی ارائه می‌کنید؟' },
      body: { en: 'Tell more about it', fa: 'بیشتر توضیح دهید' },
      contact: { en: 'How can people reach you?', fa: 'چطور با شما تماس بگیرند؟' },
      cost: { en: 'What does it cost?', fa: 'هزینه‌اش چقدر است؟' },
      city: { en: 'City', fa: 'شهر' },
      name: { en: 'Your name or company', fa: 'نام شما یا شرکتتان' },
    },
    report: {
      body: { en: 'What is wrong?', fa: 'چه ایرادی دارد؟' },
      contact: { en: 'Your email, if you want an answer', fa: 'ایمیل شما، اگر جواب می‌خواهید' },
    },
  },
  hints: {
    experience: {
      title: { en: 'For example: How I found a house in Utrecht', fa: 'مثلاً: چطور در اوترخت خانه پیدا کردم' },
      body: {
        en: 'What happened, what worked, and what would you do differently?',
        fa: 'چه اتفاقی افتاد، چه چیزی جواب داد، و اگر دوباره بود چه کار دیگری می‌کردید؟',
      },
      name: { en: 'Shown with your text. Leave it empty to stay anonymous.', fa: 'کنار نوشته نشان داده می‌شود. اگر نمی‌خواهید نامتان بیاید، خالی بگذارید.' },
    },
    service: {
      title: { en: 'For example: Help with your tax return, in Persian', fa: 'مثلاً: کمک به اظهارنامهٔ مالیاتی، به فارسی' },
      body: { en: 'For whom is it, which languages do you speak, and how does it work?', fa: 'برای چه کسانی است، به چه زبان‌هایی حرف می‌زنید، و کار چطور پیش می‌رود؟' },
      contact: { en: 'One website, email address or phone number. Everyone can see it.', fa: 'یک وب‌سایت، ایمیل یا شمارهٔ تلفن. همه آن را می‌بینند.' },
      cost: { en: 'For example: free, or an amount per hour', fa: 'مثلاً: رایگان، یا مبلغ هر ساعت' },
    },
    report: {},
  },
  privacy: {
    experience: {
      en: 'We read your text first. After that everyone can see it. Leave out your BSN, passport or case numbers, and the names of other people.',
      fa: 'اول نوشته‌تان را می‌خوانیم. بعد از آن همه می‌توانند ببینند. شمارهٔ BSN، پاسپورت یا پرونده و نام دیگران را ننویسید.',
    },
    service: {
      en: 'We read your text first. After that everyone can see it, also how to reach you.',
      fa: 'اول نوشته‌تان را می‌خوانیم. بعد از آن همه می‌توانند آن را، همراه با راه تماس شما، ببینند.',
    },
    report: { en: 'Only we read this. It does not appear on the site.', fa: 'فقط ما این را می‌خوانیم. در سایت نشان داده نمی‌شود.' },
  },
  send: { en: 'Send', fa: 'فرستادن' },
  sending: { en: 'Sending…', fa: 'در حال فرستادن…' },
  errors: {
    missing: { en: 'Fill this in.', fa: 'این را پر کنید.' },
    short: { en: 'Write a little more, at least one or two sentences.', fa: 'کمی بیشتر بنویسید، دست‌کم یکی دو جمله.' },
    long: { en: 'This is too long. Use at most {max} characters.', fa: 'این متن بلند است. حداکثر {max} نویسه بنویسید.' },
    bsn: { en: 'There seems to be a BSN in this text. Take it out: nobody should see that number.', fa: 'به نظر می‌رسد در این متن یک شمارهٔ BSN هست. پاکش کنید، چون کسی نباید این شماره را ببیند.' },
  },
  busy: {
    en: 'Many texts are waiting to be read, so we cannot take new ones now. Your text is still here. Try again in a few days.',
    fa: 'نوشته‌های زیادی منتظر خواندن‌اند و الان نمی‌توانیم نوشتهٔ تازه بگیریم. متن شما هنوز اینجاست. چند روز دیگر دوباره امتحان کنید.',
  },
  failed: {
    en: 'Your text was not sent. It is still here. Check your internet and try again.',
    fa: 'نوشته‌تان فرستاده نشد. متن هنوز اینجاست. اینترنت را بررسی کنید و دوباره امتحان کنید.',
  },
  sentTitle: { en: 'Thank you, we received it', fa: 'ممنون، به دستمان رسید' },
  sentText: {
    en: 'We read it first. If it can help others, it will appear on the site.',
    fa: 'اول آن را می‌خوانیم. اگر به درد دیگران بخورد، در سایت نشان داده می‌شود.',
  },
  sentReport: { en: 'We will look at the text.', fa: 'نوشته را بررسی می‌کنیم.' },
  another: { en: 'Share something else', fa: 'یک چیز دیگر هم بنویسید' },
}
