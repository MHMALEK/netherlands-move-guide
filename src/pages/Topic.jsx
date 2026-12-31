import { Navigate, useParams } from 'react-router-dom'
import DeadlineInfo from '../components/DeadlineInfo'
import { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import StepDetails from '../components/StepDetails'
import { ARRIVAL_DEADLINES, findStepFor } from '../content/personalDeadlines'
import { TOPIC_PICTURES } from '../content/pictograms'
import { topicHead } from '../content/pageHead'
import { taskName, taskSlug } from '../content/taskNames'
import { isTopic } from '../content/topics'
import { useLocale } from '../contexts/LocaleContext'
import { useSettleInSteps } from '../hooks/useSettleInSteps'
import { useTranslations } from '../utils/translations'

/** One answer on its own page: no plan, no ticks, nothing to fill in. */
function Topic() {
  const { slug } = useParams()
  const { language } = useLocale()
  const t = useTranslations(language)
  const { steps, loading } = useSettleInSteps(language)
  const step = steps.find((item) => taskSlug(item) === slug)
  const deadline = step ? ARRIVAL_DEADLINES.find((item) => findStepFor(item, [step])) : null

  if (!isTopic(slug)) return <Navigate to="/start" replace />
  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={step ? taskName(step, language) : ''} picture={TOPIC_PICTURES[slug] ?? 'route'} head={step ? topicHead(slug, taskName(step, language), step.summary, language) : null} />
      {step ? (
        <>
          <div className="panel py-5">
            <StepDetails step={step} deadline={deadline ? <DeadlineInfo deadline={deadline} /> : null} />
          </div>
          <ul className="panel mt-8">
            <LinkRow
              to={`/global#step-${slug}`}
              picture="route"
              title={t('topicInPlan')}
              text={t('topicInPlanText')}
            />
          </ul>
        </>
      ) : (
        <p className="py-12 text-gray-700" role="status">
          {loading ? t('loading') : t('noChecklist')}
        </p>
      )}
    </>
  )
}

export default Topic
