import { CalendarClock, House, PlaneLanding, RefreshCw, Repeat } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { LinkRow } from '../components/InfoSections'
import LinkedText, { WordLinks } from '../components/LinkedText'
import MainButton from '../components/MainButton'
import { OutsideLink } from '../components/Entry'
import PageTitle from '../components/PageTitle'
import { Row, When } from '../components/TaskRow'
import { Stage, Timeline } from '../components/Timeline'
import { AFTER_MOVING, AFTER_MOVING_CHECKED, stageNow } from '../content/afterMoving'
import { DATED_PATHS, readLastList } from '../content/lists'
import { ARRIVAL_DEADLINES, datesForArrival, formatDate, localToday, readArrival } from '../content/personalDeadlines'
import { PAGE_PICTURES } from '../content/pictograms'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { useStages } from '../hooks/useStages'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const ICONS = { weeks: <PlaneLanding />, months: <House />, yearly: <Repeat />, changes: <RefreshCw />, years: <CalendarClock /> }

/** One moment: its name and when it is due. What to do about it opens under it, with one button. */
function Moment({ item, deadline, open, onToggle }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <Row
      id={item.id}
      title={inLanguage(item.title, language)}
      due={
        <When official={Boolean(item.official || deadline)}>
          {inLanguage(item.when ?? deadline.when, language)}
          {deadline?.dueDate ? ` (${formatDate(deadline.dueDate, language)})` : ''}
        </When>
      }
      open={open}
      onToggle={onToggle}
    >
      <p className="leading-relaxed text-gray-700">
        <LinkedText>{inLanguage(item.text, language)}</LinkedText>
      </p>
      {item.who ? (
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          <span className="font-semibold">{t('afterMovingWho')}</span> <LinkedText>{inLanguage(item.who, language)}</LinkedText>
        </p>
      ) : null}
      <div className="mt-3 flex flex-col items-start gap-1">
        {item.see ? <MainButton to={item.see.href}>{inLanguage(item.see.title, language)}</MainButton> : null}
        {item.see ? (
          <OutsideLink href={item.link.url}>{inLanguage(item.link.title, language)}</OutsideLink>
        ) : (
          <MainButton href={item.link.url}>{inLanguage(item.link.title, language)}</MainButton>
        )}
      </div>
    </Row>
  )
}

/** One timeline for everyone, to read. The plan is where someone ticks off and gets dates. */
function AfterMoving() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const arrival = useDevice(readArrival)
  const lastList = useDevice(readLastList)
  const now = stageNow(arrival, localToday())
  const open = useStages(now)
  const [openItems, setOpenItems] = useVisitState('open-items', [])
  const deadlines = arrival ? datesForArrival(arrival, localToday()) : ARRIVAL_DEADLINES
  const number = new Intl.NumberFormat(language)
  const { title } = USEFUL_PAGES.find((page) => page.id === 'timeline')
  const texts = AFTER_MOVING.flatMap(({ items }) => items).flatMap(({ text, who }) =>
    [text, who].filter(Boolean).map((line) => inLanguage(line, language)),
  )

  // `/timeline#tax` opens that moment. PagePlace then scrolls to it.
  useEffect(() => {
    const id = hash.slice(1)
    const stage = AFTER_MOVING.find(({ items }) => items.some((item) => item.id === id))
    if (!stage) return
    open.set(stage.id, true)
    setOpenItems([...new Set([...openItems, id])])
    // Only when the address changes: after that the reader decides what is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  return (
    <>
      <PageTitle
        parent={{ to: DATED_PATHS.includes(lastList) ? lastList : '/global', label: t('navPlan') }}
        title={inLanguage(title, language)}
        intro={t('afterMovingIntro')}
        picture={PAGE_PICTURES.timeline}
      />
      <WordLinks texts={texts}>
        <Timeline>
          {AFTER_MOVING.map((stage) => (
            <Stage
              key={stage.id}
              id={stage.id}
              icon={ICONS[stage.id]}
              title={inLanguage(stage.title, language)}
              count={t('itemCount').replace('{count}', number.format(stage.items.length))}
              badge={arrival && stage.id === now ? t('stageCurrent') : ''}
              current={stage.id === now}
              open={open.isOpen(stage.id)}
              onToggle={() => open.set(stage.id, !open.isOpen(stage.id))}
            >
              {stage.items.map((item) => (
                <Moment
                  key={item.id}
                  item={item}
                  deadline={deadlines.find(({ id }) => id === item.deadline)}
                  open={openItems.includes(item.id)}
                  onToggle={() => setOpenItems(openItems.includes(item.id) ? openItems.filter((id) => id !== item.id) : [...openItems, item.id])}
                />
              ))}
            </Stage>
          ))}
        </Timeline>
      </WordLinks>
      <ul className="panel mt-8">
        <LinkRow to="/asylum" picture="asylum" title={t('afterMovingAsylum')} text={t('afterMovingAsylumText')} />
      </ul>
      <p className="mt-8 text-sm leading-relaxed text-gray-600">
        {t('howChecked').replace('{date}', formatDate(AFTER_MOVING_CHECKED, language))}
      </p>
    </>
  )
}

export default AfterMoving
