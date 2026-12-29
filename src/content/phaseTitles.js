/** Two stored section titles start with a step number that the other sections do not have. */
const PLAIN_TITLES = {
  'Step 2 - Legal Presence': 'First week: registration and permit',
  'Step 3 - After Arrival Setup': 'First week: bank and transport',
}

export function phaseTitle(title) {
  return PLAIN_TITLES[String(title ?? '').trim()] ?? title
}
