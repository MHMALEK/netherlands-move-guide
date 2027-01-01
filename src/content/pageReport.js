/**
 * "Is something wrong on this page?", at the end of every page. Without an account and without asking who someone is.
 * The reports are in the table `page_reports`. They never show on the site.
 */
import { hasBsn } from './sharing.js'

/* global __REPORTS_OPEN__ */
/** Without a database nothing can be saved, so then the site does not ask. Set by vite.config.js. */
export const REPORTS_OPEN = typeof __REPORTS_OPEN__ !== 'undefined' && __REPORTS_OPEN__

export const REPORT_KINDS = ['facts', 'link', 'language', 'other']
export const DETAILS_MAX = 1000
const PAGE_MAX = 200

/** Pages with a form of their own or with only links, and everything under them. */
const WITHOUT = ['/subject', '/account', '/sign-in', '/sign-up', '/shared']
/** Pages that only lead to other pages, or say nothing about the Netherlands. */
const WITHOUT_ITSELF = ['/start', '/articles', '/letters', '/say', '/apps', '/install', '/privacy']
export const canReport = (pathname) => !WITHOUT_ITSELF.includes(pathname) && !WITHOUT.some((page) => pathname === page || pathname.startsWith(`${page}/`))

// Tabs and line ends stay, other control characters go.
// eslint-disable-next-line no-control-regex
const clean = (value) => (typeof value === 'string' ? value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim() : '')

/** `{ value }`, or `{ error }` when a person can put it right, or `{}` when this did not come from our form. */
export function checkReport(input) {
  const { kind, language, page } = input ?? {}
  if (!REPORT_KINDS.includes(kind)) return { error: 'kind' }
  if (!['en', 'fa'].includes(language)) return {}
  if (typeof page !== 'string' || page.length > PAGE_MAX || !/^\/[^\s?#]*$/.test(page)) return {}
  const details = clean(input.details)
  if (!details && kind === 'other') return { error: 'details' }
  if (details.length > DETAILS_MAX) return { error: 'long' }
  if (hasBsn(details)) return { error: 'bsn' }
  return { value: { kind, language, page, details } }
}

export const PAGE_REPORT = {
  open: { en: 'Is something wrong on this page?', fa: 'چیزی در این صفحه اشتباه است؟' },
  kindLabel: { en: 'What is wrong?', fa: 'چه چیزی اشتباه است؟' },
  kinds: {
    facts: { en: 'A fact is wrong or out of date', fa: 'اطلاعات اشتباه یا قدیمی است' },
    link: { en: 'A link does not work', fa: 'یک لینک کار نمی‌کند' },
    language: { en: 'The text is unclear or has a language mistake', fa: 'متن نامفهوم است یا اشتباه زبانی دارد' },
    other: { en: 'Something else', fa: 'چیز دیگری' },
  },
  details: { en: 'What should it say?', fa: 'درستش چیست؟' },
  detailsHint: {
    en: 'In English or Persian. If you know an official page about it, paste its address.',
    fa: 'به فارسی یا انگلیسی. اگر صفحهٔ رسمی‌اش را می‌شناسید، آدرسش را هم بگذارید.',
  },
  optional: { en: 'not required', fa: 'اختیاری' },
  privacy: {
    en: 'We do not ask who you are, so we cannot answer you. Please leave out names, your BSN and case numbers.',
    fa: 'نمی‌پرسیم شما که هستید، پس نمی‌توانیم جواب بدهیم. لطفاً نام، BSN و شمارهٔ پرونده ننویسید.',
  },
  send: { en: 'Send', fa: 'فرستادن' },
  sending: { en: 'Sending…', fa: 'در حال فرستادن…' },
  cancel: { en: 'Cancel', fa: 'انصراف' },
  sent: { en: 'Thank you. We will check this page.', fa: 'ممنون. این صفحه را بررسی می‌کنیم.' },
  errors: {
    kind: { en: 'Choose what is wrong.', fa: 'انتخاب کنید چه چیزی اشتباه است.' },
    details: { en: 'Write in a few words what is wrong.', fa: 'در چند کلمه بنویسید چه چیزی اشتباه است.' },
    long: { en: 'This is too long. Use at most 1,000 characters.', fa: 'این متن بلند است. حداکثر ۱۰۰۰ نویسه بنویسید.' },
    bsn: {
      en: 'There seems to be a BSN in this text. Take it out: nobody should see that number.',
      fa: 'به نظر می‌رسد در این متن یک شمارهٔ BSN هست. پاکش کنید، چون کسی نباید این شماره را ببیند.',
    },
    busy: {
      en: 'We are getting many messages right now. Yours is still here. Please try again in an hour.',
      fa: 'الان پیام‌های زیادی می‌رسد. متن شما هنوز اینجاست. لطفاً یک ساعت دیگر دوباره امتحان کنید.',
    },
    failed: {
      en: 'This was not sent. Your text is still here. Check your internet and try again.',
      fa: 'فرستاده نشد. متن شما هنوز اینجاست. اینترنت را بررسی کنید و دوباره امتحان کنید.',
    },
  },
}
