/** Urgent contacts that have an official page. Nowhere-to-sleep has no such page stored. */
export const URGENT_HELP = [
  {
    id: 'police',
    term: 'Police: 112 and 0900-8844',
    phones: ['112', '0900-8844'],
    meaning:
      '112 when every second counts. 0900-8844 when it is not an emergency. Both numbers are printed on the police page for people who live here.',
    officialLink: {
      url: 'https://www.politie.nl/en/information/i-live-in-the-netherlands-and-i-want-to-report-a-crime.html',
      title: 'Report a crime',
    },
  },
  {
    id: 'after-hours-doctor',
    task: 'doctor',
    term: 'After-hours doctor',
    phones: ['112'],
    meaning:
      'When the GP practice is closed, the government page says to call the huisartsenpost first. A life-threatening situation is 112.',
    officialLink: {
      url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/eerstelijnszorg/huisartsenpost-spoedeisende-hulp',
      title: 'Huisartsenpost or the emergency department',
    },
  },
  {
    id: 'suicide-prevention',
    term: 'Thinking about suicide: 113',
    phones: ['113'],
    meaning:
      'Call 113 or chat at 113.nl: free, anonymous, day and night. You can also ask for advice when you worry about someone else. Immediate danger is 112.',
    officialLink: {
      url: 'https://www.113.nl/english',
      title: '113: call or chat',
    },
  },
  {
    id: 'lost-passport',
    term: 'Lost passport',
    meaning:
      'The police page says to check the municipality’s lost and found, and to contact the embassy of the country that issued the passport for an emergency document.',
    officialLink: {
      url: 'https://www.politie.nl/en/information/ive-lost-my-official-government-document-passport-drivers-license-id-card-residence-permit.-what-should-i-do.html',
      title: 'I lost my official document (police)',
    },
  },
]
