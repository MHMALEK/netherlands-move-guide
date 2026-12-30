import { TASK_NAMES } from './taskNames.js'

/** What newcomers look up most often, as they would say it. Each one is a step with its own page. */
export const TOPICS = [
  { slug: 'municipality', label: { en: 'Register your address', fa: 'ثبت‌نام در شهرداری' } },
  { slug: 'bsn', label: { en: 'Get a BSN', fa: 'گرفتن BSN' } },
  { slug: 'digid', label: { en: 'Apply for DigiD', fa: 'درخواست DigiD' } },
  { slug: 'health-insurance', label: { en: 'Health insurance', fa: 'بیمهٔ درمانی' } },
  { slug: 'doctor', label: { en: 'Find a doctor (GP)', fa: 'پیدا کردن پزشک' } },
  { slug: 'bank', label: { en: 'Open a bank account', fa: 'باز کردن حساب بانکی' } },
  { slug: 'housing', label: { en: 'Find a home', fa: 'پیدا کردن خانه' } },
  { slug: 'transport', label: { en: 'Public transport', fa: 'رفت‌وآمد' } },
]

export const topicPath = (slug) => `/topic/${slug}`

export function isTopic(slug) {
  return Object.values(TASK_NAMES).some((entry) => entry.slug === slug)
}
