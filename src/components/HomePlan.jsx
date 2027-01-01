import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { readLastList, SETTLE_IN_PATHS } from '../content/lists'
import { PATHS } from '../content/paths'
import { readArrival } from '../content/personalDeadlines'
import { ChecklistProgressProvider } from '../contexts/ChecklistProgressContext'
import { getLocaleConfig, useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { usePlan, usePlanSteps } from '../hooks/usePlan'
import { useTranslations } from '../utils/translations'
import { LinkRow } from './InfoSections'
import NextTasks from './NextTasks'
import PathChips from './PathChips'

function NextTask({ steps, path, href }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { stages, current } = usePlan(steps, path, useDevice(readArrival))
  return (
    <NextTasks stages={stages} current={current} count={1}>
      <Link to={href} className="flex min-h-12 touch-manipulation items-center justify-between gap-3 border-t border-gray-200 px-4 font-semibold text-sign hover:underline sm:px-5">
        {t('planAll')}
        <ChevronRight className="size-5 rtl:rotate-180" aria-hidden />
      </Link>
    </NextTasks>
  )
}

function DatedPlan({ href }) {
  const { language } = useLocale()
  const path = PATHS[href.slice(1)] ? href.slice(1) : null
  const country = SETTLE_IN_PATHS.includes(href) ? getLocaleConfig(href.slice(1)).country : null
  const { steps } = usePlanSteps(path, language, language === 'fa' ? null : country)
  if (!steps.length) return null
  return (
    <ChecklistProgressProvider steps={steps}>
      <NextTask steps={steps} path={path} href={href} />
    </ChecklistProgressProvider>
  )
}

/** On Home: the next task of someone who has a plan, and for everyone else the question that gives them one. */
function HomePlan() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const href = useDevice(readLastList)
  if (!href) {
    return (
      <div className="panel py-4">
        <PathChips question="pathFirst" />
      </div>
    )
  }
  // No task of an asylum procedure on the first screen, where others can see it.
  if (href === '/asylum') {
    return (
      <ul className="panel">
        <LinkRow to={href} picture="route" title={t('navPlan')} />
      </ul>
    )
  }
  return <DatedPlan key={href} href={href} />
}

export default HomePlan
