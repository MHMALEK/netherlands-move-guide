import { BadgeCheck, CalendarDays, FileText, Flag, Search } from 'lucide-react'
import { useMemo } from 'react'
import { ListProgress, SavedNote } from '../components/ListProgress'
import PageTitle from '../components/PageTitle'
import { InfoRows, StagePlan } from '../components/StagePlan'
import { JOB_KINDS, JOB_STORAGE_KEY, JOB_TITLE, jobStages } from '../content/job'
import { USEFUL_PAGES, inLanguage } from '../content/usefulPages'
import { ChecklistProgressProvider } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'

const ARTICLES = USEFUL_PAGES.find(({ id }) => id === 'articles')

const ICONS = { search: <Search />, sign: <FileText />, start: <BadgeCheck />, year: <CalendarDays />, end: <Flag /> }

const TEXT = {
  intro: {
    en: 'From looking for work to the last day. Start at the part where you are now.',
    fa: 'از جست‌وجوی کار تا روز آخر. از همان بخشی که الان هستید شروع کنید.',
  },
  kinds: { en: 'What is different for you', fa: 'برای شما چه فرقی دارد' },
}

/** No dates: the plan counts from a job, and the site does not ask anyone when theirs began. */
function Job() {
  const { language } = useLocale()
  const stages = useMemo(() => jobStages(language), [language])
  const steps = useMemo(() => stages.flatMap((stage) => stage.steps), [stages])

  return (
    <ChecklistProgressProvider steps={steps} storageKey={JOB_STORAGE_KEY}>
      <PageTitle
        parent={{ to: '/articles#work', label: inLanguage(ARTICLES.title, language) }}
        title={inLanguage(JOB_TITLE, language)}
        intro={inLanguage(TEXT.intro, language)}
        picture="work"
      >
        <ListProgress />
      </PageTitle>
      <StagePlan stages={stages} icons={ICONS} />
      <SavedNote />
      <InfoRows id="job-kinds" title={inLanguage(TEXT.kinds, language)} items={JOB_KINDS} />
    </ChecklistProgressProvider>
  )
}

export default Job
