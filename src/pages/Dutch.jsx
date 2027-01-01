import { BadgeCheck, BookOpen, FileText, PencilLine, Plane } from 'lucide-react'
import { useMemo } from 'react'
import { ListProgress, SavedNote } from '../components/ListProgress'
import PageTitle from '../components/PageTitle'
import { InfoRows, StagePlan } from '../components/StagePlan'
import { DUTCH_KINDS, DUTCH_STORAGE_KEY, DUTCH_TITLE, dutchStages } from '../content/dutch'
import { USEFUL_PAGES, inLanguage } from '../content/usefulPages'
import { ChecklistProgressProvider } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'

const ARTICLES = USEFUL_PAGES.find(({ id }) => id === 'articles')

const ICONS = { before: <Plane />, start: <FileText />, learn: <BookOpen />, exam: <PencilLine />, after: <BadgeCheck /> }

const TEXT = {
  intro: {
    en: 'From your first word to the diploma for permanent residence and the passport. Start at the part where you are now.',
    fa: 'از اولین کلمه تا دیپلمی که برای اقامت دائم و پاسپورت لازم است. از همان بخشی که الان هستید شروع کنید.',
  },
  kinds: { en: 'What is different for you', fa: 'برای شما چه فرقی دارد' },
}

/** No dates: the plan counts to an exam, and the site does not ask anyone when theirs is. */
function Dutch() {
  const { language } = useLocale()
  const stages = useMemo(() => dutchStages(language), [language])
  const steps = useMemo(() => stages.flatMap((stage) => stage.steps), [stages])

  return (
    <ChecklistProgressProvider steps={steps} storageKey={DUTCH_STORAGE_KEY}>
      <PageTitle
        parent={{ to: '/articles#dutch', label: inLanguage(ARTICLES.title, language) }}
        title={inLanguage(DUTCH_TITLE, language)}
        intro={inLanguage(TEXT.intro, language)}
        picture="say"
      >
        <ListProgress />
      </PageTitle>
      <StagePlan stages={stages} icons={ICONS} />
      <SavedNote />
      <InfoRows id="dutch-kinds" title={inLanguage(TEXT.kinds, language)} items={DUTCH_KINDS} />
    </ChecklistProgressProvider>
  )
}

export default Dutch
