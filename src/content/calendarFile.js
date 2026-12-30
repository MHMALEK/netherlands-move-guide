import { addDays } from './personalDeadlines.js'

function escapeText(text) {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

/** Calendar files allow 75 bytes per line. The rest continues on a line that starts with a space. */
function fold(line) {
  const encoder = new TextEncoder()
  const lines = []
  let current = ''
  for (const char of line) {
    if (encoder.encode(current + char).length > 74) {
      lines.push(current)
      current = ''
    }
    current += char
  }
  lines.push(current)
  return lines.join('\r\n ')
}

function allDayEvent({ uid, date, title, description, url, stamp }) {
  return [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${date.replaceAll('-', '')}`,
    `DTEND;VALUE=DATE:${addDays(date, 1).replaceAll('-', '')}`,
    `SUMMARY:${escapeText(title)}`,
    `DESCRIPTION:${escapeText(description)}`,
    `URL:${url}`,
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeText(title)}`,
    'TRIGGER:PT9H',
    'END:VALARM',
    'END:VEVENT',
  ]
}

const ENGLISH = { start: 'Start now: {task}', due: 'Last day: {task}', check: 'Check the official page: {url}' }

/**
 * One deadline as a calendar file: the last day, plus an earlier day to start on.
 * The early reminder is its own event because some calendars drop the alarms of imported files.
 */
export function calendarFile(deadline, today, words = ENGLISH, now = new Date()) {
  const { id, title, dueDate, appliesTo, officialLink, startBeforeDays } = deadline
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, '')
  const description = `${appliesTo}\n${words.check.replace('{url}', officialLink.url)}`
  const startDate = addDays(dueDate, -startBeforeDays)
  const shared = { description, url: officialLink.url, stamp }
  const events = []
  if (startDate > today) {
    events.push(
      ...allDayEvent({
        ...shared,
        uid: `${id}-start@hometo.nl`,
        date: startDate,
        title: words.start.replace('{task}', title),
      }),
    )
  }
  events.push(
    ...allDayEvent({ ...shared, uid: `${id}-due@hometo.nl`, date: dueDate, title: words.due.replace('{task}', title) }),
  )
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//hometo.nl//Your dates//EN',
    'CALSCALE:GREGORIAN',
    ...events,
    'END:VCALENDAR',
    '',
  ]
    .map(fold)
    .join('\r\n')
}

export function downloadCalendarFile(deadline, today, words) {
  const blob = new Blob([calendarFile(deadline, today, words)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `hometo-${deadline.id}.ics`
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 10000)
}
