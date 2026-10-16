/** Stored family-reunification timeline. Amounts, ages, and document lists stay on IND. */
export const BRING_FAMILY_STORAGE_KEY = 'hometo.checklist.v1.bring-family'

export const BRING_FAMILY_STEPS = [
  {
    id: 'bring-family-route',
    title: 'Which family route applies',
    summary: 'A partner, a child, or another relative. IND keeps these as separate permits.',
    deadline: 'Before income, documents, or the application.',
    howTo:
      'IND’s family and partner page is the list of routes. A partner, a child, an adopted or foster child, family of an EU citizen, and asylum family reunification are different permits. Open the route that matches who is coming to live here. The steps after this one follow the partner permit. If the person is a child or another relative, stay on the page IND gives for that route.',
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/family-and-partner',
      title: 'Family and partner',
    },
  },
  {
    id: 'bring-family-sponsor',
    title: 'What the sponsor must meet',
    summary: 'Income, and the other conditions on the partner page.',
    deadline: 'Before you collect documents and apply.',
    howTo:
      'The partner permit lists what you and your partner must meet, including a declaration that you are the sponsor. Income has to be independent, sustainable and sufficient. IND explains those three words, which records match each source of income, and when there is an exemption. The required amounts, and the ages, stay on IND’s pages.',
    whatToBring:
      'The income page says which records match the source of income. Use that page, not a shorter list from here.',
    officialLink: {
      url: 'https://ind.nl/en/independent-sustainable-and-sufficient-income',
      title: 'Income requirements',
    },
  },
  {
    id: 'bring-family-documents',
    title: 'Collect the documents IND lists',
    summary: 'IND builds the list after a few questions.',
    deadline: 'Before you apply. IND says to start early when documents come from abroad.',
    howTo:
      'On the partner permit, IND asks you to answer a few questions and then gives a document overview. That overview is the list for the application. Official foreign documents have to be legalised and translated as that page describes.',
    whatToBring: 'The document overview IND gives you for this application.',
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner',
      title: 'Residence permit for partner',
    },
  },
  {
    id: 'bring-family-apply',
    title: 'Apply',
    summary: 'The residence permit, and an MVV when one is required, go in together.',
    deadline:
      'When the requirements and the document overview are ready. If there is an embassy appointment, the MVV page says how soon the file must then reach IND.',
    howTo:
      'The partner permit says you apply for the MVV and the residence permit at the same time, online or by post. Your partner may also apply at a Dutch embassy or consulate. The MVV page explains that appointment, what the application form asks you to bring, and how the fee is paid. The fee and the form stay on IND’s pages.',
    whatToBring: 'What the MVV page and the application form tell you to take to the appointment.',
    officialLink: {
      url: 'https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad',
      title: 'Apply for an MVV and residence permit from abroad',
    },
  },
  {
    id: 'bring-family-decision',
    title: 'What the decision letter says',
    summary: 'The letter is the next instruction.',
    deadline: 'After IND sends the decision. Use the dates in that letter.',
    howTo:
      'IND sends the decision in a letter. A positive decision means your partner gets an MVV, a residence permit, or both, and the letter says how to collect them. A negative decision means they do not, and the letter says you can object. Follow the letter.',
    whatToBring: 'Whatever that letter tells you to take to the appointment it names.',
    officialLink: {
      url: 'https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner',
      title: 'Decision on the partner residence permit',
    },
  },
]
