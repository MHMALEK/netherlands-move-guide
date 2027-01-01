import { ExternalLink, FileText, House, Hourglass, Scale } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import Fold from '../components/Fold'
import { ListProgress, SavedNote } from '../components/ListProgress'
import PlanHead from '../components/PlanHead'
import TaskRow from '../components/TaskRow'
import { Stage, Timeline } from '../components/Timeline'
import { ASYLUM_HELP, ASYLUM_STORAGE_KEY, asylumStages, UKRAINE_NOTE } from '../content/asylum'
import { LISTS } from '../content/lists'
import { stepFromHash } from '../content/taskNames'
import { inLanguage } from '../content/usefulPages'
import { ChecklistProgressProvider, useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useStages } from '../hooks/useStages'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const ICONS = { apply: <FileText />, wait: <Hourglass />, permit: <House />, refused: <Scale /> }

const TITLE = LISTS.find((list) => list.id === 'asylum').title
const TEXT = {
  helpTitle: { en: 'Free help', fa: 'کمک رایگان' },
  notAdvice: {
    en: 'This is general information, not advice about your case. If your lawyer says something else, follow your lawyer.',
    fa: 'این‌ها اطلاعات عمومی است، نه مشاوره دربارهٔ پروندهٔ شما. اگر وکیل شما چیز دیگری گفت، حرف وکیل را ملاک بگیرید.',
  },
  newRules: {
    en: 'For applications from 12 June 2026. If you applied earlier, other rules can apply: ask your lawyer.',
    fa: 'برای درخواست‌های از ۱۲ ژوئن ۲۰۲۶ به بعد. اگر زودتر درخواست داده‌اید ممکن است قانون دیگری برای شما باشد: از وکیل بپرسید.',
  },
}

function OutLink({ href, className = '', children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4 ${className}`}
    >
      {children}
      <ExternalLink className="size-4 shrink-0" aria-hidden />
    </a>
  )
}

function Help({ language }) {
  return (
    <div className="panel mb-6">
      <Fold summary={inLanguage(TEXT.helpTitle, language)} note={inLanguage(TEXT.notAdvice, language)} picture="help">
        <ul className="divide-y divide-gray-200 pb-2">
          {ASYLUM_HELP.map((item) => (
            <li key={item.id} className="py-2">
              <OutLink href={item.href} className="text-sign">
                {inLanguage(item.title, language)}
              </OutLink>
              <p className="pb-1 text-sm leading-relaxed text-gray-700">{inLanguage(item.text, language)}</p>
            </li>
          ))}
        </ul>
      </Fold>
    </div>
  )
}

/** No arrival date and no "do this next" here: what comes next is decided by IND and the lawyer. */
function Procedure({ stages, steps }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const { isDone } = useChecklistProgress()
  const number = new Intl.NumberFormat(language)
  const [openIds, setOpenIds] = useVisitState('open-steps', [])
  const now = stages.find((stage) => stage.steps.some((step) => !isDone(step.id))) ?? stages[0]
  const open = useStages(now.id)
  const toggled = (ids, id) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])

  // `/asylum#step-asylum-family` opens that card. PagePlace then scrolls to it.
  useEffect(() => {
    const step = stepFromHash(hash, steps)
    if (!step) return
    setOpenIds([...new Set([...openIds, step.id])])
    const stage = stages.find((item) => item.steps.includes(step))
    open.set(stage.id, true)
    // Only when the address changes: after that the reader decides what is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  return (
    <Timeline>
      {stages.map((stage) => (
        <Stage
          key={stage.id}
          id={stage.id}
          icon={ICONS[stage.id]}
          title={inLanguage(stage.title, language)}
          note={inLanguage(stage.note, language)}
          count={t('tasksDone')
            .replace('{done}', number.format(stage.steps.filter((step) => isDone(step.id)).length))
            .replace('{total}', number.format(stage.steps.length))}
          share={stage.steps.filter((step) => isDone(step.id)).length / stage.steps.length}
          open={open.isOpen(stage.id)}
          onToggle={() => open.set(stage.id, !open.isOpen(stage.id))}
        >
          {stage.steps.map((step) => (
            <TaskRow
              key={step.id}
              step={step}
              open={openIds.includes(step.id)}
              onToggle={(id) => setOpenIds(toggled(openIds, id))}
            />
          ))}
        </Stage>
      ))}
    </Timeline>
  )
}

function Asylum() {
  const { language } = useLocale()
  const stages = useMemo(() => asylumStages(language), [language])
  const steps = useMemo(() => stages.flatMap((stage) => stage.steps), [stages])

  return (
    <ChecklistProgressProvider steps={steps} storageKey={ASYLUM_STORAGE_KEY} isPrivate>
      <PlanHead title={TITLE} current="asylum">
        <ListProgress />
        <p className="mt-3 text-sm leading-relaxed text-gray-700">{inLanguage(TEXT.newRules, language)}</p>
      </PlanHead>
      <Help language={language} />
      <Procedure stages={stages} steps={steps} />
      <p className="mt-6 text-sm leading-relaxed text-gray-700">
        {inLanguage(UKRAINE_NOTE.text, language)}{' '}
        <OutLink href={UKRAINE_NOTE.link.url} className="text-sign">
          {inLanguage(UKRAINE_NOTE.link.title, language)}
        </OutLink>
      </p>
      <SavedNote />
    </ChecklistProgressProvider>
  )
}

export default Asylum
