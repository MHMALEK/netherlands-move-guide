import { CalendarClock, House, KeyRound, PlaneLanding, PlaneTakeoff } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ArrivalPlan from '../components/ArrivalPlan'
import { DeadlineNotes } from '../components/DeadlineInfo'
import { LinkRow } from '../components/InfoSections'
import { ListProgress, SavedNote } from '../components/ListProgress'
import OwnTasks from '../components/OwnTasks'
import PathChips from '../components/PathChips'
import PermitOfPlan from '../components/PermitOfPlan'
import PlanTitle from '../components/PlanTitle'
import TaskRow, { DeadlineCard } from '../components/TaskRow'
import { Stage, Timeline } from '../components/Timeline'
import { currentStage, nextCard, planStages } from '../content/datePlan'
import { LISTS, readStage } from '../content/lists'
import { PATHS, pathSteps } from '../content/paths'
import { formatDate, localToday, readArrival, writeArrival } from '../content/personalDeadlines'
import { PLAN_PICTURES } from '../content/pictograms'
import { stepFromHash } from '../content/taskNames'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { ChecklistProgressProvider, useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { useSettleInSteps } from '../hooks/useSettleInSteps'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const STAGE_LOOK = {
  before: { icon: <PlaneTakeoff />, title: 'stageBefore' },
  week: { icon: <PlaneLanding />, title: 'stageWeek' },
  month: { icon: <House />, title: 'stageMonth' },
  later: { icon: <CalendarClock />, title: 'stageLater' },
  anytime: { icon: <KeyRound />, title: 'stageAnytime' },
}

const TIMELINE = USEFUL_PAGES.find((page) => page.id === 'timeline')

const toggled = (ids, id) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])

function stageNote({ id, until, after }, t, language, path) {
  if (id === 'anytime') return t(path ? 'stageAnytimeNotePath' : 'stageAnytimeNote')
  if (until) return t('stageUntil').replace('{date}', formatDate(until, language))
  return after ? t('stageAfter').replace('{date}', formatDate(after, language)) : ''
}

/** The stages of the plan as houses, for the picture at the top. */
function PlanProgress({ steps, path, arrival }) {
  const { language } = useLocale()
  const { isDone } = useChecklistProgress()
  const today = localToday()
  const current = currentStage({ arrival, stage: readStage(), today })
  const houses = planStages(steps, { arrival, today, language, hideDeadlines: PATHS[path]?.hideDeadlines })
    .map(({ id, cards }) => ({ id, current: id === current, tasks: cards.filter(({ step }) => step).map(({ step }) => isDone(step.id)) }))
    .filter(({ tasks }) => tasks.length > 0)
  return <ListProgress houses={houses} />
}

function Plan({ steps, path, arrival }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const { isDone } = useChecklistProgress()
  const number = new Intl.NumberFormat(language)
  const today = localToday()
  const [openIds, setOpenIds] = useVisitState('open-steps', [])
  const [toggledStages, setToggledStages] = useVisitState('toggled-stages', [])

  const stages = planStages(steps, { arrival, today, language, hideDeadlines: PATHS[path]?.hideDeadlines })
  const current = currentStage({ arrival, stage: readStage(), today })
  const next = nextCard(stages, isDone, current)
  const nextDeadline = arrival
    ? stages.flatMap((stage) => stage.cards).find(({ step, deadline }) => deadline && step && !isDone(step.id))?.deadline
    : null

  // What is behind someone starts closed, unless the next task is in there.
  const past = stages.slice(
    0,
    Math.max(
      0,
      stages.findIndex(({ id }) => id === current),
    ),
  )
  const startsOpen = (stage) => !past.includes(stage) || stage.cards.includes(next)
  const isOpen = (stage) => startsOpen(stage) !== toggledStages.includes(stage.id)

  // `/global#step-digid` opens that card. PagePlace then scrolls to it.
  useEffect(() => {
    const step = stepFromHash(hash, steps)
    if (!step) return
    setOpenIds([...new Set([...openIds, step.id])])
    const stage = stages.find(({ cards }) => cards.some((card) => card.step === step))
    if (stage && !isOpen(stage)) setToggledStages(toggled(toggledStages, stage.id))
    // Only when the address changes: after that the reader decides what is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  const cardProps = (id) => ({ open: openIds.includes(id), onToggle: (changed) => setOpenIds(toggled(openIds, changed)) })

  return (
    <>
      <ArrivalPlan
        arrival={arrival}
        next={nextDeadline}
        onArrivalChange={(value) => {
          writeArrival(value)
          setToggledStages([])
        }}
      />
      {next ? null : <p className="mt-6 font-semibold text-done">{t('allDone')}</p>}

      <Timeline>
        {stages.map((stage) => {
          const tasks = stage.cards.filter((card) => card.step)
          const doneCount = tasks.filter(({ step }) => isDone(step.id)).length
          return (
            <Stage
              key={stage.id}
              id={stage.id}
              icon={STAGE_LOOK[stage.id].icon}
              title={t(STAGE_LOOK[stage.id].title)}
              note={stageNote(stage, t, language, path)}
              badge={stage.id === current ? t('stageCurrent') : ''}
              current={stage.id === current}
              share={tasks.length ? doneCount / tasks.length : 0}
              count={t('tasksDone')
                .replace('{done}', number.format(doneCount))
                .replace('{total}', number.format(tasks.length))}
              open={isOpen(stage)}
              onToggle={() => setToggledStages(toggled(toggledStages, stage.id))}
            >
              {stage.cards.map(({ id, step, deadline, suggested }) =>
                step ? (
                  <TaskRow
                    key={id}
                    step={step}
                    deadline={deadline}
                    suggested={suggested}
                    isNext={next?.id === id}
                    {...cardProps(id)}
                  />
                ) : (
                  <DeadlineCard key={id} deadline={deadline} {...cardProps(id)} />
                ),
              )}
            </Stage>
          )
        })}
      </Timeline>

      <OwnTasks />

      <ul className="panel mt-8">
        <LinkRow to="/timeline" picture="timeline" title={inLanguage(TIMELINE.title, language)} text={t('afterMovingFromPlan')} />
      </ul>

      <DeadlineNotes />
      <SavedNote />
    </>
  )
}

/** `path` is a reason for coming from paths.js. Without one, this is the plan for everyone. */
function SettleIn({ path = null }) {
  const { language, country } = useLocale()
  const t = useTranslations(language)
  const arrival = useDevice(readArrival)
  const { steps: settleIn, loading } = useSettleInSteps(language, country)
  // The steps of a path are stored here, so they also show when Sanity cannot be reached.
  const steps = useMemo(() => (loading ? settleIn : pathSteps(path, settleIn, language)), [path, settleIn, language, loading])
  const { title: titles, intro } = PATHS[path] ?? LISTS[0]
  const title = inLanguage(titles, language)

  const picture = PLAN_PICTURES[path ?? 'settle-in']

  if (!steps.length) {
    return (
      <>
        <PlanTitle title={title} picture={picture} />
        <p className="py-12 text-gray-700" role="status">
          {loading ? t('loading') : t('noChecklist')}
        </p>
      </>
    )
  }
  return (
    <ChecklistProgressProvider steps={steps}>
      <PlanTitle title={title} intro={intro ? inLanguage(intro, language) : ''} picture={picture}>
        <PlanProgress steps={steps} path={path} arrival={arrival} />
        <PathChips current={path ?? 'settle-in'} />
        {path ? (
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            {t('pathShorter')}{' '}
            <Link to="/global" className="font-semibold text-sign underline-offset-4 hover:underline">
              {t('pathFull')}
            </Link>
          </p>
        ) : null}
        {!path && language !== 'en' && settleIn.every((step) => step.language === 'en') ? (
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{t('stepsInEnglish')}</p>
        ) : null}
      </PlanTitle>
      <PermitOfPlan plan={path} />
      <Plan steps={steps} path={path} arrival={arrival} />
    </ChecklistProgressProvider>
  )
}

export default SettleIn
