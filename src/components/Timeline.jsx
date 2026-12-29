import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { urlFor } from '../services/api'
import { datesForArrival, findStepFor, formatDate, localToday } from '../content/personalDeadlines'
import { readHowTo, readOfficialLink, readWhatToBring } from '../content/stepDetails'
import { useLocale } from '../contexts/LocaleContext'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import StepDoneCheckbox from './StepDoneCheckbox'
import StepDetails from './StepDetails'
import { useTranslations } from '../utils/translations'
import { CheckCircle2, ChevronDown, PhaseOrEmojiIcon } from './icons'

function stepHasMore(step) {
  return Boolean(
    step.mainImage ||
      step.tip ||
      step.warning ||
      readHowTo(step) ||
      readWhatToBring(step) ||
      readOfficialLink(step),
  )
}

function PhaseArticles({ articles }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  if (!articles?.length) return null

  return (
    <div className="relative z-10 mt-6">
      <h3 className="text-sm font-semibold text-gray-700">
        {t('articles')}
      </h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {articles.map((article) => (
          <li key={article._id}>
            <Link
              to={`/articles/${typeof article.slug === 'string' ? article.slug : article.slug?.current || ''}`}
              className="flex h-full gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-colors hover:border-gray-300"
            >
              {article.mainImage ? (
                <img
                  src={urlFor(article.mainImage).width(160).height(160).fit('crop').url()}
                  alt=""
                  className="size-16 shrink-0 rounded-lg object-cover"
                />
              ) : null}
              <span className="min-w-0 py-0.5">
                <span className="block text-sm font-semibold leading-snug text-gray-900">{article.title}</span>
                {article.excerpt ? (
                  <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-gray-600">{article.excerpt}</span>
                ) : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function StepCard({ step, dueDate, onToggle }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { toggleStep, isDone } = useChecklistProgress()
  const done = isDone(step.id)
  const collapsed = done && !step.expanded
  const titleId = `step-title-${step.id}`
  // A guide without a translation shows the English text, also on a right-to-left page.
  const rightToLeft = step.language === 'fa'

  return (
    <li
      id={`step-${step.id}`}
      dir={rightToLeft ? 'rtl' : 'ltr'}
      lang={step.language}
      className={`scroll-mt-20 rounded-lg border p-4 text-start sm:scroll-mt-24 sm:p-5 ${
        done ? 'border-emerald-200 bg-emerald-50' : 'border-gray-200 bg-white'
      }`}
    >
      <div className="flex items-start gap-2">
        <h3
          id={titleId}
          className={`min-w-0 flex-1 text-lg font-bold leading-snug ${
            done ? 'text-gray-500 line-through' : 'text-gray-900'
          }`}
        >
          {step.title}
        </h3>
        <StepDoneCheckbox
          className="-me-2.5 -mt-2.5 shrink-0"
          checked={done}
          onChange={() => toggleStep(step.id)}
          ariaLabel={`${t('markStepDone')}: ${step.title}`}
        />
      </div>

      {collapsed ? null : (
        <>
          {!done && dueDate ? (
            <p className="ph-no-capture mt-1 text-sm font-semibold text-gray-900">
              {t('datesStepDue').replace('{date}', formatDate(dueDate, language))}
            </p>
          ) : null}
          {step.deadline ? (
            <p className="mt-1 text-sm font-medium leading-snug text-amber-800">{step.deadline}</p>
          ) : null}
          {step.summary ? (
            <p className="mt-2 text-base leading-relaxed text-gray-700">{step.summary}</p>
          ) : null}
        </>
      )}

      {step.expanded && step.mainImage ? (
        <img
          src={urlFor(step.mainImage).width(800).url()}
          alt=""
          className="mt-3 h-auto w-full rounded-lg"
          loading="lazy"
        />
      ) : null}
      {step.expanded ? <StepDetails step={step} /> : null}

      {done || stepHasMore(step) ? (
        <button
          type="button"
          aria-expanded={Boolean(step.expanded)}
          aria-describedby={titleId}
          onClick={() => onToggle(step.id)}
          className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gray-900 underline underline-offset-4"
        >
          {step.expanded ? t('less') : t('readMore')}
          <ChevronDown
            className={`size-4 transition-transform ${step.expanded ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>
      ) : null}
    </li>
  )
}

function Timeline({ steps, phases, onToggle, articlesByPhase = {}, arrival = '', linkedStepId = '' }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isPhaseComplete, getPhaseProgress } = useChecklistProgress()

  useEffect(() => {
    if (!linkedStepId) return undefined
    const timer = window.setTimeout(() => {
      document.getElementById(`step-${linkedStepId}`)?.scrollIntoView({ block: 'start' })
    }, 50)
    return () => window.clearTimeout(timer)
  }, [linkedStepId])

  const dueByStepId = {}
  datesForArrival(arrival, localToday()).forEach((deadline) => {
    const step = findStepFor(deadline, steps)
    if (step) dueByStepId[step.id] = deadline.dueDate
  })

  return (
    <div className="space-y-10 sm:space-y-12">
      {(phases.order || []).map((phaseId) => {
        const phaseSteps = steps.filter((step) => (step.phase || 'unknown') === phaseId)
        if (phaseSteps.length === 0) return null
        const phase = phases.byId[phaseId] || { title: phaseId, emoji: '' }
        const { done, total } = getPhaseProgress(phaseId)
        const complete = isPhaseComplete(phaseId)

        return (
          <section key={phaseId} aria-labelledby={`phase-${phaseId}`}>
            <div className="flex items-center gap-3">
              {phase.emoji ? (
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-lg border bg-white ${
                    complete ? 'border-emerald-300' : 'border-gray-200'
                  }`}
                >
                  {complete ? (
                    <CheckCircle2 className="size-5 text-emerald-600" aria-hidden />
                  ) : (
                    <PhaseOrEmojiIcon value={phase.emoji} className="size-5 text-gray-800" strokeWidth={2} />
                  )}
                </span>
              ) : null}
              <div className="min-w-0">
                <h2 id={`phase-${phaseId}`} dir="auto" className="text-xl font-bold leading-tight text-gray-900">
                  {phase.title}
                </h2>
                <p className={`text-sm ${complete ? 'text-emerald-800' : 'text-gray-600'}`}>
                  {complete
                    ? t('phaseCompleteHint')
                    : t('phaseSectionProgress').replace('{done}', String(done)).replace('{total}', String(total))}
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-3">
              {phaseSteps.map((step) => (
                <StepCard key={step.id} step={step} dueDate={dueByStepId[step.id]} onToggle={onToggle} />
              ))}
            </ul>
            <PhaseArticles articles={articlesByPhase[phaseId] || []} />
          </section>
        )
      })}
    </div>
  )
}

export default Timeline
