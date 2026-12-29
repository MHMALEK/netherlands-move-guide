/**
 * Official pages for settle-in step titles that have none in Sanity.
 * An existing link is left as it is. How-tos are not rewritten.
 * whatToBring is set only when the stored how-to or the official page already says what to take.
 */
import { readOfficialLink, readWhatToBring } from './stepDetails.js'

export const SETTLE_IN_OFFICIAL = {
  'Visa / permit status': {
    officialLink: {
      url: 'https://ind.nl/en/residence-permits',
      title: 'Residence permits',
    },
  },
  'Bank account': {
    officialLink: {
      url: 'https://www.government.nl/faq/checklist-coming-to-the-nederlands-for-work',
      title: 'Coming to the Netherlands for work',
    },
  },
  'Municipality registration': {
    officialLink: {
      url: 'https://www.government.nl/faq/when-should-i-register-with-the-personal-records-database-as-a-resident',
      title: 'Registering as a resident',
    },
    whatToBring: 'Bring the documents your municipality asks for.',
  },
  Flight: {
    officialLink: {
      url: 'https://www.netherlandsworldwide.nl/travel-netherlands',
      title: 'What do I need to travel to the Netherlands?',
    },
    whatToBring: 'Whatever the travel check lists for your nationality and trip.',
  },
  BSN: {
    officialLink: {
      url: 'https://www.government.nl/themes/government-and-democracy/personal-data/citizen-service-number-bsn',
      title: 'Citizen service number (BSN)',
    },
  },
  'Get Dutch health insurance': {
    officialLink: {
      url: 'https://www.government.nl/documents/question-and-answer/health-insurance/when-do-i-need-to-take-out-health-insurance-if-i-come-to-live-in-the-netherlands',
      title: 'When to take out health insurance',
    },
  },
  'Transport basics': {
    officialLink: {
      url: 'https://www.ovpay.nl/en',
      title: 'OVpay',
    },
  },
  'Move your belongings from abroad': {
    officialLink: {
      url: 'https://www.douane.nl/en/themes/moving-personal-things-to-and-from-the-netherlands/moving-things-from-a-non-eu-country/moving-to-the-netherlands/',
      title: 'Moving to the Netherlands',
    },
    whatToBring: 'What the Customs page says to give the removal company, including a signed inventory.',
  },
  'Salary and tax basics': {
    officialLink: {
      url: 'https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/immigration-checklist-what-do-i-need-to-know',
      title: 'Immigration checklist',
    },
  },
  'Document checklist': {
    officialLink: {
      url: 'https://www.netherlandsworldwide.nl/checklist-relocating-netherlands-immigration',
      title: 'Checklist moving to the Netherlands',
    },
    whatToBring:
      'The Netherlands Worldwide checklist names the documents for a move, and when a foreign document has to be legalised.',
  },
  'What to bring': {
    officialLink: {
      url: 'https://www.douane.nl/en/themes/travel-and-holiday/restricted-prohibited-to-import-or-export/medicines/',
      title: 'Medicines',
    },
    whatToBring:
      'Proof the medicines are for your own use, when Customs asks. The page says when a certificate is required.',
  },
  'Employer support checklist': {
    officialLink: {
      url: 'https://ind.nl/en/public-register-recognised-sponsors',
      title: 'Public register of recognised sponsors',
    },
  },
  'Register your permanent address': {
    whatToBring:
      'Rental contract or proof of ownership, a valid ID, and previous address registration if it applies.',
  },
  'Collect your residence permit (IND)': {
    whatToBring: 'Your passport, the IND appointment, and any reference the IND letter names.',
  },
}

export function applySettleInOfficial(step) {
  if (!step) return step
  const entry = SETTLE_IN_OFFICIAL[String(step.title ?? '').trim()]
  if (!entry) return step
  const next = { ...step }
  if (!readOfficialLink(step) && entry.officialLink) next.officialLink = entry.officialLink
  if (!readWhatToBring(step) && entry.whatToBring) next.whatToBring = entry.whatToBring
  return next
}
