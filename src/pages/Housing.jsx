import { DoorOpen, ExternalLink, FileSignature, KeyRound, Landmark, LogOut, MessageCircleQuestion, Search } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { GroupHeading, LinkRow } from '../components/InfoSections'
import { ListProgress, SavedNote } from '../components/ListProgress'
import PageTitle from '../components/PageTitle'
import { StagePlan } from '../components/StagePlan'
import { guidePlan } from '../content/guidePlans'
import { HOUSING_CHECKED, HOUSING_FIGURES, HOUSING_MORE, HOUSING_ROUTES, HOUSING_SITES, HOUSING_STORAGE_KEY, housingRoute, housingStages } from '../content/housing'
import { formatDate } from '../content/personalDeadlines'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { ChecklistProgressProvider } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'

const ICONS = {
  'rent-prepare': <MessageCircleQuestion />,
  'rent-search': <Search />,
  'rent-sign': <FileSignature />,
  'rent-move-in': <DoorOpen />,
  'rent-leave': <LogOut />,
  'buy-money': <Landmark />,
  'buy-search': <Search />,
  'buy-contract': <FileSignature />,
  'buy-keys': <KeyRound />,
}

const ARTICLES = USEFUL_PAGES.find(({ id }) => id === 'articles')
const TEXT = {
  intro: { en: 'Choose what you want to do. Each has its own steps, sites and amounts.', fa: 'انتخاب کنید چه می‌خواهید. هر کدام قدم‌ها، سایت‌ها و مبلغ‌های خودش را دارد.' },
  choose: { en: 'Rent or buy', fa: 'اجاره یا خرید' },
  plan: { en: 'Step by step', fa: 'قدم به قدم' },
  sites: { en: 'Where to look', fa: 'کجا بگردم' },
  sitesNote: {
    en: 'We earn nothing from these sites, and no site checks everything. Never pay before you have seen the home.',
    fa: 'ما از این سایت‌ها درآمدی نداریم و هیچ سایتی همه چیز را بررسی نمی‌کند. قبل از دیدن خانه هیچ پولی ندهید.',
  },
  sitesBuyNote: { en: 'Most homes are on Funda. The rest helps you to check a home.', fa: 'بیشتر خانه‌ها در Funda است. بقیه برای بررسی خانه به درد می‌خورد.' },
  paid: { en: 'costs money', fa: 'پولی' },
  figures: { en: 'Amounts for 2027', fa: 'مبلغ‌های ۲۰۲۷' },
  checked: { en: 'Checked on {date}', fa: 'بررسی در {date}' },
  more: { en: 'Read more', fa: 'بیشتر بخوانید' },
}

const JUMP = 'inline-flex min-h-11 items-center text-sm font-semibold text-sign underline underline-offset-4'
const ROW = 'min-h-12 cursor-pointer py-3 font-semibold leading-snug'

/** The two plans. The choice is in the address, so a link or the Back button opens the right one. */
function Choice({ chosen }) {
  const { language } = useLocale()
  return (
    <nav aria-label={inLanguage(TEXT.choose, language)} className="grid grid-cols-2 gap-3">
      {HOUSING_ROUTES.map(({ id, title, text }) => {
        const current = id === chosen
        return (
          <Link
            key={id}
            to={`#${id}`}
            replace
            state={{ keepPlace: true }}
            aria-current={current ? 'true' : undefined}
            className={`press flex min-h-20 touch-manipulation flex-col justify-center rounded-2xl border-2 p-3.5 ${current ? 'border-sign bg-sign text-white' : 'border-gray-300 bg-white hover:border-sign'}`}
          >
            <span className="text-lg font-bold leading-snug">{inLanguage(title, language)}</span>
            <span className={`mt-0.5 text-sm leading-snug ${current ? 'text-white' : 'text-gray-600'}`}>{inLanguage(text, language)}</span>
          </Link>
        )
      })}
    </nav>
  )
}

function Sites({ route }) {
  const { language } = useLocale()
  return (
    <section aria-labelledby={`${route}-sites`} className="mt-10">
      <GroupHeading id={`${route}-sites`} picture="websites" className="scroll-mt-20">
        {inLanguage(TEXT.sites, language)}
      </GroupHeading>
      <p className="mt-1 text-sm leading-relaxed text-gray-700">{inLanguage(route === 'buy' ? TEXT.sitesBuyNote : TEXT.sitesNote, language)}</p>
      <div className="mt-2 divide-y divide-gray-200 border-y border-gray-200">
        {HOUSING_SITES[route].map((group) => (
          <details key={group.id}>
            <summary className={ROW}>{inLanguage(group.title, language)}</summary>
            <ul className="pb-3">
              {group.sites.map((site) => (
                <li key={site.name} className="py-1.5">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-1.5 font-semibold text-sign underline underline-offset-4"
                  >
                    <bdi>{site.name}</bdi>
                    <ExternalLink className="size-4 shrink-0" aria-hidden />
                  </a>
                  {site.paid ? <span className="ms-2 rounded-full bg-gray-200 px-2 py-0.5 text-xs font-semibold text-gray-700">{inLanguage(TEXT.paid, language)}</span> : null}
                  <p className="text-sm leading-relaxed text-gray-700">{inLanguage(site.text, language)}</p>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  )
}

function Figures({ route }) {
  const { language } = useLocale()
  return (
    <details className="border-b border-gray-200">
      <summary className={ROW}>{inLanguage(TEXT.figures, language)}</summary>
      <dl className="pb-3">
        {HOUSING_FIGURES[route].map(({ id, name, value, url }) => (
          <div key={id} className="py-1.5">
            <dt className="text-sm text-gray-600">{inLanguage(name, language)}</dt>
            <dd className="leading-relaxed">
              <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-head underline decoration-gray-400 underline-offset-4 hover:text-sign">
                {inLanguage(value, language)}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <p className="pb-3 text-sm text-gray-600">{inLanguage(TEXT.checked, language).replace('{date}', formatDate(HOUSING_CHECKED, language))}</p>
    </details>
  )
}

function Route({ id, shown }) {
  const { language } = useLocale()
  const stages = useMemo(() => housingStages(id, language), [id, language])
  const steps = useMemo(() => stages.flatMap((stage) => stage.steps), [stages])
  return (
    <ChecklistProgressProvider steps={steps} storageKey={HOUSING_STORAGE_KEY}>
      {/* Both plans are in the page, so that a search engine finds both. */}
      <div id={id} hidden={!shown}>
        <h2 className="mt-8 text-lg font-bold">
          {inLanguage(HOUSING_ROUTES.find((route) => route.id === id).title, language)}: {inLanguage(TEXT.plan, language)}
        </h2>
        <ListProgress />
        <p className="mt-1 flex flex-wrap gap-x-6">
          <Link to={`#${id}-sites`} className={JUMP}>
            {inLanguage(TEXT.sites, language)}
          </Link>
          <Link to={`#${id}-more`} className={JUMP}>
            {inLanguage(TEXT.more, language)}
          </Link>
        </p>
        <StagePlan stages={stages} icons={ICONS} name={`-${id}`} />
        <Sites route={id} />
        <Figures route={id} />
        <h2 id={`${id}-more`} className="mt-10 scroll-mt-20 text-lg font-bold">{inLanguage(TEXT.more, language)}</h2>
        <ul className="panel mt-3">
          {HOUSING_MORE[id].map(({ href, picture, title, text }) => (
            <LinkRow key={href} to={href} picture={picture} title={inLanguage(title, language)} text={inLanguage(text, language)} />
          ))}
        </ul>
      </div>
    </ChecklistProgressProvider>
  )
}

function Housing() {
  const { language } = useLocale()
  const { hash } = useLocation()
  const chosen = housingRoute(hash)
  return (
    <>
      <PageTitle
        parent={{ to: '/articles#home', label: inLanguage(ARTICLES.title, language) }}
        title={inLanguage(guidePlan('housing').title, language)}
        intro={inLanguage(TEXT.intro, language)}
        picture="house"
      />
      <Choice chosen={chosen} />
      {HOUSING_ROUTES.map(({ id }) => (
        <Route key={id} id={id} shown={id === chosen} />
      ))}
      <SavedNote />
    </>
  )
}

export default Housing
