import { useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { InsideLink, OutsideLink } from '../components/Entry'
import { LinkRow } from '../components/InfoSections'
import LinkedText, { WordLinks } from '../components/LinkedText'
import MoreLinks from '../components/MoreLinks'
import PageTitle from '../components/PageTitle'
import Reveal from '../components/Reveal'
import ShareInvite from '../components/ShareInvite'
import { formatDate } from '../content/personalDeadlines'
import { GUIDES_PATH, oldSubjectPath, SUBJECTS, subjectPath, TOOL_PAGES } from '../content/subjects'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useArticle } from '../hooks/useArticles'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

/** Every sentence of an article, in the order someone reads them. */
const textsOf = ({ short, sections }, language) =>
  [short, ...sections.flatMap(({ text, steps, points }) => [text, steps, points])].flatMap((lines) => (lines ? inLanguage(lines, language) : []))

function Lines({ lines, ordered = false }) {
  const List = ordered ? 'ol' : 'ul'
  return (
    <List
      className={`space-y-2 leading-relaxed text-gray-800 ${
        ordered ? 'list-decimal ps-6 marker:font-semibold marker:text-gray-600' : 'list-disc ps-5 marker:text-gray-400'
      }`}
    >
      {lines.map((line) => (
        <li key={line}>
          <LinkedText>{line}</LinkedText>
        </li>
      ))}
    </List>
  )
}

function Links({ links = [], see = [] }) {
  const { language } = useLocale()
  return (
    <MoreLinks lead>
      {links.map(({ url, title }) => {
        const href = typeof url === 'string' ? url : inLanguage(url, language)
        return (
          <OutsideLink key={href} href={href}>
            {inLanguage(title, language)}
          </OutsideLink>
        )
      })}
      {see.map(({ href, title }) => (
        <InsideLink key={href} to={href}>
          {inLanguage(title, language)}
        </InsideLink>
      ))}
    </MoreLinks>
  )
}

/** A closed row with the question, that opens in place for the answer. So the whole article is a short list first. */
function Section({ id, title, text, steps, points, links, see, open, onToggle }) {
  const { language } = useLocale()
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-b border-gray-200 last:border-b-0">
      <h2>
        <button
          type="button"
          id={`${id}-title`}
          aria-expanded={open}
          aria-controls={`${id}-text`}
          onClick={onToggle}
          className="group flex min-h-14 w-full touch-manipulation items-center gap-3 py-3 text-start"
        >
          <span className="min-w-0 flex-1 text-lg font-bold leading-snug group-hover:text-sign">{inLanguage(title, language)}</span>
          <ChevronDown className={`turn size-5 shrink-0 text-gray-500 ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h2>
      <Reveal id={`${id}-text`} open={open}>
        <div className="space-y-3 pb-4">
          {text
            ? inLanguage(text, language).map((line) => (
                <p key={line} className="leading-relaxed text-gray-800">
                  <LinkedText>{line}</LinkedText>
                </p>
              ))
            : null}
          {steps ? <Lines ordered lines={inLanguage(steps, language)} /> : null}
          {points ? <Lines lines={inLanguage(points, language)} /> : null}
          <Links links={links} see={see} />
        </div>
      </Reveal>
    </section>
  )
}

/** `#id` in the address opens that section. PagePlace then scrolls to it. */
function Sections({ sections }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash, key } = useLocation()
  const [openIds, setOpenIds] = useVisitState('open-sections', [])
  const ids = sections.map(({ id }) => id)
  const allOpen = ids.every((id) => openIds.includes(id))

  useEffect(() => {
    const id = hash.slice(1)
    if (ids.includes(id) && !openIds.includes(id)) setOpenIds([...openIds, id])
    // Only when the address changes: after that the reader decides what is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, key])

  return (
    <div className="mt-4">
      <div className="no-print flex justify-end">
        <button
          type="button"
          onClick={() => setOpenIds(allOpen ? [] : ids)}
          className="min-h-11 touch-manipulation text-sm font-semibold text-sign underline-offset-4 hover:underline"
        >
          {t(allOpen ? 'articleCloseAll' : 'articleOpenAll')}
        </button>
      </div>
      <div className="border-y border-gray-200">
        {sections.map((section) => (
          <Section
            key={section.id}
            {...section}
            open={openIds.includes(section.id)}
            onToggle={() => setOpenIds(openIds.includes(section.id) ? openIds.filter((id) => id !== section.id) : [...openIds, section.id])}
          />
        ))}
      </div>
    </div>
  )
}

/** All guides and tools, by subject. */
function GuideIndex() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const moved = oldSubjectPath(hash)
  if (moved) return <Navigate to={moved} replace />

  return (
    <>
      <PageTitle title={t('articles')} intro={t('articlesIntro')} />
      <ul className="panel">
        {SUBJECTS.map(({ id, picture, title, text }) => (
          <LinkRow key={id} to={subjectPath(id)} picture={picture} title={inLanguage(title, language)} text={inLanguage(text, language)} />
        ))}
      </ul>
      <h2 className="mt-8 text-lg font-bold">{t('guidesTools')}</h2>
      <ul className="panel mt-3">
        {TOOL_PAGES.map(({ href, title }) => (
          <LinkRow key={href} to={href} title={inLanguage(title, language)} />
        ))}
        <LinkRow to="/how" title={t('allHow')} />
      </ul>
      <ShareInvite />
    </>
  )
}

function Article({ slug }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { data: article, loading } = useArticle(slug)
  const parent = { to: GUIDES_PATH, label: t('navGuides') }

  if (!article) {
    return (
      <>
        <PageTitle parent={parent} title={loading ? null : t('postNotFound')} />
        {loading ? (
          <p className="py-12 text-gray-600" role="status">
            {t('loading')}
          </p>
        ) : null}
      </>
    )
  }

  return (
    <>
      <PageTitle parent={parent} title={inLanguage(article.title, language)} intro={inLanguage(article.summary, language)} />
      <WordLinks texts={textsOf(article, language)}>
        <article className="panel py-5">
          <section aria-labelledby="short-title" className="space-y-2 rounded-xl bg-sign-tint px-4 py-3">
            <h2 id="short-title" className="font-bold">
              {t('articleShort')}
            </h2>
            <Lines lines={inLanguage(article.short, language)} />
          </section>
          {article.check ? (
            <ul className="mt-3">
              <LinkRow to={article.check.href} picture="question" title={inLanguage(article.check.title, language)} />
            </ul>
          ) : null}
          <Sections sections={article.sections} />
          {article.read?.length ? (
            <section aria-labelledby="read-title" className="mt-6">
              <h2 id="read-title" className="font-bold">
                {t('articleRead')}
              </h2>
              <Links links={article.read} />
            </section>
          ) : null}
        </article>
      </WordLinks>
      <p className="mt-6 text-sm leading-relaxed text-gray-600">{t('howChecked').replace('{date}', formatDate(article.checked, language))}</p>
    </>
  )
}

function Blog() {
  const { slug } = useParams()
  return slug ? <Article key={slug} slug={slug} /> : <GuideIndex />
}

export default Blog
