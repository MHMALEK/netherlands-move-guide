import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { PortableText } from '@portabletext/react'
import { fetchPostBySlug, urlFor } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function PostDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { language, country } = useLocale()
  const t = useTranslations(language)
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true)
        const data = await fetchPostBySlug(slug, language, country)
        if (!data) {
          setError('Post not found')
        } else {
          setPost(data)
        }
      } catch (err) {
        setError('Failed to load post')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      loadPost()
    }
  }, [slug, language, country])

  const { locale } = useParams()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">{t('loading')}</div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('postNotFound')}</h1>
          <Link
            to={`/${locale || 'global'}`}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            {t('backToHome')}
          </Link>
        </div>
      </div>
    )
  }

  const imageUrl = post.mainImage ? urlFor(post.mainImage).width(1200).url() : null

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t('back')}
        </button>

        {/* Post Header */}
        <article className="bg-white rounded-lg shadow-md overflow-hidden">
          {imageUrl && (
            <div className="h-96 overflow-hidden">
              <img
                src={imageUrl}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 md:p-8">
            {/* Category and Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {post.category && (
                <Link
                  to={`/category/${post.categorySlug}`}
                  className="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full hover:bg-blue-200 transition-colors"
                >
                  {post.category}
                </Link>
              )}
              {post.tags && post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-block px-3 py-1 text-sm font-medium bg-gray-100 text-gray-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {post.title}
            </h1>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {post.excerpt}
              </p>
            )}

            {/* Meta Info */}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-6 border-b border-gray-200">
              {post.publishedAt && (
                <span>
                  {new Date(post.publishedAt).toLocaleDateString(language === 'fa' ? 'fa-IR' : language === 'fr' ? 'fr-FR' : 'en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              )}
              {post.countries && post.countries.length > 0 && (
                <span>
                  {t('country')}: {post.countries.join(', ')}
                </span>
              )}
            </div>

            {/* Content */}
            {(post.content || post.body) && (
              <div className="prose prose-lg max-w-none">
                <PortableText
                  value={post.content || post.body}
                  components={{
                    block: {
                      h1: ({children}) => <h1 className="text-3xl font-bold mt-8 mb-4">{children}</h1>,
                      h2: ({children}) => <h2 className="text-2xl font-bold mt-6 mb-3">{children}</h2>,
                      h3: ({children}) => <h3 className="text-xl font-bold mt-5 mb-2">{children}</h3>,
                      h4: ({children}) => <h4 className="text-lg font-bold mt-4 mb-2">{children}</h4>,
                      normal: ({children}) => <p className="mb-4 leading-relaxed">{children}</p>,
                      blockquote: ({children}) => (
                        <blockquote className="border-r-4 border-blue-500 pr-4 my-4 italic text-gray-700">
                          {children}
                        </blockquote>
                      ),
                    },
                    marks: {
                      strong: ({children}) => <strong className="font-bold">{children}</strong>,
                      em: ({children}) => <em className="italic">{children}</em>,
                      code: ({children}) => (
                        <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">
                          {children}
                        </code>
                      ),
                      link: ({value, children}) => (
                        <a
                          href={value?.href}
                          target={value?.blank ? '_blank' : '_self'}
                          rel={value?.blank ? 'noopener noreferrer' : undefined}
                          className="text-blue-600 hover:text-blue-800 underline"
                        >
                          {children}
                        </a>
                      ),
                    },
                    list: {
                      bullet: ({children}) => <ul className="list-disc list-inside mb-4 space-y-2">{children}</ul>,
                      number: ({children}) => <ol className="list-decimal list-inside mb-4 space-y-2">{children}</ol>,
                    },
                    types: {
                      image: ({value}) => {
                        if (!value?.asset) return null
                        const imageUrl = urlFor(value).width(800).url()
                        return (
                          <figure className="my-6">
                            <img
                              src={imageUrl}
                              alt={value.alt || ''}
                              className="w-full rounded-lg"
                            />
                            {value.caption && (
                              <figcaption className="text-sm text-gray-500 mt-2 text-center">
                                {value.caption}
                              </figcaption>
                            )}
                          </figure>
                        )
                      },
                      code: ({value}) => (
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4">
                          <code className="text-sm">{value.code}</code>
                        </pre>
                      ),
                    },
                  }}
                />
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  )
}

export default PostDetail

