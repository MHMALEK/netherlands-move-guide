import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'

/** The words around the questions of every check, such as /allowances and /what-to-bring. */
const TEXT = {
  private: {
    en: 'Your answers stay in this browser tab. We do not get them.',
    fa: 'جواب‌های شما در همین برگهٔ مرورگر می‌ماند و به ما نمی‌رسد.',
  },
  question: { en: 'Question {number}', fa: 'سؤال {number}' },
  back: { en: 'Previous question', fa: 'سؤال قبلی' },
  answers: { en: 'Your answers', fa: 'جواب‌هایی که دادید' },
  change: { en: 'Change', fa: 'تغییر' },
  again: { en: 'Start again', fa: 'از اول' },
}

const QUIET = 'inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-lg text-[0.9375rem] font-semibold text-sign underline-offset-4 hover:underline'

/** One question. A tap on an answer is enough: the next question comes by itself. */
export function Question({ check, heading }) {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  const { question, number, answers, answer: onAnswer, back } = check
  const chosen = answers[question.id]
  return (
    <>
      <section key={question.id} aria-labelledby="question" className="panel py-5">
        <p className="text-sm font-semibold text-gray-600">{say(TEXT.question).replace('{number}', number.toLocaleString(language))}</p>
        <h2 id="question" ref={heading} tabIndex={-1} className="mt-1 scroll-mt-20 text-xl font-bold leading-snug outline-none">
          {say(question.title)}
        </h2>
        {question.hint ? <p className="mt-1 leading-relaxed text-gray-600">{say(question.hint)}</p> : null}
        <ul className="mt-4 space-y-2.5">
          {question.options.map(({ id, title, text }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={chosen ? chosen === id : undefined}
                onClick={() => onAnswer(id)}
                className={`press flex min-h-14 w-full touch-manipulation items-center gap-3 rounded-xl border px-4 py-3 text-start hover:border-sign hover:text-sign ${
                  chosen === id ? 'border-sign bg-sign-tint text-sign' : 'border-gray-300 bg-white'
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug">{say(title)}</span>
                  {text ? <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{say(text)}</span> : null}
                </span>
                <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        {back ? (
          <button type="button" onClick={back} className={`${QUIET} mt-3`}>
            <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
            {say(TEXT.back)}
          </button>
        ) : null}
      </section>
      <p className="mt-4 text-sm leading-relaxed text-gray-600">{say(TEXT.private)}</p>
    </>
  )
}

/** What someone answered, each with a way to change it. */
export function Answers({ check }) {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  return (
    <section aria-labelledby="answers" className="mt-8">
      <h2 id="answers" className="text-lg font-bold">
        {say(TEXT.answers)}
      </h2>
      <ul className="panel mt-3">
        {check.questions.map(({ id, short, options }) => (
          <li key={id} className="border-b border-gray-200 last:border-b-0">
            <button type="button" onClick={() => check.change(id)} className="group flex min-h-14 w-full touch-manipulation items-center gap-3 py-2.5 text-start">
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-gray-600">{say(short)}</span>
                <span className="block font-medium leading-snug">{say(options.find((option) => option.id === check.answers[id])?.title)}</span>
              </span>
              <span className="shrink-0 text-sm font-semibold text-sign underline-offset-4 group-hover:underline">{say(TEXT.change)}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={check.restart} className={`${QUIET} mt-2`}>
        <RotateCcw className="size-4" aria-hidden />
        {say(TEXT.again)}
      </button>
    </section>
  )
}
