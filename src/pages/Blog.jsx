import { useParams } from 'react-router-dom'
import { InsideLink, OutsideLink } from '../components/Entry'
import { LinkRow } from '../components/InfoSections'
import LinkedText, { WordLinks } from '../components/LinkedText'
import PageTitle from '../components/PageTitle'
import { formatDate } from '../content/personalDeadlines'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useArticle, useArticles } from '../hooks/useArticles'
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
    <div className="flex flex-wrap gap-x-6">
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
    </div>
  )
}

function Section({ id, title, text, steps, points, links, see }) {
  const { language } = useLocale()
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 space-y-3 border-t border-gray-200 pb-3 pt-6">
      <h2 id={`${id}-title`} className="text-xl font-bold leading-snug">
        {inLanguage(title, language)}
      </h2>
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
    </section>
  )
}

function ArticleIndex() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { data: articles, loading } = useArticles()

  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={t('articles')} picture="articles" />
      {articles ? (
        <ul className="panel">
          {articles.map(({ slug, title, summary }) => (
            <LinkRow key={slug} to={`/articles/${slug}`} title={inLanguage(title, language)} text={inLanguage(summary, language)} />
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
  const parent = { to: '/articles', label: t('articles') }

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
          {article.read?.length ? (
            <section aria-labelledby="read-title" className="mt-5">
              <h2 id="read-title" className="font-bold">
                {t('articleRead')}
              </h2>
              <Links links={article.read} />
            </section>
          ) : null}
          <nav aria-labelledby="contents-title" className="no-print mb-4 mt-4">
            <h2 id="contents-title" className="font-bold">
              {t('articleContents')}
            </h2>
            <ul className="mt-1 grid gap-x-6 sm:grid-cols-2">
              {article.sections.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex min-h-11 items-center py-1 leading-snug text-sign underline-offset-4 hover:underline">
                    {inLanguage(title, language)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {article.sections.map((section) => (
            <Section key={section.id} {...section} />
          ))}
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
