/** Clerk's forms call the site by the name of its app at Clerk, which is not the name people know. */
const SITE_NAME = 'hometo.nl'

function withSiteName(texts) {
  if (typeof texts === 'string') return texts.replaceAll('{{applicationName}}', SITE_NAME)
  if (!texts || typeof texts !== 'object') return texts
  return Object.fromEntries(Object.entries(texts).map(([key, value]) => [key, withSiteName(value)]))
}

const toContinue = { subtitle: `to continue to ${SITE_NAME}` }

/** Only what differs from Clerk's own English. */
export const ENGLISH_FORMS = {
  signIn: {
    start: { title: `Sign in to ${SITE_NAME}`, titleCombined: `Continue to ${SITE_NAME}` },
    emailCode: toContinue,
    emailCodeMfa: toContinue,
    emailLink: toContinue,
    emailLinkMfa: toContinue,
  },
  signUp: { emailLink: toContinue },
}

const CHECKING = {
  title: 'در حال بررسی درخواست شما',
  subtitle: 'لطفاً صبر کنید تا درخواستتان را بررسی کنیم.',
  loading: 'در حال بارگذاری…',
  retryButton: 'دوباره امتحان کنید',
  restartButton: 'از اول شروع کنید',
}

/** What Clerk's Persian leaves in English and can show up in our forms: e-mail and password. */
const MISSING_PERSIAN = {
  formFieldInputPlaceholder__signUpPassword: 'یک رمز عبور بسازید',
  formFieldInput__emailAddress_format: 'نمونه: name@example.com',
  signIn: { protectCheck: CHECKING },
  signUp: { protectCheck: CHECKING },
  unstable__errors: {
    action_blocked: 'این کار انجام نشد. لطفاً بعداً دوباره امتحان کنید.',
    form_new_password_matches_current: 'رمز تازه نباید با رمز فعلی یکی باشد.',
    form_password_matches_identifier: 'رمز عبور نباید با ایمیل شما یکی باشد. لطفاً رمز دیگری انتخاب کنید.',
    form_password_untrusted__sign_in: 'شاید رمز شما لو رفته باشد. برای امنیت حسابتان، از راه دیگری وارد شوید.',
    protect_check_execution_failed: 'بررسی کامل نشد. لطفاً دوباره امتحان کنید.',
    protect_check_timed_out: 'بررسی به‌موقع کامل نشد. لطفاً دوباره امتحان کنید.',
    signup_rate_limit_exceeded: 'تعداد درخواست‌ها زیاد است. لطفاً کمی بعد دوباره امتحان کنید.',
    something_went_wrong: 'مشکلی پیش آمد. لطفاً دوباره امتحان کنید.',
    ticket_expired_code: 'این لینک منقضی شده است. دوباره شروع کنید یا لینک تازه بگیرید.',
    ticket_invalid_code: 'این لینک دیگر معتبر نیست یا قبلاً استفاده شده است. دوباره شروع کنید یا لینک تازه بگیرید.',
    too_many_requests: 'تعداد درخواست‌ها زیاد است. لطفاً کمی بعد دوباره امتحان کنید.',
  },
}

/** Fills the gaps only: a text that Clerk adds later goes first. */
function fillGaps(texts, extra) {
  const filled = { ...texts }
  for (const [key, value] of Object.entries(extra)) {
    filled[key] = typeof value === 'object' ? fillGaps(texts?.[key], value) : (texts?.[key] ?? value)
  }
  return filled
}

export const persianForms = (clerkPersian) => withSiteName(fillGaps(clerkPersian, MISSING_PERSIAN))
