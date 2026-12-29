import { ListProgress, SavedNote } from '../components/ListProgress'
import PageTitle, { ParentLink } from '../components/PageTitle'
import TaskRow from '../components/TaskRow'
import { STORED_LISTS } from '../content/lists'
import { ChecklistProgressProvider } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

function StoredList({ id }) {
  const { title, intro, steps, storageKey } = STORED_LISTS[id]
  const { language } = useLocale()
  const t = useTranslations(language)
  const [openIds, setOpenIds] = useVisitState('open-steps', [])
  const toggle = (stepId) =>
    setOpenIds(openIds.includes(stepId) ? openIds.filter((item) => item !== stepId) : [...openIds, stepId])

  return (
    <ChecklistProgressProvider steps={steps} storageKey={storageKey}>
      <ParentLink to="/start">{t('allLists')}</ParentLink>
      <PageTitle title={title} intro={intro} />
      <ListProgress />
      <ul className="mt-6">
        {steps.map((step) => (
          <TaskRow key={step.id} step={step} open={openIds.includes(step.id)} onToggle={toggle} />
        ))}
      </ul>
      <SavedNote />
    </ChecklistProgressProvider>
  )
}

export default StoredList
