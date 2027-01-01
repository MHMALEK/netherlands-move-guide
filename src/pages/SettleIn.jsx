import { CalendarClock, House, KeyRound, PlaneLanding, PlaneTakeoff, Repeat } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { DeadlineNotes } from '../components/DeadlineInfo'
import Fold from '../components/Fold'
import { ListProgress, SavedNote } from '../components/ListProgress'
import Moments from '../components/Moments'
import NextTasks from '../components/NextTasks'
import OwnTasks from '../components/OwnTasks'
import PlanHead from '../components/PlanHead'
import TaskRow, { DeadlineCard } from '../components/TaskRow'
import { Stage, Timeline } from '../components/Timeline'
import { YEARS_AFTER } from '../content/afterMoving'
import { nextCards } from '../content/datePlan'
import { LISTS } from '../content/lists'
import { PATHS } from '../content/paths'
import { formatDate, readArrival, writeArrival } from '../content/personalDeadlines'
import { stepFromHash } from '../content/taskNames'
import { ChecklistProgressProvider, useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { usePlan, usePlanSteps } from '../hooks/usePlan'
import { useStages } from '../hooks/useStages'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const STAGE_LOOK = {
  before: { icon: <PlaneTakeoff />, title: 'stageBefore' },
  week: { icon: <PlaneLanding />, title: 'stageWeek' },
  month: { icon: <House />, title: 'stageMonth' },
  later: { icon: <CalendarClock />, title: 'stageLater' },
  anytime: { icon: <KeyRound />, title: 'stageAnytime' },
}

const toggled = (ids, id) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])

function stageNote({ id, until, after }, t, language, path) {
  if (id === 'anytime') return t(path ? 'stageAnytimeNotePath' : 'stageAnytimeNote')
  if (until) return t('stageUntil').replace('{date}', formatDate(until, language))
  return after ? t('stageAfter').replace('{date}', formatDate(after, language)) : ''
}

function Plan({ steps, path, arrival }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const { isDone } = useChecklistProgress()
  const number = new Intl.NumberFormat(language)
  const [openIds, setOpenIds] = useVisitState('open-steps', [])
  const { stages, current } = usePlan(steps, path, arrival)
  const [next] = nextCards(stages, isDone, current, 1)
  // Every stage starts closed: what to do now is above them.
  const open = useStages('')

  // `/global#step-digid` opens that card. PagePlace then scrolls to it.
  useEffect(() => {
    const moment = YEARS_AFTER.find(({ id }) => `#${id}` === hash)
    if (moment) {
      setOpenIds([...new Set([...openIds, moment.id])])
      open.set('years', true)
    }
    const step = stepFromHash(hash, steps)
    if (!step) return
    setOpenIds([...new Set([...openIds, step.id])])
    const stage = stages.find(({ cards }) => cards.some((card) => card.step === step))
    if (stage) open.set(stage.id, true)
    // Only when the address changes: after that the reader decides what is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  const cardProps = (id) => ({ open: openIds.includes(id), onToggle: (changed) => setOpenIds(toggled(openIds, changed)) })

  return (
    <>
      <NextTasks stages={stages} current={current} count={3} />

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
              open={open.isOpen(stage.id)}
              onToggle={() => open.set(stage.id, !open.isOpen(stage.id))}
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
        <Stage
          id="years"
          icon={<Repeat />}
          title={t('planLater')}
          count={t('planLaterNote')}
          open={open.isOpen('years')}
          onToggle={() => open.set('years', !open.isOpen('years'))}
        >
          <Moments items={YEARS_AFTER} openIds={openIds} onToggle={(id) => setOpenIds(toggled(openIds, id))} />
        </Stage>
      </Timeline>

      <OwnTasks />

      <Fold quiet summary={t('planAbout')} className="mt-8 border-t border-gray-300">
        <DeadlineNotes />
      </Fold>
      <SavedNote />
    </>
  )
}

/** `path` is a reason for coming from paths.js. Without one, this is the plan for everyone. */
function SettleIn({ path = null }) {
  const { language, country } = useLocale()
  const t = useTranslations(language)
  const arrival = useDevice(readArrival)
  const { steps, loading, english } = usePlanSteps(path, language, country)
  const head = { title: (PATHS[path] ?? LISTS[0]).title, current: path ?? 'settle-in', arrival, onArrivalChange: writeArrival }

  if (!steps.length) {
    return (
      <>
        <PlanHead {...head} />
        <p className="py-12 text-gray-700" role="status">
          {loading ? t('loading') : t('noChecklist')}
        </p>
      </>
    )
  }
  return (
    <ChecklistProgressProvider steps={steps}>
      <PlanHead {...head}>
        <ListProgress />
        {english ? <p className="mt-2 text-sm leading-relaxed text-gray-600">{t('stepsInEnglish')}</p> : null}
      </PlanHead>
      <Plan steps={steps} path={path} arrival={arrival} />
    </ChecklistProgressProvider>
  )
}

export default SettleIn
