import { useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLocation, useParams } from 'react-router-dom'
import { InsideLink, OutsideLink } from '../components/Entry'
import { LinkRow } from '../components/InfoSections'
import LinkedText, { WordLinks } from '../components/LinkedText'
import MoreLinks from '../components/MoreLinks'
import PageTitle from '../components/PageTitle'
import Pictogram from '../components/Pictogram'
import Reveal from '../components/Reveal'
import { subjectOf, SUBJECTS } from '../content/articles/subjects'
import { formatDate } from '../content/personalDeadlines'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useArticle, useArticles } from '../hooks/useArticles'
import { useOpenRow } from '../hooks/useOpenRow'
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

function Subject({ id, picture, title, text, plans = [], articles }) {
  const { language } = useLocale()
  const [open, toggle] = useOpenRow(id)
  return (
    <li id={id} className="scroll-mt-20 border-b border-gray-200 last:border-b-0">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-articles`}
          onClick={toggle}
          className="group flex min-h-16 w-full touch-manipulation items-center gap-3 py-3 text-start"
        >
          <Pictogram name={picture} />
          <span className="min-w-0 flex-1">
            <span className="block font-semibold leading-snug group-hover:text-sign">{inLanguage(title, language)}</span>
            <span className="mt-0.5 block text-sm font-normal leading-relaxed text-gray-600">{inLanguage(text, language)}</span>
          </span>
          <ChevronDown className={`turn size-5 shrink-0 text-gray-500 ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h2>
      <Reveal id={`${id}-articles`} open={open}>
        <ul className="mb-3 rounded-xl bg-sign-tint px-4">
          {plans.map((plan) => (
            <LinkRow key={plan.href} to={plan.href} title={inLanguage(plan.title, language)} />
          ))}
          {articles.map((article) => (
            <LinkRow key={article.slug} to={`/articles/${article.slug}`} title={inLanguage(article.title, language)} />
          ))}
        </ul>
      </Reveal>
    </li>
  )
}

function ArticleIndex() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { data: articles, loading } = useArticles()

  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={t('articles')} intro={t('articlesIntro')} picture="articles" />
      {articles ? (
        <ul className="panel">
          {SUBJECTS.map((subject) => (
            <Subject key={subject.id} {...subject} articles={subject.articles.map((slug) => articles.find((article) => article.slug === slug)).filter(Boolean)} />
          ))}
        </ul>
      ) : (
        <p className="py-12 text-gray-600" role="status">
          {t(loading ? 'loading' : 'noArticles')}
        </p>
      )}
    </>
  )
}

function Article({ slug }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { data: article, loading } = useArticle(slug)
  const subject = subjectOf(slug)
  const parent = subject ? { to: `/articles#${subject.id}`, label: inLanguage(subject.title, language) } : { to: '/articles', label: t('articles') }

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
  return slug ? <Article key={slug} slug={slug} /> : <ArticleIndex />
}

export default Blog
