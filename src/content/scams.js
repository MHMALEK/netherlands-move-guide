/** Scams with an official page. `more` is how it goes, `signs` how you notice, `todo` what to do. No amounts here. */
export const SCAMS = [
  {
    id: 'rental-fraud',
    task: 'housing',
    term: 'A home that does not exist',
    also: 'rental fraud rent housing deposit',
    meaning: 'Someone offers a nice home and wants money before you have it.',
    more: 'You find it online, the landlord is friendly and in a hurry. You pay a deposit or “reservation”, and then nobody answers. Sometimes there even is a viewing, in a home that is not theirs.',
    signs: ['The price is low for the place.', 'The landlord is abroad and cannot show the home.', 'You have to pay first, often to a foreign account.'],
    todo: 'See the home, check who the landlord is, and sign a contract before you pay. Do not send a copy of your passport to a stranger.',
    officialLink: { url: 'https://www.fraudehelpdesk.nl/fraude/ik-heb-iets-gehuurd/', title: 'I rented something (Dutch)' },
  },
  {
    id: 'fake-government',
    term: 'A fake message from the government',
    also: 'phishing sms email Belastingdienst DigiD CJIB police tax fine',
    meaning: 'A text or email from “the tax office”, “DigiD” or “the CJIB” with a link to pay or log in.',
    more: 'It says that you owe money, or that your DigiD stops working today. The link opens a page that looks real and takes your login or your money.',
    signs: ['You have to act today.', 'There is a payment link in the message.', 'They ask for a code or password.'],
    todo: 'Do not tap the link. Type the address of the real website yourself, log in, and see whether anything is there.',
    officialLink: {
      url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/cybercrime-en-cybersecurity/phishing',
      title: 'What to do about phishing (Dutch)',
    },
  },
  {
    id: 'fake-ind',
    term: 'Someone who says they are from the IND',
    also: 'immigration residence permit whatsapp phone call',
    meaning: 'A call or message that says there is a problem with your permit, and asks for details or money.',
    more: 'It is aimed at newcomers, because a threat about your permit is frightening.',
    signs: ['It comes through WhatsApp. The IND never uses that.', 'The email address does not end in @ind.nl.', 'A text message asks for your details through a link.'],
    todo: 'Hang up or do not answer. Then contact the IND yourself, with the number on ind.nl.',
    officialLink: {
      url: 'https://ind.nl/en/service-contact/contact-with-ind/phishing-recognise-and-report-a-fake-ind-message',
      title: 'Recognise a fake IND message',
    },
  },
  {
    id: 'bank-helpdesk',
    term: 'A call from “your bank”',
    also: 'bank helpdesk fraud phone safe account pin card',
    meaning: 'A caller says that your money is in danger and that you must move it to a “safe account”.',
    more: 'They can sound professional and know your name. Sometimes they send someone to your door to collect your bank card.',
    signs: ['You must move money, share a code or install a program.', 'You may not hang up or tell anyone.'],
    todo: 'Hang up. Call your bank yourself with the number on its website or in its app. A real bank never asks this. Is someone at your door? Call 112.',
    officialLink: {
      url: 'https://www.politie.nl/informatie/wat-is-telefonische-helpdeskfraude-bank.html',
      title: 'The police about bank helpdesk fraud (Dutch)',
    },
  },
  {
    id: 'whatsapp-friend',
    term: '“Hi mum, this is my new number”',
    also: 'whatsapp friend family help new number',
    meaning: 'A message that seems to come from family or a friend who needs money quickly.',
    signs: ['It comes from a number you do not know.', 'They cannot call now, and it has to be today.'],
    todo: 'Call the person on the old number. Do not pay before you have heard their voice.',
    officialLink: {
      url: 'https://www.fraudehelpdesk.nl/campagnes/hulpvraagfraude-laat-je-niet-neppen-tijdens-het-appen/',
      title: 'Fake requests for help (Dutch)',
    },
  },
  {
    id: 'fake-parcel',
    term: 'A text about a parcel',
    also: 'postnl dhl dpd sms delivery package',
    meaning: 'A message says that you must pay a small amount or fill in your address to get a parcel.',
    more: 'It often comes when you really are waiting for something. The link leads to a fake payment page.',
    signs: ['You do not expect a parcel, or not from this company.', 'You have to pay through a link in a text message.'],
    todo: 'Do not tap the link. Follow the parcel in the app of the delivery company, or in the shop where you ordered.',
    officialLink: { url: 'https://www.fraudehelpdesk.nl/alert/valse-sms-uit-naam-van-dpd/', title: 'An example, in the name of DPD (Dutch)' },
  },
  {
    id: 'marketplace',
    term: 'A buyer or seller who wants to leave Marktplaats',
    also: 'marktplaats second-hand payment link whatsapp tikkie',
    meaning: 'They go on in WhatsApp and send a link to pay, or to “check” your bank account.',
    signs: ['They want to talk outside Marktplaats.', 'You sell something, and still have to pay or log in.'],
    todo: 'Stay in the messages of Marktplaats, and meet in person when you can. You never have to pay to receive money.',
    officialLink: { url: 'https://www.marktplaats.nl/m/betaalfraude/', title: 'Marktplaats about payment fraud (Dutch)' },
  },
  {
    id: 'door-to-door',
    term: 'A contract at your door',
    also: 'energy charity seller street door-to-door',
    meaning: 'Someone at the door sells you an energy contract or a subscription you did not ask for.',
    more: 'This is not always illegal, but you can end up with a contract you did not want.',
    signs: ['They ask to see your energy bill.', 'You only have to “sign for information”.'],
    todo: 'You do not have to open or answer. Say “nee, dank u”, and sign nothing. Did you sign? You can often still cancel, so look at the official page today.',
    officialLink: {
      url: 'https://consument.acm.nl/aankoop-dienst-annuleren/huis-aan-huis-verkoop-colportage',
      title: 'Sales at the door (Dutch)',
    },
  },
]

/** What to do after a scam, in this order. */
export const AFTER_A_SCAM = [
  { id: 'bank', text: 'Call your bank now, and ask to block the payment or your card. Use the number on its website or in its app.' },
  { id: 'helpdesk', text: 'Call the Fraudehelpdesk. They tell you what to do next.', phone: '088-786 73 72' },
  { id: 'police', text: 'Report it to the police. Are you in danger now? Call 112.', phone: '0900-8844' },
]
