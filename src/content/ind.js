/** Stored residence-permit timeline. Amounts, nationalities, and document lists stay on IND. */
export const IND_STORAGE_KEY = 'hometo.checklist.v1.ind'

export const IND_STEPS = [
  {
    id: 'ind-permit',
    title: 'Which permit fits',
    summary: 'Work, study, family, or another purpose. IND keeps these as separate permits.',
    deadline: 'Before the MVV check, documents, or the application.',
    howTo:
      'IND’s residence permits page is the list. Open the permit that matches why you are coming. A partner or child coming to live with someone here has its own guide. Asylum is a different IND process. Stay on the page IND gives for the permit that fits.',
    officialLink: {
      url: 'https://ind.nl/en/residence-permits',
      title: 'Residence permits',
    },
  },
  {
    id: 'ind-mvv',
    title: 'Whether an MVV is required before travel',
    summary: 'IND’s MVV page is the check. Nationality decides for most people.',
    deadline: 'Before you apply, and before you travel.',
    howTo:
      'The MVV is the entry visa for this residence permit. IND’s page says when one is required and when it is not. Other exemptions are on the list that page links to: https://ind.nl/en/mvv-exemptions. If an MVV is required, the next step is the application from abroad. If it is not, follow the application route on the permit page you opened.',
    officialLink: {
      url: 'https://ind.nl/en/provisional-residence-permit-mvv',
      title: 'Provisional residence permit (MVV)',
    },
  },
  {
    id: 'ind-apply',
    title: 'Apply',
    summary: 'When an MVV is required, it and the residence permit go in together.',
    deadline:
      'When the permit page says the application can go in. If there is an embassy appointment, the MVV page says how soon the file must then reach IND.',
    howTo:
      'The page for applying from abroad says you apply for the MVV and the residence permit at the same time. That is an appointment at a Dutch embassy or consulate, then you send the application to IND. The form, the fee, and what the appointment asks you to bring stay on that page. If no MVV is required, use the application route on the permit you opened in the first step.',
    whatToBring: 'What the application form and the from-abroad page tell you to take to the appointment.',
    officialLink: {
      url: 'https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad',
      title: 'Apply for an MVV and residence permit from abroad',
    },
  },
  {
    id: 'ind-after',
    title: 'What happens after the application',
    summary: 'IND sends letters. The decision is one of them.',
    deadline: 'After you apply. Use the dates in the letters IND sends.',
    howTo:
      'This page follows a regular residence-permit application. IND sends a confirmation of receipt. A later letter may ask for more documents, or say more time is needed. My IND shows the status of the application. The decision arrives in a letter. A positive decision means you will receive the residence permit. A negative decision means you will not, and the letter says you can ask for a review.',
    whatToBring: 'If a letter asks for more documents, send what that letter names, by the date it gives.',
    officialLink: {
      url: 'https://ind.nl/en/applied-for-a-residence-permit-what-happens-next',
      title: 'Applied for a residence permit: what happens next?',
    },
  },
  {
    id: 'ind-collect',
    title: 'Collect the permit',
    summary: 'After a positive decision, IND says what is left before you have the document.',
    deadline: 'After the decision letter. Use the dates in the letters that follow.',
    howTo:
      'The positive-decision page says what to arrange next. If you applied for an MVV, collect it at the embassy or consulate named on the application, then travel. If biometrics are still needed, that page says to make that appointment. IND writes when the residence document can be collected. Collection is by appointment at the desk that letter names. Registering with the municipality and health insurance come after this, on the settle-in guide.',
    whatToBring: 'Whatever the collection letter tells you to take to the appointment it names.',
    officialLink: {
      url: 'https://ind.nl/en/positive-decision-on-residence-permit-what-should-i-still-do',
      title: 'Positive decision: what should I still do?',
    },
  },
]
