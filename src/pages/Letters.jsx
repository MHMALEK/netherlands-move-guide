import { CalendarClock, ChevronRight, CircleCheck, ExternalLink, MailOpen, ShieldCheck, TriangleAlert } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ExternalRow } from '../components/Directory'
import { GroupHeading, LinkRow } from '../components/InfoSections'
import LinkedText, { WordLinks } from '../components/LinkedText'
import PageTitle from '../components/PageTitle'
import { ANY_LETTER, findSender, LETTER_HELP, letterPath, LETTERS_CHECKED, SENDER_GROUPS, SENDERS } from '../content/letters'
import { DUTCH_LABELS, dutchPath, findDutchText } from '../content/dutchTexts'
import { letterHead } from '../content/pageHead'
import { SUBJECT_PICTURES } from '../content/pictograms'
import { anyLetterIn, letterHelpIn, senderGroupsIn, senderIn, urgencyIn } from '../content/persian'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const ANY = 'other'

const URGENCY_LOOK = {
  now: { icon: TriangleAlert, tag: 'bg-red-100 text-red-800', box: 'border-red-700 bg-red-50' },
  date: { icon: CalendarClock, tag: 'bg-due-tint text-due-dark', box: 'border-due bg-due-tint/60' },
  calm: { icon: CircleCheck, tag: 'bg-gray-100 text-gray-800', box: 'border-gray-400 bg-gray-50' },
}

const PAGE_TITLES = Object.fromEntries(USEFUL_PAGES.map((page) => [page.id, page.title]))

const checkedOn = (language) =>
  new Date(`${LETTERS_CHECKED}T12:00:00`).toLocaleDateString(language === 'fa' ? 'fa-IR-u-ca-gregory' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

/** The name in the reader's language, unless it is the Dutch one that is already in the title. */
const about = ({ name, dutch, hint }, language) => (name === dutch ? hint : `${name}${language === 'fa' ? ': ' : '. '}${hint}`)

function useLetterText() {
  const { language } = useLocale()
  return { language, t: useTranslations(language) }
}

function OfficialLink({ link }) {
  const { t } = useLetterText()
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-11 items-center gap-1.5 py-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline"
    >
      <span>
        {link.title}
        {link.dutch ? <span className="font-normal text-gray-600"> {t('inDutch')}</span> : null}
      </span>
      <ExternalLink className="size-4 shrink-0" aria-hidden />
    </a>
  )
}

function Steps({ steps, ordered = true }) {
  const List = ordered ? 'ol' : 'ul'
  return (
    <List className={`space-y-1.5 ps-5 leading-relaxed text-gray-800 ${ordered ? 'list-decimal rtl:list-[persian]' : 'list-disc'}`}>
      {steps.map((step) => (
        <li key={step}>
          <LinkedText>{step}</LinkedText>
        </li>
      ))}
    </List>
  )
}

function Letter({ letter }) {
  const { t, language } = useLetterText()
  const look = URGENCY_LOOK[letter.urgency]
  const Picture = look.icon
  return (
    <li id={letter.id} className="panel scroll-mt-20 py-5">
      <p className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold ${look.tag}`}>
        <Picture className="size-4" aria-hidden />
        {urgencyIn(letter.urgency, language)}
      </p>
      <h2 className="mt-2.5 text-xl font-bold leading-snug">{letter.name}</h2>
      <p className="mt-0.5 text-sm text-gray-600">
        {t('onTheLetter')} <span className="font-semibold text-gray-800">{letter.dutch}</span>
      </p>
      <WordLinks texts={[letter.meaning, letter.deadline, ...letter.steps].filter(Boolean)}>
        <p className="mt-3 leading-relaxed text-gray-800">
          <LinkedText>{letter.meaning}</LinkedText>
        </p>
        {letter.deadline ? (
          <p className={`mt-3 rounded-e-lg border-s-4 px-3 py-2.5 font-medium leading-relaxed text-gray-950 ${look.box}`}>
            <LinkedText>{letter.deadline}</LinkedText>
          </p>
        ) : null}
        <h3 className="mb-1.5 mt-4 font-bold">{t('whatToDo')}</h3>
        <Steps steps={letter.steps} />
      </WordLinks>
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
  const { t, language } = useLetterText()
  return (
    <>
      <Section id="help" title={t('letterReaders')}>
        <ul className="panel">
          {letterHelpIn(LETTER_HELP, language).map((place) => (
            <ExternalRow key={place.id} href={place.url} title={place.title} text={place.text} />
          ))}
        </ul>
      </Section>
      <ul className="panel mt-8">
        {['letter-question', 'payment-plan'].map((id) => (
          <LinkRow
            key={id}
            to={dutchPath(id)}
            title={inLanguage(findDutchText(id).title, language)}
            text={inLanguage(DUTCH_LABELS.letterRows, language)}
          />
        ))}
        <LinkRow to={word ? `/words#${word}` : '/words'} title={inLanguage(PAGE_TITLES.words, language)} text={t('letterWordsText')} />
        <LinkRow to="/scams#fake-government" title={t('fakeMessages')} text={t('fakeMessagesText')} />
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-gray-600">{t('lettersChecked').replace('{date}', checkedOn(language))}</p>
    </>
  )
}

/** Choosing the sender is the only question. The Dutch name comes first, because that is what the letter shows. */
export function LettersPage() {
  const { t, language } = useLetterText()
  const senders = SENDERS.map((sender) => senderIn(sender, language))
  return (
    <>
      <PageTitle
        parent={{ to: '/start', label: t('navHome') }}
        title={inLanguage(PAGE_TITLES.letters, language)}
        picture="letter"
        intro={t('lettersIntro')}
      />
      {senderGroupsIn(SENDER_GROUPS, language).map((group) => (
        <section key={group.id} aria-labelledby={`from-${group.id}`} className="mt-8 first-of-type:mt-0">
          <GroupHeading id={`from-${group.id}`} picture={SUBJECT_PICTURES[group.id]}>
            {group.title}
          </GroupHeading>
          <ul className="panel mt-3">
            {senders
              .filter((sender) => sender.group === group.id)
              .map((sender) => (
                <LinkRow key={sender.id} to={letterPath(sender.id)} title={sender.dutch} text={about(sender, language)} />
              ))}
          </ul>
        </section>
      ))}
      <ul className="panel mt-8">
        <LinkRow to={letterPath(ANY)} picture="question" title={t('otherSender')} text={t('otherSenderText')} />
      </ul>
    </>
  )
}

function AnyLetter({ parent }) {
  const { t, language } = useLetterText()
  const letter = anyLetterIn(ANY_LETTER, language)
  return (
    <>
      <PageTitle parent={parent} title={t('anyLetter')} picture="question" intro={t('anyLetterIntro')} />
      <WordLinks texts={[...letter.look.map(({ meaning }) => meaning), ...letter.steps]}>
        <dl className="panel">
          {letter.look.map(({ dutch, meaning }) => (
            <div key={dutch} className="border-b border-gray-200 py-3 last:border-b-0">
              <dt lang="nl" className="font-semibold">
                {dutch}
              </dt>
              <dd className="mt-0.5 leading-relaxed text-gray-700">
                <LinkedText>{meaning}</LinkedText>
              </dd>
            </div>
          ))}
        </dl>
        <Section id="always" title={t('everyLetter')}>
          <div className="panel py-5">
            <Steps steps={letter.steps} ordered={false} />
            <div className="mt-3">
              <OfficialLink link={letter.link} />
            </div>
          </div>
        </Section>
      </WordLinks>
      <Help />
    </>
  )
}

export function LetterPage() {
  const { t, language } = useLetterText()
  const { id } = useParams()
  const parent = { to: '/letters', label: t('allLetters') }
  if (id === ANY) return <AnyLetter parent={parent} />
  const sender = senderIn(findSender(id), language)
  if (!sender) return <Navigate to="/letters" replace />

  return (
    <>
      <PageTitle parent={parent} title={sender.dutch} picture="letter" intro={about(sender, language)} head={letterHead(sender, language)}>
        {sender.letters.length > 1 ? (
          <nav aria-labelledby="which" className="mt-5">
            <p id="which" className="font-semibold">
              {t('whichLetter')}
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
      <Section id="real" title={t('isItReal')}>
        <div className="panel flex gap-3 py-5">
          <ShieldCheck className="mt-0.5 size-6 shrink-0 text-sign" aria-hidden />
          <div className="min-w-0">
            <WordLinks texts={sender.real.checks}>
              <Steps steps={sender.real.checks} ordered={false} />
            </WordLinks>
            <div className="mt-3">
              <OfficialLink link={sender.real.link} />
              {sender.real.more ? <OfficialLink link={sender.real.more} /> : null}
            </div>
          </div>
        </div>
      </Section>
      <Help word={sender.word} />
    </>
  )
}
