import assert from 'node:assert/strict'
import test from 'node:test'
import { couldReadPersian, isPersianPath, otherLanguage, pageOf, startAddress } from './siteLanguage.js'

test('only /fa and what is under it is Persian', () => {
  assert.equal(isPersianPath('/fa'), true)
  assert.equal(isPersianPath('/fa/start'), true)
  assert.equal(isPersianPath('/family-visit'), false)
  assert.equal(isPersianPath('/start'), false)
})

test('old Persian addresses open the same page under /fa', () => {
  assert.equal(startAddress({ pathname: '/ir', hash: '#step-digid' }), '/fa/global#step-digid')
  assert.equal(startAddress({ pathname: '/ir/' }), '/fa/global')
  assert.equal(startAddress({ pathname: '/ir/blog' }), '/fa/articles')
  assert.equal(startAddress({ pathname: '/ir/blog/some-text', search: '?a=1' }), '/fa/articles/some-text?a=1')
  assert.equal(startAddress({ pathname: '/ir/post/x' }), '/fa/global/post/x')
  assert.equal(startAddress({ pathname: '/ir/wizard' }), '/fa/global')
})

test('the front door follows the choice someone made, then their browser', () => {
  assert.equal(startAddress({ pathname: '/' }, { browser: 'fa-IR' }), '/fa/start')
  assert.equal(startAddress({ pathname: '/' }, { saved: 'en', browser: 'fa-IR' }), '')
  assert.equal(startAddress({ pathname: '/' }, { saved: 'fa', browser: 'en-GB' }), '/fa/start')
  assert.equal(startAddress({ pathname: '/' }, { browser: 'nl-NL' }), '')
})

test('a link to an English page is never redirected', () => {
  assert.equal(startAddress({ pathname: '/words' }, { saved: 'fa', browser: 'fa' }), '')
})

test('the switch goes to the same page and back', () => {
  assert.equal(otherLanguage('en', '/topic/bsn').href, '/fa/topic/bsn')
  assert.equal(otherLanguage('fa', '/global', '#step-visa').href, '/global#step-visa')
})

test('both languages of a page have one name', () => {
  assert.equal(pageOf('/fa/start'), '/start')
  assert.equal(pageOf('/fa'), '/')
  assert.equal(pageOf('/family-visit'), '/family-visit')
})

test('Persian is offered to someone who types it on an English page', () => {
  assert.equal(couldReadPersian('en', 'پاسپورت'), true)
  assert.equal(couldReadPersian('en', 'passport'), false)
  assert.equal(couldReadPersian('fa', 'پاسپورت'), false)
})
