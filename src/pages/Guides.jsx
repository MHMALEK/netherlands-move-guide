import { useMemo } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import Directory from '../components/Directory'
import Entry, { EntryBody, PhoneButton } from '../components/Entry'
import Fold from '../components/Fold'
import { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import SearchField from '../components/SearchField'
import SearchResults from '../components/SearchResults'
import SheetLink from '../components/SheetLink'
import { entriesIn, inGroups, scamEntry, tipEntry, wordEntry } from '../content/entries'
import { EARLY_CHECKED, earlyGroupsIn } from '../content/early'
import { exploreGroupsIn } from '../content/explore'
import { findQuestion, HOWTO_CHECKED, howToEntry, howToGroupsIn, howToPath } from '../content/howTo'
import { questionHead } from '../content/pageHead'
import { PAGE_PICTURES, SUBJECT_PICTURES } from '../content/pictograms'
import { formatDate } from '../content/personalDeadlines'
import { afterAScamIn, scamsIn, tipGroupsIn, tipsIn, wordGroupsIn, wordsIn } from '../content/persian'
import { AFTER_A_SCAM, SCAMS } from '../content/scams'
import { oldSubjectPath, SUBJECTS, subjectPath, TOOL_PAGES } from '../content/subjects'
import { TIP_GROUPS, TIPS } from '../content/tips'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { WORD_GROUPS, WORDS } from '../content/words'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const withPictures = (groups) => groups.map((group) => ({ ...group, picture: SUBJECT_PICTURES[group.id] }))
const showEntry = (item) => <Entry key={item.id} {...item} />
const showQuestion = (item) => <Entry key={item.id} {...item} folded />

function usePageTitle(id) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const title = inLanguage(USEFUL_PAGES.find((page) => page.id === id).title, language)
  return { t, language, title }
}

/** Everything to look up: the search, six subjects, the tools, and all questions behind one line. */
export function HowToPage() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const [query, setQuery] = useVisitState('query', '')
  const id = hash.slice(1)
  // `/how#id` was the address of a question before it had a page, `/articles#id` that of a subject.
  if (findQuestion(id)) return <Navigate to={howToPath(id)} replace />
  if (oldSubjectPath(hash)) return <Navigate to={oldSubjectPath(hash)} replace />
  const searching = query.trim().length >= 2
  return (
    <>
      <PageTitle title={t('navGuides')}>
        <div className="mt-4">
          <SearchField id="how-search" value={query} onChange={setQuery} label={t('homeSearchLabel')} placeholder={t('homeSearchExample')} />
        </div>
      </PageTitle>
      {searching ? (
        <div className="ph-no-capture">
          <SearchResults query={query.trim()} />
        </div>
      ) : (
        <>
          <ul className="-mt-2">
            {SUBJECTS.map(({ id: subject, picture, title, text }) => (
              <LinkRow key={subject} to={subjectPath(subject)} picture={picture} title={inLanguage(title, language)} text={inLanguage(text, language)} />
            ))}
          </ul>
          <h2 className="mt-8 font-semibold text-gray-600">{t('guidesTools')}</h2>
          <ul>
            {TOOL_PAGES.map(({ href, title }) => (
              <LinkRow key={href} to={href} title={inLanguage(title, language)} />
            ))}
          </ul>
          <Fold summary={t('allHow')} className="mt-6 border-y border-gray-300">
            {howToGroupsIn(language).map((group) => (
              <section key={group.id} aria-labelledby={`group-${group.id}`} className="mb-4">
                <h3 id={`group-${group.id}`} className="font-semibold text-gray-600">
                  {group.title}
                </h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <SheetLink to={howToPath(item.id)} className="flex min-h-11 items-center py-1 font-medium leading-snug text-sign underline-offset-4 hover:underline">
                        {item.title}
                      </SheetLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </Fold>
          <p className="mt-6 text-sm leading-relaxed text-gray-600">{t('howChecked').replace('{date}', formatDate(HOWTO_CHECKED, language))}</p>
        </>
      )}
    </>
  )
}

/** One question on a page of its own, for someone who comes from a search engine or a shared link. */
export function QuestionPage() {
  const { id } = useParams()
  const { language } = useLocale()
  const t = useTranslations(language)
  const item = findQuestion(id)
  if (!item) return <Navigate to="/how" replace />

  const { title, text, ...details } = howToEntry(item, language)
  const related = howToGroupsIn(language)
    .find((group) => group.id === item.group)
    .items.filter((other) => other.id !== id)
  return (
    <>
      <PageTitle
        parent={{ to: '/how', label: t('allHow') }}
        title={title}
        intro={text}
        picture={SUBJECT_PICTURES[item.group] ?? PAGE_PICTURES.how}
        head={questionHead(title, text, language)}
      />
      <div className="panel pb-2 pt-5">
        <EntryBody {...details} own="" headings="h2" />
      </div>
      {related.length ? (
        <section aria-labelledby="related" className="mt-8">
          <h2 id="related" className="text-lg font-bold">
            {t('otherQuestions')}
          </h2>
          <ul className="panel mt-3">
            {related.map((other) => (
              <LinkRow key={other.id} to={howToPath(other.id)} title={other.title} />
            ))}
          </ul>
        </section>
      ) : null}
      <p className="mt-8 text-sm leading-relaxed text-gray-600">{t('howChecked').replace('{date}', formatDate(HOWTO_CHECKED, language))}</p>
    </>
  )
}

export function WordsPage() {
  const { t, language, title } = usePageTitle('words')
  const groups = useMemo(() => withPictures(inGroups(wordGroupsIn(WORD_GROUPS, language), wordsIn(WORDS, language), wordEntry, language)), [language])
  return (
    <>
      <PageTitle
        title={title}
        intro={t('wordsIntro')}
        picture={PAGE_PICTURES.words}
      />
      <Directory groups={groups} searchLabel={t('searchWords')} noResults={t('noResults')} renderItem={showEntry} />
    </>
  )
}

export function TipsPage() {
  const { t, language, title } = usePageTitle('tips')
  const groups = useMemo(() => withPictures(inGroups(tipGroupsIn(TIP_GROUPS, language), tipsIn(TIPS, language), tipEntry, language)), [language])
  return (
    <>
      <PageTitle
        title={title}
        intro={t('tipsIntro')}
        picture={PAGE_PICTURES.tips}
      />
      {earlyGroupsIn(language).map((group) => (
        <section key={group.id} aria-labelledby={group.id} className="mt-8 first-of-type:mt-0">
          <h2 id={group.id} className="text-lg font-bold">
            {group.title}
          </h2>
          <ul className="panel mt-3">{group.items.map(showEntry)}</ul>
        </section>
      ))}
      <ul className="panel mt-4">
        <LinkRow to="/asylum" picture="asylum" title={t('afterMovingAsylum')} text={t('afterMovingAsylumText')} />
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-gray-600">{t('howChecked').replace('{date}', formatDate(EARLY_CHECKED, language))}</p>
      <h2 className="mt-12 text-xl font-bold">{t('moreTips')}</h2>
      <p className="mb-4 mt-1 leading-relaxed text-gray-600">{t('moreTipsText')}</p>
      <Directory groups={groups} searchLabel={t('searchTips')} noResults={t('noResults')} renderItem={showQuestion} />
    </>
  )
}

export function ExplorePage() {
  const { t, language, title } = usePageTitle('explore')
  const groups = useMemo(() => withPictures(exploreGroupsIn(language)), [language])
  return (
    <>
      <PageTitle title={title} intro={t('exploreIntro')} picture={PAGE_PICTURES.explore} />
      <Directory groups={groups} searchLabel={t('searchExplore')} noResults={t('noResults')} />
    </>
  )
}

export function ScamsPage() {
  const { t, language, title } = usePageTitle('scams')
  return (
    <>
      <PageTitle
        title={title}
        intro={t('scamsIntro')}
        picture={PAGE_PICTURES.scams}
      />
      <section aria-labelledby="after" className="panel py-5">
        <h2 id="after" className="text-lg font-bold">
          {t('scamPaid')}
        </h2>
        <p className="mt-1 leading-relaxed text-gray-700">{t('scamPaidText')}</p>
        <ol className="mt-3 space-y-4">
          {afterAScamIn(AFTER_A_SCAM, language).map((step, index) => (
            <li key={step.id} className="flex gap-3">
              <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sign-tint text-sm font-bold text-sign">
                {(index + 1).toLocaleString(language)}
              </span>
              <div className="min-w-0 space-y-2">
                <p className="leading-relaxed text-gray-800">{step.text}</p>
                {step.phone ? <PhoneButton phone={step.phone} /> : null}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="kinds" className="mt-8">
        <h2 id="kinds" className="text-lg font-bold">
          {t('scamKinds')}
        </h2>
        <ul className="panel mt-3">{entriesIn(scamsIn(SCAMS, language), scamEntry, language).map(showEntry)}</ul>
      </section>
    </>
  )
}
