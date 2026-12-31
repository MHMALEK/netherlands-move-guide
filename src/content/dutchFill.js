/**
 * Fills the Dutch texts with what the reader typed, in Dutch and in the reader's own language.
 * Everything here runs in the browser. Nothing typed is sent anywhere.
 */
import { DUTCH_FIELDS } from './dutchTexts.js'
import { formatDate } from './personalDeadlines.js'

const toLatinDigits = (text) =>
  text.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0)).replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))

/** Persian letters in a Dutch email help nobody. Digits are turned into Latin ones, so those are fine. */
export const needsLatin = (value) => /[\u0600-\u06ff]/.test(toLatinDigits(value ?? ''))

/** What is kept under: details that are the same everywhere once, the rest per situation. */
export const detailKey = (situationId, field) => (DUTCH_FIELDS[field].shared ? field : `${situationId}.${field}`)

/** `{ field: value }` of one situation. */
export const valuesFor = (situation, details) =>
  Object.fromEntries(situation.fields.map((field) => [field, String(details[detailKey(situation.id, field)] ?? '').trim()]))

/** One value as it stands in a text, or '' when it is not filled in. A choice is kept by its place in the list. */
export function shownValue(field, value, language) {
  const { type, options } = DUTCH_FIELDS[field]
  if (!value) return ''
  if (options) return options[Number(value)]?.[language] ?? ''
  if (type === 'date') return /^\d{4}-\d{2}-\d{2}$/.test(value) ? formatDate(value, language) : ''
  return toLatinDigits(value)
}

const PLACE = /\{(\w+)\}/g
export const placesIn = (text) => [...text.matchAll(PLACE)].map(([, field]) => field)

/** A text in pieces: `{ text }`, `{ text, filled }` for what was typed and `{ text, gap }` for what is missing. */
export function piecesOf(text, values, language, valueOf = shownValue) {
  const pieces = []
  let end = 0
  for (const match of text.matchAll(PLACE)) {
    if (match.index > end) pieces.push({ text: text.slice(end, match.index) })
    const field = match[1]
    const value = valueOf(field, values[field], language)
    pieces.push(value ? { text: value, filled: true } : { text: `[${DUTCH_FIELDS[field].gap[language]}]`, gap: field })
    end = match.index + match[0].length
  }
  if (end < text.length) pieces.push({ text: text.slice(end) })
  return pieces
}

export const fill = (text, values, language) =>
  piecesOf(text, values, language)
    .map((piece) => piece.text)
    .join('')

/** How a sentence sounds. '' while a choice in it is still open: there is nothing to pronounce yet. */
export function soundOf(sentence, values, language) {
  const own = language === 'fa' ? 'fa' : 'en'
  const soundValue = (field, value) => {
    const { options } = DUTCH_FIELDS[field]
    return options ? (options[Number(value)]?.say?.[own] ?? '') : value
  }
  const open = placesIn(sentence.say[own]).some((field) => DUTCH_FIELDS[field].options && !values[field])
  if (open) return ''
  return piecesOf(sentence.say[own], values, own, soundValue)
    .map((piece) => piece.text)
    .join('')
}

/** The lines of the email, without those about something optional that was left empty. */
export const emailLines = (situation, values) =>
  situation.email.filter((line) => placesIn(line.nl).every((field) => !DUTCH_FIELDS[field].optional || values[field]))

export const emailText = (situation, values) =>
  emailLines(situation, values)
    .map((line) => fill(line.nl, values, 'nl'))
    .join('\n\n')

/** Which fields the email still misses, each once, in the order of the form. */
export function missingFields(situation, values) {
  const used = new Set([situation.subject, ...emailLines(situation, values)].flatMap((line) => placesIn(line.nl)))
  return situation.fields.filter((field) => used.has(field) && !shownValue(field, values[field], 'nl'))
}

export const mailAddress = (subject, body) =>
  `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
