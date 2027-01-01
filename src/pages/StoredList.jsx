import { ListProgress, SavedNote } from '../components/ListProgress'
import PermitOfPlan from '../components/PermitOfPlan'
import PageTitle from '../components/PageTitle'
import TaskRow from '../components/TaskRow'
import { STORED_LISTS } from '../content/lists'
import { PLAN_PICTURES } from '../content/pictograms'
import { storedStepsIn } from '../content/persian'
import { inLanguage } from '../content/usefulPages'
import { ChecklistProgressProvider } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'

function StoredList({ id }) {
  const { language } = useLocale()
  const { title, intro, steps, storageKey } = STORED_LISTS[id]
  const [openIds, setOpenIds] = useVisitState('open-steps', [])
  const toggle = (stepId) =>
    setOpenIds(openIds.includes(stepId) ? openIds.filter((item) => item !== stepId) : [...openIds, stepId])

  return (
    <ChecklistProgressProvider steps={steps} storageKey={storageKey}>
      <PageTitle title={inLanguage(title, language)} intro={inLanguage(intro, language)} picture={PLAN_PICTURES[id]}>
        <ListProgress />
      </PageTitle>
      <PermitOfPlan plan={id} />
      <ul className="panel !px-0">
        {storedStepsIn(steps, language).map((step) => (
          <TaskRow key={step.id} step={step} open={openIds.includes(step.id)} onToggle={toggle} />
        ))}
      </ul>
      <SavedNote />
    </ChecklistProgressProvider>
  )
}

export default StoredList
