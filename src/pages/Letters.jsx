import { CalendarClock, ChevronRight, CircleCheck, ExternalLink, MailOpen, ShieldCheck, TriangleAlert } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ExternalRow } from '../components/Directory'
import { GroupHeading, LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import { ANY_LETTER, findSender, LETTER_HELP, letterPath, LETTERS_CHECKED, SENDER_GROUPS, SENDERS, URGENCY } from '../content/letters'
import { SUBJECT_PICTURES } from '../content/pictograms'
import { englishProps } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const ANY = 'other'

const URGENCY_LOOK = {
  now: { icon: TriangleAlert, tag: 'bg-red-100 text-red-800', box: 'border-red-700 bg-red-50' },
  date: { icon: CalendarClock, tag: 'bg-due-tint text-due-dark', box: 'border-due bg-due-tint/60' },
  calm: { icon: CircleCheck, tag: 'bg-gray-100 text-gray-800', box: 'border-gray-400 bg-gray-50' },
}

const checkedOn = new Date(`${LETTERS_CHECKED}T12:00:00`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

/** The letters are only in English so far, so a Persian page shows them left to right. */
function EnglishText({ children }) {
  const { language } = useLocale()
  return <div {...englishProps(true, language)}>{children}</div>
}

function OfficialLink({ link }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-11 items-center gap-1.5 py-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline"
    >
      <span>
        {link.title}
        {link.dutch ? <span className="font-normal text-gray-600"> (in Dutch)</span> : null}
      </span>
      <ExternalLink className="size-4 shrink-0" aria-hidden />
    </a>
  )
}

function Steps({ steps, ordered = true }) {
  const List = ordered ? 'ol' : 'ul'
  return (
    <List className={`space-y-1.5 ps-5 leading-relaxed text-gray-800 ${ordered ? 'list-decimal' : 'list-disc'}`}>
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </List>
  )
}

function Letter({ letter }) {
  const look = URGENCY_LOOK[letter.urgency]
  const Picture = look.icon
  return (
    <li id={letter.id} className="panel scroll-mt-20 py-5">
      <p className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold ${look.tag}`}>
        <Picture className="size-4" aria-hidden />
        {URGENCY[letter.urgency]}
      </p>
      <h2 className="mt-2.5 text-xl font-bold leading-snug">{letter.name}</h2>
      <p className="mt-0.5 text-sm text-gray-600">
        On the letter: <span className="font-semibold text-gray-800">{letter.dutch}</span>
      </p>
      <p className="mt-3 leading-relaxed text-gray-800">{letter.meaning}</p>
      {letter.deadline ? (
        <p className={`mt-3 rounded-e-lg border-s-4 px-3 py-2.5 font-medium leading-relaxed text-gray-950 ${look.box}`}>{letter.deadline}</p>
      ) : null}
      <h3 className="mb-1.5 mt-4 font-bold">What to do</h3>
      <Steps steps={letter.steps} />
      <div className="mt-3">
        <OfficialLink link={letter.link} />
        {letter.more ? <OfficialLink link={letter.more} /> : null}
      </div>
    </li>
  )
}

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="mt-8">
      <h2 id={id} className="mb-3 scroll-mt-20 text-lg font-bold">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Help({ word = null }) {
  return (
    <>
      <Section id="help" title="Someone to read it with you">
        <ul className="panel">
          {LETTER_HELP.map((place) => (
            <ExternalRow key={place.id} href={place.url} title={place.title} text={place.text} />
          ))}
        </ul>
      </Section>
      <ul className="panel mt-8">
        <LinkRow to={word ? `/words#${word}` : '/words'} title="Dutch words you will meet" text="What a word on a letter means, and what to do" />
        <LinkRow to="/scams#fake-government" title="Fake government messages" text="How they work, and where to report one" />
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-gray-600">
        We checked this with the official pages on {checkedOn}. If your letter gives another date, follow the letter.
      </p>
    </>
  )
}

/** Choosing the sender is the only question. The Dutch name comes first, because that is what the letter shows. */
export function LettersPage() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <EnglishText>
      <PageTitle
        parent={{ to: '/start', label: t('navHome') }}
        title="I got a Dutch letter"
        picture="letter"
        intro="Who is it from? Look for the name at the top of the letter. You don’t have to upload or fill in anything."
      />
      {SENDER_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`from-${group.id}`} className="mt-8 first-of-type:mt-0">
          <GroupHeading id={`from-${group.id}`} picture={SUBJECT_PICTURES[group.id]}>
            {group.title}
          </GroupHeading>
          <ul className="panel mt-3">
            {SENDERS.filter((sender) => sender.group === group.id).map((sender) => (
              <LinkRow
                key={sender.id}
                to={letterPath(sender.id)}
                title={sender.dutch}
                text={sender.name === sender.dutch ? sender.hint : `${sender.name}. ${sender.hint}`}
              />
            ))}
          </ul>
        </section>
      ))}
      <ul className="panel mt-8">
        <LinkRow
          to={letterPath(ANY)}
          picture="question"
          title="Someone else, or I can’t tell"
          text="How to find the date, the amount and the deadline in any letter"
        />
      </ul>
    </EnglishText>
  )
}

function AnyLetter({ parent }) {
  return (
    <EnglishText>
      <PageTitle parent={parent} title="Read any Dutch letter" picture="question" intro="Look for these words. They tell you what the letter wants from you, and when." />
      <dl className="panel">
        {ANY_LETTER.look.map(({ dutch, meaning }) => (
          <div key={dutch} className="border-b border-gray-200 py-3 last:border-b-0">
            <dt lang="nl" className="font-semibold">
              {dutch}
            </dt>
            <dd className="mt-0.5 leading-relaxed text-gray-700">{meaning}</dd>
          </div>
        ))}
      </dl>
      <Section id="always" title="With every letter">
        <div className="panel py-5">
          <Steps steps={ANY_LETTER.steps} ordered={false} />
          <div className="mt-3">
            <OfficialLink link={ANY_LETTER.link} />
          </div>
        </div>
      </Section>
      <Help />
    </EnglishText>
  )
}

export function LetterPage() {
  const { id } = useParams()
  const parent = { to: '/letters', label: 'All letters' }
  if (id === ANY) return <AnyLetter parent={parent} />
  const sender = findSender(id)
  if (!sender) return <Navigate to="/letters" replace />

  return (
    <EnglishText>
      <PageTitle parent={parent} title={sender.dutch} picture="letter" intro={sender.name === sender.dutch ? sender.hint : `${sender.name}. ${sender.hint}`}>
        {sender.letters.length > 1 ? (
          <nav aria-labelledby="which" className="mt-5">
            <p id="which" className="font-semibold">
              What does your letter say?
            </p>
            <ul className="mt-2 divide-y divide-gray-200 border-y border-gray-200">
              {sender.letters.map((letter) => (
                <li key={letter.id}>
                  <Link to={`#${letter.id}`} replace className="group flex min-h-12 touch-manipulation items-center gap-3 py-2">
                    <MailOpen className="size-5 shrink-0 text-sign" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug group-hover:text-sign">{letter.dutch}</span>
                      <span className="block text-sm text-gray-600">{letter.name}</span>
                    </span>
                    <ChevronRight className="size-5 shrink-0 rotate-90 text-gray-500" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </PageTitle>
      <ul className="space-y-4">
        {sender.letters.map((letter) => (
          <Letter key={letter.id} letter={letter} />
        ))}
      </ul>
      <Section id="real" title="Is it real?">
        <div className="panel flex gap-3 py-5">
          <ShieldCheck className="mt-0.5 size-6 shrink-0 text-sign" aria-hidden />
          <div className="min-w-0">
            <Steps steps={sender.real.checks} ordered={false} />
            <div className="mt-3">
              <OfficialLink link={sender.real.link} />
              {sender.real.more ? <OfficialLink link={sender.real.more} /> : null}
            </div>
          </div>
        </div>
      </Section>
      <Help word={sender.word} />
    </EnglishText>
  )
}
