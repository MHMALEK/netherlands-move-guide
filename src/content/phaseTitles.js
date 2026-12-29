/** Two stored section titles start with a step number that the other sections do not have. */
const PLAIN_TITLES = {
  'Step 2 - Legal Presence': 'First week: registration and permit',
  'Step 3 - After Arrival Setup': 'First week: bank and transport',
}

const TRANSLATED = {
  'Before arrival': { fa: 'قبل از ورود', fr: 'Avant l’arrivée' },
  'First week: registration and permit': { fa: 'هفتهٔ اول: ثبت‌نام و اقامت', fr: 'Première semaine : inscription et permis' },
  'First week: bank and transport': { fa: 'هفتهٔ اول: بانک و رفت‌وآمد', fr: 'Première semaine : banque et transports' },
  'First month': { fa: 'ماه اول', fr: 'Premier mois' },
  'Moving in': { fa: 'رفتن به خانهٔ جدید', fr: 'Emménagement' },
  'Settling in': { fa: 'جا افتادن', fr: 'S’installer' },
}

export function phaseTitle(title) {
  return PLAIN_TITLES[String(title ?? '').trim()] ?? title
}

export function phaseTitleIn(title, language) {
  const plain = phaseTitle(title)
  return TRANSLATED[plain]?.[language] ?? plain
}
