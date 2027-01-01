import { useState } from 'react'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { nextCards } from '../content/datePlan'
import { useTranslations } from '../utils/translations'
import TaskRow from './TaskRow'

/** What to do next, at the top of the plan and on Home. A task that was just ticked stays in sight, so a wrong tap can be undone. */
function NextTasks({ stages, current, count, children = null }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { isDone } = useChecklistProgress()
  const [ticked, setTicked] = useState([])
  const [openId, setOpenId] = useVisitState('open-next', '')
  const justDone = stages.flatMap(({ cards }) => cards).filter(({ id, step }) => step && ticked.includes(id) && isDone(id))
  const cards = [...justDone, ...nextCards(stages, isDone, current, count)]

  return (
    <section aria-labelledby="next-tasks">
      <h2 id="next-tasks" className="text-lg font-bold">
        {t(count > 1 ? 'planNow' : 'planNextTask')}
      </h2>
      {cards.length === justDone.length ? <p className="mt-2 font-semibold text-done">{t('allDone')}</p> : null}
      <div className="panel mt-3 !px-0">
        <ul>
          {cards.map(({ id, step, deadline, suggested }) => (
            <TaskRow
              key={id}
              place="next"
              step={step}
              deadline={deadline}
              suggested={suggested}
              open={openId === id}
              onToggle={() => setOpenId(openId === id ? '' : id)}
              onTick={() => {
                setTicked([...ticked, id])
                setOpenId('')
              }}
            />
          ))}
        </ul>
        {children}
      </div>
    </section>
  )
}

export default NextTasks
