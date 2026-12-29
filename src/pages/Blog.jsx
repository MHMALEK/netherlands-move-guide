import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PortableText } from '@portabletext/react'
import Navigation from '../components/Navigation'
import { PageHeader } from '../components/Sign'
import UsefulPages from '../components/UsefulPages'
import { fetchArticleBySlug, fetchArticles, urlFor } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const portableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mb-3 mt-6 text-xl font-semibold text-gray-900">{children}</h2>,
    h3: ({ children }) => <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900">{children}</h3>,
    normal: ({ children }) => <p className="mb-4 text-base leading-relaxed text-gray-700">{children}</p>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <a href={value?.href} className="underline" target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-4 list-disc space-y-1 pl-5 text-gray-700">{children}</ul>,
    number: ({ children }) => <ol className="mb-4 list-decimal space-y-1 pl-5 text-gray-700">{children}</ol>,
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
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetchArticles(language).then((items) => {
      if (cancelled) return
      setArticles(items)
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [language])

  useEffect(() => {
    document.title = `${t('articles')} — hometo.nl`
  }, [t])

  return (
    <div className="min-h-screen bg-gray-50 text-stone-950">
      <Navigation showChecklist={false} />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <PageHeader place="articles" title={t('articles')} />
        {loading ? (
          <p className="mt-8 text-sm text-stone-500">{t('loading')}</p>
        ) : articles.length === 0 ? (
          <p className="mt-8 text-sm text-stone-500">{t('noArticles')}</p>
        ) : (
          <ul className="mt-8 space-y-4">
            {articles.map((article) => {
              const slug = articleSlug(article)
              const excerpt = articleExcerpt(article)
              return (
              <li key={article._id}>
                <Link
                  to={`/articles/${slug}`}
                  className="flex gap-4 rounded-xl border border-stone-300 bg-white p-4 hover:border-sign sm:p-5"
                >
                  {article.mainImage ? (
                    <img
                      src={urlFor(article.mainImage).width(240).height(180).fit('crop').url()}
                      alt=""
                      className="size-20 shrink-0 rounded-xl object-cover sm:size-24"
                    />
                  ) : null}
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold leading-snug">{article.title}</span>
                    {excerpt ? (
                      <span className="mt-2 block text-sm leading-relaxed text-stone-700">{excerpt}</span>
                    ) : null}
                  </span>
                </Link>
              </li>
              )
            })}
          </ul>
        )}
        <UsefulPages />
      </main>
    </div>
  )
}

function Article({ slug }) {
  const { language, locale } = useLocale()
  const t = useTranslations(language)
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchArticleBySlug(slug, language)
      .then((item) => {
        if (cancelled) return
        setArticle(item)
        setLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setArticle(null)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [slug, language])

  useEffect(() => {
    if (article?.title) document.title = `${article.title} — hometo.nl`
  }, [article])

  return (
    <div className="min-h-screen bg-gray-50 text-stone-950">
      <Navigation showChecklist={false} />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <Link to="/articles" className="text-sm font-medium text-stone-500 hover:text-stone-900">
          {t('back')}
        </Link>
        {loading ? (
          <p className="mt-8 text-sm text-stone-500">{t('loading')}</p>
        ) : !article ? (
          <h1 className="mt-8 text-2xl font-semibold">{t('postNotFound')}</h1>
        ) : (
          <article className="mt-6">
            {article.phaseTitle ? (
              <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{article.phaseTitle}</p>
            ) : null}
            <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{article.title}</h1>
            {articleExcerpt(article) ? (
              <p className="mt-3 max-w-xl text-base leading-relaxed text-stone-600">{articleExcerpt(article)}</p>
            ) : null}
            {article.mainImage ? (
              <img
                src={urlFor(article.mainImage).width(1400).url()}
                alt=""
                className="mt-6 w-full rounded-3xl"
              />
            ) : null}
            {Array.isArray(article.content) || Array.isArray(article.longDesc) ? (
              <div className="mt-6">
                <PortableText
                  value={Array.isArray(article.content) ? article.content : article.longDesc}
                  components={portableTextComponents}
                />
              </div>
            ) : typeof article.longDesc === 'string' ? (
              <p className="mt-6 text-base leading-relaxed text-stone-700">{article.longDesc}</p>
            ) : null}
            {typeof article.source === 'string' && article.source.startsWith('http') ? (
              <a
                href={article.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-xl border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800 hover:border-stone-900"
              >
                {article.source}
              </a>
            ) : null}
          </article>
        )}
      </main>
    </div>
  )
}

function Blog() {
  const { slug } = useParams()
  if (slug) return <Article slug={slug} />
  return <ArticleIndex />
}

export default Blog
