import { ListProgress, SavedNote } from '../components/ListProgress'
import PlanTitle from '../components/PlanTitle'
import TaskRow from '../components/TaskRow'
import { STORED_LISTS } from '../content/lists'
import { ChecklistProgressProvider } from '../contexts/ChecklistProgressContext'
import { useVisitState } from '../hooks/useVisitState'

function StoredList({ id }) {
  const { title, intro, steps, storageKey } = STORED_LISTS[id]
  const [openIds, setOpenIds] = useVisitState('open-steps', [])
  const toggle = (stepId) =>
    setOpenIds(openIds.includes(stepId) ? openIds.filter((item) => item !== stepId) : [...openIds, stepId])

  return (
    <ChecklistProgressProvider steps={steps} storageKey={storageKey}>
      <PlanTitle title={title} intro={intro}>
        <ListProgress />
      </PlanTitle>
      <ul className="space-y-3">
        {steps.map((step) => (
          <TaskRow key={step.id} step={step} open={openIds.includes(step.id)} onToggle={toggle} />
        ))}
      </ul>
      <SavedNote />
    </ChecklistProgressProvider>
  )
}

export default StoredList
