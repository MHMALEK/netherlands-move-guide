import assert from 'node:assert/strict'
import test from 'node:test'
import { calendarFile } from './calendarFile.js'
import {
  addDays,
  addMonths,
  ARRIVAL_DEADLINES,
  datesForArrival,
  findStepFor,
  formatDate,
  isArrivalDate,
  localToday,
  readArrival,
  writeArrival,
} from './personalDeadlines.js'

test('an arrival date gives every deadline a date, soonest first', () => {
  const dates = datesForArrival('2027-01-10', '2027-01-12')
  assert.deepEqual(
    dates.map(({ id, dueDate, daysLeft }) => [id, dueDate, daysLeft]),
    [
      ['municipality', '2027-01-15', 3],
      ['health-insurance', '2027-05-10', 118],
      ['driving-licence', '2027-07-14', 183],
      ['household-goods', '2028-01-10', 363],
    ],
  )
})

test('days left is zero on the last day and negative after it', () => {
  assert.equal(datesForArrival('2027-01-10', '2027-01-15')[0].daysLeft, 0)
  assert.equal(datesForArrival('2027-01-10', '2027-01-17')[0].daysLeft, -2)
})

test('months end on the last day when the target month is shorter', () => {
  assert.equal(addMonths('2026-10-31', 4), '2027-02-28')
  assert.equal(addMonths('2027-10-31', 4), '2028-02-29')
  assert.equal(addMonths('2028-02-29', 12), '2029-02-28')
})

test('a clock change does not move a date', () => {
  assert.equal(addDays('2027-03-26', 5), '2027-03-31')
  assert.equal(addDays('2027-10-29', 5), '2027-11-03')
})

test('empty, half-typed, and impossible dates give no deadlines', () => {
  for (const value of ['', null, '0002-01-10', '2027-02-30', '2027-13-01', '10-01-2027']) {
    assert.equal(isArrivalDate(value), false)
    assert.deepEqual(datesForArrival(value, '2027-01-01'), [])
  }
})

test('today is the local calendar day', () => {
  assert.equal(localToday(new Date(2027, 0, 5, 0, 30)), '2027-01-05')
  assert.equal(localToday(new Date(2027, 0, 5, 23, 30)), '2027-01-05')
})

test('dates are shown in the Gregorian calendar, in Persian too', () => {
  assert.equal(formatDate('2027-01-15'), '15 January 2027')
  assert.match(formatDate('2027-01-15', 'fa'), /۲۰۲۷/)
})

test('every deadline has an official https page, who it is for, and a check date', () => {
  const official = /^https:\/\/(www\.)?(government\.nl|rijksoverheid\.nl|netherlandsworldwide\.nl|rdw\.nl|douane\.nl)\//
  for (const deadline of ARRIVAL_DEADLINES) {
    assert.match(deadline.officialLink.url, official)
    if (deadline.exceptionLink) assert.match(deadline.exceptionLink.url, official)
    assert.match(deadline.appliesTo, /\S/)
    assert.equal(isArrivalDate(deadline.checkedOn), true)
  }
})

test('a deadline finds its guide step by title', () => {
  const [municipality] = ARRIVAL_DEADLINES
  const steps = [{ id: 'a', title: 'BSN' }, { id: 'b', title: ' Municipality registration ' }]
  assert.equal(findStepFor(municipality, steps).id, 'b')
  assert.equal(findStepFor(municipality, []), null)
})

test('the arrival date is kept on the device and can be removed', () => {
  const store = new Map()
  globalThis.localStorage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: (key) => store.delete(key),
  }
  try {
    writeArrival('2027-01-10')
    assert.equal(readArrival(), '2027-01-10')
    writeArrival('')
    assert.equal(readArrival(), '')
    assert.equal(store.size, 0)
  } finally {
    delete globalThis.localStorage
  }
  assert.equal(readArrival(), '')
})

test('the calendar file has an early day and the last day', () => {
  const insurance = datesForArrival('2027-01-10', '2027-01-12')[1]
  const file = calendarFile(insurance, '2027-01-12')
  assert.match(file, /DTSTART;VALUE=DATE:20270410\r\n/)
  assert.match(file, /DTSTART;VALUE=DATE:20270510\r\n/)
  assert.match(file, /SUMMARY:Last day: Take out Dutch health insurance\r\n/)
  for (const line of file.split('\r\n')) assert.ok(new TextEncoder().encode(line).length <= 75)
})

test('an early day that has passed is left out of the calendar file', () => {
  const insurance = datesForArrival('2027-01-10', '2027-05-01')[1]
  const file = calendarFile(insurance, '2027-05-01')
  assert.equal(file.match(/BEGIN:VEVENT/g).length, 1)
  assert.match(file, /DTSTART;VALUE=DATE:20270510\r\n/)
})
