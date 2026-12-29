/** Scams that have an official page. Cooling-off periods and amounts stay on that page. */
export const SCAMS = [
  {
    id: 'rental-fraud',
    task: 'housing',
    term: 'Rental fraud',
    meaning:
      'A home offered online, with a payment asked before you have it. The Fraudehelpdesk page describes this and is where to report it.',
    officialLink: {
      url: 'https://www.fraudehelpdesk.nl/fraude/ik-heb-iets-gehuurd/',
      title: 'I rented something',
    },
  },
  {
    id: 'fake-government',
    term: 'Fake government messages',
    meaning:
      'Emails, texts, and calls that pretend to be the government, the police, or another official body. The government page describes them and points to the Fraudehelpdesk.',
    officialLink: {
      url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/cybercrime-en-cybersecurity/phishing',
      title: 'What can I do about phishing?',
    },
  },
  {
    id: 'door-to-door',
    term: 'Door-to-door contracts',
    meaning:
      'Someone at the door selling a contract you did not ask for. The ACM consumer page explains the sale. The cancellation rules stay on that page.',
    officialLink: {
      url: 'https://consument.acm.nl/aankoop-dienst-annuleren/huis-aan-huis-verkoop-colportage',
      title: 'Sales at the door',
    },
  },
]
