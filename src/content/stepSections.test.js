import assert from 'node:assert/strict'
import test from 'node:test'
import { blockText, readLines, splitHowTo } from './stepSections.js'

const p = (text) => ({ _type: 'block', style: 'normal', children: [{ text }] })
const h = (text) => ({ _type: 'block', style: 'h2', children: [{ text }] })
const li = (text) => ({ ...p(text), listItem: 'bullet', level: 1 })
const texts = (blocks) => blocks.map(blockText)

test('the to-do comes first and the rest is background', () => {
  const { toDo, background } = splitHowTo(
    [p('Intro.'), h('What to do'), li('Book.'), h('Why it matters'), li('Because.')],
  )
  assert.deepEqual(texts(toDo), ['What to do', 'Book.'])
  assert.deepEqual(texts(background), ['Intro.', 'Why it matters', 'Because.'])
})

test('a deadline the step already shows is not repeated, but what follows it stays', () => {
  const blocks = [p('Intro.'), h('What to do'), li('Book.'), h('Deadline'), p('Soon.'), p('You may work first.')]
  assert.deepEqual(texts(splitHowTo(blocks, { hasDeadline: true }).background), ['Intro.', 'You may work first.'])
  assert.ok(texts(splitHowTo(blocks).background).includes('Soon.'))
})

test('notes about building the website are left out, with their entries', () => {
  const { toDo, background } = splitHowTo([
    p('Intro.'),
    h('What to do'),
    li('Download the apps.'),
    h('Notes'),
    li('Your site can group these by purpose instead of showing one long list.'),
    h('Special tips'),
    li('Organise apps into simple groups on your site:'),
    li('Must have'),
    li('Nice later'),
    li('Keep receipts.'),
  ])
  assert.deepEqual(texts(toDo), ['What to do', 'Download the apps.'])
  assert.deepEqual(texts(background), ['Intro.', 'Special tips', 'Keep receipts.'])
})

test('entries under a line ending in a colon are nested', () => {
  const { toDo } = splitHowTo([h('What to do'), li('Start with:'), li('banking'), li('Then rest.')])
  assert.deepEqual(toDo.map((block) => block.level), [undefined, 1, 2, 1])
})

test('a how-to without headings is shown whole, without an empty ending', () => {
  const { toDo, background } = splitHowTo([p('Sign.'), p('Important:'), p('')])
  assert.deepEqual(texts(toDo), ['Sign.'])
  assert.deepEqual(background, [])
})

test('without a to-do the introduction is shown', () => {
  const { toDo, background } = splitHowTo([p('Your number.'), h('Notes'), p('More.')])
  assert.deepEqual(texts(toDo), ['Your number.'])
  assert.deepEqual(texts(background), ['Notes', 'More.'])
})

test('tips become separate lines', () => {
  assert.deepEqual(readLines('One.\n\nTwo. '), ['One.', 'Two.'])
  assert.deepEqual(readLines(null), [])
})
