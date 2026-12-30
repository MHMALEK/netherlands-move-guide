import { useState } from 'react'
import { matchTimeline } from '../content/matchTimeline'
import { QUESTIONS, timelineById } from '../content/timelines'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { LinkRow } from './InfoSections'

async function ask(text) {
  try {
    const response = await fetch('/api/choose-timeline', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
    if (!response.ok) throw new Error('choose failed')
    const data = await response.json()
    if (!data || (data.type !== 'timeline' && data.type !== 'clarify' && data.type !== 'none')) {
      throw new Error('unexpected choice')
    }
    return data
  } catch {
    return matchTimeline(text)
  }
}

function AskInWords() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [text, setText] = useState('')
  const [answer, setAnswer] = useState(null)
  const [busy, setBusy] = useState(false)
  const found = answer?.type === 'timeline' ? timelineById(answer.id) : null
  const question = answer?.type === 'clarify' ? QUESTIONS[answer.questionId] : null
  const answerWith = (id) => setAnswer({ type: 'timeline', id, questionId: null })

  const onSubmit = async (event) => {
    event.preventDefault()
    const query = text.trim()
    if (!query || busy) return
    setBusy(true)
    try {
      setAnswer(await ask(query))
    } finally {
      setBusy(false)
    }
  }

  return (
    <details className="mt-4">
      <summary className="inline-block cursor-pointer py-2 text-sm font-semibold text-sign">
        {t('askOpen')}
      </summary>
      <form onSubmit={onSubmit} className="mt-2 flex gap-2">
        <label htmlFor="need" className="sr-only">
          {t('askLabel')}
        </label>
        <input
          id="need"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={t('askExample')}
          className="h-12 min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 text-base outline-none placeholder:text-gray-600 focus:border-sign focus:ring-1 focus:ring-sign"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={busy || !text.trim()}
          className="h-12 rounded-xl bg-sign px-5 text-sm font-semibold text-white disabled:bg-gray-200 disabled:text-gray-600"
        >
          {busy ? t('askBusy') : t('askFind')}
        </button>
      </form>
      <div className="mt-3" aria-live="polite">
        {question ? (
          <section>
            <h2 className="font-semibold">{inLanguage(question.prompt, language)}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {question.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => answerWith(option.id)}
                  className="min-h-11 rounded-lg border border-gray-300 bg-white px-4 text-sm font-semibold text-sign hover:border-sign"
                >
                  {inLanguage(option.label, language)}
                </button>
              ))}
              <button type="button" onClick={() => answerWith(question.skipId)} className="min-h-11 px-2 text-sm text-gray-700 underline underline-offset-2">
                {t('askSkip')}
              </button>
            </div>
          </section>
        ) : null}
        {found ? (
          <ul className="panel">
            <LinkRow to={found.href} title={inLanguage(found.title, language)} text={inLanguage(found.summary, language)} />
          </ul>
        ) : null}
        {answer?.type === 'none' ? (
          <p className="text-gray-700">
            <span className="font-semibold text-gray-950">{t('askNothing')}</span> {t('askNothingMore')}
          </p>
        ) : null}
      </div>
    </details>
  )
}

export default AskInWords
