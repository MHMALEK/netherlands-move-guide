import { ChevronLeft, ChevronRight, CircleCheck, CircleHelp, CircleMinus, ExternalLink, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { InsideLink } from '../components/Entry'
import { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import {
  ALLOWANCES_CHECKED,
  ALLOWANCES_TEXT,
  ALLOWANCES_TITLE,
  checkAllowances,
  nextQuestion,
  questionsFor,
  TEST_PAGE,
  withAnswer,
} from '../content/allowances'
import { formatDate } from '../content/personalDeadlines'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const QUIET = 'inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-lg text-[0.9375rem] font-semibold text-sign underline-offset-4 hover:underline'
const LOOKS = {
  likely: { Icon: CircleCheck, color: 'text-done' },
  maybe: { Icon: CircleHelp, color: 'text-sign' },
  no: { Icon: CircleMinus, color: 'text-gray-500' },
}

/** One question. A tap on an answer is enough: the next question comes by itself. */
function Question({ question, number, answer, heading, onAnswer, onBack }) {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  return (
    <section aria-labelledby="question" className="panel py-5">
      <p className="text-sm font-semibold text-gray-600">{say(ALLOWANCES_TEXT.question).replace('{number}', number.toLocaleString(language))}</p>
      <h2 id="question" ref={heading} tabIndex={-1} className="mt-1 scroll-mt-20 text-xl font-bold leading-snug outline-none">
        {say(question.title)}
      </h2>
      {question.hint ? <p className="mt-1 leading-relaxed text-gray-600">{say(question.hint)}</p> : null}
      <ul className="mt-4 space-y-2.5">
        {question.options.map(({ id, title, text }) => (
          <li key={id}>
            <button
              type="button"
              aria-pressed={answer ? answer === id : undefined}
              onClick={() => onAnswer(id)}
              className={`press flex min-h-14 w-full touch-manipulation items-center gap-3 rounded-xl border px-4 py-3 text-start hover:border-sign hover:text-sign ${
                answer === id ? 'border-sign bg-sign-tint text-sign' : 'border-gray-300 bg-white'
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
      {onBack ? (
        <button type="button" onClick={onBack} className={`${QUIET} mt-3`}>
          <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
          {say(ALLOWANCES_TEXT.back)}
        </button>
      ) : null}
    </section>
  )
}

function Allowance({ title, dutch, verdict, reason, href }) {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  const { Icon, color } = LOOKS[verdict]
  return (
    <li className="flex gap-3 border-b border-gray-200 py-4 last:border-b-0">
      <Icon className={`mt-0.5 size-6 shrink-0 ${color}`} aria-hidden />
      <div className="min-w-0 flex-1">
        <h3 className="font-bold leading-snug">
          {say(title)}{' '}
          <span className="font-normal text-gray-600">
            (
            <bdi lang="nl">{dutch}</bdi>)
          </span>
        </h3>
        <p className={`text-sm font-semibold ${color === 'text-gray-500' ? 'text-gray-600' : color}`}>{say(ALLOWANCES_TEXT[verdict])}</p>
        <p className="mt-1 leading-relaxed text-gray-800">{say(reason)}</p>
        {verdict === 'no' ? null : <InsideLink to={href}>{say(ALLOWANCES_TEXT.more)}</InsideLink>}
      </div>
    </li>
  )
}

function Result({ answers, heading, onChange, onAgain }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const say = (text) => inLanguage(text, language)
  const { results, lines, notes } = checkAllowances(answers)
  const possible = results.some(({ verdict }) => verdict !== 'no')
  return (
    <>
      <section aria-labelledby="result">
        <h2 id="result" ref={heading} tabIndex={-1} className="scroll-mt-20 text-xl font-bold outline-none">
          {say(ALLOWANCES_TEXT.resultTitle)}
        </h2>
        {lines ? (
          <div className="panel mt-3 space-y-3 py-4">
            {say(lines).map((line) => (
              <p key={line} className="leading-relaxed text-gray-800">
                {line}
              </p>
            ))}
          </div>
        ) : (
          <>
            {possible ? null : <p className="mt-1 leading-relaxed text-gray-800">{say(ALLOWANCES_TEXT.nothing)}</p>}
            <ul className="panel mt-3">
              {results.map((item) => (
                <Allowance key={item.id} {...item} />
              ))}
            </ul>
          </>
        )}
        {notes.map((note) => (
          <p key={note.en} className="mt-3 text-sm leading-relaxed text-gray-700">
            {say(note)}
          </p>
        ))}
      </section>

      <section aria-labelledby="next" className="mt-8">
        <h2 id="next" className="text-lg font-bold">
          {say(ALLOWANCES_TEXT.next)}
        </h2>
        {possible ? (
          <a
            href={TEST_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-3 flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-xl bg-sign px-5 py-2.5 text-center font-semibold text-white hover:bg-sign-dark"
          >
            {say(ALLOWANCES_TEXT.test)}
            <ExternalLink className="size-4 shrink-0" aria-hidden />
          </a>
        ) : null}
        <ul className="panel mt-3">
          {possible ? (
            <>
              <LinkRow to="/articles/which-allowances#apply" title={say(ALLOWANCES_TEXT.apply)} text={say(ALLOWANCES_TEXT.applyText)} />
              <LinkRow to="/articles/allowance-pay-back#prevent" title={say(ALLOWANCES_TEXT.payBack)} text={say(ALLOWANCES_TEXT.payBackText)} />
            </>
          ) : null}
          <LinkRow to="/help#legal-desk" title={say(ALLOWANCES_TEXT.help)} text={say(ALLOWANCES_TEXT.helpText)} />
        </ul>
      </section>

      <section aria-labelledby="answers" className="mt-8">
        <h2 id="answers" className="text-lg font-bold">
          {say(ALLOWANCES_TEXT.answers)}
        </h2>
        <ul className="panel mt-3">
          {questionsFor(answers).map(({ id, short, options }) => (
            <li key={id} className="border-b border-gray-200 last:border-b-0">
              <button type="button" onClick={() => onChange(id)} className="group flex min-h-14 w-full touch-manipulation items-center gap-3 py-2.5 text-start">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-gray-600">{say(short)}</span>
                  <span className="block font-medium leading-snug">{say(options.find((option) => option.id === answers[id])?.title)}</span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-sign underline-offset-4 group-hover:underline">{say(ALLOWANCES_TEXT.change)}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={onAgain} className={`${QUIET} mt-2`}>
          <RotateCcw className="size-4" aria-hidden />
          {say(ALLOWANCES_TEXT.again)}
        </button>
      </section>

      <p className="mt-6 text-sm leading-relaxed text-gray-600">{say(ALLOWANCES_TEXT.estimate)}</p>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{t('howChecked').replace('{date}', formatDate(ALLOWANCES_CHECKED, language))}</p>
    </>
  )
}

/** The answers stay in this tab and are never sent. `ph-no-capture` and `withoutAnswers` keep them out of the statistics. */
function Allowances() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [answers, setAnswers] = useVisitState('answers', {})
  const [editing, setEditing] = useState('')
  const heading = useRef(null)
  const moved = useRef(false)

  const questions = questionsFor(answers)
  const question = questions.find(({ id }) => id === editing) ?? nextQuestion(answers)
  const index = questions.indexOf(questions.find(({ id }) => id === question?.id))
  const place = question?.id ?? 'result'

  // A new question or the answer: start reading there. Not on the first visit, that starts at the top of the page.
  useEffect(() => {
    if (!moved.current) return
    heading.current?.focus({ preventScroll: true })
    if (place === 'result' || heading.current?.getBoundingClientRect().top < 0) heading.current?.scrollIntoView({ block: 'start' })
  }, [place])

  const go = (id, next = answers) => {
    moved.current = true
    setAnswers(next)
    setEditing(id)
  }

  return (
    <div className="ph-no-capture">
      <PageTitle
        parent={{ to: '/articles#money', label: t('articles') }}
        title={inLanguage(ALLOWANCES_TITLE, language)}
        intro={question ? inLanguage(ALLOWANCES_TEXT.intro, language) : ''}
        picture="tax"
      />
      {question ? (
        <>
          <Question
            key={question.id}
            question={question}
            number={index + 1}
            answer={answers[question.id]}
            heading={heading}
            onAnswer={(value) => go('', withAnswer(answers, question.id, value))}
            onBack={index > 0 ? () => go(questions[index - 1].id) : null}
          />
          <p className="mt-4 text-sm leading-relaxed text-gray-600">{inLanguage(ALLOWANCES_TEXT.private, language)}</p>
        </>
      ) : (
        <Result answers={answers} heading={heading} onChange={go} onAgain={() => go('', {})} />
      )}
    </div>
  )
}

export default Allowances
