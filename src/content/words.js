/** Terms that show up on Dutch letters. Amounts and who qualifies stay on the official page. */
export const WORDS = [
  {
    id: 'bsn',
    task: 'bsn',
    term: 'BSN',
    meaning:
      'The citizen service number. The government page says who receives one and what it is used for.',
    officialLink: {
      url: 'https://www.government.nl/themes/government-and-democracy/personal-data/citizen-service-number-bsn',
      title: 'Citizen service number (BSN)',
    },
  },
  {
    id: 'digid',
    task: 'digid',
    term: 'DigiD',
    meaning: 'The login for government services online. You apply on DigiD’s own page.',
    officialLink: {
      url: 'https://www.digid.nl/en',
      title: 'DigiD',
    },
  },
  {
    id: 'gemeente',
    task: 'municipality',
    term: 'Gemeente',
    meaning: 'The municipality where you live. Registration, and many letters, come from there.',
    officialLink: {
      url: 'https://www.government.nl/themes/government-and-democracy/municipalities',
      title: 'Municipalities',
    },
  },
  {
    id: 'huisarts',
    task: 'doctor',
    term: 'Huisarts',
    meaning:
      'The family doctor, the usual first stop for care. The government page on moving here explains finding one.',
    officialLink: {
      url: 'https://www.government.nl/faq/what-do-i-need-to-arrange-if-im-moving-to-the-netherlands',
      title: 'Finding a family doctor',
    },
  },
  {
    id: 'eigen-risico',
    task: 'health-insurance',
    term: 'Eigen risico',
    meaning: 'The health-insurance excess. The amount, and when it applies, stay on the government page.',
    officialLink: {
      url: 'https://www.government.nl/documents/question-and-answer/health-insurance/more-qas-about-health-insurance-in-the-netherlands',
      title: 'Health insurance questions',
    },
  },
  {
    id: 'brp',
    task: 'municipality',
    term: 'BRP',
    meaning:
      'The Personal Records Database. Municipality registration writes you into it. The government page describes what it holds.',
    officialLink: {
      url: 'https://www.government.nl/themes/government-and-democracy/personal-data/personal-records-database-brp',
      title: 'Personal Records Database (BRP)',
    },
  },
  {
    id: 'ind',
    term: 'IND',
    meaning: 'The Immigration and Naturalisation Service. Residence-permit letters come from here.',
    officialLink: {
      url: 'https://ind.nl/en',
      title: 'IND',
    },
  },
  {
    id: 'mvv',
    task: 'visa',
    term: 'MVV',
    meaning: 'The entry visa for a longer stay, when one is required. IND’s page says when.',
    officialLink: {
      url: 'https://ind.nl/en/provisional-residence-permit-mvv',
      title: 'Provisional residence permit (MVV)',
    },
  },
  {
    id: 'belastingdienst',
    task: 'salary-tax',
    term: 'Belastingdienst',
    meaning: 'The tax administration. Tax letters come from here.',
    officialLink: {
      url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/individuals',
      title: 'Tax Administration for individuals',
    },
  },
  {
    id: 'toeslagen',
    term: 'Toeslagen',
    meaning:
      'Allowances such as healthcare, rent, and childcare benefit. Amounts and who qualifies stay on the Belastingdienst page.',
    officialLink: {
      url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/individuals/benefits/',
      title: 'Benefits',
    },
  },
]
