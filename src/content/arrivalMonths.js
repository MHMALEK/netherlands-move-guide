import { addMonths } from './personalDeadlines.js'

const MONTHS_EACH_WAY = 24

/** Months as `YYYY-MM`, two years back to two years ahead. A saved month outside that stays in the list. */
export function arrivalMonths(today, saved = '') {
  const first = `${today.slice(0, 7)}-01`
  const months = []
  for (let offset = -MONTHS_EACH_WAY; offset <= MONTHS_EACH_WAY; offset += 1) {
    months.push(addMonths(first, offset).slice(0, 7))
  }
  const savedMonth = saved.slice(0, 7)
  if (savedMonth && !months.includes(savedMonth)) months.push(savedMonth)
  return months.sort()
}

export function daysInMonth(month) {
  const [year, number] = month.split('-').map(Number)
  return new Date(Date.UTC(year, number, 0)).getUTCDate()
}
