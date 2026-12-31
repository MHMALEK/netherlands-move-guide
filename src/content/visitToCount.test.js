import assert from 'node:assert/strict'
import test from 'node:test'
import { visitToCount } from '../utils/visitToCount.js'

const counted = (path) => visitToCount({ type: 'pageview', url: `https://www.hometo.nl${path}` })?.url

test('a page is counted by its address', () => {
  assert.equal(counted('/letters/cjib'), 'https://www.hometo.nl/letters/cjib')
  assert.equal(counted('/fa/start'), 'https://www.hometo.nl/fa/start')
})

test('the asylum page is never counted, in no language', () => {
  assert.equal(counted('/asylum'), undefined)
  assert.equal(counted('/asylum/?x=1#step'), undefined)
  assert.equal(counted('/fa/asylum'), undefined)
})

test('only campaign tags stay of what follows the address', () => {
  assert.equal(counted('/how?q=my+question&utm_source=telegram#bank'), 'https://www.hometo.nl/how?utm_source=telegram')
})
