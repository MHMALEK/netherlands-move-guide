import { ChevronDown } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ArrivalDateField from '../components/ArrivalDateField'
import DeadlineInfo from '../components/DeadlineInfo'
import { ListProgress, SavedNote } from '../components/ListProgress'
import OwnTasks from '../components/OwnTasks'
import PageTitle, { ParentLink } from '../components/PageTitle'
import TaskRow, { DueLine, OpenRow } from '../components/TaskRow'
import { LISTS, readStage } from '../content/lists'
import {
  ARRIVAL_DEADLINES,
  datesForArrival,
  findStepFor,
  formatDate,
  localToday,
  readArrival,
  TB_TEST_NOTE,
  writeArrival,
} from '../content/personalDeadlines'
import { phaseTitleIn } from '../content/phaseTitles'
import { currentGroupId, groupSteps, nextSteps } from '../content/taskList'
import { deadlineName, stepFromHash } from '../content/taskNames'
import { inLanguage } from '../content/usefulPages'
import { ChecklistProgressProvider, useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useSettleInSteps } from '../hooks/useSettleInSteps'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const toggled = (ids, id) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])

function ViewSwitch({ view, onChange }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <div className="no-print mt-6 grid grid-cols-2 rounded-xl bg-gray-200/80 p-1 sm:max-w-xs">
      {[
        ['now', t('viewNow')],
        ['all', t('viewAll')],
      ].map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={view === id}
          onClick={() => onChange(id)}
          className={`min-h-10 rounded-lg px-4 text-sm font-semibold ${view === id ? 'bg-white text-gray-950 shadow-sm' : 'text-gray-700'}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

/** What to do now, and until when. */
function NowView({ steps, deadlines, when, onArrivalChange, rowProps }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isDone } = useChecklistProgress()
  const [openDeadlines, setOpenDeadlines] = useVisitState('open-deadlines', [])
  // A ticked step stays on screen until the reader asks for the next ones.
  const [shownIds, setShownIds] = useState(() => nextSteps(steps, isDone, when).map((step) => step.id))
  const refill = (current) => setShownIds(nextSteps(steps, isDone, current).map((step) => step.id))

  const shown = shownIds.map((id) => steps.find((step) => step.id === id)).filter(Boolean)
  const allDone = steps.every((step) => isDone(step.id))
  const shownDone = shown.length > 0 && shown.every((step) => isDone(step.id))
  const other = deadlines.filter((deadline) => {
    const step = findStepFor(deadline, steps)
    return !step || (!shown.includes(step) && !isDone(step.id))
  })

  return (
    <>
      <section aria-labelledby="do-next" className="mt-8">
        <h2 id="do-next" className="text-lg font-bold">
          {t('doNext')}
        </h2>
        {allDone ? <p className="mt-2 text-gray-700">{t('allDone')}</p> : null}
        <ul className="mt-1">
          {shown.map((step) => (
            <TaskRow key={step.id} step={step} {...rowProps(step)} />
          ))}
        </ul>
        {shownDone && !allDone ? (
          <button
            type="button"
            onClick={() => refill(when)}
            className="mt-4 min-h-11 rounded-lg bg-sign px-4 text-sm font-semibold text-white hover:bg-sign-dark"
          >
            {t('showNext')}
          </button>
        ) : null}
      </section>

      <section aria-labelledby="deadlines" className="mt-10">
        <h2 id="deadlines" className="text-lg font-bold">
          {t('datesTitle')}
        </h2>
        <div className="ph-no-capture mt-2">
          {when.arrival ? null : <p className="mb-3 leading-relaxed text-gray-700">{t('datesIntro')}</p>}
          <ArrivalDateField
            arrival={when.arrival}
            onArrivalChange={(value) => {
              onArrivalChange(value)
              refill({ ...when, arrival: value })
            }}
          />
        </div>
        <ul className="mt-3">
          {other.map((deadline) => (
            <OpenRow
              key={deadline.id}
              id={`deadline-${deadline.id}`}
              open={openDeadlines.includes(deadline.id)}
              onToggle={() => setOpenDeadlines(toggled(openDeadlines, deadline.id))}
              title={deadlineName(deadline, language)}
              note={<DueLine deadline={deadline} />}
            >
              <DeadlineInfo deadline={deadline} />
            </OpenRow>
          ))}
        </ul>
        <div className="mt-4 space-y-2 text-sm leading-relaxed text-gray-600">
          <p lang="en" dir="ltr">
            {TB_TEST_NOTE.text}{' '}
            <a
              href={TB_TEST_NOTE.officialLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sign underline underline-offset-2"
            >
              {TB_TEST_NOTE.officialLink.title}
            </a>
          </p>
          <p>{t('datesChecked').replace('{date}', formatDate(ARRIVAL_DEADLINES[0].checkedOn, language))}</p>
        </div>
      </section>
    </>
  )
}

/** Every step, in the order of the move. */
function AllView({ groups, openGroups, onToggleGroup, rowProps }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { getPhaseProgress } = useChecklistProgress()
  const number = new Intl.NumberFormat(language)

  return (
    <div className="mt-6">
      {groups.map((group) => {
        const open = openGroups.includes(group.id)
        const { done, total } = getPhaseProgress(group.id)
        return (
          <section key={group.id}>
            <h2>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`group-${group.id}`}
                onClick={() => onToggleGroup(group.id)}
                className="flex min-h-14 w-full touch-manipulation items-center gap-3 border-b border-gray-300 text-start"
              >
                <span className="min-w-0 flex-1 py-3 text-lg font-bold leading-snug">{phaseTitleIn(group.title, language)}</span>
                <span className="shrink-0 text-sm text-gray-600">
                  {t('tasksDone').replace('{done}', number.format(done)).replace('{total}', number.format(total))}
                </span>
                <ChevronDown className={`me-3 size-5 shrink-0 text-gray-500 ${open ? 'rotate-180' : ''}`} aria-hidden />
              </button>
            </h2>
            <ul id={`group-${group.id}`} hidden={!open} className="pb-6">
              {open ? group.steps.map((step) => <TaskRow key={step.id} step={step} {...rowProps(step)} />) : null}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

function Tasks({ steps, phases }) {
  const { isDone, onAccount } = useChecklistProgress()
  const { hash } = useLocation()
  const today = localToday()
  const [arrival, setArrival] = useState(readArrival)
  const when = { arrival, stage: readStage(), today }
  const groups = useMemo(() => groupSteps(steps, phases), [steps, phases])

  const [view, setView] = useVisitState('view', 'now')
  const [openIds, setOpenIds] = useVisitState('open-steps', [])
  const [openGroups, setOpenGroups] = useVisitState('open-groups', null)
  const shownGroups = openGroups ?? [currentGroupId(groups, isDone, when)]

  // `/global#step-digid` opens that step on the full list. PagePlace then scrolls to it.
  useEffect(() => {
    const step = stepFromHash(hash, steps)
    if (!step) return
    setView('all')
    setOpenIds([...new Set([...openIds, step.id])])
    setOpenGroups([...new Set([...shownGroups, step.phase])])
    // Only when the address changes: after that the reader decides what is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  const deadlines = arrival ? datesForArrival(arrival, today) : ARRIVAL_DEADLINES
  const rowProps = (step) => ({
    open: openIds.includes(step.id),
    onToggle: (id) => setOpenIds(toggled(openIds, id)),
    deadline: deadlines.find((deadline) => findStepFor(deadline, [step])) ?? null,
  })

  return (
    <>
      <ListProgress />
      <ViewSwitch view={view} onChange={setView} />
      {view === 'all' ? (
        <AllView
          groups={groups}
          openGroups={shownGroups}
          onToggleGroup={(id) => setOpenGroups(toggled(shownGroups, id))}
          rowProps={rowProps}
        />
      ) : (
        <NowView
          // The account's ticks arrive after the first paint and change what comes next.
          key={String(onAccount)}
          steps={steps}
          deadlines={deadlines}
          when={when}
          onArrivalChange={(value) => {
            writeArrival(value)
            setArrival(value)
          }}
          rowProps={rowProps}
        />
      )}
      <OwnTasks />
      <SavedNote />
    </>
  )
}

function SettleIn() {
  const { language, country } = useLocale()
  const t = useTranslations(language)
  const { steps, phases, loading } = useSettleInSteps(language, country)

  return (
    <>
      <ParentLink to="/start">{t('allLists')}</ParentLink>
      <PageTitle title={inLanguage(LISTS[0].title, language)} />
      {language !== 'en' && steps.length > 0 && steps.every((step) => step.language === 'en') ? (
        <p className="mt-2 text-sm leading-relaxed text-gray-600">{t('stepsInEnglish')}</p>
      ) : null}
      {steps.length ? (
        <ChecklistProgressProvider steps={steps}>
          <Tasks steps={steps} phases={phases} />
        </ChecklistProgressProvider>
      ) : (
        <p className="py-12 text-gray-600" role="status">
          {loading ? t('loading') : t('noChecklist')}
        </p>
      )}
    </>
  )
}

export default SettleIn
