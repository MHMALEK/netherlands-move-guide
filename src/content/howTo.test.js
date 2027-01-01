import assert from 'node:assert/strict'
import test from 'node:test'
import { APP_GUIDE, APP_GROUPS } from './appGuide.js'
import { ARTICLES } from './articles/index.js'
import { NATIONAL_HELP } from './freeHelp.js'
import { HOWTO, HOWTO_CHECKED, HOWTO_GROUPS, howToEntry, howToGroupsIn } from './howTo.js'
import { searchInfo } from './infoSearch.js'
import { SCAMS } from './scams.js'
import { taskLink } from './taskNames.js'
import { URGENT_HELP } from './urgentHelp.js'

const ids = (items) => items.map((item) => item.id)
const PERSIAN = /[\u0600-\u06ff]/

test('every question is in a group, once, and every group has questions', () => {
  assert.equal(new Set(ids(HOWTO)).size, HOWTO.length)
  for (const item of HOWTO) assert.ok(ids(HOWTO_GROUPS).includes(item.group), item.id)
  assert.equal(howToGroupsIn('en').flatMap((group) => group.items).length, HOWTO.length)
  for (const group of howToGroupsIn('fa')) {
    assert.ok(group.items.length, group.id)
    assert.match(group.title, PERSIAN)
  }
  assert.match(HOWTO_CHECKED, /^\d{4}-\d{2}-\d{2}$/)
})

test('every answer has steps, an official page and no amounts', () => {
  for (const item of HOWTO) {
    assert.ok(item.steps.en.length > 1, item.id)
    for (const link of [item.link, item.more].filter(Boolean)) assert.ok(link.url.startsWith('https://'), item.id)
    if (item.task) assert.ok(taskLink(item.task), item.id)
  }
  assert.equal(JSON.stringify(HOWTO).includes('€'), false)
})

test('the Persian text says as much as the English', () => {
  const texts = (item) => [item.question, item.answer, item.link.title, item.more?.title, item.see?.title].filter(Boolean)
  for (const item of HOWTO) {
    assert.equal(item.steps.fa.length, item.steps.en.length, item.id)
    for (const line of [...texts(item).map((text) => text.fa), ...item.steps.fa]) {
      // The names of banks, sites and forms stay as they are.
      if (!/^OVpay|^Geldfit/.test(line)) assert.match(line, PERSIAN, `${item.id}: ${line}`)
    }
    for (const text of texts(item)) assert.ok(text.en && !PERSIAN.test(text.en), item.id)
  }
})

test('a link to another page of the site leads to something that exists', () => {
  const targets = {
    '/how': ids(HOWTO),
    '/help': ids(NATIONAL_HELP),
    '/scams': ids(SCAMS),
    '/urgent-help': ids(URGENT_HELP),
  }
  for (const { see } of HOWTO.filter((item) => item.see)) {
    const [path, id] = see.href.split('#')
    if (id) assert.ok(targets[path]?.includes(id), see.href)
    else if (path.startsWith('/apps/')) assert.ok(ids(APP_GROUPS).includes(path.slice(6)), see.href)
    else if (path.startsWith('/articles/')) assert.ok(ARTICLES.some(({ slug }) => slug === path.slice(10)), see.href)
    else assert.ok(['/urgent-help', '/bring-family', '/permits', '/stay', '/housing', '/allowances', '/what-to-bring'].includes(path), see.href)
  }
  assert.ok(APP_GUIDE.length)
})

test('usual ways to ask lead to the right question first', () => {
  const asked = {
    'find a doctor': 'find-gp',
    'how do I find a GP?': 'find-gp',
    'register': 'register',
    'open bank': 'bank-account',
    'I need a dentist': 'dentist',
    'my tooth hurts': 'dentist',
    'how can I get my deposit back from my landlord': 'deposit-back',
    'school for my kids': 'school',
    'renew my residence permit': 'extend-permit',
    'driving license exchange': 'driving-licence',
    'I am pregnant': 'pregnant',
    'find a job': 'find-job',
    'چطور دکتر پیدا کنم؟': 'find-gp',
    'دندونم درد می‌کنه': 'dentist',
    'حساب بانکی باز کنم': 'bank-account',
    'مدرسه برای بچه‌ام': 'school',
    'گواهینامه ایران': 'driving-licence',
    'تمدید اقامت': 'extend-permit',
    'کار پیدا کنم': 'find-job',
    'پول پیش خانه': 'deposit-back',
    'sim card': 'phone-number',
    'Dutch phone number': 'phone-number',
    'no BSN yet': 'before-bsn',
    'landlord does not allow registration': 'landlord-registration',
    'send money to Iran': 'send-money',
    'bring my cat': 'bring-pet',
    'bring medicine': 'bring-medicines',
    'wifi at home': 'internet-energy',
    'I lost my job permit': 'permit-job-lost',
    'divorce': 'permit-separated',
    'travel to Germany': 'travel-europe',
    'سیم کارت': 'phone-number',
    'شماره تلفن هلندی': 'phone-number',
    'پول به ایران بفرستم': 'send-money',
    'گربه‌ام را بیاورم': 'bring-pet',
    'طلاق': 'permit-separated',
    'سفر به آلمان': 'travel-europe',
    'I have a fever': 'ill-now',
    'my child has a fever': 'ill-now',
    'sore throat': 'ill-now',
    'chest pain': 'ill-now',
    'I am throwing up': 'ill-now',
    'broken arm': 'ill-now',
    'تب دارم': 'ill-now',
    'بچه‌ام تب دارد': 'ill-now',
    'تب و سرفه دارم': 'ill-now',
    'سرم درد می‌کند': 'ill-now',
    'دلم درد می‌کنه': 'ill-now',
    'سرما خوردم': 'ill-now',
    'گلودرد': 'ill-now',
    'دستم شکسته': 'ill-now',
    'حالم بد است': 'ill-now',
    'نمی‌توانم نفس بکشم': 'ill-now',
  }
  for (const [query, id] of Object.entries(asked)) {
    const entries = HOWTO.map((item) => ({ type: 'howto', ...howToEntry(item, PERSIAN.test(query) ? 'fa' : 'en') }))
    assert.equal(searchInfo(entries, query, ['howto'])[0]?.items[0].id, id, query)
  }
})
