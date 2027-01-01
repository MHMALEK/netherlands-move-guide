import { ExternalLink } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { stepFromHash } from '../content/taskNames'
import { inLanguage } from '../content/usefulPages'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'
import KeptDetails from './KeptDetails'
import LinkedText, { WordLinks } from './LinkedText'
import TaskRow from './TaskRow'
import { Stage, Timeline } from './Timeline'

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4'

/** A closed row per item, with a short text and one official page. */
export function InfoRows({ id, title, note = '', items }) {
  const { language } = useLocale()
  return (
    <section aria-labelledby={id} className="mt-8">
      <h2 id={id} className="text-lg font-bold">
        {title}
      </h2>
      {note ? <p className="mt-1 text-sm leading-relaxed text-gray-700">{note}</p> : null}
      <div className="mt-2 divide-y divide-gray-200 border-y border-gray-200">
        {items.map((item) => (
          <KeptDetails
            key={item.id}
            name={item.id}
            summary={inLanguage(item.title, language)}
            summaryClass="min-h-12 cursor-pointer py-3 font-semibold leading-snug"
          >
            <div className="pb-3">
              <WordLinks texts={[inLanguage(item.text, language)]}>
                <p className="leading-relaxed text-gray-700">
                  <LinkedText>{inLanguage(item.text, language)}</LinkedText>
                </p>
              </WordLinks>
              <a href={item.link.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                {inLanguage(item.link.title, language)}
                <ExternalLink className="size-4 shrink-0" aria-hidden />
              </a>
            </div>
          </KeptDetails>
        ))}
      </div>
    </section>
  )
}

/**
 * A plan that does not count from the arrival date: stages on a line, each with steps to tick.
 * `stages` is `[{ id, title, note, steps }]` with the steps in one language (see `stepIn`), `icons` an icon per stage id.
 * Put it inside a `ChecklistProgressProvider` that has the same steps. `name` keeps what is open apart when a page has more than one.
 */
export function StagePlan({ stages, icons, name = '' }) {
  const steps = stages.flatMap((stage) => stage.steps)
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const { isDone } = useChecklistProgress()
  const number = new Intl.NumberFormat(language)
  const [openIds, setOpenIds] = useVisitState(`open-steps${name}`, [])
  const [closedStages, setClosedStages] = useVisitState(`closed-stages${name}`, [])
  const toggled = (ids, id) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])

  // `#step-stay-exam` in the address opens that card. PagePlace then scrolls to it.
  useEffect(() => {
    const step = stepFromHash(hash, steps)
    if (!step) return
    setOpenIds([...new Set([...openIds, step.id])])
    const stage = stages.find((item) => item.steps.includes(step))
    setClosedStages(closedStages.filter((id) => id !== stage.id))
    // Only when the address changes: after that the reader decides what is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  return (
    <Timeline>
      {stages.map((stage) => {
        const done = stage.steps.filter((step) => isDone(step.id)).length
        return (
          <Stage
            key={stage.id}
            id={stage.id}
            icon={icons[stage.id]}
            title={inLanguage(stage.title, language)}
            note={inLanguage(stage.note, language)}
            count={t('tasksDone').replace('{done}', number.format(done)).replace('{total}', number.format(stage.steps.length))}
            share={done / stage.steps.length}
            open={!closedStages.includes(stage.id)}
            onToggle={() => setClosedStages(toggled(closedStages, stage.id))}
          >
            {stage.steps.map((step) => (
              <TaskRow key={step.id} step={step} open={openIds.includes(step.id)} onToggle={(id) => setOpenIds(toggled(openIds, id))} />
            ))}
          </Stage>
        )
      })}
    </Timeline>
  )
}
