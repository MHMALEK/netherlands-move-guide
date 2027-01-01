import { ChevronRight } from 'lucide-react'
import { PAGE_PICTURES, PLAN_PICTURES } from '../content/pictograms'
import { DATED_PATHS, LISTS, readLastList, SETTLE_IN_PATHS, writeStage } from '../content/lists'
import { REASONS, START_OPTIONS } from '../content/timelines'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { useTranslations } from '../utils/translations'
import { LinkRow } from './InfoSections'
import Pictogram from './Pictogram'
import PictureLink from './PictureLink'

const WHY = { en: 'Why are you coming to the Netherlands?', fa: 'برای چه به هلند می‌آیید؟' }
const MORE_PLANS = { en: 'More plans', fa: 'برنامه‌های دیگر' }

const CARD =
  'press flex h-full touch-manipulation rounded-2xl border border-gray-300/80 bg-white font-semibold leading-snug shadow-[0_1px_3px_rgba(16,24,40,0.08)] hover:border-sign hover:text-sign'

/** The first question gets the largest pictures. An odd last one takes the whole width. */
function Reason({ to, picture, title }) {
  return (
    <li className="last:odd:col-span-2 sm:col-span-2 sm:[&:nth-child(-n+2)]:col-span-3">
      <PictureLink to={to} className={`${CARD} min-h-20 items-center justify-between gap-2 p-3 ps-4 text-base sm:p-4`}>
        <span className="min-w-0 [overflow-wrap:anywhere]">{title}</span>
        <Pictogram name={picture} className="size-12 sm:size-14" />
      </PictureLink>
    </li>
  )
}

function Page({ to, picture, title, urgent }) {
  return (
    <li className="last:odd:col-span-2">
      <PictureLink to={to} className={`${CARD} min-h-[4.5rem] items-center gap-3 p-3 text-[0.9375rem]`}>
        <Pictogram name={picture} urgent={urgent} />
        <span className="min-w-0 [overflow-wrap:anywhere]">{title}</span>
      </PictureLink>
    </li>
  )
}

function Group({ id, title, list, children }) {
  return (
    <section aria-labelledby={id} className="mt-9 first:mt-0">
      <h2 id={id} className="scroll-mt-20 text-lg font-bold">
        {title}
      </h2>
      <ul className={`mt-3 ${list}`}>{children}</ul>
    </section>
  )
}

const FIRST = USEFUL_PAGES.find((page) => page.id === 'tips')
/** The page with what comes when is reached from My plan. */
const NOT_A_TILE = ['tips', 'timeline']

/** Everything the site has, as one set of choices. Each one opens its own page. */
function Options() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const lastList = useDevice(readLastList)
  const current = LISTS.find((list) => list.href === lastList || (list.id === 'settle-in' && SETTLE_IN_PATHS.includes(lastList)))
  return (
    <>
      {current ? (
        <PictureLink
          to={lastList}
          state={{ keepPlace: true }}
          className="press mb-8 flex min-h-[4.5rem] touch-manipulation items-center gap-3 rounded-2xl border-2 border-sign bg-white p-3 font-semibold leading-snug hover:text-sign"
        >
          <Pictogram name={PLAN_PICTURES[current.id]} />
          <span className="min-w-0 flex-1">{t('optionsContinue').replace('{plan}', inLanguage(current.title, language))}</span>
          <ChevronRight className="size-5 shrink-0 text-sign rtl:rotate-180" aria-hidden />
        </PictureLink>
      ) : null}
      <ul className="panel mb-8">
        <LinkRow to={FIRST.href} picture={PAGE_PICTURES.tips} title={inLanguage(FIRST.title, language)} text={inLanguage(FIRST.summary, language)} />
      </ul>
      <Group id="plans" title={inLanguage(WHY, language)} list="grid grid-cols-2 gap-3 sm:grid-cols-6">
        {REASONS.map((reason) => (
          <Reason key={reason.id} to={reason.href} picture={PLAN_PICTURES[reason.id]} title={inLanguage(reason.option, language)} />
        ))}
      </Group>
      <Group id="more-plans" title={inLanguage(MORE_PLANS, language)} list="panel">
        {START_OPTIONS.map((option) => (
          <LinkRow
            key={option.option.en}
            to={option.stage && DATED_PATHS.includes(lastList) ? lastList : option.href}
            picture={PLAN_PICTURES[option.stage ?? option.href.slice(1)]}
            title={inLanguage(option.option, language)}
            text={inLanguage(option.summary, language)}
            onClick={option.stage ? () => writeStage(option.stage) : undefined}
          />
        ))}
      </Group>
      <Group id="information" title={t('optionsLookUp')} list="grid grid-cols-2 gap-3">
        {USEFUL_PAGES.filter((page) => !NOT_A_TILE.includes(page.id)).map((page) => (
          <Page
            key={page.id}
            to={page.href}
            picture={PAGE_PICTURES[page.id]}
            title={inLanguage(page.title, language)}
            urgent={page.id === 'urgent-help'}
          />
        ))}
      </Group>
    </>
  )
}

export default Options
