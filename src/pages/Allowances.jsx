import { CircleCheck, CircleHelp, CircleMinus, ExternalLink } from 'lucide-react'
import { InsideLink } from '../components/Entry'
import { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import { Answers, Question } from '../components/Questions'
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
import { useQuestions } from '../hooks/useQuestions'
import { useTranslations } from '../utils/translations'

const LOOKS = {
  likely: { Icon: CircleCheck, color: 'text-done' },
  maybe: { Icon: CircleHelp, color: 'text-sign' },
  no: { Icon: CircleMinus, color: 'text-gray-500' },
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

function Result({ check, heading }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const say = (text) => inLanguage(text, language)
  const { results, lines, notes } = checkAllowances(check.answers)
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

      <Answers check={check} />
      <p className="mt-6 text-sm leading-relaxed text-gray-600">{say(ALLOWANCES_TEXT.estimate)}</p>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{t('howChecked').replace('{date}', formatDate(ALLOWANCES_CHECKED, language))}</p>
    </>
  )
}

const CHECK = { questionsFor, nextQuestion, withAnswer }

function Allowances() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [check, heading] = useQuestions(CHECK)

  return (
    <div className="ph-no-capture">
      <PageTitle
        parent={{ to: '/articles#money', label: t('articles') }}
        title={inLanguage(ALLOWANCES_TITLE, language)}
        intro={check.question ? inLanguage(ALLOWANCES_TEXT.intro, language) : ''}
        picture="tax"
      />
      {check.question ? <Question check={check} heading={heading} /> : <Result check={check} heading={heading} />}
    </div>
  )
}

export default Allowances
