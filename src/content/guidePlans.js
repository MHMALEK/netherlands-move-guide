/**
 * Plans that belong to one subject, such as housing. They are not in the menu or on the first page, so those stay short:
 * people reach them from the articles of the subject, from search, and from the steps they help with.
 * `also` has other words people search for, `steps` the steps in both languages, `storageKey` where the ticks are kept.
 */
import { HOUSING_CHECKED, HOUSING_STEPS, HOUSING_STORAGE_KEY } from './housing.js'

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
]

export const guidePlan = (id) => GUIDE_PLANS.find((plan) => plan.id === id)
