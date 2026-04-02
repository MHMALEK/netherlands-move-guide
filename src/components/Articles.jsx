import { useState, useEffect } from 'react'
import { PortableText } from '@portabletext/react'
import { fetchArticles, fetchArticleCategories, urlFor } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { PhaseOrEmojiIcon } from './icons'

function Articles({ guideCategoryId = null, country: selectedCountry = null }) {
  const { language, country: localeCountry, isRTL } = useLocale()
  const t = useTranslations(language)
  const country = selectedCountry || localeCountry
  const [articles, setArticles] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedArticle, setSelectedArticle] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const [articlesData, categoriesData] = await Promise.all([
          fetchArticles(language, null, guideCategoryId, country),
          fetchArticleCategories(language)
        ])
        setArticles(articlesData)
        setCategories(categoriesData)
      } catch (error) {
        console.error('Error loading articles:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [language, guideCategoryId, country])

  useEffect(() => {
    const loadFilteredArticles = async () => {
      if (selectedCategory === null) return
      setLoading(true)
      try {
        const articlesData = await fetchArticles(language, selectedCategory, guideCategoryId, country)
        setArticles(articlesData)
      } catch (error) {
        console.error('Error loading filtered articles:', error)
      } finally {
        setLoading(false)
      }
    }
    loadFilteredArticles()
  }, [selectedCategory, language, guideCategoryId, country])

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedArticle) {
        closeArticleModal()
      }
    }

    if (selectedArticle) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [selectedArticle])

  const openArticleModal = (article) => {
    setSelectedArticle(article)
  }

  const closeArticleModal = () => {
    setSelectedArticle(null)
  }

  const filteredArticles = selectedCategory
    ? articles.filter(article => 
        article.categories?.some(cat => cat.slug?.current === selectedCategory)
      )
    : articles

  if (loading && articles.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>{t('loading')}</p>
      </div>
    )
  }

  return (
    <div className="mt-12 sm:mt-16">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">
          {t('articles') || 'Articles'}
        </h2>
        
        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-8 sm:mb-10 px-4">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-5 py-2.5 text-sm sm:text-base font-semibold rounded-lg transition-all duration-200 ${
                selectedCategory === null
                  ? 'bg-gray-900 text-white shadow-md hover:bg-gray-800'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-sm hover:shadow-md'
              }`}
            >
              {t('allCategories') || 'All Categories'}
            </button>
            {categories
              .filter(category => category && category._id)
              .map((category) => (
                <button
                  key={category._id}
                  onClick={() => setSelectedCategory(category.slug?.current || null)}
                  className={`px-5 py-2.5 text-sm sm:text-base font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 ${
                    selectedCategory === category.slug?.current
                      ? 'bg-gray-900 text-white shadow-md hover:bg-gray-800'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-sm hover:shadow-md'
                  }`}
                >
                  {category.icon && (
                    <PhaseOrEmojiIcon value={category.icon} className="size-5 text-current" strokeWidth={2} />
                  )}
                  <span>{category.title || 'Uncategorized'}</span>
                </button>
              ))}
          </div>
        )}
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">
          <p>{t('loading')}</p>
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>{t('noArticles') || 'No articles found'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article._id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 flex flex-col group"
            >
              {/* Main Image */}
              <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                {article.mainImage ? (
                  <img
                    src={urlFor(article.mainImage).width(600).url()}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
                {/* Category Badge Overlay */}
                {article.categories && article.categories.length > 0 && (
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    {article.categories
                      .filter(category => category && category._id)
                      .slice(0, 2)
                      .map((category) => (
                        <span
                          key={category._id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/95 backdrop-blur-sm text-gray-800 rounded-full shadow-sm border border-gray-200/50"
                        >
                          {category.icon && (
                            <PhaseOrEmojiIcon value={category.icon} className="size-4 text-gray-800" strokeWidth={2} />
                          )}
                          <span>{category.title || 'Uncategorized'}</span>
                        </span>
                      ))}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                {/* Title */}
                <h3 className={`text-xl sm:text-2xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-gray-700 transition-colors ${isRTL ? 'text-right' : 'text-left'}`}>
                  {article.title}
                </h3>

                {/* Short Description */}
                {article.shortDesc && (
                  <div className={`prose prose-sm max-w-none text-gray-600 mb-4 flex-1 ${isRTL ? 'prose-rtl text-right' : 'prose-ltr text-left'}`}>
                    <PortableText
                      value={article.shortDesc}
                      components={{
                        block: {
                          normal: ({ children }) => <p className="mb-2 leading-relaxed text-sm sm:text-base line-clamp-3">{children}</p>,
                        },
                        marks: {
                          strong: ({ children }) => <strong className="font-semibold text-gray-800">{children}</strong>,
                          em: ({ children }) => <em className="italic">{children}</em>,
                        },
                      }}
                    />
                  </div>
                )}

                {/* Tags */}
                {article.tags && article.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {article.tags.slice(0, 4).map((tag, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-md border border-blue-100 hover:bg-blue-100 transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                    {article.tags.length > 4 && (
                      <span className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-md">
                        +{article.tags.length - 4}
                      </span>
                    )}
                  </div>
                )}

                {/* Read More Button */}
                <button
                  onClick={() => openArticleModal(article)}
                  className={`mt-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gray-900 rounded-lg hover:bg-gray-800 active:bg-gray-950 transition-all shadow-sm hover:shadow-md ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <span>{t('readMore') || 'Read More'}</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Article Modal */}
      {selectedArticle && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto"
          onClick={closeArticleModal}
        >
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"></div>
          
          {/* Modal Content */}
          <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6">
            <div 
              className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeArticleModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-white transition-all shadow-sm"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Main Image */}
              {selectedArticle.mainImage && (
                <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <img
                    src={urlFor(selectedArticle.mainImage).width(1200).url()}
                    alt={selectedArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Modal Content */}
              <div className="overflow-y-auto flex-1 p-6 sm:p-8">
                {/* Categories */}
                {selectedArticle.categories && selectedArticle.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedArticle.categories
                      .filter(category => category && category._id)
                      .map((category) => (
                        <span
                          key={category._id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold bg-gray-100 text-gray-800 rounded-full border border-gray-200"
                        >
                          {category.icon && (
                            <PhaseOrEmojiIcon value={category.icon} className="size-5 text-gray-800" strokeWidth={2} />
                          )}
                          <span>{category.title || 'Uncategorized'}</span>
                        </span>
                      ))}
                  </div>
                )}

                {/* Title */}
                <h2 className={`text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight ${isRTL ? 'text-right' : 'text-left'}`}>
                  {selectedArticle.title}
                </h2>

                {/* Tags */}
                {selectedArticle.tags && selectedArticle.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedArticle.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 text-sm font-medium bg-blue-50 text-blue-700 rounded-md border border-blue-100"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Long Description */}
                {selectedArticle.longDesc && (
                  <div className={`prose prose-lg max-w-none text-gray-700 mb-6 ${isRTL ? 'prose-rtl text-right' : 'prose-ltr text-left'}`}>
                    <PortableText
                      value={selectedArticle.longDesc}
                      components={{
                        block: {
                          h1: ({ children }) => <h1 className="text-3xl font-bold mt-6 mb-4 text-gray-900">{children}</h1>,
                          h2: ({ children }) => <h2 className="text-2xl font-bold mt-5 mb-3 text-gray-900">{children}</h2>,
                          h3: ({ children }) => <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">{children}</h3>,
                          normal: ({ children }) => <p className="mb-4 leading-relaxed text-base text-gray-700">{children}</p>,
                          blockquote: ({ children }) => (
                            <blockquote className={`border-l-4 border-gray-300 pl-6 my-4 italic text-gray-600 bg-gray-50 py-3 rounded-r ${isRTL ? 'border-l-0 border-r-4 pr-6 rounded-l' : ''}`}>
                              {children}
                            </blockquote>
                          ),
                        },
                        marks: {
                          strong: ({ children }) => <strong className="font-bold text-gray-900">{children}</strong>,
                          em: ({ children }) => <em className="italic">{children}</em>,
                          link: ({ value, children }) => (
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
                          bullet: ({ children }) => <ul className={`list-disc mb-4 space-y-2 text-gray-700 ml-6 ${isRTL ? 'ml-0 mr-6' : ''}`}>{children}</ul>,
                          number: ({ children }) => <ol className={`list-decimal mb-4 space-y-2 text-gray-700 ml-6 ${isRTL ? 'ml-0 mr-6' : ''}`}>{children}</ol>,
                        },
                        types: {
                          image: ({ value }) => {
                            if (!value?.asset) return null
                            return (
                              <figure className="my-6">
                                <img
                                  src={value.asset.url}
                                  alt={value.alt || ''}
                                  className="w-full rounded-lg shadow-md"
                                />
                                {value.caption && (
                                  <figcaption className="text-sm text-gray-500 mt-2 text-center">
                                    {value.caption}
                                  </figcaption>
                                )}
                              </figure>
                            )
                          },
                        },
                      }}
                    />
                  </div>
                )}

                {/* Source Link */}
                {selectedArticle.source && (
                  <div className={`mt-8 pt-6 border-t-2 border-gray-200 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <p className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">{t('source') || 'Source'}:</p>
                    <a
                      href={selectedArticle.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-6 py-3 text-base font-semibold text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-all shadow-md hover:shadow-lg"
                    >
                      <span>{selectedArticle.source.name}</span>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Articles

