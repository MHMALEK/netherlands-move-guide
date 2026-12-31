/**
 * "What do I say in Dutch?": ready emails and phone sentences per situation.
 * `{field}` in a text is filled with what the reader types. That stays in the browser: see `dutchFill.js`.
 * `how` names the everyday questions (howTo.js) that link here. A line with an empty `optional` field is left out.
 */

/** The day the rules in the notes were last read on their official pages. */
export const DUTCH_CHECKED = '2026-12-31'

/** A line of an email: Dutch, and what it says. */
const t = (nl, en, fa) => ({ nl, en, fa })
/** A sentence on the phone, with how it sounds for an English and for a Persian reader. */
const s = (nl, en, fa, sayEn, sayFa) => ({ nl, en, fa, say: { en: sayEn, fa: sayFa } })

const DEAR = t('Geachte heer of mevrouw,', 'Dear sir or madam,', 'خانم یا آقای محترم،')
const BYE = t('Met vriendelijke groet,\n{name}', 'Kind regards,\n{name}', 'با احترام،\n{name}')

/** What can be filled in. `gap` stands in the text as long as the field is empty. `shared` fields are the same in every situation. */
export const DUTCH_FIELDS = {
  name: { shared: true, label: { en: 'Your first and last name', fa: 'نام و نام خانوادگی شما' }, gap: t('uw naam', 'your name', 'نام شما') },
  phone: { shared: true, type: 'tel', label: { en: 'Your phone number', fa: 'شمارهٔ تلفن شما' }, gap: t('telefoonnummer', 'phone number', 'شمارهٔ تلفن') },
  address: {
    shared: true,
    label: { en: 'Your address', fa: 'آدرس شما' },
    example: 'Dorpsstraat 1, 1234 AB Utrecht',
    gap: t('straat, huisnummer, postcode en plaats', 'street, number, postcode and town', 'خیابان، پلاک، کد پستی و شهر'),
  },
  birth: { shared: true, type: 'date', label: { en: 'Your date of birth', fa: 'تاریخ تولد شما' }, gap: t('geboortedatum', 'date of birth', 'تاریخ تولد') },
  patientBirth: { type: 'date', label: { en: 'Date of birth of the patient', fa: 'تاریخ تولد بیمار' }, gap: t('geboortedatum', 'date of birth', 'تاریخ تولد') },
  child: { shared: true, label: { en: 'Name of your child', fa: 'نام بچه' }, gap: t('naam van uw kind', 'name of your child', 'نام بچه') },
  class: { shared: true, label: { en: 'Class', fa: 'کلاس' }, example: 'groep 4', gap: t('groep of klas', 'class', 'کلاس') },
  appointment: { type: 'date', label: { en: 'Date of the appointment', fa: 'تاریخ وقت شما' }, gap: t('datum', 'date', 'تاریخ') },
  home: { label: { en: 'Which home', fa: 'کدام خانه' }, example: 'Dorpsstraat 1, Utrecht', gap: t('adres van de woning', 'address of the home', 'آدرس خانه') },
  start: { type: 'date', label: { en: 'From when', fa: 'از چه تاریخی' }, gap: t('datum', 'date', 'تاریخ') },
  noticed: { type: 'date', label: { en: 'When you first noticed it', fa: 'اولین بار کِی متوجه شدید' }, gap: t('datum', 'date', 'تاریخ') },
  lastDay: { type: 'date', label: { en: 'Last day of the rent', fa: 'آخرین روز اجاره' }, gap: t('datum', 'date', 'تاریخ') },
  deposit: { label: { en: 'Amount of the deposit, in euros', fa: 'مبلغ ودیعه، به یورو' }, type: 'number', gap: t('bedrag', 'amount', 'مبلغ') },
  invoice: { label: { en: 'Number on the bill', fa: 'شمارهٔ روی قبض' }, hint: { en: 'Factuurnummer', fa: 'Factuurnummer' }, gap: t('factuurnummer', 'number of the bill', 'شمارهٔ قبض') },
  monthly: { label: { en: 'What you can pay each month, in euros', fa: 'هر ماه چند یورو می‌توانید بدهید' }, type: 'number', gap: t('bedrag', 'amount', 'مبلغ') },
  customer: { optional: true, label: { en: 'Customer number', fa: 'شمارهٔ مشتری' }, hint: { en: 'Klantnummer', fa: 'Klantnummer' }, gap: t('klantnummer', 'customer number', 'شمارهٔ مشتری') },
  letterDate: { type: 'date', label: { en: 'Date on the letter', fa: 'تاریخ روی نامه' }, gap: t('datum', 'date', 'تاریخ') },
  reference: { optional: true, label: { en: 'Reference on the letter', fa: 'شمارهٔ پیگیری روی نامه' }, hint: { en: 'Kenmerk', fa: 'Kenmerk' }, gap: t('kenmerk', 'reference', 'شمارهٔ پیگیری') },
  from: { type: 'date', label: { en: 'First day off', fa: 'اولین روز مرخصی' }, gap: t('eerste dag', 'first day', 'روز اول') },
  until: { type: 'date', label: { en: 'Last day off', fa: 'آخرین روز مرخصی' }, gap: t('laatste dag', 'last day', 'روز آخر') },
  manager: { label: { en: 'Name of your manager', fa: 'نام مدیرتان' }, gap: t('naam', 'name', 'نام') },

  people: {
    label: { en: 'For how many people', fa: 'برای چند نفر' },
    options: [t('1 persoon', '1 person', '۱ نفر'), t('2 personen', '2 people', '۲ نفر'), t('een gezin met kinderen', 'a family with children', 'یک خانواده با بچه')],
    gap: t('aantal personen', 'number of people', 'تعداد نفرات'),
  },
  who: {
    label: { en: 'Who is it for?', fa: 'برای چه کسی؟' },
    options: [t('voor mijzelf', 'for myself', 'برای خودم'), t('voor mijn kind', 'for my child', 'برای بچه‌ام'), t('voor mijn partner', 'for my partner', 'برای همسرم')],
    gap: t('voor wie', 'for whom', 'برای چه کسی'),
  },
  complaint: {
    label: { en: 'What is it about?', fa: 'مشکل چیست؟' },
    options: [
      s('pijn', 'pain', 'درد', 'pine', 'پِین'),
      s('koorts', 'fever', 'تب', 'kohrts', 'کورتس'),
      s('hoesten', 'coughing', 'سرفه', 'HOO-stun', 'هوستِن'),
      s('een probleem met de huid', 'a skin problem', 'مشکل پوستی', 'un proh-BLAYM met duh howt', 'اِن پروبلِیم مِت دِ هاوت'),
      s('vermoeidheid', 'tiredness', 'خستگی', 'vur-MOOYT-hite', 'فِرمویدهِیت'),
      s('psychische klachten', 'mental health', 'مشکل روحی', 'PSEE-khee-suh KLAKH-tun', 'پسیخیسه کلاختِن'),
      s('iets persoonlijks', 'something personal', 'یک موضوع شخصی', 'eets pur-SOHN-luhks', 'ایتس پِرسونلِکس'),
    ],
    gap: t('de klacht', 'the problem', 'مشکل'),
  },
  since: {
    label: { en: 'Since when?', fa: 'از کِی؟' },
    options: [
      s('vandaag', 'today', 'امروز', 'vun-DAHKH', 'فانداخ'),
      s('een paar dagen geleden', 'a few days ago', 'چند روز پیش', 'un pahr DAH-khun khuh-LAY-dun', 'اِن پار داخِن خِلِیدِن'),
      s('een week geleden', 'a week ago', 'یک هفته پیش', 'un wayk khuh-LAY-dun', 'اِن وِیک خِلِیدِن'),
      s('meer dan drie weken geleden', 'more than three weeks ago', 'بیشتر از سه هفته پیش', 'mayr dun dree WAY-kun khuh-LAY-dun', 'مِیر دان دری وِیکِن خِلِیدِن'),
    ],
    gap: t('wanneer', 'when', 'کِی'),
  },
  change: {
    label: { en: 'What do you want?', fa: 'چه می‌خواهید؟' },
    options: [
      s('Ik wil de afspraak graag verzetten.', 'I would like to move the appointment.', 'می‌خواهم وقت را عوض کنم.', 'ik wil duh AHF-sprahk khrahkh vur-ZET-tun', 'ایک ویل دِ آفسپراک خراخ فِرزِتِن'),
      s('Ik wil de afspraak graag afzeggen.', 'I would like to cancel the appointment.', 'می‌خواهم وقت را لغو کنم.', 'ik wil duh AHF-sprahk khrahkh AHF-zekh-khun', 'ایک ویل دِ آفسپراک خراخ آف‌زِخِن'),
    ],
    gap: t('verzetten of afzeggen', 'move or cancel', 'عوض کردن یا لغو'),
  },
  income: {
    label: { en: 'Your work', fa: 'کار شما' },
    options: [
      t('Ik heb een vaste baan.', 'I have a permanent job.', 'کار ثابت دارم.'),
      t('Ik heb een tijdelijk contract.', 'I have a temporary contract.', 'قرارداد کار موقت دارم.'),
      t('Ik heb een eigen bedrijf.', 'I have my own business.', 'کسب‌وکار خودم را دارم.'),
      t('Ik studeer.', 'I am a student.', 'دانشجو هستم.'),
    ],
    gap: t('uw werk', 'your work', 'کار شما'),
  },
  problem: {
    label: { en: 'What is broken?', fa: 'چه چیزی خراب است؟' },
    options: [
      s('een lekkage', 'a leak', 'نشتی آب', 'un lek-KAH-zhuh', 'اِن لِکاژه'),
      s('de verwarming doet het niet', 'the heating does not work', 'گرمایش کار نمی‌کند', 'duh vur-WAHR-ming doot ut neet', 'دِ فِروارمینگ دوت اِت نیت'),
      s('er is geen warm water', 'there is no hot water', 'آب گرم نیست', 'air is khayn wahrm WAH-tur', 'اِر ایس خِین وارم واتِر'),
      s('schimmel', 'mould', 'کپک', 'SKHIM-mul', 'سخیمِل'),
      s('een kapot slot', 'a broken lock', 'قفل خراب', 'un kah-POT slot', 'اِن کاپُت سلُت'),
      s('een kapot raam', 'a broken window', 'پنجرهٔ شکسته', 'un kah-POT rahm', 'اِن کاپُت رام'),
      s('een probleem met de elektriciteit', 'a problem with the electricity', 'مشکل برق', 'un proh-BLAYM met duh ay-lek-tree-see-TITE', 'اِن پروبلِیم مِت دِ اِلِکتریسیتِیت'),
    ],
    gap: t('het probleem', 'the problem', 'مشکل'),
  },
  contract: {
    label: { en: 'What do you cancel?', fa: 'چه چیزی را لغو می‌کنید؟' },
    options: [
      t('mijn abonnement bij de sportschool', 'my gym membership', 'اشتراک باشگاهم'),
      t('mijn internetabonnement', 'my internet contract', 'قرارداد اینترنتم'),
      t('mijn telefoonabonnement', 'my phone contract', 'قرارداد تلفنم'),
      t('mijn lidmaatschap', 'my membership', 'عضویتم'),
      t('mijn abonnement', 'my subscription', 'اشتراکم'),
    ],
    gap: t('uw abonnement', 'your subscription', 'اشتراک شما'),
  },
  errand: {
    label: { en: 'What is it for?', fa: 'برای چه کاری؟' },
    options: [
      s('mij inschrijven als nieuwe inwoner', 'register as a new resident', 'به عنوان ساکن تازه ثبت‌نام کنم', 'may IN-skhray-vun als NEE-wuh IN-woh-nur', 'مِی اینسخرِیفِن آلس نیوه اینوُنِر'),
      s('een verhuizing doorgeven', 'report that I moved', 'تغییر آدرس را خبر بدهم', 'un vur-HOW-zing DOHR-khay-vun', 'اِن فِرهاوزینگ دورخِیفِن'),
      s('een uittreksel uit de BRP aanvragen', 'ask for an extract from the BRP', 'گواهی ثبت شهرداری (BRP) بگیرم', 'un OWT-trek-sul owt duh bay-air-PAY AHN-vrah-khun', 'اِن اَوت‌ترِکسِل اَوت دِ بِ‌اِرپِ آن‌فراخِن'),
      s('een geboorte aangeven', 'register a birth', 'تولد نوزاد را ثبت کنم', 'un khuh-BOHR-tuh AHN-khay-vun', 'اِن خِبورته آن‌خِیفِن'),
    ],
    gap: t('waarvoor', 'what for', 'برای چه کاری'),
  },
  parent: {
    label: { en: 'Who are you?', fa: 'شما کی هستید؟' },
    options: [s('de moeder', 'the mother', 'مادر', 'duh MOO-dur', 'دِ مودِر'), s('de vader', 'the father', 'پدر', 'duh VAH-dur', 'دِ فادِر')],
    gap: t('de moeder of vader', 'the mother or father', 'مادر یا پدر'),
  },
  leaveReason: {
    label: { en: 'Reason', fa: 'دلیل' },
    options: [
      t('een bruiloft in de familie', 'a wedding in the family', 'عروسی در خانواده'),
      t('een begrafenis', 'a funeral', 'خاک‌سپاری'),
      t('een ernstige ziekte in de familie', 'a serious illness in the family', 'بیماری سخت در خانواده'),
      t('een religieuze feestdag', 'a religious holiday', 'عید مذهبی'),
      t('mijn werk: ik kan in geen enkele schoolvakantie vrij krijgen', 'my work: I cannot get time off in any school holiday', 'کارم: در هیچ تعطیلات مدرسه‌ای نمی‌توانم مرخصی بگیرم'),
    ],
    gap: t('de reden', 'the reason', 'دلیل'),
  },
  back: {
    label: { en: 'When will you be back?', fa: 'کِی برمی‌گردید؟' },
    options: [
      s('Ik denk dat ik morgen weer kan werken.', 'I think I can work again tomorrow.', 'فکر می‌کنم فردا بتوانم کار کنم.', 'ik denk dut ik MOR-khun wayr kun WER-kun', 'ایک دِنک دات ایک مُرخِن وِیر کان وِرکِن'),
      s('Ik denk dat het een paar dagen duurt.', 'I think it will take a few days.', 'فکر می‌کنم چند روز طول بکشد.', 'ik denk dut ut un pahr DAH-khun dewrt', 'ایک دِنک دات اِت اِن پار داخِن دورت'),
      s('Ik weet nog niet wanneer ik weer kan werken.', 'I do not know yet when I can work again.', 'هنوز نمی‌دانم کِی می‌توانم کار کنم.', 'ik wayt nokh neet wun-NAYR ik wayr kun WER-kun', 'ایک وِیت نُخ نیت وانِیر ایک وِیر کان وِرکِن'),
    ],
    gap: t('wanneer u weer kunt werken', 'when you can work again', 'کِی برمی‌گردید'),
  },
}

/** The first sentence of every call. */
export const CALL_OPENING = s('Goedemorgen, u spreekt met {name}.', 'Good morning, this is {name}.', 'صبح به‌خیر، {name} هستم.', 'khoo-duh-MOR-khun, ew spraykt met {name}', 'خوده‌مُرخِن، او سپرِیکت مِت {name}')

/** These help in every call. */
export const CALL_BASICS = [
  s('Spreekt u Engels?', 'Do you speak English?', 'انگلیسی صحبت می‌کنید؟', 'spraykt ew ENG-uls', 'سپرِیکت او اِنگِلس'),
  s('Ik spreek nog niet goed Nederlands.', 'I do not speak Dutch well yet.', 'هنوز خوب هلندی بلد نیستم.', 'ik sprayk nokh neet khoot NAY-dur-lunts', 'ایک سپرِیک نُخ نیت خوت نِیدِرلانتس'),
  s('Kunt u langzamer praten, alstublieft?', 'Could you speak more slowly, please?', 'لطفاً می‌شود آرام‌تر صحبت کنید؟', 'kunt ew LAHNG-zah-mur PRAH-tun, als-tew-BLEEFT', 'کُنت او لانگ‌زامِر پراتِن، آلستوبلیفت'),
  s('Kunt u dat herhalen?', 'Could you repeat that?', 'می‌شود تکرار کنید؟', 'kunt ew dut hair-HAH-lun', 'کُنت او دات هِرهالِن'),
  s('Kunt u dat mailen?', 'Could you email that?', 'می‌شود آن را ایمیل کنید؟', 'kunt ew dut MAY-lun', 'کُنت او دات مِیلِن'),
  s('Een momentje, alstublieft.', 'One moment, please.', 'یک لحظه، لطفاً.', 'un moh-MENT-yuh, als-tew-BLEEFT', 'اِن مومِنتیه، آلستوبلیفت'),
  s('Dank u wel. Fijne dag!', 'Thank you. Have a nice day!', 'خیلی ممنون. روز خوبی داشته باشید!', 'dahnk ew wel. FAY-nuh dahkh', 'دانک او وِل. فِینه داخ'),
]

const BIRTH_ASKED = s('Wat is uw geboortedatum?', 'What is your date of birth?', 'تاریخ تولدتان چیست؟', 'wut is ew khuh-BOHR-tuh-dah-tum', 'وات ایس او خِبورته‌داتُم')
const CONFIRM = s('Kunt u dat per e-mail bevestigen?', 'Could you confirm that by email?', 'می‌شود با ایمیل تأیید کنید؟', 'kunt ew dut pur EE-mayl buh-VES-tuh-khun', 'کُنت او دات پِر ایمِیل بِفِستیخِن')
const GET_WELL = s('Beterschap!', 'Get well soon!', 'زود خوب شوید!', 'BAY-tur-skhup', 'بِیتِرسخاپ')

export const DUTCH_GROUPS = [
  { id: 'health', title: { en: 'Doctor and dentist', fa: 'پزشک و دندان‌پزشک' } },
  { id: 'home', title: { en: 'Home and landlord', fa: 'خانه و صاحب‌خانه' } },
  { id: 'money', title: { en: 'Bills, contracts and letters', fa: 'قبض، قرارداد و نامه' } },
  { id: 'family', title: { en: 'School', fa: 'مدرسه' } },
  { id: 'work', title: { en: 'Work and municipality', fa: 'کار و شهرداری' } },
]

export const DUTCH_TEXTS = [
  {
    id: 'gp-appointment',
    group: 'health',
    how: ['specialist', 'ill-now'],
    callFirst: true,
    title: { en: 'Make an appointment with the doctor', fa: 'وقت گرفتن از پزشک' },
    summary: { en: 'Say what is wrong and since when', fa: 'بگویید مشکل چیست و از کِی شروع شده' },
    note: {
      en: 'Better to call than to email, and never email when it is urgent. The assistant asks what is wrong to see how soon you must come. What you say is confidential. Life in danger? Call 112.',
      fa: 'تلفن بهتر از ایمیل است، و برای کار فوری هرگز ایمیل نزنید. منشی پزشک می‌پرسد مشکل چیست تا ببیند چقدر زود باید بیایید. حرف شما محرمانه می‌ماند. جان کسی در خطر است؟ به ۱۱۲ زنگ بزنید.',
    },
    link: { url: 'https://www.thuisarts.nl/dutch-healthcare/how-can-i-ask-my-gp-questions-or-make-appointment', title: { en: 'How to contact your GP', fa: 'تماس با پزشک خانواده (به انگلیسی)' } },
    see: { href: '/urgent-help', title: { en: 'Urgent help', fa: 'کمک فوری' } },
    fields: ['name', 'who', 'patientBirth', 'complaint', 'since', 'phone'],
    subject: t('Afspraak met de huisarts', 'Appointment with the GP', 'وقت از پزشک خانواده'),
    email: [
      DEAR,
      t('Ik wil graag een afspraak maken met de huisarts, {who}.', 'I would like to make an appointment with the GP, {who}.', 'می‌خواهم از پزشک خانواده وقت بگیرم، {who}.'),
      t('Het gaat om {complaint}. Dit is {since} begonnen.', 'It is about {complaint}. It started {since}.', 'مشکل: {complaint}. شروع: {since}.'),
      t('De geboortedatum van de patiënt is {patientBirth}.', 'The patient’s date of birth is {patientBirth}.', 'تاریخ تولد بیمار {patientBirth} است.'),
      t('Wanneer kan ik langskomen? U kunt mij bellen op {phone}.', 'When can I come? You can call me on {phone}.', 'کِی می‌توانم بیایم؟ می‌توانید با شمارهٔ {phone} به من زنگ بزنید.'),
      BYE,
    ],
    call: [
      s('Ik wil graag een afspraak maken met de huisarts.', 'I would like to make an appointment with the GP.', 'می‌خواهم از پزشک خانواده وقت بگیرم.', 'ik wil khrahkh un AHF-sprahk MAH-kun met duh HOWS-arts', 'ایک ویل خراخ اِن آفسپراک ماکِن مِت دِ هاوس‌آرتس'),
      s('Het gaat om {complaint}.', 'It is about {complaint}.', 'مشکل: {complaint}.', 'ut khaht om {complaint}', 'اِت خات اُم {complaint}'),
      s('Het is {since} begonnen.', 'It started {since}.', 'شروع: {since}.', 'ut is {since} buh-KHON-nun', 'اِت ایس {since} بِخُنِن'),
      s('Kan ik vandaag nog komen?', 'Can I still come today?', 'می‌شود همین امروز بیایم؟', 'kun ik vun-DAHKH nokh KOH-mun', 'کان ایک فانداخ نُخ کومِن'),
    ],
    hear: [
      BIRTH_ASKED,
      s('Hoe lang heeft u daar al last van?', 'How long have you had this?', 'چند وقت است این مشکل را دارید؟', 'hoo lahng hayft ew dahr ul lahst vun', 'هو لانگ هِیفت او دار آل لاست فان'),
      s('Heeft u koorts?', 'Do you have a fever?', 'تب دارید؟', 'hayft ew kohrts', 'هِیفت او کورتس'),
      s('Kunt u morgen om tien uur komen?', 'Can you come tomorrow at ten?', 'فردا ساعت ده می‌توانید بیایید؟', 'kunt ew MOR-khun om teen ewr KOH-mun', 'کُنت او مُرخِن اُم تین اور کومِن'),
      s('De huisarts belt u terug.', 'The GP will call you back.', 'پزشک به شما زنگ می‌زند.', 'duh HOWS-arts belt ew trukh', 'دِ هاوس‌آرتس بِلت او تِرُخ'),
    ],
    also: 'gp huisarts sick ill pain appointment book see a doctor دکتر نوبت مریض درد مطب وقت دکتر',
  },
  {
    id: 'gp-register',
    group: 'health',
    how: ['find-gp'],
    title: { en: 'Register with a doctor (GP)', fa: 'ثبت‌نام پیش پزشک خانواده' },
    summary: { en: 'Ask if they take new patients', fa: 'بپرسید بیمار تازه می‌پذیرند یا نه' },
    note: {
      en: 'Do not email your BSN. The practice asks for it, with your ID and health insurance, when you register. All practices full? Your health insurer helps you find one.',
      fa: 'شمارهٔ BSN را ایمیل نکنید. هنگام ثبت‌نام، مطب آن را همراه کارت شناسایی و بیمهٔ درمانی می‌خواهد. همهٔ مطب‌ها پر هستند؟ بیمهٔ درمانی کمک می‌کند یکی پیدا کنید.',
    },
    link: { url: 'https://www.thuisarts.nl/dutch-healthcare/choosing-gp', title: { en: 'Choosing a GP', fa: 'انتخاب پزشک خانواده (به انگلیسی)' } },
    see: null,
    fields: ['name', 'people', 'address', 'phone'],
    subject: t('Inschrijven als nieuwe patiënt', 'Registering as a new patient', 'ثبت‌نام به عنوان بیمار تازه'),
    email: [
      DEAR,
      t('Ik zoek een huisarts bij mij in de buurt. Mijn adres is {address}.', 'I am looking for a GP near my home. My address is {address}.', 'دنبال پزشک خانواده نزدیک خانه‌ام هستم. آدرس من: {address}.'),
      t('Neemt u nieuwe patiënten aan? Het gaat om {people}.', 'Do you take new patients? It is for {people}.', 'بیمار تازه می‌پذیرید؟ برای {people} است.'),
      t('Zo ja, hoe kan ik mij inschrijven en wat heeft u van mij nodig?', 'If so, how can I register and what do you need from me?', 'اگر بله، چطور ثبت‌نام کنم و چه چیزی از من لازم دارید؟'),
      t('U kunt mij bellen op {phone} of antwoorden op deze e-mail.', 'You can call me on {phone} or reply to this email.', 'می‌توانید با شمارهٔ {phone} زنگ بزنید یا به همین ایمیل جواب بدهید.'),
      BYE,
    ],
    call: [
      s('Neemt u nieuwe patiënten aan?', 'Do you take new patients?', 'بیمار تازه می‌پذیرید؟', 'naymt ew NEE-wuh pah-SHEN-tun ahn', 'نِیمت او نیوه پاشِنتِن آن'),
      s('Ik woon hier in de buurt.', 'I live nearby.', 'همین نزدیکی زندگی می‌کنم.', 'ik wohn heer in duh bewrt', 'ایک وون هیر این دِ بورت'),
      s('Hoe kan ik mij inschrijven?', 'How can I register?', 'چطور ثبت‌نام کنم؟', 'hoo kun ik may IN-skhray-vun', 'هو کان ایک مِی اینسخرِیفِن'),
    ],
    hear: [
      s('Wat is uw postcode?', 'What is your postcode?', 'کد پستی‌تان چیست؟', 'wut is ew POST-koh-duh', 'وات ایس او پُست‌کوده'),
      s('Nee, wij zitten vol.', 'No, we are full.', 'نه، جا نداریم.', 'nay, way ZIT-tun vol', 'نِی، وِی زیتِن فُل'),
      s('U kunt zich inschrijven via onze website.', 'You can register on our website.', 'می‌توانید در سایت ما ثبت‌نام کنید.', 'ew kunt zikh IN-skhray-vun VEE-ah ON-zuh WEB-site', 'او کُنت زیخ اینسخرِیفِن فیا اُنزه وِب‌سایت'),
      s('Neem uw identiteitsbewijs mee.', 'Bring your ID.', 'کارت شناسایی‌تان را بیاورید.', 'naym ew ee-den-tee-TITES-buh-wise may', 'نِیم او ایدِنتیتِیتس‌بِوِیس مِی'),
    ],
    also: 'huisarts new patient sign up register doctor inschrijven دکتر ثبت نام مطب بیمار جدید',
  },
  {
    id: 'change-appointment',
    group: 'health',
    how: ['dentist'],
    title: { en: 'Move or cancel an appointment', fa: 'عوض کردن یا لغو وقت' },
    summary: { en: 'Doctor, dentist or hospital', fa: 'پزشک، دندان‌پزشک یا بیمارستان' },
    note: {
      en: 'Do it as early as you can. If you cancel too late or do not come, you may have to pay, and your insurance does not cover that. How early differs: often 24 hours before, at some dentists 48.',
      fa: 'هر چه زودتر خبر بدهید. اگر دیر لغو کنید یا نیایید، شاید مجبور شوید پول بدهید و بیمه آن را نمی‌دهد. مهلت فرق می‌کند: اغلب ۲۴ ساعت قبل، و در بعضی دندان‌پزشکی‌ها ۴۸ ساعت.',
    },
    link: { url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zorgverzekering/moet-ik-een-boete-betalen-als-ik-niet-op-een-ziekenhuisafspraak-kom', title: { en: 'Missing a hospital appointment (Dutch)', fa: 'نرفتن سر وقت بیمارستان (به هلندی)' } },
    see: null,
    fields: ['name', 'birth', 'appointment', 'change'],
    subject: t('Mijn afspraak op {appointment}', 'My appointment on {appointment}', 'وقت من در {appointment}'),
    email: [
      DEAR,
      t('Ik heb een afspraak op {appointment}. Ik kan dan helaas niet komen.', 'I have an appointment on {appointment}. Unfortunately I cannot come then.', 'در {appointment} وقت دارم. متأسفانه نمی‌توانم بیایم.'),
      t('{change}', '{change}', '{change}'),
      t('Mijn geboortedatum is {birth}.', 'My date of birth is {birth}.', 'تاریخ تولد من {birth} است.'),
      t('Wilt u mij laten weten dat u dit heeft ontvangen?', 'Could you let me know that you received this?', 'لطفاً خبر بدهید که این ایمیل به دستتان رسیده است.'),
      BYE,
    ],
    call: [
      s('Ik heb een afspraak, maar ik kan niet komen.', 'I have an appointment, but I cannot come.', 'وقت دارم، ولی نمی‌توانم بیایم.', 'ik hep un AHF-sprahk, mahr ik kun neet KOH-mun', 'ایک هِپ اِن آفسپراک، مار ایک کان نیت کومِن'),
      s('{change}', '{change}', '{change}', '{change}', '{change}'),
      s('Heeft u volgende week plek?', 'Do you have a place next week?', 'هفتهٔ آینده جا دارید؟', 'hayft ew VOL-khun-duh wayk plek', 'هِیفت او فُلخِنده وِیک پلِک'),
    ],
    hear: [
      BIRTH_ASKED,
      s('Wanneer is uw afspraak?', 'When is your appointment?', 'وقتتان کِی است؟', 'wun-NAYR is ew AHF-sprahk', 'وانِیر ایس او آفسپراک'),
      s('Welke dag komt u goed uit?', 'Which day suits you?', 'چه روزی برایتان خوب است؟', 'WEL-kuh dahkh komt ew khoot owt', 'وِلکه داخ کُمت او خوت اَوت'),
      s('Over twee weken is er weer plek.', 'There is a place again in two weeks.', 'دو هفتهٔ دیگر جا هست.', 'OH-vur tway WAY-kun is air wayr plek', 'اووِر توِی وِیکِن ایس اِر وِیر پلِک'),
    ],
    also: 'reschedule cancel dentist hospital gp verzetten afzeggen tandarts ziekenhuis نوبت کنسل تغییر دندانپزشک بیمارستان',
  },
  {
    id: 'viewing',
    group: 'home',
    how: ['find-home'],
    title: { en: 'Ask to see a home for rent', fa: 'وقت بازدید از خانهٔ اجاره‌ای' },
    summary: { en: 'A first message that says enough', fa: 'پیام اولی که کامل و کوتاه است' },
    note: {
      en: 'Never pay before you have seen the home. Do not send your BSN or a copy of your passport: a rental agent may ask to see your ID, but may normally not ask for a copy.',
      fa: 'قبل از دیدن خانه هیچ پولی ندهید. BSN یا کپی پاسپورت نفرستید: بنگاه می‌تواند بخواهد کارت شناسایی را ببیند، ولی معمولاً اجازه ندارد کپی آن را بخواهد.',
    },
    link: { url: 'https://autoriteitpersoonsgegevens.nl/themas/identificatie/paspoort-en-identiteitskaart/identiteitsbewijs-bij-koop-huur-of-verkoop', title: { en: 'Your ID when you rent (Dutch)', fa: 'کارت شناسایی هنگام اجاره (به هلندی)' } },
    see: { href: '/scams#rental-fraud', title: { en: 'How rental fraud goes', fa: 'کلاهبرداری اجاره چطور است' } },
    fields: ['name', 'home', 'people', 'start', 'income', 'phone'],
    subject: t('Bezichtiging: {home}', 'Viewing: {home}', 'بازدید: {home}'),
    email: [
      DEAR,
      t('Ik heb interesse in deze huurwoning: {home}. Is de woning nog beschikbaar?', 'I am interested in this home for rent: {home}. Is it still available?', 'به این خانهٔ اجاره‌ای علاقه دارم: {home}. هنوز خالی است؟'),
      t('Ik zoek een woning voor {people} vanaf {start}. {income}', 'I am looking for a home for {people} from {start}. {income}', 'از {start} برای {people} خانه می‌خواهم. {income}'),
      t('Ik kom graag kijken. Wanneer kan dat?', 'I would like to come and see it. When is that possible?', 'دوست دارم بیایم و خانه را ببینم. کِی می‌شود؟'),
      t('Kan ik mij op dit adres inschrijven bij de gemeente?', 'Can I register at this address with the municipality?', 'می‌توانم با این آدرس در شهرداری ثبت‌نام کنم؟'),
      t('U kunt mij bellen op {phone}.', 'You can call me on {phone}.', 'می‌توانید با شمارهٔ {phone} به من زنگ بزنید.'),
      BYE,
    ],
    call: [
      s('Ik bel over een huurwoning.', 'I am calling about a home for rent.', 'برای یک خانهٔ اجاره‌ای زنگ می‌زنم.', 'ik bel OH-vur un HEWR-woh-ning', 'ایک بِل اووِر اِن هور‌وونینگ'),
      s('Is de woning nog beschikbaar?', 'Is the home still available?', 'خانه هنوز خالی است؟', 'is duh WOH-ning nokh buh-SKHIK-bahr', 'ایس دِ وونینگ نُخ بِسخیک‌بار'),
      s('Wanneer kan ik komen kijken?', 'When can I come and look?', 'کِی می‌توانم بیایم ببینم؟', 'wun-NAYR kun ik KOH-mun KAY-kun', 'وانِیر کان ایک کومِن کِیکِن'),
      s('Hoeveel is de huur met servicekosten?', 'How much is the rent with service costs?', 'اجاره با هزینهٔ خدمات چقدر است؟', 'hoo-VAYL is duh hewr met SUR-vis-kos-tun', 'هوفِیل ایس دِ هور مِت سِرویس‌کُستِن'),
    ],
    hear: [
      s('Nee, de woning is al verhuurd.', 'No, the home is already rented out.', 'نه، خانه اجاره رفته است.', 'nay, duh WOH-ning is ul vur-HEWRT', 'نِی، دِ وونینگ ایس آل فِرهورت'),
      s('Met hoeveel personen bent u?', 'How many people are you?', 'چند نفر هستید؟', 'met hoo-VAYL pur-SOH-nun bent ew', 'مِت هوفِیل پِرسونِن بِنت او'),
      s('Wat is uw inkomen?', 'What is your income?', 'درآمدتان چقدر است؟', 'wut is ew IN-koh-mun', 'وات ایس او اینکومِن'),
      s('U kunt vrijdag om vier uur komen.', 'You can come on Friday at four.', 'جمعه ساعت چهار می‌توانید بیایید.', 'ew kunt VRAY-dahkh om veer ewr KOH-mun', 'او کُنت فرِیداخ اُم فیر اور کومِن'),
    ],
    also: 'rent house apartment room landlord agent bezichtiging huren makelaar اجاره خانه اتاق آپارتمان بنگاه بازدید',
  },
  {
    id: 'repair',
    group: 'home',
    how: ['home-defects'],
    title: { en: 'Tell your landlord something is broken', fa: 'خبر دادن خرابی به صاحب‌خانه' },
    summary: { en: 'Leak, heating, mould, lock', fa: 'نشتی، گرمایش، کپک، قفل' },
    note: {
      en: 'Send photos and keep a copy. Something urgent, such as a leak? Call as well. If it is not urgent, give the landlord at least 6 weeks. Keep paying the full rent.',
      fa: 'عکس بفرستید و یک نسخه نگه دارید. فوری است، مثلاً نشتی آب؟ تلفن هم بزنید. اگر فوری نیست، دست‌کم ۶ هفته به صاحب‌خانه وقت بدهید. اجاره را کامل بپردازید.',
    },
    link: { url: 'https://www.juridischloket.nl/en/housing-and-neighbours/rented-home/what-can-i-do-if-my-rented-home-has-defects/', title: { en: 'When a rented home has defects', fa: 'وقتی خانهٔ اجاره‌ای ایراد دارد (به انگلیسی)' } },
    see: { href: '/how#home-defects', title: { en: 'The landlord does nothing?', fa: 'صاحب‌خانه کاری نمی‌کند؟' } },
    fields: ['name', 'address', 'problem', 'noticed', 'phone'],
    subject: t('Reparatie nodig: {problem}', 'Repair needed: {problem}', 'نیاز به تعمیر: {problem}'),
    email: [
      DEAR,
      t('Ik huur de woning op dit adres: {address}.', 'I rent the home at this address: {address}.', 'خانهٔ این آدرس را اجاره کرده‌ام: {address}.'),
      t('Er is een probleem in de woning: {problem}. Ik merkte dit voor het eerst op {noticed}.', 'There is a problem in the home: {problem}. I first noticed it on {noticed}.', 'خانه مشکلی دارد: {problem}. اولین بار در {noticed} متوجه شدم.'),
      t('Wilt u dit zo snel mogelijk laten repareren? Laat mij weten wanneer er iemand komt.', 'Could you have this repaired as soon as possible? Please let me know when someone is coming.', 'لطفاً هر چه زودتر بدهید تعمیرش کنند و بگویید کِی کسی می‌آید.'),
      t('Ik stuur foto’s mee. U kunt mij bellen op {phone}.', 'I have attached photos. You can call me on {phone}.', 'عکس‌ها را پیوست کرده‌ام. می‌توانید با شمارهٔ {phone} به من زنگ بزنید.'),
      BYE,
    ],
    call: [
      s('Ik huur een woning bij u.', 'I rent a home from you.', 'مستأجر شما هستم.', 'ik hewr un WOH-ning bay ew', 'ایک هور اِن وونینگ بِی او'),
      s('Er is een probleem: {problem}.', 'There is a problem: {problem}.', 'یک مشکل هست: {problem}.', 'air is un proh-BLAYM: {problem}', 'اِر ایس اِن پروبلِیم: {problem}'),
      s('Het is dringend.', 'It is urgent.', 'فوری است.', 'ut is DRING-unt', 'اِت ایس درینگِنت'),
      s('Wanneer kan er iemand komen?', 'When can someone come?', 'کِی کسی می‌تواند بیاید؟', 'wun-NAYR kun air EE-munt KOH-mun', 'وانِیر کان اِر ایمانت کومِن'),
    ],
    hear: [
      s('Wat is uw adres?', 'What is your address?', 'آدرستان چیست؟', 'wut is ew ah-DRES', 'وات ایس او آدرِس'),
      s('Kunt u foto’s sturen?', 'Can you send photos?', 'می‌توانید عکس بفرستید؟', 'kunt ew FOH-tohs STEW-run', 'کُنت او فوتوس ستورِن'),
      s('Er komt morgen een monteur.', 'A repair person comes tomorrow.', 'فردا تعمیرکار می‌آید.', 'air komt MOR-khun un mon-TUR', 'اِر کُمت مُرخِن اِن مُنتُر'),
      s('Bent u dan thuis?', 'Will you be home then?', 'آن موقع خانه هستید؟', 'bent ew dun tows', 'بِنت او دان تاوس'),
    ],
    also: 'landlord repair broken leak heating mould mold lock lekkage schimmel verhuurder صاحبخانه تعمیر خراب نشتی کپک شوفاژ',
  },
  {
    id: 'end-rent',
    group: 'home',
    how: ['move-house', 'leave-nl'],
    title: { en: 'End your rental contract', fa: 'فسخ قرارداد اجاره' },
    summary: { en: 'With the date and a request to confirm', fa: 'با تاریخ و درخواست تأیید' },
    note: {
      en: 'The sure way is a registered letter (aangetekende brief). An email counts only when the landlord confirms that they got it. You usually give 1 month’s notice and need no reason. Check your contract for the date.',
      fa: 'راه مطمئن، نامهٔ سفارشی (aangetekende brief) است. ایمیل فقط وقتی قبول است که صاحب‌خانه دریافتش را تأیید کند. معمولاً باید ۱ ماه قبل خبر بدهید و دلیل لازم نیست. تاریخ را در قرارداد ببینید.',
    },
    link: { url: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/woning-huren/huur-opzeggen-woning', title: { en: 'Ending your rent (Dutch)', fa: 'فسخ اجاره (به هلندی)' } },
    see: { href: '/how#move-house', title: { en: 'What to arrange when you move', fa: 'کارهای اسباب‌کشی' } },
    fields: ['name', 'address', 'lastDay', 'phone'],
    subject: t('Opzegging huur: {address}', 'Ending the rent: {address}', 'فسخ اجاره: {address}'),
    email: [
      DEAR,
      t('Hierbij zeg ik de huur op van de woning op dit adres: {address}.', 'I hereby end the rent of the home at this address: {address}.', 'به این وسیله اجارهٔ خانهٔ این آدرس را فسخ می‌کنم: {address}.'),
      t('De laatste dag van de huur is {lastDay}.', 'The last day of the rent is {lastDay}.', 'آخرین روز اجاره {lastDay} است.'),
      t('Wilt u mij schriftelijk bevestigen dat u deze opzegging heeft ontvangen?', 'Could you confirm in writing that you have received this notice?', 'لطفاً کتبی تأیید کنید که این درخواست فسخ به دستتان رسیده است.'),
      t('Ik maak graag een afspraak voor de oplevering. U kunt mij bellen op {phone}.', 'I would like to make an appointment to hand over the home. You can call me on {phone}.', 'می‌خواهم برای تحویل خانه قرار بگذاریم. می‌توانید با شمارهٔ {phone} زنگ بزنید.'),
      BYE,
    ],
    call: [
      s('Ik wil de huur opzeggen.', 'I want to end the rent.', 'می‌خواهم اجاره را فسخ کنم.', 'ik wil duh hewr OP-zekh-khun', 'ایک ویل دِ هور اُپ‌زِخِن'),
      s('Heeft u mijn brief ontvangen?', 'Did you receive my letter?', 'نامه‌ام به دستتان رسیده؟', 'hayft ew mayn breef ont-VAHNG-un', 'هِیفت او مِین بریف اُنت‌فانگِن'),
      CONFIRM,
      s('Wanneer is de oplevering?', 'When is the handover?', 'تحویل خانه کِی است؟', 'wun-NAYR is duh OP-lay-vur-ing', 'وانِیر ایس دِ اُپ‌لِیفِرینگ'),
    ],
    hear: [
      s('De opzegtermijn is één maand.', 'The notice period is one month.', 'مهلت فسخ یک ماه است.', 'duh OP-zekh-tur-mayn is ayn mahnt', 'دِ اُپ‌زِخ‌تِرمِین ایس اِین مانت'),
      s('Dat moet schriftelijk.', 'That has to be in writing.', 'باید کتبی باشد.', 'dut moot SKHRIF-tuh-luhk', 'دات موت سخریفتِلِک'),
      s('Wanneer gaat u verhuizen?', 'When are you moving?', 'کِی اسباب‌کشی می‌کنید؟', 'wun-NAYR khaht ew vur-HOW-zun', 'وانِیر خات او فِرهاوزِن'),
    ],
    also: 'terminate lease cancel rent notice moving out huur opzeggen landlord اجاره لغو تخلیه اسباب کشی صاحبخانه',
  },
  {
    id: 'deposit',
    group: 'home',
    how: ['deposit-back'],
    title: { en: 'Ask for your deposit back', fa: 'پس گرفتن ودیعهٔ خانه' },
    summary: { en: 'When the landlord has not paid it back', fa: 'وقتی صاحب‌خانه پولتان را پس نداده' },
    note: {
      en: 'You can send this from 2 weeks after the contract ended, if you left no damage and paid all rent. No answer? Send it by registered post and keep the proof.',
      fa: 'از ۲ هفته بعد از پایان قرارداد می‌توانید این را بفرستید، اگر خسارتی نزده‌اید و اجارهٔ عقب‌افتاده ندارید. جواب نداد؟ با پست سفارشی بفرستید و رسید را نگه دارید.',
    },
    link: { url: 'https://www.juridischloket.nl/voorbeeldbrieven/voorbeeldbrief-terugvragen-borg-huur/', title: { en: 'Official sample letter (Dutch)', fa: 'نمونهٔ نامهٔ رسمی (به هلندی)' } },
    see: { href: '/help#legal-desk', title: { en: 'Free legal help', fa: 'کمک حقوقی رایگان' } },
    fields: ['name', 'address', 'lastDay', 'deposit'],
    subject: t('Borg terug: {address}', 'Deposit back: {address}', 'پس گرفتن ودیعه: {address}'),
    email: [
      DEAR,
      t('Ik huurde de woning op dit adres: {address}. Het huurcontract is gestopt op {lastDay}.', 'I rented the home at this address: {address}. The contract ended on {lastDay}.', 'خانهٔ این آدرس را اجاره کرده بودم: {address}. قرارداد در {lastDay} تمام شد.'),
      t('Ik heb de woning zonder schade opgeleverd en alle huur betaald. De borg van {deposit} euro heb ik nog niet terug.', 'I left the home without damage and paid all the rent. I have not yet received the deposit of {deposit} euros back.', 'خانه را بدون خسارت تحویل داده‌ام و همهٔ اجاره را پرداخته‌ام. ودیعهٔ {deposit} یورویی هنوز پس داده نشده است.'),
      t('Wilt u de borg binnen 14 dagen terugbetalen op de rekening waarmee ik de huur betaalde?', 'Could you pay it back within 14 days, to the account I paid the rent from?', 'لطفاً تا ۱۴ روز دیگر آن را به حسابی که اجاره را با آن می‌دادم برگردانید.'),
      t('Houdt u kosten in? Stuur mij dan een overzicht van die kosten.', 'Are you keeping part of it for costs? Then please send me a list of those costs.', 'اگر هزینه‌ای از آن کم می‌کنید، لطفاً فهرست هزینه‌ها را بفرستید.'),
      BYE,
    ],
    call: [
      s('Ik bel over mijn borg.', 'I am calling about my deposit.', 'برای ودیعه‌ام زنگ می‌زنم.', 'ik bel OH-vur mayn borkh', 'ایک بِل اووِر مِین بُرخ'),
      s('Ik heb de borg nog niet terug.', 'I have not got the deposit back yet.', 'ودیعه را هنوز پس نگرفته‌ام.', 'ik hep duh borkh nokh neet trukh', 'ایک هِپ دِ بُرخ نُخ نیت تِرُخ'),
      s('Wanneer krijg ik het geld?', 'When do I get the money?', 'کِی پول را می‌گیرم؟', 'wun-NAYR kraykh ik ut khelt', 'وانِیر کرِیخ ایک اِت خِلت'),
    ],
    hear: [
      s('Er was schade aan de woning.', 'There was damage to the home.', 'خانه خسارت دیده بود.', 'air wus SKHAH-duh ahn duh WOH-ning', 'اِر واس سخاده آن دِ وونینگ'),
      s('Wat is uw rekeningnummer?', 'What is your account number?', 'شماره حسابتان چیست؟', 'wut is ew RAY-kuh-ning-num-mur', 'وات ایس او رِیکِنینگ‌نُمِر'),
      s('Wij hebben het al overgemaakt.', 'We have already transferred it.', 'پول را واریز کرده‌ایم.', 'way HEB-bun ut ul OH-vur-khuh-mahkt', 'وِی هِبِن اِت آل اووِرخِماکت'),
    ],
    also: 'borg waarborgsom security deposit refund landlord رهن پول پیش ودیعه صاحبخانه',
  },
  {
    id: 'payment-plan',
    group: 'money',
    how: ['cannot-pay'],
    title: { en: 'Pay a bill in parts', fa: 'قسط‌بندی یک قبض' },
    summary: { en: 'Ask for a payment plan (betalingsregeling)', fa: 'درخواست پرداخت قسطی (betalingsregeling)' },
    note: {
      en: 'Ask before the last day to pay. Offer only what you can really pay every month. They do not have to say yes. If they do, ask for it in writing.',
      fa: 'قبل از آخرین روز پرداخت بخواهید. فقط مبلغی را پیشنهاد بدهید که واقعاً هر ماه می‌توانید بپردازید. مجبور نیستند قبول کنند. اگر قبول کردند، کتبی بخواهید.',
    },
    link: { url: 'https://www.juridischloket.nl/voorbeeldbrieven/voorbeeldbrief-betalingsregeling/', title: { en: 'Official sample letter (Dutch)', fa: 'نمونهٔ نامهٔ رسمی (به هلندی)' } },
    see: { href: '/help#geldfit', title: { en: 'Who helps with money and debts', fa: 'چه کسی برای بدهی کمک می‌کند' } },
    fields: ['name', 'invoice', 'monthly', 'phone'],
    subject: t('Betalingsregeling voor rekening {invoice}', 'Payment plan for bill {invoice}', 'پرداخت قسطی قبض {invoice}'),
    email: [
      DEAR,
      t('Ik heb een rekening van u gekregen met dit nummer: {invoice}. Ik kan het bedrag niet in één keer betalen.', 'I received a bill from you with this number: {invoice}. I cannot pay the amount all at once.', 'قبضی با این شماره از شما گرفته‌ام: {invoice}. نمی‌توانم مبلغ را یک‌جا بپردازم.'),
      t('Ik wil graag in delen betalen: {monthly} euro per maand.', 'I would like to pay in parts: {monthly} euros a month.', 'می‌خواهم قسطی بپردازم: ماهی {monthly} یورو.'),
      t('Gaat u hiermee akkoord? Wilt u de afspraak dan schriftelijk bevestigen?', 'Do you agree? If so, could you confirm it in writing?', 'موافقید؟ اگر بله، لطفاً توافق را کتبی تأیید کنید.'),
      t('U kunt mij bellen op {phone}.', 'You can call me on {phone}.', 'می‌توانید با شمارهٔ {phone} به من زنگ بزنید.'),
      BYE,
    ],
    call: [
      s('Ik heb een rekening van u gekregen.', 'I received a bill from you.', 'از شما قبضی گرفته‌ام.', 'ik hep un RAY-kuh-ning vun ew khuh-KRAY-khun', 'ایک هِپ اِن رِیکِنینگ فان او خِکرِیخِن'),
      s('Ik kan het niet in één keer betalen.', 'I cannot pay it all at once.', 'نمی‌توانم یک‌جا بپردازم.', 'ik kun ut neet in ayn kayr buh-TAH-lun', 'ایک کان اِت نیت این اِین کِیر بِتالِن'),
      s('Kan ik in delen betalen?', 'Can I pay in parts?', 'می‌توانم قسطی بپردازم؟', 'kun ik in DAY-lun buh-TAH-lun', 'کان ایک این دِیلِن بِتالِن'),
      CONFIRM,
    ],
    hear: [
      s('Wat is het factuurnummer?', 'What is the number of the bill?', 'شمارهٔ قبض چیست؟', 'wut is ut fahk-TEWR-num-mur', 'وات ایس اِت فاکتور‌نُمِر'),
      s('Hoeveel kunt u per maand betalen?', 'How much can you pay each month?', 'ماهی چقدر می‌توانید بپردازید؟', 'hoo-VAYL kunt ew pur mahnt buh-TAH-lun', 'هوفِیل کُنت او پِر مانت بِتالِن'),
      s('Dat is goed.', 'That is fine.', 'باشد، قبول است.', 'dut is khoot', 'دات ایس خوت'),
      s('Dat kan helaas niet.', 'Unfortunately that is not possible.', 'متأسفانه نمی‌شود.', 'dut kun hay-LAHS neet', 'دات کان هِلاس نیت'),
    ],
    also: 'debt instalments installments invoice cannot pay betalingsregeling schuld rekening قسط بدهی قرض صورتحساب پول ندارم',
  },
  {
    id: 'cancel-contract',
    group: 'money',
    how: [],
    title: { en: 'Cancel a subscription', fa: 'لغو یک اشتراک یا قرارداد' },
    summary: { en: 'Gym, internet, phone, membership', fa: 'باشگاه، اینترنت، تلفن، عضویت' },
    note: {
      en: 'During the agreed period, often a year, you usually cannot stop early. After that you always can, with at most 1 month’s notice for almost every subscription. Keep their confirmation as proof.',
      fa: 'در مدت توافق‌شده، که اغلب یک سال است، معمولاً نمی‌توانید زودتر تمامش کنید. بعد از آن همیشه می‌شود، و برای تقریباً همهٔ اشتراک‌ها حداکثر با ۱ ماه مهلت. تأیید آن‌ها را به عنوان مدرک نگه دارید.',
    },
    link: { url: 'https://consument.acm.nl/aankoop-dienst-annuleren/abonnement-opzeggen', title: { en: 'Cancelling a subscription (Dutch)', fa: 'لغو اشتراک (به هلندی)' } },
    see: null,
    fields: ['name', 'contract', 'customer', 'address'],
    subject: t('Opzegging van {contract}', 'Cancelling {contract}', 'لغو {contract}'),
    email: [
      DEAR,
      t('Hierbij zeg ik {contract} op. Ik wil stoppen op de eerst mogelijke datum.', 'I hereby cancel {contract}. I want to stop on the first possible date.', 'به این وسیله {contract} را لغو می‌کنم. می‌خواهم در اولین تاریخ ممکن تمام شود.'),
      t('Mijn klantnummer is {customer}.', 'My customer number is {customer}.', 'شمارهٔ مشتری من {customer} است.'),
      t('Mijn adres is {address}.', 'My address is {address}.', 'آدرس من: {address}.'),
      t('Wilt u deze opzegging per e-mail bevestigen, met de datum waarop het stopt?', 'Could you confirm this by email, with the date on which it ends?', 'لطفاً این لغو را با ایمیل تأیید کنید و تاریخ پایان را بنویسید.'),
      BYE,
    ],
    call: [
      s('Ik wil mijn abonnement opzeggen.', 'I want to cancel my subscription.', 'می‌خواهم اشتراکم را لغو کنم.', 'ik wil mayn ah-bon-nuh-MENT OP-zekh-khun', 'ایک ویل مِین آبُنِمِنت اُپ‌زِخِن'),
      s('Op welke datum stopt het?', 'On which date does it stop?', 'در چه تاریخی تمام می‌شود؟', 'op WEL-kuh DAH-tum stopt ut', 'اُپ وِلکه داتُم ستُپت اِت'),
      s('Nee, ik wil geen nieuw aanbod.', 'No, I do not want a new offer.', 'نه، پیشنهاد تازه نمی‌خواهم.', 'nay, ik wil khayn neew AHN-bot', 'نِی، ایک ویل خِین نیو آن‌بُت'),
      CONFIRM,
    ],
    hear: [
      s('Wat is uw klantnummer?', 'What is your customer number?', 'شمارهٔ مشتری‌تان چیست؟', 'wut is ew KLAHNT-num-mur', 'وات ایس او کلانت‌نُمِر'),
      s('Waarom wilt u opzeggen?', 'Why do you want to cancel?', 'چرا می‌خواهید لغو کنید؟', 'wah-ROM wilt ew OP-zekh-khun', 'واروم ویلت او اُپ‌زِخِن'),
      s('Uw contract loopt nog tot juni.', 'Your contract still runs until June.', 'قراردادتان هنوز تا ژوئن ادامه دارد.', 'ew kon-TRAHKT lohpt nokh tot YEW-nee', 'او کُنتراکت لوپت نُخ تُت یونی'),
    ],
    also: 'unsubscribe terminate gym internet phone opzeggen abonnement sportschool contract باشگاه اینترنت موبایل قرارداد کنسل فسخ',
  },
  {
    id: 'letter-question',
    group: 'money',
    how: [],
    title: { en: 'Ask what a letter means', fa: 'پرسیدن معنی یک نامه' },
    summary: { en: 'When you do not understand what they want', fa: 'وقتی نمی‌فهمید از شما چه می‌خواهند' },
    note: {
      en: 'Asking does not give you more time. Is there a date in the letter? Then let someone read it with you now, and do not wait for the answer. Use the phone number or address on the organisation’s own website.',
      fa: 'سؤال کردن مهلت شما را بیشتر نمی‌کند. در نامه تاریخی هست؟ همین حالا از کسی بخواهید آن را با شما بخواند و منتظر جواب نمانید. شماره یا آدرس را از سایت خود آن سازمان بردارید.',
    },
    link: null,
    see: { href: '/letters', title: { en: 'Find your letter here', fa: 'نامه‌تان را اینجا پیدا کنید' } },
    fields: ['name', 'letterDate', 'reference', 'phone'],
    subject: t('Vraag over uw brief van {letterDate}', 'Question about your letter of {letterDate}', 'سؤال دربارهٔ نامهٔ {letterDate}'),
    email: [
      DEAR,
      t('Ik heb een brief van u gekregen. De datum op de brief is {letterDate}.', 'I received a letter from you. The date on the letter is {letterDate}.', 'نامه‌ای از شما گرفته‌ام. تاریخ روی نامه {letterDate} است.'),
      t('Het kenmerk is {reference}.', 'The reference is {reference}.', 'شمارهٔ پیگیری {reference} است.'),
      t('Ik spreek nog niet goed Nederlands en ik begrijp de brief niet goed.', 'I do not speak Dutch well yet and I do not fully understand the letter.', 'هنوز خوب هلندی بلد نیستم و نامه را خوب نمی‌فهمم.'),
      t('Kunt u in eenvoudige woorden uitleggen wat ik moet doen, en vóór welke datum?', 'Could you explain in simple words what I have to do, and by what date?', 'می‌شود به زبان ساده توضیح بدهید چه کار باید بکنم و تا چه تاریخی؟'),
      t('Heeft u deze informatie ook in het Engels? U kunt mij bellen op {phone}.', 'Do you have this information in English too? You can call me on {phone}.', 'این اطلاعات را به انگلیسی هم دارید؟ می‌توانید با شمارهٔ {phone} به من زنگ بزنید.'),
      BYE,
    ],
    call: [
      s('Ik heb een brief van u gekregen.', 'I received a letter from you.', 'از شما نامه‌ای گرفته‌ام.', 'ik hep un breef vun ew khuh-KRAY-khun', 'ایک هِپ اِن بریف فان او خِکرِیخِن'),
      s('Ik begrijp de brief niet.', 'I do not understand the letter.', 'نامه را نمی‌فهمم.', 'ik buh-KHRAYP duh breef neet', 'ایک بِخرِیپ دِ بریف نیت'),
      s('Wat moet ik doen?', 'What do I have to do?', 'چه کار باید بکنم؟', 'wut moot ik doon', 'وات موت ایک دون'),
      s('Vóór welke datum?', 'By what date?', 'تا چه تاریخی؟', 'vohr WEL-kuh DAH-tum', 'فور وِلکه داتُم'),
    ],
    hear: [
      s('Wat is het kenmerk?', 'What is the reference?', 'شمارهٔ پیگیری چیست؟', 'wut is ut KEN-merk', 'وات ایس اِت کِن‌مِرک'),
      s('Welke datum staat er op de brief?', 'What date is on the letter?', 'روی نامه چه تاریخی هست؟', 'WEL-kuh DAH-tum staht air op duh breef', 'وِلکه داتُم ستات اِر اُپ دِ بریف'),
      s('U moet een formulier invullen.', 'You have to fill in a form.', 'باید یک فرم پر کنید.', 'ew moot un for-mew-LEER IN-vul-lun', 'او موت اِن فُرمولیر این‌فُلِن'),
      s('U hoeft niets te doen.', 'You do not have to do anything.', 'لازم نیست کاری بکنید.', 'ew hooft neets tuh doon', 'او هوفت نیتس تِ دون'),
    ],
    also: 'letter understand explain brief kenmerk government نامه نمی فهمم توضیح اداره سازمان',
  },
  {
    id: 'child-sick',
    group: 'family',
    how: [],
    callFirst: true,
    title: { en: 'Your child is ill today', fa: 'بچه امروز مریض است' },
    summary: { en: 'Tell the school', fa: 'خبر دادن به مدرسه' },
    note: {
      en: 'Tell the school the same day, before lessons start if you can. Many schools want this in their own app or on a fixed number. Ask once how your school does it.',
      fa: 'همان روز به مدرسه خبر بدهید، اگر می‌شود قبل از شروع کلاس. خیلی از مدرسه‌ها اپ یا شمارهٔ خاصی برای این کار دارند. یک بار بپرسید مدرسهٔ شما چطور می‌خواهد.',
    },
    link: { url: 'https://www.rijksoverheid.nl/themas/onderwijs/leerplicht/geoorloofd-schoolverzuim-en-spijbelen', title: { en: 'When a child may miss school (Dutch)', fa: 'کِی بچه می‌تواند به مدرسه نرود (به هلندی)' } },
    see: null,
    fields: ['name', 'child', 'class', 'parent'],
    subject: t('{child} is ziek', '{child} is ill', '{child} مریض است'),
    email: [
      DEAR,
      t('Mijn kind {child} uit {class} is ziek en komt vandaag niet naar school.', 'My child {child} from {class} is ill and will not come to school today.', 'بچه‌ام {child} از کلاس {class} مریض است و امروز به مدرسه نمی‌آید.'),
      t('Ik laat het weten als {child} weer beter is.', 'I will let you know when {child} is better.', 'وقتی حال {child} خوب شد خبر می‌دهم.'),
      BYE,
    ],
    call: [
      s('Ik ben {parent} van {child}.', 'I am {parent} of {child}.', 'من {parent} {child} هستم.', 'ik ben {parent} vun {child}', 'ایک بِن {parent} فان {child}'),
      s('Mijn kind is ziek en komt vandaag niet.', 'My child is ill and is not coming today.', 'بچه‌ام مریض است و امروز نمی‌آید.', 'mayn kint is zeek en komt vun-DAHKH neet', 'مِین کینت ایس زیک اِن کُمت فانداخ نیت'),
      s('Ik bel als mijn kind weer beter is.', 'I will call when my child is better.', 'وقتی حال بچه‌ام خوب شد زنگ می‌زنم.', 'ik bel als mayn kint wayr BAY-tur is', 'ایک بِل آلس مِین کینت وِیر بِیتِر ایس'),
    ],
    hear: [
      s('In welke groep zit uw kind?', 'Which class is your child in?', 'بچه‌تان کدام کلاس است؟', 'in WEL-kuh khroop zit ew kint', 'این وِلکه خروپ زیت او کینت'),
      s('Wat heeft uw kind?', 'What is wrong with your child?', 'بچه‌تان چه مشکلی دارد؟', 'wut hayft ew kint', 'وات هِیفت او کینت'),
      s('Dank u wel, ik geef het door.', 'Thank you, I will pass it on.', 'ممنون، اطلاع می‌دهم.', 'dahnk ew wel, ik khayf ut dohr', 'دانک او وِل، ایک خِیف اِت دور'),
      GET_WELL,
    ],
    also: 'school sick kid absent ziekmelden ziek مدرسه مریض بیمار غیبت فرزند',
  },
  {
    id: 'school-leave',
    group: 'family',
    how: ['school'],
    title: { en: 'Ask for time off school', fa: 'مرخصی گرفتن از مدرسه' },
    summary: { en: 'Wedding, funeral, religious holiday or your work', fa: 'عروسی، خاک‌سپاری، عید مذهبی یا کار شما' },
    note: {
      en: 'From age 5 a child must go to school, and going without permission can mean a fine. So wait for a yes. A holiday outside the school holidays is possible only if your work leaves no other time: ask at least 8 weeks before, for at most 10 school days, once a year.',
      fa: 'بچه از ۵ سالگی باید به مدرسه برود و رفتن بدون اجازه ممکن است جریمه داشته باشد. پس منتظر جواب مثبت بمانید. سفر بیرون از تعطیلات مدرسه فقط وقتی می‌شود که کارتان هیچ وقت دیگری نگذارد: دست‌کم ۸ هفته قبل بخواهید، حداکثر برای ۱۰ روز مدرسه و سالی یک بار.',
    },
    link: { url: 'https://www.government.nl/documents/question-and-answer/can-my-child-go-on-holiday-beyond-the-school-holidays', title: { en: 'Leave outside the school holidays', fa: 'مرخصی بیرون از تعطیلات مدرسه (به انگلیسی)' } },
    see: null,
    fields: ['name', 'child', 'class', 'from', 'until', 'leaveReason'],
    subject: t('Verlof aanvragen voor {child}', 'Request for leave for {child}', 'درخواست مرخصی برای {child}'),
    email: [
      t('Geachte directeur,', 'Dear head teacher,', 'مدیر محترم،'),
      t('Ik wil graag verlof aanvragen voor mijn kind {child} uit {class}.', 'I would like to request leave for my child {child} from {class}.', 'می‌خواهم برای بچه‌ام {child} از کلاس {class} مرخصی بگیرم.'),
      t('Het gaat om de periode van {from} tot en met {until}.', 'It is for the period from {from} up to and including {until}.', 'از {from} تا پایان {until}.'),
      t('De reden is {leaveReason}.', 'The reason is {leaveReason}.', 'دلیل: {leaveReason}.'),
      t('Heeft u een formulier of een bewijs nodig? Dan stuur ik dat. Ik hoor graag of u toestemming geeft.', 'Do you need a form or proof? Then I will send it. Please let me know if you give permission.', 'فرم یا مدرکی لازم دارید؟ می‌فرستم. لطفاً خبر بدهید که اجازه می‌دهید یا نه.'),
      BYE,
    ],
    call: [
      s('Ik wil verlof aanvragen voor mijn kind.', 'I want to request leave for my child.', 'می‌خواهم برای بچه‌ام مرخصی بگیرم.', 'ik wil vur-LOF AHN-vrah-khun vohr mayn kint', 'ایک ویل فِرلُف آن‌فراخِن فور مِین کینت'),
      s('Hoe kan ik dat doen?', 'How can I do that?', 'چطور این کار را بکنم؟', 'hoo kun ik dut doon', 'هو کان ایک دات دون'),
      s('Wanneer hoor ik of het mag?', 'When will I hear if it is allowed?', 'کِی جواب می‌گیرم؟', 'wun-NAYR hohr ik of ut mahkh', 'وانِیر هور ایک اُف اِت ماخ'),
    ],
    hear: [
      s('U moet een formulier invullen.', 'You have to fill in a form.', 'باید یک فرم پر کنید.', 'ew moot un for-mew-LEER IN-vul-lun', 'او موت اِن فُرمولیر این‌فُلِن'),
      s('De directeur beslist.', 'The head teacher decides.', 'مدیر تصمیم می‌گیرد.', 'duh dee-rek-TUR buh-SLIST', 'دِ دیرِکتُر بِسلیست'),
      s('Dat mag helaas niet.', 'Unfortunately that is not allowed.', 'متأسفانه اجازه نیست.', 'dut mahkh hay-LAHS neet', 'دات ماخ هِلاس نیت'),
    ],
    also: 'school leave holiday absence verlof leerplicht vakantie مدرسه مرخصی تعطیلات سفر غیبت فرزند',
  },
  {
    id: 'work-sick',
    group: 'work',
    how: [],
    callFirst: true,
    title: { en: 'Call in sick at work', fa: 'خبر دادن مریضی به کارفرما' },
    summary: { en: 'What to say, and what you may keep to yourself', fa: 'چه بگویید و چه چیزی را لازم نیست بگویید' },
    note: {
      en: 'Your employer may not ask what illness you have. They may ask how long you think it will take, where they can reach you and which work has to go on. Your contract or staff rules say how and when to call in.',
      fa: 'کارفرما اجازه ندارد بپرسد چه بیماری‌ای دارید. می‌تواند بپرسد فکر می‌کنید چقدر طول می‌کشد، چطور با شما تماس بگیرد و کدام کارها باید انجام شود. قرارداد یا قوانین محل کار می‌گوید چطور و تا چه ساعتی خبر بدهید.',
    },
    link: { url: 'https://www.autoriteitpersoonsgegevens.nl/en/themes/employment-and-benefits/sick-employees', title: { en: 'What your employer may ask', fa: 'کارفرما چه می‌تواند بپرسد (به انگلیسی)' } },
    see: null,
    fields: ['name', 'manager', 'back', 'phone'],
    subject: t('Ziekmelding {name}', 'Sick leave {name}', 'خبر مریضی {name}'),
    email: [
      t('Beste {manager},', 'Dear {manager},', '{manager} عزیز،'),
      t('Ik ben ziek en kan vandaag niet werken.', 'I am ill and cannot work today.', 'مریضم و امروز نمی‌توانم کار کنم.'),
      t('{back}', '{back}', '{back}'),
      t('Ik ben bereikbaar op {phone}. Ik laat het weten als er iets verandert.', 'You can reach me on {phone}. I will let you know if anything changes.', 'با شمارهٔ {phone} در دسترسم. اگر چیزی عوض شد خبر می‌دهم.'),
      BYE,
    ],
    call: [
      s('Ik ben ziek en kan vandaag niet werken.', 'I am ill and cannot work today.', 'مریضم و امروز نمی‌توانم کار کنم.', 'ik ben zeek en kun vun-DAHKH neet WER-kun', 'ایک بِن زیک اِن کان فانداخ نیت وِرکِن'),
      s('{back}', '{back}', '{back}', '{back}', '{back}'),
      s('Dat bespreek ik liever met de bedrijfsarts.', 'I would rather discuss that with the company doctor.', 'ترجیح می‌دهم این را به پزشک شرکت بگویم.', 'dut buh-SPRAYK ik LEE-vur met duh buh-DRAYFS-arts', 'دات بِسپرِیک ایک لیفِر مِت دِ بِدرِیفس‌آرتس'),
    ],
    hear: [
      s('Wat heb je?', 'What is wrong with you?', 'چه مشکلی داری؟', 'wut hep yuh', 'وات هِپ یه'),
      s('Wanneer denk je weer te komen?', 'When do you think you will be back?', 'فکر می‌کنی کِی برگردی؟', 'wun-NAYR denk yuh wayr tuh KOH-mun', 'وانِیر دِنک یه وِیر تِ کومِن'),
      s('Moeten wij werk van je overnemen?', 'Do we need to take over any of your work?', 'کاری داری که ما باید انجام بدهیم؟', 'MOO-tun way werk vun yuh OH-vur-nay-mun', 'موتِن وِی وِرک فان یه اووِرنِیمِن'),
      GET_WELL,
    ],
    also: 'sick leave employer boss ill ziekmelden ziek werkgever مریض بیمار کار رئیس مرخصی استعلاجی',
  },
  {
    id: 'municipality',
    group: 'work',
    how: ['register', 'register-birth'],
    title: { en: 'Make an appointment at the town hall', fa: 'وقت گرفتن از شهرداری' },
    summary: { en: 'Register, move, extract, birth', fa: 'ثبت‌نام، تغییر آدرس، گواهی، تولد نوزاد' },
    note: {
      en: 'Look on the website of your gemeente first: you can often book there. Almost every gemeente also answers at 14 and its area code, for example \u206614 020\u2069 for Amsterdam.',
      fa: 'اول سایت شهرداری (gemeente) خودتان را ببینید: اغلب همان‌جا می‌شود وقت گرفت. تقریباً همهٔ شهرداری‌ها با ۱۴ و کد شهر هم جواب می‌دهند، مثلاً \u206614 020\u2069 برای آمستردام.',
    },
    link: { url: 'https://vng.nl/projecten/14-netnummer', title: { en: 'About the 14 numbers (Dutch)', fa: 'دربارهٔ شماره‌های ۱۴ (به هلندی)' } },
    see: { href: '/how#register', title: { en: 'How to register', fa: 'ثبت‌نام در شهرداری چطور است' } },
    fields: ['name', 'errand', 'people', 'phone'],
    subject: t('Afspraak maken', 'Making an appointment', 'گرفتن وقت'),
    email: [
      DEAR,
      t('Ik wil graag een afspraak maken. Ik wil {errand}. Het gaat om {people}.', 'I would like to make an appointment. I want to {errand}. It is for {people}.', 'می‌خواهم وقت بگیرم. می‌خواهم {errand}. برای {people}.'),
      t('Welke documenten moet ik meenemen? Moeten buitenlandse documenten vertaald of gelegaliseerd zijn?', 'Which documents do I have to bring? Do foreign documents have to be translated or legalised?', 'چه مدارکی باید بیاورم؟ مدرک خارجی باید ترجمه یا تأیید شده باشد؟'),
      t('Ik spreek nog niet goed Nederlands. Kan het gesprek in het Engels?', 'I do not speak Dutch well yet. Can the conversation be in English?', 'هنوز خوب هلندی بلد نیستم. می‌شود به انگلیسی صحبت کنیم؟'),
      t('U kunt mij bellen op {phone}.', 'You can call me on {phone}.', 'می‌توانید با شمارهٔ {phone} به من زنگ بزنید.'),
      BYE,
    ],
    call: [
      s('Ik wil graag een afspraak maken.', 'I would like to make an appointment.', 'می‌خواهم وقت بگیرم.', 'ik wil khrahkh un AHF-sprahk MAH-kun', 'ایک ویل خراخ اِن آفسپراک ماکِن'),
      s('Ik wil {errand}.', 'I want to {errand}.', 'می‌خواهم {errand}.', 'ik wil {errand}', 'ایک ویل {errand}'),
      s('Welke documenten moet ik meenemen?', 'Which documents do I have to bring?', 'چه مدارکی باید بیاورم؟', 'WEL-kuh doh-kew-MEN-tun moot ik MAY-nay-mun', 'وِلکه دوکومِنتِن موت ایک مِی‌نِیمِن'),
    ],
    hear: [
      s('Dat kunt u online doen.', 'You can do that online.', 'این کار را اینترنتی می‌شود کرد.', 'dut kunt ew ON-line doon', 'دات کُنت او آنلاین دون'),
      s('Heeft u een BSN?', 'Do you have a BSN?', 'BSN دارید؟', 'hayft ew un bay-ess-EN', 'هِیفت او اِن بِ‌اِس‌اِن'),
      s('Neem uw paspoort en huurcontract mee.', 'Bring your passport and rental contract.', 'پاسپورت و قرارداد اجاره را بیاورید.', 'naym ew PAHS-pohrt en HEWR-kon-trahkt may', 'نِیم او پاسپورت اِن هور‌کُنتراکت مِی'),
      s('De eerste plek is over twee weken.', 'The first place is in two weeks.', 'اولین وقت دو هفتهٔ دیگر است.', 'duh AYR-stuh plek is OH-vur tway WAY-kun', 'دِ اِیرسته پلِک ایس اووِر توِی وِیکِن'),
    ],
    also: 'gemeente town hall city hall municipality register brp appointment شهرداری گمینته ثبت نام آدرس نوبت',
  },
]

/** The words around the texts on `/say`. */
export const DUTCH_LABELS = {
  intro: {
    en: 'Choose your situation. You get an email in Dutch to copy and short sentences for the phone, with what they mean.',
    fa: 'موقعیتتان را انتخاب کنید. یک ایمیل هلندی آماده برای کپی می‌گیرید و چند جملهٔ کوتاه برای تلفن، با معنی و تلفظ.',
  },
  all: { en: 'All situations', fa: 'همهٔ موقعیت‌ها' },
  details: { en: 'Fill in your details', fa: 'اطلاعاتتان را بنویسید' },
  privacy: {
    en: 'This stays in this browser and is gone when you close the tab. hometo.nl does not receive it.',
    fa: 'این‌ها فقط در همین مرورگر می‌ماند و با بستن صفحه پاک می‌شود. چیزی به hometo.nl فرستاده نمی‌شود.',
  },
  choose: { en: 'Choose…', fa: 'انتخاب کنید…' },
  optional: { en: 'if you have it', fa: 'اگر دارید' },
  example: { en: 'For example: {text}', fa: 'مثلاً: {text}' },
  onPaper: { en: 'In Dutch: {text}', fa: 'به هلندی: {text}' },
  latin: { en: 'Write this in Latin letters, so that the reader can read it.', fa: 'با حروف لاتین بنویسید تا گیرنده بتواند بخواند.' },
  clear: { en: 'Clear my details', fa: 'پاک کردن اطلاعات من' },
  email: { en: 'Email', fa: 'ایمیل' },
  subject: { en: 'Subject', fa: 'موضوع' },
  gaps: { en: 'Not filled in yet: {fields}. In the email it stands between [ ].', fa: 'هنوز خالی است: {fields}. در ایمیل بین [ ] آمده است.' },
  copyEmail: { en: 'Copy the email', fa: 'کپی ایمیل' },
  copySubject: { en: 'Copy the subject', fa: 'کپی موضوع' },
  copied: { en: 'Copied', fa: 'کپی شد' },
  copyFailed: { en: 'Copying did not work. Select the text and copy it.', fa: 'کپی نشد. متن را انتخاب و کپی کنید.' },
  openMail: { en: 'Open in my mail app', fa: 'باز کردن در برنامهٔ ایمیل' },
  call: { en: 'On the phone', fa: 'پشت تلفن' },
  youSay: { en: 'You say', fa: 'شما می‌گویید' },
  youHear: { en: 'You may hear', fa: 'شاید بشنوید' },
  always: { en: 'Helps in every call', fa: 'در هر تماسی به کار می‌آید' },
  listen: { en: 'Listen: {text}', fa: 'گوش کنید: {text}' },
  goodToKnow: { en: 'Good to know', fa: 'خوب است بدانید' },
  checked: {
    en: 'We compared the rules with the official pages on {date}. The emails are examples: read them before you send them.',
    fa: 'قوانین را در {date} با صفحه‌های رسمی مقایسه کردیم. ایمیل‌ها نمونه‌اند: قبل از فرستادن آن‌ها را بخوانید.',
  },
  linkFromHow: { en: 'In Dutch: {title}', fa: 'متن هلندی آماده: {title}' },
  letterRows: { en: 'A ready email and phone sentences in Dutch', fa: 'ایمیل آماده و جمله‌های تلفنی به هلندی' },
}

export const dutchPath = (id) => `/say/${id}`
export const findDutchText = (id) => DUTCH_TEXTS.find((item) => item.id === id) ?? null

/** The ready text that goes with an everyday question, as a link. */
export function dutchForQuestion(questionId, language = 'en') {
  const item = DUTCH_TEXTS.find(({ how }) => how.includes(questionId))
  if (!item) return null
  return { href: dutchPath(item.id), title: DUTCH_LABELS.linkFromHow[language === 'fa' ? 'fa' : 'en'].replace('{title}', item.title[language] ?? item.title.en) }
}
