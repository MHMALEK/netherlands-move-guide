/**
 * Letters newcomers get in the Netherlands, by sender. Read on `/letters`.
 *
 * Every deadline here is on the linked official page. Amounts stay there. A letter's own date always wins over this text.
 * `urgency`: `now` a missed day costs money or rights, `date` there is a last day, `calm` nothing goes wrong if it waits.
 */
export const LETTERS_CHECKED = '2026-12-29'

export const URGENCY = {
  now: 'Act right away',
  date: 'Has a deadline',
  calm: 'No rush',
}

const TAX = 'https://www.belastingdienst.nl/wps/wcm/connect'
const BENEFITS = `${TAX}/bldcontenten/belastingdienst/individuals/benefits/how_do_benefits_work`
const TAX_FAKES = {
  url: `${TAX}/bldcontenten/standaard_functies/individuals/contact/scams_and_fake_messages/scams-fake-messages`,
  title: 'Tax office: scams and fake messages',
}
const COLLECTOR_FAKES = {
  url: 'https://www.fraudehelpdesk.nl/fraude/ik-krijg-een-aanmaning-van-een-incassobureau/',
  title: 'Fraudehelpdesk: messages from a collection agency',
  dutch: true,
}
const INVOICE_FAKES = {
  url: 'https://www.fraudehelpdesk.nl/fraude/ik-heb-een-rekening-ontvangen/',
  title: 'Fraudehelpdesk: I received a bill',
  dutch: true,
}

export const SENDER_GROUPS = [
  { id: 'government', title: 'Government' },
  { id: 'health', title: 'Health and insurance' },
  { id: 'bills', title: 'Home and bills' },
]

export const SENDERS = [
  {
    id: 'belastingdienst',
    group: 'government',
    name: 'Tax office',
    dutch: 'Belastingdienst',
    hint: 'Tax return, tax bill, money back',
    word: 'belastingdienst',
    letters: [
      {
        id: 'tax-return',
        dutch: 'Aangiftebrief',
        name: 'You must file a tax return',
        meaning: 'The tax office asks you to report your income of last year. If you get this letter, you have to file, also when you expect to pay nothing.',
        urgency: 'date',
        deadline: 'Before the date in the letter, usually 1 May.',
        steps: [
          'Log in to Mijn Belastingdienst with your DigiD.',
          'Moved here during that year? Choose the return for people who lived outside the Netherlands for part of the year (form M).',
          'Not ready in time? Ask for more time (uitstel) before the date in the letter.',
        ],
        link: { url: `${TAX}/en/individuals/content/partly-living-outside-the-netherlands-m-tax-return`, title: 'Tax return for the year you moved' },
      },
      {
        id: 'tax-return-reminder',
        dutch: 'Herinnering or aanmaning: aangifte',
        name: 'You have not filed your tax return yet',
        meaning: 'First comes a reminder (herinnering). After that comes a final warning (aanmaning). If you miss that one too, you get a fine.',
        urgency: 'now',
        deadline: 'After an aanmaning, your return must arrive within 10 working days of the date on the letter.',
        steps: ['File the return now in Mijn Belastingdienst.', 'Need more time after the first reminder? You have to ask by letter. The official page has the address.'],
        link: {
          url: `${TAX}/nl/belastingaangifte/content/wat-gebeurt-er-als-ik-geen-aangifte-doe-of-te-laat-of-onvolledig`,
          title: 'What happens if you file late',
          dutch: true,
        },
      },
      {
        id: 'tax-assessment',
        dutch: 'Aanslag inkomstenbelasting',
        name: 'What you pay or get back',
        meaning: 'The result for one year. A “voorlopige aanslag” is an estimate. A “definitieve aanslag” is the final result.',
        urgency: 'date',
        deadline: 'Pay before the date on the letter. Object to a final assessment within 6 weeks of its date.',
        steps: [
          'Look for “te betalen” (to pay) or “te ontvangen” (you get money).',
          'Compare it with your own tax return.',
          'Is an estimate wrong? You can’t object to it, but you can have it changed.',
          'Can’t pay at once? Ask for a payment arrangement straight away.',
        ],
        link: { url: `${TAX}/en/individuals/content/i-am-unable-to-pay-my-tax-on-time-payment-arrangement`, title: 'I can’t pay my tax on time' },
        more: { url: `${TAX}/nl/bezwaar-en-beroep/content/eisen-bezwaar`, title: 'How to object', dutch: true },
      },
    ],
    real: {
      checks: [
        'Log in to Mijn Belastingdienst yourself. A real letter or payment is listed there.',
        'Compare the bank account number with the official list. It changed on 1 May 2026, so an older letter can show another one.',
        'The tax office never asks you to pay through a link, and never sends payment problems by email or WhatsApp.',
      ],
      link: TAX_FAKES,
      more: { url: `${TAX}/en/individuals/content/all-account-numbers-tax-and-customs-administration`, title: 'All bank account numbers of the tax office' },
    },
  },
  {
    id: 'toeslagen',
    group: 'government',
    name: 'Benefits office',
    dutch: 'Dienst Toeslagen',
    hint: 'Healthcare, rent or childcare benefit',
    word: 'toeslagen',
    letters: [
      {
        id: 'benefit-advance',
        dutch: 'Voorschotbeschikking',
        name: 'The benefit you get each month',
        meaning: 'You get this after you apply or after something changes. The amount is an advance, based on the income you reported.',
        urgency: 'calm',
        steps: [
          'Check the income, address and people in your household.',
          'Is something wrong or has it changed? Change it in Mijn toeslagen, so you don’t have to pay money back later.',
        ],
        link: { url: `${BENEFITS}/how_do_benefits_work`, title: 'How benefits work' },
      },
      {
        id: 'benefit-final',
        dutch: 'Definitieve berekening',
        name: 'The final amount for last year',
        meaning: 'After the end of the year your real income is known. You get extra money, or you pay back what was too much.',
        urgency: 'date',
        deadline: 'Pay before the date in the letter. Object within 6 weeks of the date on the decision. You may write in English.',
        steps: [
          'Look for “terugbetalen” (pay back) or “nog te ontvangen” (you still get).',
          'Can’t pay at once? You can pay in parts, in at most 24 months, with interest.',
        ],
        link: {
          url: `${BENEFITS}/i_cannot_pay_back_my_benefit_in_one_lump_sum/i_cannot_pay_back_my_benefit_in_one_lump_sum`,
          title: 'Pay back in parts',
        },
        more: { url: `${BENEFITS}/do_you_disagree/`, title: 'Do you disagree?' },
      },
    ],
    real: {
      checks: [
        'Log in to Mijn toeslagen yourself. A real letter is listed there.',
        'They never ask for your BSN or bank account by email, SMS or WhatsApp.',
      ],
      link: TAX_FAKES,
    },
  },
  {
    id: 'gemeente',
    group: 'government',
    name: 'Municipality',
    dutch: 'Gemeente',
    hint: 'Local tax, a check of your address',
    word: 'gemeente',
    letters: [
      {
        id: 'local-tax',
        dutch: 'Aanslagbiljet gemeentelijke belastingen',
        name: 'Local tax',
        meaning: 'A bill for things like waste collection (afvalstoffenheffing) and the sewer (rioolheffing). Which taxes you pay differs per municipality.',
        urgency: 'date',
        deadline: 'Pay before the date on the bill. Object within 6 weeks of the date on it.',
        steps: [
          'Check your name, your address and from which day you are charged.',
          'Low income? Ask the municipality for “kwijtschelding”. You may then pay less or nothing.',
          'Short of money for now? Ask to pay in parts.',
        ],
        link: {
          url: 'https://www.rijksoverheid.nl/onderwerpen/gemeenten/vraag-en-antwoord/wanneer-kom-ik-in-aanmerking-voor-kwijtschelding-van-gemeentelijke-belastingen',
          title: 'When you don’t have to pay',
          dutch: true,
        },
        more: {
          url: 'https://www.rijksoverheid.nl/onderwerpen/gemeenten/vraag-en-antwoord/kan-ik-bezwaar-maken-tegen-de-gemeentelijke-belastingaanslag',
          title: 'How to object',
          dutch: true,
        },
      },
      {
        id: 'address-check',
        dutch: 'Adresonderzoek',
        name: 'They are checking where you live',
        meaning: 'The municipality thinks your registered address may be wrong. If your registration ends, your benefits, health insurance and DigiD can stop too.',
        urgency: 'now',
        deadline: 'Answer before the date in the letter.',
        steps: [
          'Answer, also when your address is correct.',
          'Did you move? Report your new address now.',
          'No fixed address? Ask about a postal address (briefadres).',
        ],
        link: { url: 'https://www.juridischloket.nl/wonen-en-buren/wonen/brp/', title: 'Registration and address checks', dutch: true },
      },
    ],
    real: {
      checks: [
        'Find the phone number on your municipality’s own website and ask if they sent the letter.',
        'Some municipalities let a separate tax office send the bill, so an unknown name can still be real. Your municipality can tell you.',
      ],
      link: INVOICE_FAKES,
    },
  },
  {
    id: 'waterschap',
    group: 'government',
    name: 'Water board',
    dutch: 'Waterschap',
    hint: 'A yearly tax, also when you rent',
    letters: [
      {
        id: 'water-tax',
        dutch: 'Aanslag waterschapsbelasting',
        name: 'Water board tax',
        meaning: 'A yearly bill for dikes, clean water and waste water. It is not your drinking water bill. People who rent pay it too.',
        urgency: 'date',
        deadline: 'Pay before the date on the bill. It usually comes in February or March.',
        steps: [
          'Check your address and the number of people in your home.',
          'You can often pay in parts. The bill says how.',
          'Low income? Ask the water board for “kwijtschelding”.',
          'Moved to another water board? You can ask for part of the waste water tax back.',
        ],
        link: { url: 'https://waterschappen.nl/waterschapsbelasting/', title: 'About water board tax', dutch: true },
      },
    ],
    real: {
      checks: [
        'Each address has one water board. Find yours, and call the number on its own website if you are not sure.',
        'Some water boards let a separate tax office send the bill.',
      ],
      link: INVOICE_FAKES,
    },
  },
  {
    id: 'cjib',
    group: 'government',
    name: 'Fines office',
    dutch: 'CJIB',
    hint: 'Traffic fines and other fines',
    word: 'boete',
    letters: [
      {
        id: 'traffic-fine',
        dutch: 'Verkeersboete (letter M)',
        name: 'A traffic fine',
        meaning: 'There is an M at the top right. The fine goes to the owner of the car, also when someone else was driving.',
        urgency: 'date',
        deadline: 'Pay within 8 weeks, or appeal within 6 weeks of the date on the letter.',
        steps: [
          'Log in to Mijn CJIB with your DigiD to see the fine, and often the photo.',
          'Agree? Pay with the number (betalingskenmerk) from the letter.',
          'Don’t agree? Appeal first. You don’t have to pay while the appeal is open.',
        ],
        link: { url: 'https://www.cjib.nl/en/our-procedures-traffic-fines', title: 'How traffic fines work' },
        more: { url: 'https://www.cjib.nl/en/do-you-disagree-traffic-fine', title: 'Appeal a traffic fine' },
      },
      {
        id: 'fine-reminder',
        dutch: 'Betalingsherinnering or aanmaning',
        name: 'A fine you have not paid yet',
        meaning: 'For a traffic fine, the first reminder costs nothing extra. After that the fine goes up twice, in the end to three times the amount.',
        urgency: 'now',
        deadline: 'After the first reminder you have 2 more weeks.',
        steps: ['Pay before the date in the letter.', 'Can’t pay at once? Ask the CJIB for a payment plan before the fine goes up.'],
        link: { url: 'https://www.cjib.nl/en/our-procedures-traffic-fines', title: 'What happens if you don’t pay' },
      },
      {
        id: 'penalty-order',
        dutch: 'Strafbeschikking (letter O)',
        name: 'A penalty order',
        meaning: 'There is an O on the letter. This is a punishment from the public prosecutor, not a normal traffic fine.',
        urgency: 'now',
        deadline: 'Object within 14 days of the day you first saw it, often the day it arrived.',
        steps: [
          'Don’t pay if you want to object. Paying means you accept it.',
          'Not sure? Get legal advice before you pay.',
          'Were you away when it came? Keep proof, such as your ticket.',
        ],
        link: {
          url: 'https://www.juridischloket.nl/en/police-and-justice/justice/how-do-i-object-to-a-fine-from-the-cjib/',
          title: 'Object to a fine from the CJIB',
        },
      },
    ],
    real: {
      checks: [
        'The CJIB never sends fines or reminders by email. Those are fake.',
        'Log in to Mijn CJIB yourself. A real fine is listed there.',
        'Compare the bank account number with the list on the CJIB website.',
      ],
      link: { url: 'https://www.cjib.nl/cjib-never-sends-fines-or-reminders-email', title: 'CJIB: fake emails' },
      more: {
        url: 'https://www.cjib.nl/direct-regelen/ik-wil-graag/weten-hoe-ik-kan-betalen/rekeningnummer',
        title: 'Bank account numbers of the CJIB',
        dutch: true,
      },
    },
  },
  {
    id: 'ind',
    group: 'government',
    name: 'Immigration service',
    dutch: 'IND',
    hint: 'Your residence permit',
    word: 'ind',
    letters: [
      {
        id: 'ind-documents',
        dutch: 'Herstel verzuim, ontbrekende documenten',
        name: 'They need more documents',
        meaning: 'Something is missing from your application or objection. The letter says what you have to send.',
        urgency: 'now',
        deadline: 'Send everything before the date in the letter.',
        steps: [
          'Make a list of what they ask for.',
          'Upload it with your DigiD, or send copies by post.',
          'Can’t get a document in time? Call the IND before the last day.',
        ],
        link: { url: 'https://ind.nl/en/service-contact/contact-with-ind', title: 'Contact the IND' },
      },
      {
        id: 'ind-decision',
        dutch: 'Beschikking or besluit',
        name: 'A decision on your application',
        meaning: 'It says yes or no, and why. It also says until when you can object, and whether you may wait in the Netherlands.',
        urgency: 'now',
        deadline: 'The last day to object or appeal is in the decision. If you may not wait here, you have 24 hours to ask the court for a provisional ruling.',
        steps: [
          'Yes? Follow the letter to collect your residence document.',
          'No? Get legal help the same day, and keep the envelope.',
          'Your sponsor or a lawyer can object for you.',
        ],
        link: { url: 'https://ind.nl/en/after-your-application/object-to-or-appeal-decision', title: 'Object to or appeal a decision' },
      },
    ],
    real: {
      checks: [
        'Log in to My IND yourself. It shows which letters the IND sent you.',
        'The IND never uses WhatsApp, and its email addresses end in @ind.nl.',
        'Still not sure? Call the IND. They check it with you.',
      ],
      link: {
        url: 'https://ind.nl/en/service-contact/contact-with-ind/phishing-recognise-and-report-a-fake-ind-message',
        title: 'IND: recognise a fake message',
      },
    },
  },
  {
    id: 'duo',
    group: 'government',
    name: 'Education office',
    dutch: 'DUO',
    hint: 'Civic integration (inburgering)',
    letters: [
      {
        id: 'integration-start',
        dutch: 'Inburgeringsplichtig',
        name: 'You have to do civic integration',
        meaning: 'You must learn Dutch and take exams. It can come up to 8 weeks after you have a BSN, a permit and a registered address.',
        urgency: 'date',
        deadline: 'You have 3 years. A later letter gives your exact start date.',
        steps: [
          'Wait for the municipality to invite you for an interview and a test, and go to both.',
          'Follow the personal plan (PIP) you make together.',
          'Check your dates in Mijn Inburgering.',
        ],
        link: { url: 'https://www.inburgeren.nl/en/integration-in-the-netherlands/', title: 'Integration in the Netherlands' },
      },
      {
        id: 'integration-late',
        dutch: 'Vooraankondiging termijnoverschrijding',
        name: 'Your integration time has passed',
        meaning: 'DUO may give you a fine, and tells you how high it could be. It is not final yet.',
        urgency: 'now',
        deadline: 'React straight away.',
        steps: [
          'Check the lesson hours and exams DUO has for you.',
          'Is something missing? Send the right information immediately. It can make the fine lower.',
          'Do you have an asylum permit? Then DUO can’t give you this fine.',
        ],
        link: { url: 'https://www.inburgeren.nl/en/integration-in-the-netherlands/fines.jsp', title: 'Fines for integration' },
      },
    ],
    real: {
      checks: ['Log in to Mijn Inburgering yourself, and see if it says the same.', 'Not sure? Call DUO with the number on its own website.'],
      link: INVOICE_FAKES,
    },
  },
  {
    id: 'svb',
    group: 'government',
    name: 'Social insurance bank',
    dutch: 'SVB',
    hint: 'Child benefit',
    letters: [
      {
        id: 'child-benefit',
        dutch: 'Kinderbijslag',
        name: 'You can ask for child benefit',
        meaning: 'You get this after you register your first child with the municipality. The money does not start by itself.',
        urgency: 'calm',
        steps: [
          'Log in to My SVB with your DigiD. The form is ready there.',
          'New baby? Also register your child with your health insurer within 4 months of birth.',
        ],
        link: { url: 'https://www.svb.nl/en/child-benefit/how-to-claim-dutch-child-benefit/applying-for-child-benefit', title: 'Claim child benefit' },
      },
    ],
    real: {
      checks: ['Log in to My SVB yourself, not through a link in a message.', 'Not sure? Call the SVB with the number on its own website.'],
      link: {
        url: 'https://www.svb.nl/en/general/general/if-you-receive-an-e-mail-from-us-that-you-do-not-trust',
        title: 'SVB: a message you do not trust',
      },
    },
  },
  {
    id: 'digid',
    group: 'government',
    name: 'DigiD',
    dutch: 'DigiD',
    hint: 'A white envelope with a code',
    word: 'digid',
    letters: [
      {
        id: 'digid-code',
        dutch: 'Activeringscode',
        name: 'The code to switch on your DigiD',
        meaning: 'You asked for a DigiD, and this is the last step. The code starts with an A.',
        urgency: 'date',
        deadline: 'Use it within 21 days. After that you have to apply again.',
        steps: [
          'Open the DigiD app or digid.nl and log in with the username and password you chose.',
          'Type the code exactly as it is printed. S and 5, or O and 0, look alike.',
          'Three wrong tries stop your application.',
        ],
        link: { url: 'https://www.digid.nl/en/apply-and-activate/activate-your-digid', title: 'Activate your DigiD' },
      },
    ],
    real: {
      checks: [
        'Did you not ask for a DigiD? Don’t use the code, and contact the DigiD helpdesk.',
        'Type the address digid.nl yourself, and don’t give the code to anyone who calls or writes to you.',
      ],
      link: { url: 'https://www.digid.nl/en/apply-and-activate/code-received', title: 'DigiD: I received a code' },
    },
  },
  {
    id: 'cak',
    group: 'health',
    name: 'CAK',
    dutch: 'CAK',
    hint: '“You have no health insurance”',
    letters: [
      {
        id: 'uninsured',
        dutch: 'U bent niet verzekerd',
        name: 'You have no Dutch health insurance',
        meaning: 'The CAK sees that you live or work here without Dutch health insurance. Students and people insured abroad get this letter too.',
        urgency: 'date',
        deadline: 'Arrange it within 3 months of the date on the letter, or you get a fine.',
        steps: [
          'Do you work here, also part-time? Then you usually need Dutch insurance. Take it out now.',
          'Do you only study here, or do you think you don’t need it? Ask the SVB for a “Wlz assessment”. The result is your proof.',
          'Don’t ignore it, also when you are sure it is a mistake.',
        ],
        link: { url: 'https://www.svb.nl/en/the-wlz-scheme/a-letter-from-the-cak/if-you-have-received-a-letter-from-the-cak', title: 'What to do with this letter' },
        more: { url: 'https://www.hetcak.nl/en/uninsured/am-international-student-received-letter/', title: 'For international students' },
      },
      {
        id: 'uninsured-fine',
        dutch: 'Boete',
        name: 'A fine for having no insurance',
        meaning: 'You did not arrange insurance in time. After two fines the CAK chooses an insurer for you.',
        urgency: 'now',
        deadline: 'Object within 6 weeks of the date on the letter.',
        steps: [
          'Take out insurance now, so no second fine follows.',
          'Don’t agree? Call the CAK first. They may help you faster than an objection.',
          'Pay the fine, also while you object. You get it back if you are right.',
        ],
        link: { url: 'https://www.hetcak.nl/en/uninsured/have-been-fined/disagree-with-fine/', title: 'What to do about the fine' },
        more: { url: 'https://www.hetcak.nl/en/self-service/making-objection-0/', title: 'Object to the fine' },
      },
    ],
    real: {
      checks: ['The CAK is a real government office, even if you have never heard of it.', 'Not sure? Call the CAK with the number on hetcak.nl.'],
      link: { url: 'https://www.hetcak.nl/en/', title: 'CAK website' },
    },
  },
  {
    id: 'insurer',
    group: 'health',
    name: 'Health insurer',
    dutch: 'Zorgverzekeraar',
    hint: 'A bill, a reminder, next year’s policy',
    word: 'eigen-risico',
    letters: [
      {
        id: 'care-bill',
        dutch: 'Eigen risico',
        name: 'A bill after you had care',
        meaning: 'From the age of 18 you pay the first part of many care costs each year yourself. A visit to the family doctor never counts for this.',
        urgency: 'date',
        deadline: 'Pay before the date on the bill.',
        steps: ['Check the date of the care and who gave it.', 'Can’t pay at once? Ask your insurer to pay in parts.'],
        link: {
          url: 'https://www.government.nl/documents/question-and-answer/health-insurance/more-qas-about-health-insurance-in-the-netherlands',
          title: 'What you pay yourself',
        },
      },
      {
        id: 'premium-reminder',
        dutch: 'Betalingsherinnering premie',
        name: 'You have not paid your premium',
        meaning: 'After 6 months without paying, the insurer reports you to the CAK. You then pay a much higher premium, often straight from your salary.',
        urgency: 'now',
        deadline: 'Pay or call before the date in the letter.',
        steps: ['Call your insurer and ask for a payment arrangement (betalingsregeling).', 'You can’t switch insurer while you owe premium.'],
        link: {
          url: 'https://www.rijksoverheid.nl/onderwerpen/zorgverzekering/vraag-en-antwoord/wat-gebeurt-er-als-ik-de-premie-van-mijn-zorgverzekering-niet-betaal',
          title: 'If you don’t pay the premium',
          dutch: true,
        },
      },
      {
        id: 'new-policy',
        dutch: 'Polis',
        name: 'Your insurance for next year',
        meaning: 'This comes every November, with the new price and what is covered.',
        urgency: 'calm',
        deadline: 'Want to switch? Do it by 31 December.',
        steps: ['Look at the new price and what changed.', 'Happy with it? You don’t have to do anything.'],
        link: {
          url: 'https://www.government.nl/themes/family-health-and-care/health-insurance/question-and-answer/health-insurance/when-and-how-can-i-change-my-health-insurance',
          title: 'Change your health insurance',
        },
      },
    ],
    real: {
      checks: ['Log in to your insurer’s own app or website. The bill is there too.', 'Is it an insurer you have no policy with? Find its number yourself and call before you pay.'],
      link: INVOICE_FAKES,
    },
  },
  {
    id: 'screening',
    group: 'health',
    name: 'Health checks and vaccinations',
    dutch: 'RIVM, Bevolkingsonderzoek',
    hint: 'An invitation, not a bill',
    letters: [
      {
        id: 'screening-invitation',
        dutch: 'Uitnodiging bevolkingsonderzoek',
        name: 'An invitation for a health check',
        meaning: 'People of a certain age are invited to be checked for some kinds of cancer. It does not mean that you are ill.',
        urgency: 'calm',
        steps: [
          'You decide if you take part.',
          'For the cervical cancer check, make your own appointment with your GP and take the letter with you.',
          'Do you have complaints now? Don’t wait for an invitation. Call your GP.',
        ],
        link: { url: 'https://www.bevolkingsonderzoeknederland.nl/en/cervical-cancer/the-invitation/', title: 'The cervical cancer invitation' },
        more: { url: 'https://www.rivm.nl/bevolkingsonderzoeken-en-screeningen/meedoen', title: 'All health checks', dutch: true },
      },
      {
        id: 'vaccination-invitation',
        dutch: 'Uitnodiging vaccinatie',
        name: 'Vaccinations for your child',
        meaning: 'Parents get this when a baby is about 4 weeks old, and again when the child is older. The cards inside are for the appointments.',
        urgency: 'calm',
        steps: ['Keep the cards and the certificate.', 'Did your child get vaccinations abroad? Take the papers to the clinic (consultatiebureau).'],
        link: { url: 'https://rijksvaccinatieprogramma.nl/en/what-is-national-immunisation-programme/how-it-works', title: 'How child vaccinations work' },
      },
    ],
    real: {
      checks: ['The health check is free. Don’t trust a letter that asks you to pay for it.', 'Not sure? Ask your GP or the clinic.'],
      link: { url: 'https://www.bevolkingsonderzoeknederland.nl/en/cervical-cancer/the-invitation/', title: 'What a real invitation is' },
    },
  },
  {
    id: 'collector',
    group: 'bills',
    name: 'Debt collector or bailiff',
    dutch: 'Incassobureau, gerechtsdeurwaarder',
    hint: 'A bill that was not paid',
    word: 'incassobureau',
    letters: [
      {
        id: 'collection',
        dutch: 'Incasso, aanmaning',
        name: 'A company wants its money through a collector',
        meaning: 'A collection agency (incassobureau) asks you to pay a bill for another company. It is not a court.',
        urgency: 'date',
        deadline: 'Pay or answer before the date in the letter.',
        steps: [
          'Check which company it is about, and if you bought or signed something.',
          'Don’t know the bill, or paid already? Say so in writing, with proof. Don’t pay it.',
          'Look the agency up in the official register. If it is not in there, you don’t have to pay its extra costs. Bailiffs and lawyers have their own registers.',
          'Is the bill right? Pay in time, so the costs don’t grow.',
        ],
        link: {
          url: 'https://www.juridischloket.nl/schulden-en-incasso/incasso-en-betalingsachterstand/incassobureau/',
          title: 'What to do, with example letters',
          dutch: true,
        },
        more: { url: 'https://www.justis.nl/registers/register-incassodienstverlening', title: 'Register of collection agencies', dutch: true },
      },
      {
        id: 'summons',
        dutch: 'Dagvaarding',
        name: 'You are called to court',
        meaning: 'A bailiff (gerechtsdeurwaarder) brings this to your home. It says why, and when and where the court hears the case.',
        urgency: 'now',
        deadline: 'The date of the hearing is in the document.',
        steps: [
          'Don’t ignore it. The judge can decide without you.',
          'Get legal advice this week.',
          'Don’t agree? You can defend yourself in court. The document explains how.',
          'Agree with the bill? Ask the bailiff now if you can pay in parts.',
        ],
        link: { url: 'https://www.kbvg.nl/ik-heb-te-maken-met-een-gerechtsdeurwaarder', title: 'Dealing with a bailiff', dutch: true },
      },
    ],
    real: {
      checks: [
        'Never pay before you are sure. Find the agency’s number yourself and call it. Don’t use the number in the message.',
        'A real bailiff has a special ID card, and the name is in the bailiffs’ register.',
        'A text or WhatsApp with a payment link is a common trick.',
      ],
      link: COLLECTOR_FAKES,
    },
  },
  {
    id: 'energy',
    group: 'bills',
    name: 'Energy company',
    dutch: 'Energieleverancier',
    hint: 'Yearly bill, payment reminder',
    letters: [
      {
        id: 'energy-year',
        dutch: 'Jaarafrekening or eindafrekening',
        name: 'The bill for the whole year',
        meaning: 'You pay a fixed amount each month. This bill compares it with what you really used. You pay extra or get money back.',
        urgency: 'date',
        deadline: 'Pay before the date on the bill.',
        steps: [
          'Compare the meter readings (meterstanden) with your own meter.',
          'Much to pay? Ask to pay in parts, and raise your monthly amount.',
          'Did you move out? The final bill comes within 6 weeks.',
        ],
        link: { url: 'https://consument.acm.nl/elektriciteit-en-gas/wat-betaal-ik-voor-mijn-energie/de-energierekening', title: 'The energy bill explained', dutch: true },
      },
      {
        id: 'energy-reminder',
        dutch: 'Betalingsherinnering',
        name: 'You have not paid the energy bill',
        meaning: 'You get three reminders, each with at least 2 weeks to pay. If you do nothing, your gas and electricity can be cut off.',
        urgency: 'now',
        deadline: 'Pay or call before the date in the letter.',
        steps: [
          'Contact the company about paying in parts. While you are arranging this, they may not cut you off.',
          'Too many debts? Your municipality has debt help (schuldhulpverlening).',
        ],
        link: { url: 'https://consument.acm.nl/elektriciteit-en-gas/ik-heb-een-probleem/kan-energierekening-niet-betalen', title: 'If you can’t pay for energy', dutch: true },
      },
    ],
    real: {
      checks: ['Is it the company you have a contract with? Log in to its own app or website to see the bill.', 'Don’t pay through a link in a text message.'],
      link: INVOICE_FAKES,
    },
  },
  {
    id: 'landlord',
    group: 'bills',
    name: 'Landlord',
    dutch: 'Verhuurder, woningcorporatie',
    hint: 'A higher rent',
    letters: [
      {
        id: 'rent-increase',
        dutch: 'Huurverhoging',
        name: 'Your rent goes up',
        meaning: 'A landlord may usually raise the rent once a year, and not by more than the legal maximum.',
        urgency: 'date',
        deadline: 'Object before the day the new rent starts. The official page has the exact rules for your kind of rent.',
        steps: [
          'Check the percentage and the start date against the official rules for your kind of rent.',
          'Is it too much or too early? Object in writing, and keep paying your old rent for now.',
          'Is it right? Pay the new rent from the start date. Do you get rent benefit? Report the new rent to Dienst Toeslagen.',
        ],
        link: { url: 'https://www.juridischloket.nl/wonen-en-buren/huurwoning/bezwaar-huurverhoging/', title: 'Rules and how to object', dutch: true },
        more: {
          url: 'https://www.rijksoverheid.nl/onderwerpen/woning-huren/vraag-en-antwoord/kan-ik-bezwaar-maken-tegen-mijn-huurverhoging',
          title: 'Reasons to object',
          dutch: true,
        },
      },
    ],
    real: {
      checks: ['Does the letter ask you to pay rent to a new bank account? Call your landlord on the number you already had.'],
      link: INVOICE_FAKES,
    },
  },
]

/** For a sender that is not in the list: how to read any Dutch letter. */
export const ANY_LETTER = {
  look: [
    { dutch: 'Dagtekening, datum', meaning: 'The date of the letter. Most deadlines count from this day, not from the day you opened it.' },
    { dutch: 'Betreft, onderwerp', meaning: 'What the letter is about, in a few words.' },
    { dutch: 'Kenmerk', meaning: 'Your reference number. Have it ready when you call.' },
    { dutch: 'Uiterlijk, vóór, binnen', meaning: 'At the latest, before, within. The deadline is next to one of these words.' },
    { dutch: 'Te betalen', meaning: 'You have to pay this amount.' },
    { dutch: 'Te ontvangen', meaning: 'You get this amount.' },
    { dutch: 'Bezwaar, beroep', meaning: 'How to object if you don’t agree.' },
    { dutch: 'Herinnering, aanmaning', meaning: 'A reminder, then a serious warning. You missed an earlier letter.' },
  ],
  steps: [
    'Open it the same day. Not opening it does not stop the deadline.',
    'Write the deadline in your calendar.',
    'Keep the letter and the envelope.',
    'Don’t agree with a government decision? You usually have 6 weeks to object, and it is free.',
  ],
  link: {
    url: 'https://www.rijksoverheid.nl/onderwerpen/bezwaar-en-beroep/vraag-en-antwoord/bezwaar-tegen-beslissing-overheid',
    title: 'Object to a government decision',
    dutch: true,
  },
}

/** People who read the letter with you. */
export const LETTER_HELP = [
  {
    id: 'library',
    title: 'Library help desk (Informatiepunt)',
    text: 'Free, for everyone, also without a library card. For letters and websites of the government.',
    url: 'https://www.informatiepuntdigitaleoverheid.nl/?lang=nl',
  },
  {
    id: 'juridisch-loket',
    title: 'Het Juridisch Loket',
    text: 'Free legal advice for people with a low income. Call 0800-8020, or walk in.',
    url: 'https://www.juridischloket.nl/en/how-we-work/',
  },
]

export const letterPath = (id) => `/letters/${id}`

export function findSender(id) {
  return SENDERS.find((sender) => sender.id === id) ?? null
}
