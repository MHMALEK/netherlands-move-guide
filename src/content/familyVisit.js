/** Stored short-stay timeline. Wording points at the official pages. Amounts and document lists stay there. */
export const FAMILY_VISIT_STORAGE_KEY = 'hometo.checklist.v1.family-visit'

export const FAMILY_VISIT_STEPS = [
  {
    id: 'family-visit-visa-check',
    title: 'Check whether a visa is required',
    summary: 'Do this first. It depends on the visitor, not on who invites them.',
    deadline: 'Before money, accommodation, or travel.',
    howTo:
      'Netherlands Worldwide starts an invitation with this check. Nationality and the trip both matter, and the result is not something you can rely on at the border. If a visa is required, the visitor applies for it. The host cannot apply for them. IND describes this kind of visit on https://ind.nl/en/short-stay.',
    officialLink: {
      url: 'https://www.netherlandsworldwide.nl/visa-the-netherlands/visa-required',
      title: 'Do I need a visa for the Netherlands?',
    },
  },
  {
    id: 'family-visit-money-stay',
    title: 'Money and accommodation',
    summary: 'Show how the visit is paid for, and where the visitor will sleep.',
    deadline: 'Before a visa appointment, if they need a visa. Before travel, if they do not.',
    howTo:
      'The invitation page asks whether your visitor can show enough money for the stay, whether you must sponsor them, and whether you must prove they can stay in your home. If they stay in a hotel or another rental, that page says you do not arrange proof of private accommodation. The amount, the sponsorship form, and the accommodation form stay on that page.',
    whatToBring:
      'Use the invitation page for the sponsorship and accommodation forms. If they need a visa, the family-or-friends checklist says which copies to take to the appointment.',
    officialLink: {
      url: 'https://www.netherlandsworldwide.nl/visa-the-netherlands/invite-to-netherlands',
      title: 'Invite someone for a short visit',
    },
  },
  {
    id: 'family-visit-apply',
    title: 'Apply, if a visa is required',
    summary: 'Skip this step when the visa check says no visa is required.',
    deadline: 'Only if a visa is required. In time for the appointment where they apply.',
    howTo:
      'When a visa is required, the visitor submits the application themselves. In most cases that is in person, in the country where they apply. Netherlands Worldwide publishes the checklist for visiting family or friends. It says to complete their own application form. The document list, including which papers must be originals, stays on that checklist.',
    whatToBring:
      'The checklist names every document for the appointment, and which ones must be originals. Take that list.',
    officialLink: {
      url: 'https://www.netherlandsworldwide.nl/visa-the-netherlands/checklist-schengen-visa-family-friends',
      title: 'Checklist for a family or friends visa',
    },
  },
  {
    id: 'family-visit-border',
    title: 'Documents at the border',
    summary: 'What the visitor can show when they enter.',
    deadline: 'Before they leave, and at border control.',
    howTo:
      'The last step of the invitation guide is the documents your visitor needs in order to travel. Netherlands Worldwide has a check for that. The same page explains the Entry/Exit System and whether a travel authorisation may be required. Which documents apply depends on their situation, and the list is on that page.',
    whatToBring:
      'Whatever the travel check lists for their nationality and trip.',
    officialLink: {
      url: 'https://www.netherlandsworldwide.nl/travel-netherlands',
      title: 'What do I need to travel to the Netherlands?',
    },
  },
]
