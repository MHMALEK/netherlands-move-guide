import { Link, Outlet, useLocation } from 'react-router-dom'
import { CircleUserRound, House, Phone, Route } from 'lucide-react'
import { useEffect } from 'react'
import { ACCOUNT_TEXT, ACCOUNTS_OPEN } from '../content/accounts'
import { isListPath, LISTS, readLastList, SETTLE_IN_PATHS, writeLastList } from '../content/lists'
import { canReport, REPORTS_OPEN } from '../content/pageReport'
import { PAGE_PICTURES, PLAN_PICTURES } from '../content/pictograms'
import { otherLanguage, writeLanguage } from '../content/siteLanguage'
import { keepSearchOnLoad } from '../content/visitMemory'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { useOfflineText } from '../hooks/useOfflineText'
import { useTranslations } from '../utils/translations'
import AccountButton from './AccountButton'
import AnswerSheet from './AnswerSheet'
import LogoMark from './LogoMark'
import Pictogram from './Pictogram'
import OfflineNote from './OfflineNote'
import PageReport from './PageReport'
import SiteFooter from './SiteFooter'
import SiteSearch from './SiteSearch'

const ACCOUNT_PAGES = ['/account', '/sign-in', '/sign-up']

/** Which place of the menu a page belongs to. Home has everything, and asks nothing of anyone. */
function placeOf(pathname) {
  if (isListPath(pathname)) return 'tasks'
  if (pathname === '/urgent-help') return 'urgent'
  if (ACCOUNT_PAGES.includes(pathname)) return 'account'
  return 'home'
}

function Wordmark() {
  return (
    <Link
      to="/start"
      className="inline-flex min-h-11 items-center gap-2 rounded-lg text-lg font-bold tracking-tight focus-visible:outline-white"
    >
      <LogoMark className="h-7" />
      hometo.nl
    </Link>
  )
}

/** The same page in the other language. A plain link: the language is part of the address, so the page loads again. */
function LanguageLink() {
  const { language } = useLocale()
  const { pathname, hash } = useLocation()
  const other = otherLanguage(language, pathname, hash)
  return (
    <a
      href={other.href}
      lang={other.language}
      hrefLang={other.language}
      onClick={() => {
        writeLanguage(other.language)
        keepSearchOnLoad()
      }}
      className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold hover:underline focus-visible:outline-white"
    >
      {other.label}
    </a>
  )
}

function SideLink({ to, active, strong = false, icon: Icon = null, picture = '', urgent = false, children }) {
  return (
    <Link
      to={to}
      state={{ keepPlace: !active }}
      aria-current={active ? 'page' : undefined}
      className={`flex min-h-10 items-center gap-2.5 rounded-lg px-3 text-[0.9375rem] ${
        active ? 'bg-sign-tint font-semibold text-sign' : 'text-gray-800 hover:bg-gray-100'
      } ${strong ? 'font-semibold' : ''}`}
    >
      {Icon ? <Icon className="size-[1.125rem] shrink-0" aria-hidden /> : null}
      {picture ? <Pictogram name={picture} urgent={urgent} className="size-6" /> : null}
      {children}
    </Link>
  )
}

function SideBar({ pathname, tasksHref }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const listHref = (list) => (list.id === 'settle-in' && SETTLE_IN_PATHS.includes(tasksHref) ? tasksHref : list.href)

  return (
    <div className="no-print sticky top-[calc(3.5rem+env(safe-area-inset-top))] hidden h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] w-72 shrink-0 flex-col overflow-y-auto border-e border-gray-200 bg-white px-3 py-4 lg:flex">
      <nav aria-label="hometo.nl" className="space-y-6">
        <div>
          <SideLink to="/start" active={pathname === '/start'} strong icon={House}>
            {t('navHome')}
          </SideLink>
          <ul className="mt-0.5">
            {USEFUL_PAGES.map((page) => (
              <li key={page.id}>
                <SideLink
                  to={page.href}
                  active={pathname === page.href || pathname.startsWith(`${page.href}/`)}
                  picture={PAGE_PICTURES[page.id]}
                  urgent={page.id === 'urgent-help'}
                >
                  {inLanguage(page.title, language)}
                </SideLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SideLink to={tasksHref} active={false} strong icon={Route}>
            {t('navPlan')}
          </SideLink>
          <ul className="mt-0.5">
            {LISTS.map((list) => (
              <li key={list.id}>
                <SideLink to={listHref(list)} active={pathname === listHref(list)} picture={PLAN_PICTURES[list.id]}>
                  {inLanguage(list.title, language)}
                </SideLink>
              </li>
            ))}
          </ul>
        </div>
        {ACCOUNTS_OPEN ? (
          <SideLink to="/account" active={ACCOUNT_PAGES.includes(pathname)} strong icon={CircleUserRound}>
            {inLanguage(ACCOUNT_TEXT.title, language)}
          </SideLink>
        ) : null}
      </nav>
    </div>
  )
}

function TabBar({ pathname, tasksHref }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const current = placeOf(pathname)
  const tabs = [
    { id: 'home', to: '/start', label: t('navHome'), icon: House },
    { id: 'tasks', to: tasksHref, label: t('navPlan'), icon: Route },
    { id: 'urgent', to: '/urgent-help', label: t('navUrgent'), icon: Phone },
    ...(ACCOUNTS_OPEN ? [{ id: 'account', to: '/account', label: inLanguage(ACCOUNT_TEXT.tab, language), icon: CircleUserRound }] : []),
  ]
  return (
    <nav
      aria-label="hometo.nl"
      className="no-print safe-x fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="relative mx-auto flex max-w-lg">
        {/* The mark behind the picture of this tab. It slides to the next one. */}
        <li
          aria-hidden
          className="absolute top-1.5 flex justify-center transition-[inset-inline-start] duration-200 ease-out"
          style={{ width: `${100 / tabs.length}%`, insetInlineStart: `${(tabs.findIndex(({ id }) => id === current) * 100) / tabs.length}%` }}
        >
          <span className={`h-8 w-16 rounded-full ${current === 'urgent' ? 'bg-red-100' : 'bg-sign-tint'}`} />
        </li>
        {tabs.map(({ id, to, label, icon }) => {
          const Picture = icon
          return (
            <li key={id} className="flex-1">
              <Link
                to={to}
                // A second tap on the page you are on goes back to its top.
                state={{ keepPlace: pathname !== to }}
                aria-current={current === id ? 'page' : undefined}
                className={`relative flex h-16 touch-manipulation flex-col items-center justify-center gap-1 text-xs font-medium ${
                  current !== id ? 'text-gray-600' : id === 'urgent' ? 'text-red-700' : 'text-sign'
                }`}
              >
                <Picture className="size-6" strokeWidth={current === id ? 2.25 : 1.75} aria-hidden />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Stays in place while the page inside it changes. */
function AppShell() {
  const { language } = useLocale()
  const { pathname } = useLocation()
  const lastList = useDevice(readLastList)
  const tasksHref = isListPath(pathname) ? pathname : lastList || '/global'

  useOfflineText(language)

  useEffect(() => {
    writeLastList(pathname)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col bg-paper text-gray-950">
      <header className="no-print safe-x sticky top-0 z-40 bg-head pt-[env(safe-area-inset-top)] text-white">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-2 px-4 sm:px-6 lg:max-w-none">
          <Wordmark />
          <span className="flex-1" />
          <SiteSearch />
          <LanguageLink />
          <AccountButton />
        </div>
      </header>
      <OfflineNote />
      <div className="safe-x flex flex-1">
        <SideBar pathname={pathname} tasksHref={tasksHref} />
        <div className="flex min-w-0 flex-1 flex-col overflow-x-clip">
          <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-12 sm:px-6">
            <Outlet key={pathname} />
          </main>
          {REPORTS_OPEN && canReport(pathname) ? <PageReport key={pathname} /> : null}
          <SiteFooter planHref={tasksHref} />
        </div>
      </div>
      <TabBar pathname={pathname} tasksHref={tasksHref} />
      <AnswerSheet />
    </div>
  )
}

export default AppShell
