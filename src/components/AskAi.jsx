import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { GroupHeading, LinkRow } from './InfoSections'

/** On only where an AI service is connected, so that nobody gets a button that does nothing. */
const IS_ON = import.meta.env.VITE_AI_SEARCH === 'true'

async function ask(text) {
  const response = await fetch('/api/find-answer', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  if (!response.ok) throw new Error('find-answer failed')
  const { hrefs } = await response.json()
  if (!Array.isArray(hrefs)) throw new Error('unexpected answer')
  return hrefs
}

/** Sends the question to AI only when the reader asks for it. The answer is a choice from `entries`, never a text. */
function AskAi({ query, entries }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [state, setState] = useState({ step: 'ready' })
  if (!IS_ON) return null

  const look = async () => {
    setState({ step: 'busy' })
    try {
      const hrefs = await ask(query)
      setState({ step: 'done', items: hrefs.map((href) => entries.find((entry) => entry.href === href)).filter(Boolean) })
    } catch {
      setState({ step: 'failed' })
    }
  }

  return (
    <section className="mt-8" aria-live="polite">
      {state.step === 'done' && state.items.length ? (
        <>
          <GroupHeading picture="star">{t('askAiFound')}</GroupHeading>
          <ul className="panel mt-3">
            {state.items.map((item) => (
              <LinkRow key={item.id} to={item.href} title={item.title} text={item.text} />
            ))}
          </ul>
        </>
      ) : state.step === 'done' ? (
        <p className="text-gray-700">{t('askAiNothing')}</p>
      ) : (
        <>
          <button
            type="button"
            onClick={look}
            disabled={state.step === 'busy'}
            className="inline-flex min-h-12 touch-manipulation items-center gap-2 rounded-xl border border-sign bg-white px-4 text-start font-semibold text-sign hover:bg-sign-tint disabled:opacity-70"
          >
            <Sparkles className="size-5 shrink-0" aria-hidden />
            {t(state.step === 'busy' ? 'askAiBusy' : 'askAi')}
          </button>
          {state.step === 'failed' ? <p className="mt-2 font-medium text-gray-900">{t('askAiFailed')}</p> : null}
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{t('askAiNote')}</p>
        </>
      )}
    </section>
  )
}

export default AskAi
