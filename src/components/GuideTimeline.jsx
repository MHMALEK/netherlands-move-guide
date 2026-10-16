import { useState, useEffect } from 'react'
import { fetchGuideTimeline } from '../services/api'
import { useLocale } from '../contexts/LocaleContext'
import Timeline from './Timeline'
import TimelineHorizontal from './TimelineHorizontal'
import { urlFor } from '../services/api'
import { Link } from 'react-router-dom'
import { PhaseOrEmojiIcon } from './icons'

function GuideTimeline({ guide }) {
  const { language, country } = useLocale()
  const [timelineData, setTimelineData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [steps, setSteps] = useState([])

  useEffect(() => {
    const loadTimeline = async () => {
      if (!guide?._id) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const data = await fetchGuideTimeline(guide._id, language, country)
        setTimelineData(data)

        if (data) {
          // Transform guide items to steps format
          const phaseOrder = data.phases.order || []
          const transformedSteps = []

          phaseOrder.forEach(phaseId => {
            const phaseItems = data.items[phaseId] || []
            phaseItems.forEach(item => {
              transformedSteps.push({
                id: item._id,
                title: item.title,
                mainImage: item.mainImage,
                color: item.color || 'blue',
                summary: item.summary,
                phase: item.phase,
                deadline: item.deadline,
                warning: item.warning,
                warningTitle: item.warningTitle,
                tip: item.tip,
                description: item.description,
                moreInfoLink: item.moreInfoLink,
                whatToBring: item.whatToBring,
                expanded: false,
                order: item.order || 0
              })
            })
          })

          // Sort by phase and order
          transformedSteps.sort((a, b) => {
            const phaseOrderA = phaseOrder.indexOf(a.phase)
            const phaseOrderB = phaseOrder.indexOf(b.phase)
            if (phaseOrderA !== phaseOrderB) {
              return phaseOrderA - phaseOrderB
            }
            return (a.order || 0) - (b.order || 0)
          })

          setSteps(transformedSteps)
        }
      } catch (error) {
        console.error('Error loading guide timeline:', error)
        setTimelineData(null)
        setSteps([])
      } finally {
        setLoading(false)
      }
    }

    loadTimeline()
  }, [guide, language, country])

  const toggleStepExpanded = (id) => {
    setSteps(steps.map(step => 
      step.id === id ? { ...step, expanded: !step.expanded } : step
    ))
  }

  if (!guide) {
    return null
  }

  if (loading) {
    return (
      <div className="mb-8 sm:mb-12">
        <div className="text-center py-12 text-gray-500">
          <p>Loading guide timeline...</p>
        </div>
      </div>
    )
  }

  if (!timelineData) {
    return (
      <div className="mb-8 sm:mb-12">
        <div className="text-center py-12 text-gray-500">
          <p>No timeline data available for this guide.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mb-8 sm:mb-12 md:mb-16">
      {/* Guide Header */}
      <div className="mb-6 sm:mb-8 bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          {guide.featuredImage && (
            <div className="flex-shrink-0 w-full sm:w-48 h-48 sm:h-40 rounded-lg overflow-hidden">
              <img
                src={urlFor(guide.featuredImage).width(400).height(300).url()}
                alt={guide.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              {guide.title}
            </h2>
            {guide.description && (
              <p className="text-sm sm:text-base text-gray-600 mb-4">
                {guide.description}
              </p>
            )}
            {guide.category && (
              <div className="flex items-center gap-2 mb-3">
                {guide.category.icon && (
                  <PhaseOrEmojiIcon value={guide.category.icon} className="size-5 text-gray-700" strokeWidth={2} />
                )}
                <span className="text-sm text-gray-600">{guide.category.title}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      {steps.length > 0 ? (
        <div id="guide-timeline" className="space-y-12 sm:space-y-16">
          {/* Horizontal Timeline */}
          <div>
            <div className="mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Timeline</h2>
            </div>
            <TimelineHorizontal 
              steps={steps} 
              phases={timelineData.phases}
              onToggle={toggleStepExpanded}
            />
          </div>
          
          {/* Vertical Timeline */}
          <div>
            <div className="mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Detailed Timeline</h2>
            </div>
            <Timeline 
              steps={steps} 
              phases={timelineData.phases}
              onToggle={toggleStepExpanded}
            />
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <p>No timeline items available for this guide.</p>
        </div>
      )}

      {/* Related Posts Section */}
      {timelineData.posts && timelineData.posts.length > 0 && (
        <div className="mt-12 sm:mt-16">
          <div className="mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Related Blog Posts</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {timelineData.posts.map((post) => (
              <Link
                key={post._id}
                to={`/${language}/post/${post.slug.current}`}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                {post.mainImage && (
                  <div className="w-full h-48 overflow-hidden">
                    <img
                      src={urlFor(post.mainImage).width(400).height(300).url()}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Related Articles Section */}
      {timelineData.articles && timelineData.articles.length > 0 && (
        <div className="mt-12 sm:mt-16">
          <div className="mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Related Articles</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {timelineData.articles.map((article) => (
              <Link
                key={article._id}
                to={`/${language}/article/${article.slug.current}`}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                {article.mainImage && (
                  <div className="w-full h-48 overflow-hidden">
                    <img
                      src={urlFor(article.mainImage).width(400).height(300).url()}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  {article.shortDesc && (
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {typeof article.shortDesc === 'string' 
                        ? article.shortDesc 
                        : article.shortDesc[0]?.children[0]?.text || ''}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default GuideTimeline

