import { ExternalLink, FileText, Flag, FolderCheck, Hourglass, House } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import KeptDetails from '../components/KeptDetails'
import LinkedText, { WordLinks } from '../components/LinkedText'
import { ListProgress, SavedNote } from '../components/ListProgress'
import PlanTitle from '../components/PlanTitle'
import TaskRow from '../components/TaskRow'
import { Stage, Timeline } from '../components/Timeline'
import { LISTS } from '../content/lists'
import { STAY_CHECKED, STAY_CHOICES, STAY_PROPOSALS, STAY_SITUATIONS, STAY_STORAGE_KEY, stayStages } from '../content/stay'
import { stepFromHash } from '../content/taskNames'
import { inLanguage } from '../content/usefulPages'
import { ChecklistProgressProvider, useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const ICONS = { count: <Hourglass />, prepare: <FolderCheck />, permanent: <House />, dutch: <FileText />, after: <Flag /> }

const TITLE = LISTS.find((list) => list.id === 'stay').title
const TEXT = {
  intro: {
    en: 'This plan counts from your years with a valid permit, not from the day you arrived.',
    fa: 'این برنامه از سال‌های اقامت معتبر شما حساب می‌شود، نه از روز رسیدن.',
  },
  choices: { en: 'Two goals', fa: 'دو هدف' },
  choicesNote: {
    en: 'You do not need permanent residence before you ask for Dutch nationality. You can also do only one of the two.',
    fa: 'برای درخواست تابعیت لازم نیست اول اقامت دائم بگیرید. می‌توانید فقط یکی را هم انتخاب کنید.',
  },
  notAdvice: {
    en: 'This is a short summary, not legal advice. IND decides, and its pages have all the conditions.',
    fa: 'این خلاصه‌ای کوتاه است، نه مشاورهٔ حقوقی. IND تصمیم می‌گیرد و همهٔ شرط‌ها در صفحه‌های آن است.',
  },
  situations: { en: 'What is different for you', fa: 'برای شما چه فرقی دارد' },
  proposals: { en: 'Only plans, not law', fa: 'فقط طرح است، نه قانون' },
  proposalsNote: {
    en: 'You may read about these in the news. They did not apply on {date}. IND’s page always shows today’s rules.',
    fa: 'شاید در خبرها دربارهٔ این‌ها بخوانید. در {date} هیچ‌کدام اجرا نمی‌شد. صفحهٔ IND همیشه قانون امروز را نشان می‌دهد.',
  },
  earlier: { en: 'Just moved? See what comes first', fa: 'تازه آمده‌اید؟ ببینید اول چه چیزی مهم است' },
}

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4'

function Choices({ language }) {
  return (
    <section aria-labelledby="stay-choices">
      <h2 id="stay-choices" className="text-lg font-bold">
        {inLanguage(TEXT.choices, language)}
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {STAY_CHOICES.map((choice) => (
          <div key={choice.id} className="rounded-2xl bg-head p-4 text-white">
            <h3 className="font-bold">{inLanguage(choice.title, language)}</h3>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm leading-relaxed">
              {choice.points.map((point) => (
                <li key={point.en}>{inLanguage(point, language)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-3 leading-relaxed">{inLanguage(TEXT.choicesNote, language)}</p>
      <p className="mt-2 text-sm leading-relaxed text-gray-700">{inLanguage(TEXT.notAdvice, language)}</p>
    </section>
  )
}

/** A closed row per item, with a short text and one official page. */
function Rows({ id, title, note = '', items, language }) {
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

/** No dates: which day counts depends on the permits someone had, and IND decides about that. */
function Steps({ stages, steps }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const { isDone } = useChecklistProgress()
  const number = new Intl.NumberFormat(language)
  const [openIds, setOpenIds] = useVisitState('open-steps', [])
  const [closedStages, setClosedStages] = useVisitState('closed-stages', [])
  const toggled = (ids, id) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])

  // `/stay#step-stay-exam` opens that card. PagePlace then scrolls to it.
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
            icon={ICONS[stage.id]}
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

function Stay() {
  const { language } = useLocale()
  const stages = useMemo(() => stayStages(language), [language])
  const steps = useMemo(() => stages.flatMap((stage) => stage.steps), [stages])
  const checked = new Intl.DateTimeFormat(language === 'fa' ? 'fa-u-ca-gregory' : language, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(STAY_CHECKED),
  )

  return (
    <ChecklistProgressProvider steps={steps} storageKey={STAY_STORAGE_KEY}>
      <PlanTitle title={inLanguage(TITLE, language)} intro={inLanguage(TEXT.intro, language)} picture="passport">
        <ListProgress />
      </PlanTitle>
      <Choices language={language} />
      <Rows id="stay-situations" title={inLanguage(TEXT.situations, language)} items={STAY_SITUATIONS} language={language} />
      <Steps stages={stages} steps={steps} />
      <SavedNote />
      <Rows
        id="stay-proposals"
        title={inLanguage(TEXT.proposals, language)}
        note={inLanguage(TEXT.proposalsNote, language).replace('{date}', checked)}
        items={STAY_PROPOSALS}
        language={language}
      />
      <Link to="/timeline" className={`mt-6 ${LINK}`}>
        {inLanguage(TEXT.earlier, language)}
      </Link>
    </ChecklistProgressProvider>
  )
}

export default Stay
