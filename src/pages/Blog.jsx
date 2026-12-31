import { ExternalLink } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { PortableText } from '@portabletext/react'
import { LinkRow } from '../components/InfoSections'
import LinkedText, { WordLinks } from '../components/LinkedText'
import PageTitle from '../components/PageTitle'
import { articleIn } from '../content/persian'
import { englishProps } from '../content/usefulPages'
import { fetchArticleBySlug, fetchArticles, urlFor } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { useStored } from '../hooks/useStored'
import { useTranslations } from '../utils/translations'

const textOf = (block) => (block.children ?? []).map(({ text }) => text ?? '').join('')
/** Without bold words or links of its own. */
const isPlain = (block) => (block.children ?? []).every(({ marks }) => !marks?.length)

const portableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mb-3 mt-6 text-xl font-semibold text-gray-900">{children}</h2>,
    h3: ({ children }) => <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900">{children}</h3>,
    normal: ({ value, children }) => (
      <p className="mb-4 text-base leading-relaxed text-gray-700">{isPlain(value) ? <LinkedText>{textOf(value)}</LinkedText> : children}</p>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <a href={value?.href} className="font-medium text-sign underline underline-offset-2" target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-4 list-disc space-y-1 ps-5 text-gray-700">{children}</ul>,
    number: ({ children }) => <ol className="mb-4 list-decimal space-y-1 ps-5 text-gray-700">{children}</ol>,
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      return (
        <img src={urlFor(value).width(1200).url()} alt={value.alt || ''} className="my-6 w-full rounded-xl" />
      )
    },
  },
}

/** The stored articles have text without a type, and PortableText leaves those out: the page was empty. */
const withSpans = (blocks) =>
  blocks.map((block) => ({ ...block, children: block.children?.map((child) => ({ _type: 'span', ...child })) }))

function articleSlug(article) {
  if (!article?.slug) return ''
  return typeof article.slug === 'string' ? article.slug : article.slug.current || ''
}

function articleExcerpt(article) {
  const value = article?.excerpt || article?.shortDesc
  return typeof value === 'string' ? value : ''
}

function ArticleIndex() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { data: articles, loading } = useStored(`articles.${language}`, () => fetchArticles(language))

  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={t('articles')} picture="articles" />
      {articles?.length ? (
        <ul className="panel">
          {articles.map((stored) => articleIn(stored, language)).map((article) => (
            <LinkRow
              key={article._id}
              to={`/articles/${articleSlug(article)}`}
              title={article.title}
              text={articleExcerpt(article)}
            />
          ))}
        </ul>
      ) : (
        <p className="py-12 text-gray-600" role="status">
          {loading ? t('loading') : t('noArticles')}
        </p>
      )}
    </>
  )
}

function Article({ slug }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { data, loading } = useStored(`article.${slug}.${language}`, () => fetchArticleBySlug(slug, language))
  const article = data ? articleIn(data, language) : null
  const body = [article?.content, article?.longDesc].find(Array.isArray)
  const texts = article?.paragraphs ?? (body ?? []).filter((block) => block._type === 'block' && isPlain(block)).map(textOf)

  return (
    <>
      <PageTitle parent={{ to: '/articles', label: t('articles') }} title={article?.title} intro={articleExcerpt(article)} head={article ? { title: article.title, description: articleExcerpt(article) || article.paragraphs?.[0] } : null} />
      {!article ? (
        <p className="py-12 text-gray-600" role="status">
          {loading ? t('loading') : t('postNotFound')}
        </p>
      ) : (
        <WordLinks texts={texts}>
          <article {...englishProps(!article.paragraphs, language)} className="panel py-5">
            {article.mainImage ? (
              <img src={urlFor(article.mainImage).width(1400).url()} alt="" className="w-full rounded-xl" />
            ) : null}
            {article.paragraphs ? (
              <div className="space-y-4 leading-relaxed text-gray-700 [&:not(:first-child)]:mt-6">
                {article.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <LinkedText>{paragraph}</LinkedText>
                  </p>
                ))}
              </div>
            ) : body ? (
              <div className="mt-6">
                <PortableText value={withSpans(body)} components={portableTextComponents} />
              </div>
            ) : typeof article.longDesc === 'string' ? (
              <p className="mt-6 leading-relaxed text-gray-700">{article.longDesc}</p>
            ) : null}
            {typeof article.source === 'string' && article.source.startsWith('http') ? (
              <a
                href={article.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 break-all text-sm font-semibold text-sign underline-offset-4 hover:underline"
              >
                {article.source}
                <ExternalLink className="size-4 shrink-0" aria-hidden />
              </a>
            ) : null}
          </article>
        </WordLinks>
      )}
    </>
  )
}

function Blog() {
  const { slug } = useParams()
  return slug ? <Article key={slug} slug={slug} /> : <ArticleIndex />
}

export default Blog
