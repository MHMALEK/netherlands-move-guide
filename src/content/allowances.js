/**
 * "Which allowances can I get?" at /allowances: short questions, and the answer worked out in the browser.
 * It names what someone can probably get and why. It never works out an amount: the official test calculation does that.
 *
 * Look up again each 1 January: ALLOWANCE_LIMITS (the same amounts are in articles/which-allowances.js, a test compares them).
 * Where the rules come from, read on ALLOWANCES_CHECKED:
 *   permit, partner, waiting   Handboek Toeslagen, chapter 9 (1.3, 1.3.2.1, 1.4.3, 1.4.5) and its list of permit codes
 *   limits and conditions      the "Kan ik … krijgen?" page of each allowance at Dienst Toeslagen
 *   kinderbijslag              svb.nl, "Wonen in Nederland": a permit is needed, and a temporary stay such as a study only counts with paid work
 *   Ukraine                    belastingdienst.nl, "Are you a refugee from Ukraine?", and rijksoverheid.nl (kinderbijslag: only with a job)
 *   not at risk                ind.nl, "Benefits from public funds"
 */
export const ALLOWANCES_CHECKED = '2027-01-01'
export const ALLOWANCES_PATH = '/allowances'

/** Euros for 2027: income a year, and savings on 1 January. For rent, savings count for each person. */
export const ALLOWANCE_LIMITS = {
  year: 2027,
  income: { alone: 43017, together: 54290 },
  savings: { alone: 119122, together: 158748 },
  rentSavings: { alone: 39480, together: 78960 },
}

const euros = (amount) => ({ en: `€${amount.toLocaleString('en')}`, fa: `${amount.toLocaleString('fa')} یورو` })
const fill = (text, amount) => ({ en: text.en.replace('{amount}', euros(amount).en), fa: text.fa.replace('{amount}', euros(amount).fa) })

export const ALLOWANCES_TITLE = { en: 'Which allowances can I get?', fa: 'کدام کمک‌هزینه به من می‌رسد؟' }

export const ALLOWANCES_TEXT = {
  intro: {
    en: 'A few short questions, about one minute. Not in the Netherlands yet? Answer for when you live here.',
    fa: 'چند سؤال کوتاه، حدود یک دقیقه. هنوز در هلند نیستید؟ برای وقتی جواب بدهید که اینجا زندگی می‌کنید.',
  },
  private: {
    en: 'Your answers stay in this browser tab. We do not get them.',
    fa: 'جواب‌های شما در همین برگهٔ مرورگر می‌ماند و به ما نمی‌رسد.',
  },
  question: { en: 'Question {number}', fa: 'سؤال {number}' },
  back: { en: 'Previous question', fa: 'سؤال قبلی' },
  resultTitle: { en: 'Your answer', fa: 'جواب شما' },
  nothing: { en: 'With these answers you can probably not get an allowance now.', fa: 'با این جواب‌ها احتمالاً الان کمک‌هزینه‌ای به شما نمی‌رسد.' },
  likely: { en: 'You can probably get this', fa: 'احتمالاً به شما می‌رسد' },
  maybe: { en: 'Possible, so check it', fa: 'ممکن است، بررسی کنید' },
  no: { en: 'Probably not now', fa: 'احتمالاً الان نه' },
  more: { en: 'More about this', fa: 'بیشتر بخوانید' },
  next: { en: 'What now?', fa: 'حالا چه کنم؟' },
  test: { en: 'Work out the amount (official, in Dutch)', fa: 'محاسبهٔ مبلغ در سایت رسمی (به هلندی)' },
  apply: { en: 'How and when to apply', fa: 'چطور و کی درخواست بدهم' },
  applyText: { en: 'They do not start by themselves', fa: 'خودشان شروع نمی‌شوند' },
  payBack: { en: 'How to avoid paying money back', fa: 'چطور مجبور به پس دادن پول نشوم' },
  payBackText: { en: 'Report a change within 4 weeks', fa: 'هر تغییر را تا ۴ هفته خبر بدهید' },
  help: { en: 'Free help with this', fa: 'کمک رایگان برای این کار' },
  helpText: { en: 'Someone who looks at your situation', fa: 'کسی که وضعیت شما را نگاه کند' },
  answers: { en: 'Your answers', fa: 'جواب‌هایی که دادید' },
  change: { en: 'Change', fa: 'تغییر' },
  again: { en: 'Start again', fa: 'از اول' },
  estimate: {
    en: 'This is an indication with the rules of 2027, not a decision. Dienst Toeslagen and, for kinderbijslag, the SVB decide.',
    fa: 'این یک برآورد با قانون‌های ۲۰۲۷ است، نه تصمیم رسمی. تصمیم با Dienst Toeslagen و برای kinderbijslag با SVB است.',
  },
}

export const TEST_PAGE = 'https://www.belastingdienst.nl/wps/wcm/connect/nl/toeslagen/content/hulpmiddel-proefberekening-toeslagen'

const has = (list, value) => list.includes(value)
const withPartner = ({ partner }) => Boolean(partner) && partner !== 'none'
const couple = (answers) => (withPartner(answers) ? 'together' : 'alone')

/** Nothing else changes the answer for these two. */
const isShort = ({ status }) => has(['waiting', 'other'], status)
const needsJob = ({ status }) => has(['study', 'ukraine'], status)
const withChildren = ({ children }) => children === 'yes'

const YES = { en: 'Yes', fa: 'بله' }
const NO = { en: 'No', fa: 'نه' }
const UNSURE = { en: 'I don’t know', fa: 'نمی‌دانم' }
const incomeOptions = (limit) => [
  { id: 'low', title: fill({ en: '{amount} or less', fa: '{amount} یا کمتر' }, limit) },
  { id: 'high', title: fill({ en: 'More than {amount}', fa: 'بیشتر از {amount}' }, limit) },
  { id: 'unsure', title: UNSURE },
]
const savingsOptions = (rent, other) => [
  { id: 'low', title: fill({ en: '{amount} or less', fa: '{amount} یا کمتر' }, rent) },
  { id: 'middle', title: fill({ en: 'More than that, up to {amount}', fa: 'بیشتر از این، تا {amount}' }, other) },
  { id: 'high', title: fill({ en: 'More than {amount}', fa: 'بیشتر از {amount}' }, other) },
]

/**
 * The questions in order. `when` says for whom, `short` is the name in the list of answers.
 * `by` picks another wording for someone alone or with a partner.
 */
export const ALLOWANCE_QUESTIONS = [
  {
    id: 'status',
    short: { en: 'Residence', fa: 'اقامت' },
    title: { en: 'What is your residence in the Netherlands?', fa: 'اقامت شما در هلند چیست؟' },
    options: [
      { id: 'permit', title: { en: 'A residence permit for work, family or asylum, or a permanent one', fa: 'اقامت کار، خانواده یا پناهندگی، یا اقامت دائم' } },
      { id: 'study', title: { en: 'A residence permit for study', fa: 'اقامت تحصیلی' } },
      {
        id: 'eu',
        title: { en: 'I am Dutch, or from an EU country', fa: 'هلندی هستم یا شهروند اتحادیهٔ اروپا' },
        text: { en: 'Or from Norway, Iceland, Liechtenstein or Switzerland', fa: 'یا نروژ، ایسلند، لیختن‌اشتاین یا سوئیس' },
      },
      { id: 'waiting', title: { en: 'I am waiting for my first permit', fa: 'منتظر اولین اقامت هستم' }, text: { en: 'Also for asylum', fa: 'پناهندگی هم همین‌طور' } },
      { id: 'ukraine', title: { en: 'Temporary protection, from Ukraine', fa: 'حمایت موقت، از اوکراین' } },
      { id: 'other', title: { en: 'Something else, or I don’t know', fa: 'چیز دیگر، یا نمی‌دانم' } },
    ],
  },
  {
    id: 'job',
    when: needsJob,
    short: { en: 'Paid job', fa: 'کار با حقوق' },
    title: { en: 'Do you have a paid job with an employer here?', fa: 'اینجا نزد کارفرما کار با حقوق دارید؟' },
    hint: { en: 'A part-time job counts too, if you are allowed to work.', fa: 'کار پاره‌وقت هم حساب است، اگر اجازهٔ کار دارید.' },
    options: [{ id: 'yes', title: YES }, { id: 'no', title: NO }],
  },
  {
    id: 'partner',
    short: { en: 'Partner', fa: 'شریک زندگی' },
    title: { en: 'Do you have a partner?', fa: 'همسر یا شریک زندگی دارید؟' },
    hint: {
      en: 'Married or registered. Also someone you live with, for example if you have a child together.',
      fa: 'همسر یا شریک ثبت‌شده. کسی که با او زندگی می‌کنید هم ممکن است حساب شود، مثلاً وقتی بچهٔ مشترک دارید.',
    },
    options: [
      { id: 'none', title: NO },
      { id: 'here', title: { en: 'Yes, here with me', fa: 'بله، اینجا با من' }, text: { en: 'With a permit, or Dutch or EU', fa: 'با اقامت، یا هلندی یا شهروند اتحادیهٔ اروپا' } },
      { id: 'waiting', title: { en: 'Yes, here, waiting for a permit', fa: 'بله، اینجا و منتظر اقامت' } },
      { id: 'abroad', title: { en: 'Yes, in another country', fa: 'بله، در کشور دیگری' } },
      { id: 'norights', title: { en: 'Yes, here without a right to stay', fa: 'بله، اینجا و بدون حق ماندن' } },
    ],
  },
  {
    id: 'insurance',
    short: { en: 'Dutch health insurance', fa: 'بیمهٔ درمانی هلندی' },
    title: { en: 'Do you have Dutch health insurance?', fa: 'بیمهٔ درمانی هلندی دارید؟' },
    hint: {
      en: 'The basic insurance (basisverzekering) you pay for every month. Student or travel insurance is something else.',
      fa: 'بیمهٔ پایه (basisverzekering) که هر ماه پولش را می‌دهید. بیمهٔ دانشجویی یا مسافرتی چیز دیگری است.',
    },
    options: [{ id: 'yes', title: YES }, { id: 'no', title: NO }, { id: 'unsure', title: UNSURE }],
  },
  {
    id: 'home',
    short: { en: 'Home', fa: 'خانه' },
    title: { en: 'Where do you live?', fa: 'کجا زندگی می‌کنید؟' },
    options: [
      {
        id: 'rent',
        title: { en: 'I rent a whole home', fa: 'یک خانهٔ کامل اجاره کرده‌ام' },
        text: { en: 'With its own front door, kitchen, toilet and shower', fa: 'با در ورودی، آشپزخانه، توالت و دوش خودش' },
      },
      { id: 'room', title: { en: 'I rent a room and share the kitchen or bathroom', fa: 'اتاق اجاره کرده‌ام و آشپزخانه یا حمام مشترک است' } },
      { id: 'own', title: { en: 'I own my home', fa: 'خانهٔ خودم است' } },
      { id: 'other', title: { en: 'Somewhere else', fa: 'جای دیگر' }, text: { en: 'With family, in a shelter, a hotel or a holiday home', fa: 'پیش فامیل، در کمپ، هتل یا خانهٔ تعطیلات' } },
    ],
  },
  {
    id: 'children',
    short: { en: 'Children', fa: 'بچه' },
    title: { en: 'Do children under 18 live with you?', fa: 'بچهٔ زیر ۱۸ سال با شما زندگی می‌کند؟' },
    options: [{ id: 'yes', title: YES }, { id: 'no', title: NO }],
  },
  {
    id: 'childcare',
    when: withChildren,
    short: { en: 'Childcare', fa: 'مهدکودک' },
    title: { en: 'Do they go to childcare, or will they soon?', fa: 'به مهدکودک می‌روند، یا به‌زودی می‌روند؟' },
    hint: { en: 'Daycare, after-school care (BSO) or a registered childminder.', fa: 'مهدکودک، مراقبت بعد از مدرسه (BSO) یا پرستار ثبت‌شده.' },
    options: [{ id: 'yes', title: YES }, { id: 'no', title: NO }],
  },
  {
    id: 'busy',
    when: (answers) => withChildren(answers) && answers.childcare === 'yes' && answers.partner !== 'norights',
    short: { en: 'Work or study', fa: 'کار یا تحصیل' },
    by: {
      alone: { title: { en: 'Do you work or study?', fa: 'کار می‌کنید یا درس می‌خوانید؟' } },
      together: { title: { en: 'Do you both work or study?', fa: 'هر دو کار می‌کنید یا درس می‌خوانید؟' } },
    },
    hint: {
      en: 'A mandatory integration course or a programme to find work counts too. Volunteer work does not.',
      fa: 'دورهٔ اجباری اینبورخرینگ یا برنامهٔ رسیدن به کار هم حساب است. کار داوطلبانه نه.',
    },
    options: [{ id: 'yes', title: YES }, { id: 'no', title: NO }],
  },
  {
    id: 'income',
    short: { en: 'Income', fa: 'درآمد' },
    by: {
      alone: { title: { en: 'How much do you earn in a year, before tax?', fa: 'درآمد سالانهٔ شما قبل از مالیات چقدر است؟' }, options: incomeOptions(ALLOWANCE_LIMITS.income.alone) },
      together: {
        title: { en: 'How much do you two earn in a year, before tax?', fa: 'درآمد سالانهٔ شما دو نفر با هم، قبل از مالیات، چقدر است؟' },
        options: incomeOptions(ALLOWANCE_LIMITS.income.together),
      },
    },
    hint: { en: 'For the whole of 2027, with holiday money. Income from other countries counts too.', fa: 'برای کل سال ۲۰۲۷، با پول تعطیلات. درآمد از کشورهای دیگر هم حساب می‌شود.' },
  },
  {
    id: 'savings',
    short: { en: 'Savings', fa: 'پس‌انداز' },
    by: {
      alone: {
        title: { en: 'How much savings did you have on 1 January 2027?', fa: 'در ۱ ژانویهٔ ۲۰۲۷ چقدر پس‌انداز داشتید؟' },
        options: savingsOptions(ALLOWANCE_LIMITS.rentSavings.alone, ALLOWANCE_LIMITS.savings.alone),
      },
      together: {
        title: { en: 'How much savings did you two have on 1 January 2027?', fa: 'شما دو نفر در ۱ ژانویهٔ ۲۰۲۷ با هم چقدر پس‌انداز داشتید؟' },
        options: savingsOptions(ALLOWANCE_LIMITS.rentSavings.together, ALLOWANCE_LIMITS.savings.together),
      },
    },
    hint: {
      en: 'Bank accounts, investments or a holiday home, also in other countries. Not the home you live in.',
      fa: 'حساب بانکی، سرمایه‌گذاری یا خانهٔ دوم، در کشورهای دیگر هم. نه خانه‌ای که در آن زندگی می‌کنید.',
    },
  },
]

/** Income and savings only matter for an allowance that is still possible. */
const askMoney = (answers) => checkAllowances({ ...answers, income: 'low', savings: 'low' }).results.some(({ id, verdict }) => has(['health', 'rent', 'budget'], id) && verdict !== 'no')

/** The questions for these answers, each in the right wording, as far as the answers can tell. */
export function questionsFor(answers) {
  return ALLOWANCE_QUESTIONS.filter(({ id, when }) => {
    if (id === 'status') return true
    if (isShort(answers)) return false
    if (has(['income', 'savings'], id)) return askMoney(answers)
    return when ? when(answers) : true
  }).map(({ by, ...question }) => ({ ...question, ...by?.[couple(answers)] }))
}

export const nextQuestion = (answers) => questionsFor(answers).find(({ id }) => !answers[id]) ?? null

/** With another partner answer, "together" means something else. */
export function withAnswer(answers, id, value) {
  const next = { ...answers, [id]: value }
  if (id === 'partner' && couple(answers) !== couple(next)) for (const other of ['busy', 'income', 'savings']) delete next[other]
  return next
}

const limit = (kind, answers) => ALLOWANCE_LIMITS[kind][couple(answers)]
const no = (en, fa) => ({ verdict: 'no', reason: { en, fa } })
const maybe = (en, fa) => ({ verdict: 'maybe', reason: { en, fa } })
const likely = (en, fa) => ({ verdict: 'likely', reason: { en, fa } })
const NO_RIGHTS = ['Not while your partner has no right to stay here. Ask a free adviser first.', 'نه، تا وقتی شریک زندگی‌تان حق ماندن ندارد. اول از مشاور رایگان بپرسید.']

function health(answers) {
  const { status, job, partner, insurance, income, savings } = answers
  if (partner === 'norights') return no(...NO_RIGHTS)
  if (insurance === 'no') return no('Only with Dutch health insurance. If you work here, you have to take it.', 'فقط با بیمهٔ درمانی هلندی. اگر اینجا کار می‌کنید، باید آن را بگیرید.')
  if (status === 'ukraine' && job === 'no') return no('With temporary protection only if you work.', 'با حمایت موقت فقط اگر کار کنید.')
  if (income === 'high') {
    const reason = fill({ en: 'Only up to an income of {amount} a year.', fa: 'فقط تا درآمد سالانهٔ {amount}.' }, limit('income', answers))
    return no(reason.en, reason.fa)
  }
  if (savings === 'high') {
    const reason = fill({ en: 'Only with savings up to {amount}.', fa: 'فقط با پس‌انداز تا {amount}.' }, limit('savings', answers))
    return no(reason.en, reason.fa)
  }
  if (insurance === 'unsure') return maybe('You need Dutch health insurance for it. Look at your policy first.', 'برای آن بیمهٔ درمانی هلندی لازم دارید. اول بیمه‌نامه را نگاه کنید.')
  if (income === 'unsure') return maybe('It depends on your income for the whole year.', 'به درآمد کل سال شما بستگی دارد.')
  if (has(['waiting', 'abroad'], partner)) {
    return likely('If your partner has no Dutch health insurance, you get half of the amount for two.', 'اگر شریک زندگی‌تان بیمهٔ درمانی هلندی ندارد، نصف مبلغ دو نفر را می‌گیرید.')
  }
  return likely('The more you earn, the less it is. You have to be 18 or older.', 'هر چه درآمد بیشتر باشد، کمتر می‌شود. باید حداقل ۱۸ سال داشته باشید.')
}

function rent(answers) {
  const { partner, home, income, savings } = answers
  if (home === 'own') return no('Only for a rented home.', 'فقط برای خانهٔ اجاره‌ای.')
  if (home === 'other') return no('Only if you rent a whole home with your own contract.', 'فقط اگر خانهٔ کامل را با قرارداد خودتان اجاره کنید.')
  if (partner === 'norights') return no(...NO_RIGHTS)
  if (home === 'room') return no('Usually not for a room in a shared home. A few student buildings are an exception: ask your landlord.', 'معمولاً نه برای اتاق در خانهٔ مشترک. چند ساختمان دانشجویی استثناست: از صاحب‌خانه بپرسید.')
  if (partner === 'abroad') {
    const reason = fill(
      {
        en: 'If your partner is not registered at your address, only your own income and savings count. Your savings can be at most {amount}.',
        fa: 'اگر شریک زندگی‌تان در آدرس شما ثبت‌نام نباشد، فقط درآمد و پس‌انداز خودتان حساب می‌شود. پس‌انداز خودتان حداکثر {amount}.',
      },
      ALLOWANCE_LIMITS.rentSavings.alone,
    )
    return maybe(reason.en, reason.fa)
  }
  if (has(['middle', 'high'], savings)) {
    const reason = fill({ en: 'Only with savings up to {amount}.', fa: 'فقط با پس‌انداز تا {amount}.' }, limit('rentSavings', answers))
    return no(reason.en, reason.fa)
  }
  if (income === 'high') return maybe('Your income may be too high for it, but there is no fixed limit. The test calculation tells you.', 'شاید درآمدتان برای آن زیاد باشد، ولی سقف ثابتی نیست. محاسبهٔ آزمایشی جواب می‌دهد.')
  return maybe('It depends on your rent, age, income and the people you live with. All adults in the home must be here legally.', 'به اجاره، سن، درآمد و هم‌خانه‌ها بستگی دارد. همهٔ بزرگسالان خانه باید اقامت قانونی داشته باشند.')
}

function childBenefit({ status, job }) {
  if (needsJob({ status }) && job === 'no') {
    return status === 'ukraine'
      ? no('With temporary protection only if you have a job with an employer.', 'با حمایت موقت فقط اگر نزد کارفرما کار کنید.')
      : no('While you are here for a study, only with paid work.', 'وقتی برای تحصیل اینجا هستید، فقط با کار با حقوق.')
  }
  if (status === 'study') return maybe('Possible with paid work you are allowed to do. The SVB looks at your situation.', 'با کار با حقوقی که اجازه‌اش را دارید ممکن است. SVB وضعیت شما را بررسی می‌کند.')
  if (status === 'eu') {
    return likely('Your income does not matter. Here only for a study? Then only with paid work.', 'درآمدتان مهم نیست. فقط برای تحصیل اینجا هستید؟ پس فقط با کار با حقوق.')
  }
  return likely('Your income does not matter. Just arrived? The SVB looks at when your life here really started.', 'درآمدتان مهم نیست. تازه آمده‌اید؟ SVB می‌بیند زندگی شما از کی واقعاً اینجا شروع شده است.')
}

function childBudget(answers) {
  const { partner, income, savings } = answers
  const benefit = childBenefit(answers)
  if (benefit.verdict === 'no') return no('You only get it together with kinderbijslag.', 'فقط همراه kinderbijslag به شما می‌رسد.')
  if (savings === 'high') {
    const reason = fill({ en: 'Only with savings up to {amount}.', fa: 'فقط با پس‌انداز تا {amount}.' }, limit('savings', answers))
    return no(reason.en, reason.fa)
  }
  if (partner === 'norights') return maybe('Possible if your child is Dutch or has a right to stay. Ask a free adviser first.', 'ممکن است، اگر بچه هلندی است یا حق ماندن دارد. اول از مشاور رایگان بپرسید.')
  if (income !== 'low') return maybe('It depends on your income and the number of children. The test calculation tells you.', 'به درآمد و تعداد بچه‌ها بستگی دارد. محاسبهٔ آزمایشی جواب می‌دهد.')
  if (benefit.verdict === 'maybe') return maybe('Only if the SVB gives you kinderbijslag.', 'فقط اگر SVB به شما kinderbijslag بدهد.')
  return likely('On top of kinderbijslag. It comes by itself if you already get another allowance. If not, apply.', 'علاوه بر kinderbijslag. اگر کمک‌هزینهٔ دیگری می‌گیرید خودش می‌آید. اگر نه، درخواست بدهید.')
}

function childcare({ partner, childcare: goes, busy }) {
  if (goes === 'no') return no('Only if they go to a registered daycare, after-school care or childminder.', 'فقط اگر به مهدکودک، مراقبت بعد از مدرسه یا پرستار ثبت‌شده بروند.')
  if (partner === 'norights') return no(...NO_RIGHTS)
  if (busy === 'no') {
    return partner === 'none'
      ? no('Only if you work or study. Ask your gemeente about playgroup hours.', 'فقط اگر کار کنید یا درس بخوانید. از شهرداری دربارهٔ ساعت‌های گروه بازی بپرسید.')
      : no('Only if you both work or study. Ask your gemeente about playgroup hours.', 'فقط اگر هر دو کار کنید یا درس بخوانید. از شهرداری دربارهٔ ساعت‌های گروه بازی بپرسید.')
  }
  if (partner === 'abroad') return likely('Your partner needs a BSN for it. Apply within 3 months after the childcare starts.', 'شریک زندگی‌تان برای آن BSN لازم دارد. تا ۳ ماه بعد از شروع مهدکودک درخواست بدهید.')
  return likely('With a high income too, but then it is less. Apply within 3 months after the childcare starts.', 'با درآمد بالا هم می‌رسد، ولی کمتر. تا ۳ ماه بعد از شروع مهدکودک درخواست بدهید.')
}

const ARTICLE = '/articles/which-allowances'
const ALLOWANCES = [
  { id: 'health', check: health, href: `${ARTICLE}#health`, title: { en: 'Health insurance', fa: 'بیمهٔ درمانی' }, dutch: 'zorgtoeslag' },
  { id: 'rent', check: rent, href: `${ARTICLE}#rent`, title: { en: 'Rent', fa: 'اجاره' }, dutch: 'huurtoeslag' },
  { id: 'benefit', check: childBenefit, when: withChildren, href: `${ARTICLE}#children`, title: { en: 'Child benefit', fa: 'کمک‌هزینهٔ فرزند' }, dutch: 'kinderbijslag' },
  { id: 'budget', check: childBudget, when: withChildren, href: `${ARTICLE}#children`, title: { en: 'Child budget', fa: 'بودجهٔ بچه' }, dutch: 'kindgebonden budget' },
  { id: 'childcare', check: childcare, when: withChildren, href: `${ARTICLE}#childcare`, title: { en: 'Childcare', fa: 'مهدکودک' }, dutch: 'kinderopvangtoeslag' },
]

const ORDER = ['likely', 'maybe', 'no']

const SHORT_ANSWERS = {
  waiting: {
    en: [
      'While you wait for your first permit you usually cannot get an allowance yourself. Do this check again when you have it.',
      'Does your partner already have a permit, or are they Dutch? Then they may be able to apply. Do the check with their situation.',
      'Do you have a paid job while you wait? Then ask a free adviser about health insurance and children. There can be an exception.',
    ],
    fa: [
      'تا وقتی منتظر اولین اقامت هستید، معمولاً خودتان نمی‌توانید کمک‌هزینه بگیرید. وقتی اقامت گرفتید دوباره اینجا جواب بدهید.',
      'شریک زندگی‌تان اقامت دارد یا هلندی است؟ پس شاید او بتواند درخواست بدهد. با وضعیت او جواب بدهید.',
      'در این مدت کار با حقوق دارید؟ پس دربارهٔ بیمهٔ درمانی و بچه از مشاور رایگان بپرسید. ممکن است استثنا باشد.',
    ],
  },
  other: {
    en: [
      'Without a valid right to stay you cannot get an allowance. With another kind of permit it is often possible.',
      'Look at your permit or the letter from the IND, and ask a free adviser.',
    ],
    fa: [
      'بدون حق ماندن معتبر کمک‌هزینه نمی‌رسد. با نوع دیگری از اقامت اغلب ممکن است.',
      'کارت اقامت یا نامهٔ IND را نگاه کنید و از مشاور رایگان بپرسید.',
    ],
  },
}

const EXTENDING = {
  en: 'Has your permit ended and are you waiting for the extension? Then usually only an allowance you already had goes on, if you asked in time.',
  fa: 'اقامت شما تمام شده و منتظر تمدید هستید؟ پس معمولاً فقط کمک‌هزینه‌ای که از قبل می‌گرفتید ادامه دارد، اگر به‌موقع درخواست تمدید داده باشید.',
}
const SAFE = {
  en: 'The allowances for health insurance, rent, childcare and the child budget do not end your right to stay, the IND says.',
  fa: 'IND می‌گوید کمک‌هزینهٔ بیمهٔ درمانی، اجاره، مهدکودک و بودجهٔ بچه حق اقامت شما را از بین نمی‌برد.',
}

/**
 * `{ results, lines, notes }`: the allowances with the most likely first, each `{ id, title, dutch, href, verdict, reason }`.
 * For someone who cannot get one yet: no results, and `lines` with what to do.
 */
export function checkAllowances(answers) {
  if (isShort(answers)) return { results: [], lines: SHORT_ANSWERS[answers.status], notes: [] }
  const results = ALLOWANCES.filter(({ when }) => !when || when(answers))
    .map(({ check, id, title, dutch, href }) => ({ id, title, dutch, href, ...check(answers) }))
    .sort((a, b) => ORDER.indexOf(a.verdict) - ORDER.indexOf(b.verdict))
  return { results, lines: null, notes: has(['permit', 'study'], answers.status) ? [SAFE, EXTENDING] : [] }
}
