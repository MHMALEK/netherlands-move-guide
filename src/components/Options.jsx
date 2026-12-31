import {
  Briefcase,
  CalendarDays,
  CircleHelp,
  Globe,
  GraduationCap,
  Heart,
  HeartHandshake,
  House,
  IdCard,
  Landmark,
  Languages,
  Lightbulb,
  MailOpen,
  Newspaper,
  Phone,
  PlaneLanding,
  PlaneTakeoff,
  Route,
  Shield,
  ShieldAlert,
  Smartphone,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { DATED_PATHS, LISTS, readLastList, SETTLE_IN_PATHS, writeStage } from '../content/lists'
import { REASONS, START_OPTIONS } from '../content/timelines'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { IconTile } from './InfoSections'

const REASON_ICONS = { work: Briefcase, study: GraduationCap, partner: Heart, asylum: Shield, 'settle-in': PlaneTakeoff }
const PLAN_ICONS = { arrived: PlaneLanding, '/ind': IdCard, '/family-visit': Users, '/bring-family': House }

const PAGE_ICONS = {
  'urgent-help': Phone,
  how: CircleHelp,
  letters: MailOpen,
  words: Languages,
  tips: Lightbulb,
  scams: ShieldAlert,
  help: HeartHandshake,
  apps: Smartphone,
  websites: Globe,
  government: Landmark,
  articles: Newspaper,
}

const WHY = { en: 'Why are you coming to the Netherlands?', fa: 'برای چه به هلند می‌آیید؟' }
const MORE_PLANS = { en: 'More plans', fa: 'برنامه‌های دیگر' }

function Option({ to, icon, title, urgent = false, strong = false, state, onClick }) {
  return (
    <li className={strong ? 'col-span-2 sm:col-span-3' : ''}>
      <Link
        to={to}
        state={state}
        onClick={onClick}
        className={`flex h-full min-h-[4.5rem] touch-manipulation items-center gap-3 rounded-2xl border bg-white p-3 text-[0.9375rem] font-semibold leading-snug shadow-[0_1px_3px_rgba(16,24,40,0.08)] hover:border-sign hover:text-sign ${
          strong ? 'border-2 border-sign' : 'border-gray-300/80'
        }`}
      >
        <IconTile icon={icon} urgent={urgent} />
        <span className="min-w-0 [overflow-wrap:anywhere]">{title}</span>
      </Link>
    </li>
  )
}

function Group({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="mt-8 first:mt-0">
      <h2 id={id} className="scroll-mt-20 text-lg font-bold">
        {title}
      </h2>
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">{children}</ul>
    </section>
  )
}

/** Everything the site has, as one set of choices. Each one opens its own page. */
function Options() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const lastList = readLastList()
  const current = LISTS.find((list) => list.href === lastList || (list.id === 'settle-in' && SETTLE_IN_PATHS.includes(lastList)))
  return (
    <>
      <Group id="plans" title={inLanguage(WHY, language)}>
        {current ? (
          <Option
            to={lastList}
            state={{ keepPlace: true }}
            icon={Route}
            title={t('optionsContinue').replace('{plan}', inLanguage(current.title, language))}
            strong
          />
        ) : null}
        {REASONS.map((reason) => (
          <Option key={reason.id} to={reason.href} icon={REASON_ICONS[reason.id]} title={inLanguage(reason.option, language)} />
        ))}
      </Group>
      <Group id="more-plans" title={inLanguage(MORE_PLANS, language)}>
        <Option
          to={DATED_PATHS.includes(lastList) ? lastList : '/global'}
          icon={CalendarDays}
          title={t('optionsDates')}
        />
        {START_OPTIONS.map((option) => (
          <Option
            key={option.option.en}
            to={option.href}
            icon={PLAN_ICONS[option.stage ?? option.href]}
            title={inLanguage(option.option, language)}
            onClick={option.stage ? () => writeStage(option.stage) : undefined}
          />
        ))}
      </Group>
      <Group id="information" title={t('optionsLookUp')}>
        {USEFUL_PAGES.map((page) => (
          <Option
            key={page.id}
            to={page.href}
            icon={PAGE_ICONS[page.id]}
            title={inLanguage(page.title, language)}
            urgent={page.id === 'urgent-help'}
          />
        ))}
      </Group>
    </>
  )
}

export default Options
