import { CalendarClock, House, PlaneLanding, RefreshCw, Repeat } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { LinkRow } from '../components/InfoSections'
import { WordLinks } from '../components/LinkedText'
import Moments from '../components/Moments'
import PageTitle from '../components/PageTitle'
import { Stage, Timeline } from '../components/Timeline'
import { AFTER_MOVING, AFTER_MOVING_CHECKED, stageNow } from '../content/afterMoving'
import { readLastList } from '../content/lists'
import { formatDate, localToday, readArrival } from '../content/personalDeadlines'
import { PAGE_PICTURES } from '../content/pictograms'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { useStages } from '../hooks/useStages'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const ICONS = { weeks: <PlaneLanding />, months: <House />, yearly: <Repeat />, changes: <RefreshCw />, years: <CalendarClock /> }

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
        parent={{ to: lastList || '/global', label: t('navPlan') }}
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
              <Moments
                items={stage.items}
                openIds={openItems}
                onToggle={(id) => setOpenItems(openItems.includes(id) ? openItems.filter((item) => item !== id) : [...openItems, id])}
              />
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
