import {
  CalendarDays,
  Globe,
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
  ShieldAlert,
  Smartphone,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { LISTS, readLastList, SETTLE_IN_PATHS, writeStage } from '../content/lists'
import { START_OPTIONS } from '../content/timelines'
import { USEFUL_PAGES } from '../content/usefulPages'
import { IconTile } from './InfoSections'

const PLAN_ICONS = { before: PlaneTakeoff, arrived: PlaneLanding, '/ind': IdCard, '/family-visit': Users, '/bring-family': House }

const PAGE_ICONS = {
  'urgent-help': Phone,
  letters: MailOpen,
  words: Languages,
  tips: Lightbulb,
  scams: ShieldAlert,
  apps: Smartphone,
  websites: Globe,
  government: Landmark,
  articles: Newspaper,
}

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
  const lastList = readLastList()
  const current = LISTS.find((list) => list.href === lastList || (list.id === 'settle-in' && SETTLE_IN_PATHS.includes(lastList)))
  return (
    <>
      <Group id="plans" title="Plan your move">
        {current ? (
          <Option
            to={lastList}
            state={{ keepPlace: true }}
            icon={Route}
            title={`Go on with your plan: ${current.title.en}`}
            strong
          />
        ) : null}
        <Option
          to={SETTLE_IN_PATHS.includes(lastList) ? lastList : '/global'}
          icon={CalendarDays}
          title="My dates and deadlines"
        />
        {START_OPTIONS.map((option) => (
          <Option
            key={option.option}
            to={option.href}
            icon={PLAN_ICONS[option.stage ?? option.href]}
            title={option.option}
            onClick={option.stage ? () => writeStage(option.stage) : undefined}
          />
        ))}
      </Group>
      <Group id="information" title="Look something up">
        {USEFUL_PAGES.map((page) => (
          <Option
            key={page.id}
            to={page.href}
            icon={PAGE_ICONS[page.id]}
            title={page.title.en}
            urgent={page.id === 'urgent-help'}
          />
        ))}
      </Group>
    </>
  )
}

export default Options
