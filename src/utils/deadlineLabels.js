const SOON_DAYS = 14

export function timeLeftText(daysLeft, t, language) {
  const days = new Intl.NumberFormat(language).format(Math.abs(daysLeft))
  if (daysLeft === 0) return t('datesToday')
  if (daysLeft === 1) return t('datesTomorrow')
  if (daysLeft === -1) return t('datesYesterday')
  if (daysLeft < 0) return t('datesPassed').replace('{days}', days)
  return t('datesLeft').replace('{days}', days)
}

export function timeLeftStyle(daysLeft, done = false) {
  if (done) return 'text-emerald-800'
  if (daysLeft < 0) return 'text-red-700'
  if (daysLeft <= SOON_DAYS) return 'text-amber-800'
  return 'text-gray-600'
}
