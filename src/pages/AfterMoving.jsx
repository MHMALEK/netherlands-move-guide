import { CalendarDays, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OutsideLink } from '../components/Entry'
import { LinkRow } from '../components/InfoSections'
import LinkedText, { WordLinks } from '../components/LinkedText'
import PageTitle from '../components/PageTitle'
import { AFTER_MOVING, AFTER_MOVING_CHECKED } from '../content/afterMoving'
import { DATED_PATHS, readLastList } from '../content/lists'
import { ARRIVAL_DEADLINES, datesForArrival, formatDate, localToday, readArrival } from '../content/personalDeadlines'
import { PAGE_PICTURES } from '../content/pictograms'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { useTranslations } from '../utils/translations'

/** When it is due. An official time limit stands out, as it does in the plan. */
function When({ item, deadline }) {
  const { language } = useLocale()
  const text = inLanguage(item.when ?? deadline.when, language)
  if (!item.official && !deadline) return <p className="text-sm font-semibold text-gray-600">{text}</p>
  return (
    <p className="ph-no-capture flex w-fit items-start gap-1.5 rounded-lg bg-due-tint px-2 py-1 text-sm font-semibold text-due-dark">
      <CalendarDays className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>
        {text}
        {deadline?.dueDate ? ` (${formatDate(deadline.dueDate, language)})` : ''}
      </span>
    </p>
  )
}

function Moment({ item, deadline }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <li id={item.id} className="panel scroll-mt-20 pb-2 pt-4">
      <When item={item} deadline={deadline} />
      <h3 className="mt-2 font-semibold leading-snug">{inLanguage(item.title, language)}</h3>
      <p className="mt-1 leading-relaxed text-gray-700">
        <LinkedText>{inLanguage(item.text, language)}</LinkedText>
      </p>
      {item.who ? (
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          <span className="font-semibold">{t('afterMovingWho')}</span> <LinkedText>{inLanguage(item.who, language)}</LinkedText>
        </p>
      ) : null}
      <div className="mt-1 flex flex-wrap gap-x-6">
        <OutsideLink href={item.link.url}>{inLanguage(item.link.title, language)}</OutsideLink>
        {item.see ? (
          <Link
            to={item.see.href}
            className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-sign underline-offset-4 hover:underline"
          >
            {inLanguage(item.see.title, language)}
            <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        ) : null}
      </div>
    </li>
  )
}

/** One timeline for everyone, to read. The plan is where someone ticks off and gets dates. */
function AfterMoving() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const arrival = useDevice(readArrival)
  const lastList = useDevice(readLastList)
  const deadlines = arrival ? datesForArrival(arrival, localToday()) : ARRIVAL_DEADLINES
  const { title } = USEFUL_PAGES.find((page) => page.id === 'timeline')
  const texts = AFTER_MOVING.flatMap(({ items }) => items).flatMap(({ text, who }) =>
    [text, who].filter(Boolean).map((line) => inLanguage(line, language)),
  )
  return (
    <>
      <PageTitle
        parent={{ to: DATED_PATHS.includes(lastList) ? lastList : '/global', label: t('navPlan') }}
        title={inLanguage(title, language)}
        intro={t('afterMovingIntro')}
        picture={PAGE_PICTURES.timeline}
      />
      <WordLinks texts={texts}>
        <ol>
          {AFTER_MOVING.map((stage) => (
            <li key={stage.id} className="relative pb-8 ps-8 last:pb-0 sm:ps-10">
              <span aria-hidden className="absolute bottom-0 start-[0.4375rem] top-3 w-0.5 bg-line" />
              <span aria-hidden className="absolute start-0 top-1.5 size-4 rounded-full border-[3px] border-sign bg-white" />
              <h2 className="text-lg font-bold leading-7">{inLanguage(stage.title, language)}</h2>
              <ul className="mt-3 space-y-3">
                {stage.items.map((item) => (
                  <Moment key={item.id} item={item} deadline={deadlines.find(({ id }) => id === item.deadline)} />
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </WordLinks>
      <ul className="panel mt-8">
        <LinkRow to="/global" picture="compass" title={t('afterMovingPlan')} text={t('afterMovingPlanText')} />
        <LinkRow to="/asylum" picture="asylum" title={t('afterMovingAsylum')} text={t('afterMovingAsylumText')} />
      </ul>
      <p className="mt-8 text-sm leading-relaxed text-gray-600">
        {t('howChecked').replace('{date}', formatDate(AFTER_MOVING_CHECKED, language))}
      </p>
    </>
  )
}

export default AfterMoving
