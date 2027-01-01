/**
 * Plans that belong to one subject, such as housing. They are not in the menu or on the first page, so those stay short:
 * people reach them from the articles of the subject, from search, and from the steps they help with.
 * `also` has other words people search for, `steps` the steps in both languages, `storageKey` where the ticks are kept.
 */
import { DUTCH_CHECKED, DUTCH_STEPS, DUTCH_STORAGE_KEY, DUTCH_TITLE } from './dutch.js'
import { HOUSING_CHECKED, HOUSING_STEPS, HOUSING_STORAGE_KEY } from './housing.js'
import { JOB_CHECKED, JOB_STEPS, JOB_STORAGE_KEY, JOB_TITLE } from './job.js'

export const GUIDE_PLANS = [
  {
    id: 'housing',
    href: '/housing',
    title: { en: 'Renting or buying a home', fa: 'اجاره یا خرید خانه' },
    summary: {
      en: 'Both plans step by step, the sites to search on, and this year’s amounts.',
      fa: 'هر دو برنامه قدم به قدم، سایت‌های جستجو و مبلغ‌های امسال.',
    },
    also: 'rent rental room studio apartment flat house buy mortgage housing huren kopen woning kamer pararius kamernet funda social housing خانه اتاق استودیو آپارتمان اجاره کرایه خرید وام مسکن سایت اجاره',
    steps: HOUSING_STEPS,
    storageKey: HOUSING_STORAGE_KEY,
    checked: HOUSING_CHECKED,
  },
  {
    id: 'job',
    href: '/job',
    title: JOB_TITLE,
    summary: {
      en: 'From looking for work to the last day: what to do, when, and the time limits.',
      fa: 'از جست‌وجوی کار تا روز آخر: چه کاری، چه وقت و با چه مهلتی.',
    },
    also: 'job work contract payslip probation dismissal unemployment employer employee werk baan arbeidscontract loon ontslag شغل استخدام قرارداد کار حقوق اخراج بیکاری کارفرما کارمند',
    steps: JOB_STEPS,
    storageKey: JOB_STORAGE_KEY,
    checked: JOB_CHECKED,
  },
  {
    id: 'dutch',
    href: '/dutch',
    title: DUTCH_TITLE,
    summary: {
      en: 'What to do and when: before you come, the first months, the exams and the diploma.',
      fa: 'چه کاری و چه وقت: قبل از آمدن، ماه‌های اول، امتحان‌ها و دیپلم.',
    },
    also: 'dutch language learn course exam inburgering civic integration integration exam nt2 DUO diploma زبان هلندی کلاس امتحان اینبورخرینگ اینبرخرینگ ادغام دیپلم برنامه زبان',
    steps: DUTCH_STEPS,
    storageKey: DUTCH_STORAGE_KEY,
    checked: DUTCH_CHECKED,
  },
]

export const guidePlan = (id) => GUIDE_PLANS.find((plan) => plan.id === id)
