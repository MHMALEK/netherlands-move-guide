import assert from 'node:assert/strict'
import test from 'node:test'
import { enUS } from '@clerk/localizations/en-US'
import { faIR } from '@clerk/localizations/fa-IR'
import { ENGLISH_FORMS, persianForms } from './accountFormTexts.js'

const persian = persianForms(faIR)

test('the Persian forms use the name of the site and have no English password field', () => {
  assert.ok(!JSON.stringify(persian).includes('applicationName'))
  assert.equal(persian.signIn.start.title, 'وارد hometo.nl شوید')
  assert.match(persian.formFieldInputPlaceholder__signUpPassword, /رمز/)
  assert.equal(persian.signUp.emailCode.title, faIR.signUp.emailCode.title)
})

test('the English changes are texts that Clerk still has', () => {
  for (const [form, steps] of Object.entries(ENGLISH_FORMS)) {
    for (const [step, texts] of Object.entries(steps)) {
      for (const key of Object.keys(texts)) assert.match(enUS[form][step][key], /applicationName/, `${form}.${step}.${key}`)
    }
  }
})
