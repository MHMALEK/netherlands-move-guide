import { ExternalLink, TriangleAlert } from 'lucide-react'
import { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import { Answers, Question } from '../components/Questions'
import TaskCheckbox from '../components/TaskCheckbox'
import { formatDate } from '../content/personalDeadlines'
import { inLanguage } from '../content/usefulPages'
import { BRING_CHECKED, BRING_TEXT, BRING_TITLE, documentsFor, nextQuestion, questionsFor } from '../content/whatToBring'
import { useLocale } from '../contexts/LocaleContext'
import { useQuestions } from '../hooks/useQuestions'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

function Papers({ id, title, hint, items, packed, onPack }) {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  return (
    <section aria-labelledby={id} className="mt-5">
      <h3 id={id} className="text-lg font-bold">
        {title}
      </h3>
      {hint ? <p className="text-sm leading-relaxed text-gray-600">{hint}</p> : null}
      <ul className="panel mt-2">
        {items.map((paper) => (
          <li key={paper.id} className="flex items-start gap-1 border-b border-gray-200 py-1.5 last:border-b-0">
            <span className="-ms-3">
              <TaskCheckbox checked={packed.includes(paper.id)} onChange={() => onPack(paper.id)} label={say(paper.title)} />
            </span>
            <div className="min-w-0 flex-1 py-2.5">
              <p className="font-semibold leading-snug">{say(paper.title)}</p>
              {paper.text ? <p className="mt-0.5 text-[0.9375rem] leading-relaxed text-gray-700">{say(paper.text)}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Result({ check, heading, packed, onPack }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const say = (text) => inLanguage(text, language)
  const { alert, bring, handy, along, notes, link, see } = documentsFor(check.answers)
  return (
    <>
      <h2 ref={heading} tabIndex={-1} className="scroll-mt-20 text-xl font-bold outline-none">
        {say(BRING_TEXT.resultTitle)}
      </h2>
      {alert ? (
        <p className="mt-3 flex gap-3 rounded-xl bg-sign-tint px-4 py-3 font-semibold leading-relaxed">
          <TriangleAlert className="mt-1 size-5 shrink-0 text-sign" aria-hidden />
          {say(alert)}
        </p>
      ) : null}
      {bring.length ? <Papers id="bring" title={say(BRING_TEXT.bring)} hint={say(BRING_TEXT.tick)} items={bring} packed={packed} onPack={onPack} /> : null}
      {handy.length ? <Papers id="handy" title={say(BRING_TEXT.handy)} items={handy} packed={packed} onPack={onPack} /> : null}
      {along ? (
        <section aria-labelledby="along" className="mt-6">
          <h3 id="along" className="text-lg font-bold">
            {say(BRING_TEXT.along)}
          </h3>
          <p className="mt-1 leading-relaxed text-gray-800">{say(along)}</p>
        </section>
      ) : null}
      {notes.length ? (
        <section aria-labelledby="notes" className="mt-6">
          <h3 id="notes" className="text-lg font-bold">
            {say(BRING_TEXT.notes)}
          </h3>
          <ul className="mt-1 list-disc space-y-2 ps-5 leading-relaxed text-gray-800 marker:text-gray-400">
            {notes.map((note) => (
              <li key={note.en}>{say(note)}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="next" className="mt-8">
        <h2 id="next" className="text-lg font-bold">
          {say(bring.length ? BRING_TEXT.next : BRING_TEXT.instead)}
        </h2>
        {bring.length ? <p className="mt-1 leading-relaxed text-gray-800">{say(BRING_TEXT.more)}</p> : null}
        {link ? (
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-3 flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-xl bg-sign px-5 py-2.5 text-center font-semibold text-white hover:bg-sign-dark"
          >
            {say(link.title)}
            <ExternalLink className="size-4 shrink-0" aria-hidden />
          </a>
        ) : null}
        {see.length ? (
          <ul className="panel mt-3">
            {see.map(({ href, title, text }) => (
              <LinkRow key={href} to={href} title={say(title)} text={text ? say(text) : ''} />
            ))}
          </ul>
        ) : null}
      </section>

      <Answers check={check} />
      <p className="mt-6 text-sm leading-relaxed text-gray-600">{t('howChecked').replace('{date}', formatDate(BRING_CHECKED, language))}</p>
    </>
  )
}

const CHECK = { questionsFor, nextQuestion }

function WhatToBring() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [check, heading] = useQuestions(CHECK)
  // The ticks belong to one list: with other answers it is another list.
  const list = JSON.stringify(check.questions.map(({ id }) => check.answers[id]))
  const [ticks, setTicks] = useVisitState('packed', { list, ids: [] })
  const packed = ticks.list === list ? ticks.ids : []
  const pack = (id) => setTicks({ list, ids: packed.includes(id) ? packed.filter((other) => other !== id) : [...packed, id] })

  return (
    <div className="ph-no-capture">
      <PageTitle
        parent={{ to: '/articles#residence', label: t('articles') }}
        title={inLanguage(BRING_TITLE, language)}
        intro={check.question ? inLanguage(BRING_TEXT.intro, language) : ''}
        picture="documents"
      />
      {check.question ? <Question check={check} heading={heading} /> : <Result check={check} heading={heading} packed={packed} onPack={pack} />}
    </div>
  )
}

export default WhatToBring
