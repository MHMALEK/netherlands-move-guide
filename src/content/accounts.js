/* global __ACCOUNTS_OPEN__ */
import { isListPath } from './lists.js'

/** Whether this build has both the sign-in service and the database. Without them everything stays in the browser. */
export const ACCOUNTS_OPEN = typeof __ACCOUNTS_OPEN__ !== 'undefined' && __ACCOUNTS_OPEN__

/** Where to go after signing in. Only a page of ours that is worth going back to, never an address from outside. */
export const afterSignIn = (from) => (isListPath(from) ? from : '/account')

export const signInPath = (from) => (isListPath(from) ? `/sign-in?from=${encodeURIComponent(from)}` : '/sign-in')

export const ACCOUNT_TEXT = {
  tab: { en: 'Account', fa: 'حساب من', fr: 'Compte' },
  title: { en: 'My account', fa: 'حساب من', fr: 'Mon compte' },
  createAccount: { en: 'Create an account', fa: 'ساختن حساب', fr: 'Créer un compte' },
  signIn: { en: 'Sign in', fa: 'ورود', fr: 'Connexion' },
  signUpIntro: {
    en: 'Free. What you already ticked on this device goes with you.',
    fa: 'رایگان است. تیک‌هایی که روی این دستگاه زده‌اید هم به حسابتان می‌آید.',
  },
  signInIntro: {
    en: 'Your plan, your dates and your own tasks, on every device.',
    fa: 'برنامه، تاریخ‌ها و کارهای خودتان، روی همهٔ دستگاه‌ها.',
  },
  guestIntro: {
    en: 'Keep your plan safe and open it on any device. You can use the whole site without an account.',
    fa: 'برنامه‌تان را نگه دارید و روی هر دستگاهی باز کنید. همهٔ سایت بدون حساب هم باز است.',
  },
  guestPoints: {
    en: ['Start on your phone, continue on your computer', 'Nothing is lost with a new phone or browser', 'You can delete your account and everything in it at any time'],
    fa: ['با گوشی شروع کنید و با کامپیوتر ادامه دهید', 'با عوض شدن گوشی یا مرورگر چیزی پاک نمی‌شود', 'هر وقت خواستید می‌توانید حساب و همهٔ اطلاعاتش را پاک کنید'],
  },
  pausedTitle: { en: 'Please sign in again', fa: 'لطفاً دوباره وارد شوید' },
  paused: {
    en: 'You were signed out. Your plan is still on this device. New changes go to your account after you sign in.',
    fa: 'از حسابتان خارج شده‌اید. برنامه‌تان هنوز روی این دستگاه هست. تغییرهای تازه بعد از ورود در حساب ذخیره می‌شود.',
  },
  pausedShort: { en: 'You are signed out. New changes are only on this device.', fa: 'از حسابتان خارج شده‌اید. تغییرهای تازه فقط روی این دستگاه است.' },
  forget: { en: 'Remove my data from this device', fa: 'پاک کردن اطلاعات من از این دستگاه' },
  forgetNote: {
    en: 'Your account keeps everything that was saved. Changes that were not saved yet are lost.',
    fa: 'هر چه در حساب ذخیره شده می‌ماند. تغییرهایی که هنوز ذخیره نشده از بین می‌رود.',
  },
  saved: { en: 'Everything is saved', fa: 'همه چیز ذخیره شده است' },
  saving: { en: 'Saving…', fa: 'در حال ذخیره…' },
  waiting: {
    en: 'Not saved in your account yet. We try again by ourselves.',
    fa: 'هنوز در حسابتان ذخیره نشده. خودمان دوباره امتحان می‌کنیم.',
  },
  offline: {
    en: 'No internet. Your changes are saved in your account once you are online again.',
    fa: 'اینترنت ندارید. وقتی دوباره وصل شوید تغییرها در حسابتان ذخیره می‌شود.',
  },
  myPlans: { en: 'My plans', fa: 'برنامه‌های من' },
  done: { en: '{count} done', fa: '{count} کار انجام شده' },
  noPlans: { en: 'You have not ticked anything yet', fa: 'هنوز چیزی را تیک نزده‌اید' },
  choosePlan: { en: 'Choose a plan', fa: 'یک برنامه انتخاب کنید' },
  arrival: { en: 'Arrival date', fa: 'تاریخ ورود به هلند' },
  noArrival: { en: 'Not filled in', fa: 'وارد نشده' },
  ownTasks: { en: 'My own tasks', fa: 'کارهای خودم' },
  ownTasksOpen: { en: '{count} still to do', fa: '{count} کار مانده' },
  ownTasksNone: { en: 'None yet', fa: 'هنوز ندارید' },
  settings: { en: 'Account settings', fa: 'تنظیمات حساب' },
  details: { en: 'E-mail, password and devices', fa: 'ایمیل، رمز عبور و دستگاه‌ها' },
  signOut: { en: 'Sign out', fa: 'خروج از حساب' },
  signOutNote: { en: 'Your data stays in your account and goes off this device.', fa: 'اطلاعاتتان در حساب می‌ماند و از این دستگاه پاک می‌شود.' },
  signOutUnsaved: {
    en: 'Some changes are not saved in your account yet. If you sign out now, they are lost.',
    fa: 'بعضی تغییرها هنوز در حسابتان ذخیره نشده. اگر الان خارج شوید از بین می‌رود.',
  },
  signOutAnyway: { en: 'Sign out anyway', fa: 'با این حال خارج شو' },
  signOutFailed: { en: 'Signing out did not work. Please try again.', fa: 'خروج انجام نشد. لطفاً دوباره امتحان کنید.' },
  delete: { en: 'Delete my account', fa: 'پاک کردن حساب' },
  deleteSure: {
    en: 'This deletes your account, your ticks, your date and your own tasks, on every device. It cannot be undone.',
    fa: 'حساب، تیک‌ها، تاریخ و کارهای خودتان روی همهٔ دستگاه‌ها پاک می‌شود. قابل برگشت نیست.',
  },
  deleteYes: { en: 'Yes, delete everything', fa: 'بله، همه را پاک کن' },
  deleting: { en: 'Deleting…', fa: 'در حال پاک کردن…' },
  deleteFailed: { en: 'Your account could not be deleted. Please try again.', fa: 'حساب پاک نشد. لطفاً دوباره امتحان کنید.' },
  cancel: { en: 'Cancel', fa: 'انصراف' },
  whatTitle: { en: 'What we keep', fa: 'چه چیزی را نگه می‌داریم' },
  what: {
    en: [
      'Your e-mail address, to sign in. The sign-in service Clerk keeps it.',
      'Your ticks, your arrival date or whether you have arrived, your own tasks and the plan you opened last.',
      'Nothing else is in your account. Please do not write a BSN or a case number in your tasks.',
    ],
    fa: [
      'ایمیل شما، برای ورود. سرویس ورود Clerk آن را نگه می‌دارد.',
      'تیک‌ها، تاریخ ورود یا اینکه رسیده‌اید یا نه، کارهای خودتان و آخرین برنامه‌ای که باز کرده‌اید.',
      'چیز دیگری در حسابتان نیست. لطفاً BSN یا شمارهٔ پرونده را در کارهایتان ننویسید.',
    ],
  },
  unreachable: {
    en: 'Signing in does not work right now. Please try again later. Everything else on the site works, and your ticks stay on this device.',
    fa: 'ورود الان کار نمی‌کند. لطفاً بعداً دوباره امتحان کنید. بقیهٔ سایت کار می‌کند و تیک‌هایتان روی این دستگاه می‌ماند.',
  },
  ownTasksSaved: { en: 'Your own tasks are saved in your account.', fa: 'کارهای خودتان در حسابتان ذخیره می‌شود.', fr: 'Vos propres tâches sont enregistrées dans votre compte.' },
  arrivalSaved: { en: 'The date is saved in your account.', fa: 'این تاریخ در حسابتان ذخیره می‌شود.', fr: 'La date est enregistrée dans votre compte.' },
}
