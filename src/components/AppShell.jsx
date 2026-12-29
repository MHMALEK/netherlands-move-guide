import { Link, Outlet, useLocation } from 'react-router-dom'
import { BookOpen, ListChecks, Phone } from 'lucide-react'
import { useEffect } from 'react'
import { isListPath, LISTS, readLastList, SETTLE_IN_PATHS, writeLastList } from '../content/lists'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import AccountButton from './AccountButton'

/** Which of the three places a page belongs to. */
function placeOf(pathname) {
  if (pathname === '/start' || isListPath(pathname)) return 'tasks'
  if (pathname === '/urgent-help') return 'urgent'
  return 'info'
}

function Wordmark() {
  return (
    <Link to="/start" className="inline-flex min-h-11 items-center gap-2 rounded-lg text-lg font-bold tracking-tight text-gray-950">
      <span aria-hidden className="flex size-7 items-center justify-center rounded-lg bg-sign text-sm text-white">
        H
      </span>
      hometo.nl
    </Link>
  )
}

function SideLink({ to, active, strong = false, icon: Icon = null, children }) {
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
      {children}
    </Link>
  )
}

function SideBar({ pathname, tasksHref }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const listHref = (list) => (list.id === 'settle-in' && SETTLE_IN_PATHS.includes(tasksHref) ? tasksHref : list.href)

  return (
    <div className="no-print sticky top-0 hidden h-dvh w-72 shrink-0 flex-col overflow-y-auto border-e border-gray-200 bg-white px-3 py-4 lg:flex">
      <div className="px-3">
        <Wordmark />
      </div>
      <nav aria-label="hometo.nl" className="mt-4 flex-1 space-y-6">
        <div>
          <SideLink to="/start" active={pathname === '/start'} strong icon={ListChecks}>
            {t('navTasks')}
          </SideLink>
          <ul className="mt-0.5 ps-7">
            {LISTS.map((list) => (
              <li key={list.id}>
                <SideLink to={listHref(list)} active={pathname === listHref(list)}>
                  {inLanguage(list.title, language)}
                </SideLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SideLink to="/info" active={pathname === '/info'} strong icon={BookOpen}>
            {t('navInfo')}
          </SideLink>
          <ul className="mt-0.5 ps-7">
            {USEFUL_PAGES.map((page) => (
              <li key={page.id}>
                <SideLink to={page.href} active={pathname === page.href || pathname.startsWith(`${page.href}/`)}>
                  {inLanguage(page.title, language)}
                </SideLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="mt-6 px-3">
        <AccountButton />
      </div>
    </div>
  )
}

function TabBar({ pathname, tasksHref }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const current = placeOf(pathname)
  const tabs = [
    { id: 'tasks', to: tasksHref, label: t('navTasks'), icon: ListChecks },
    { id: 'info', to: '/info', label: t('navInfo'), icon: BookOpen },
    { id: 'urgent', to: '/urgent-help', label: t('navUrgent'), icon: Phone },
  ]
  return (
    <nav
      aria-label="hometo.nl"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex max-w-lg">
        {tabs.map(({ id, to, label, icon: Icon }) => (
          <li key={id} className="flex-1">
            <Link
              to={to}
              // A second tap on the page you are on goes back to its top.
              state={{ keepPlace: pathname !== to }}
              aria-current={current === id ? 'page' : undefined}
              className={`flex h-16 touch-manipulation flex-col items-center justify-center gap-1 text-xs font-medium ${
                current === id ? 'text-sign' : 'text-gray-600'
              }`}
            >
              <Icon className="size-6" strokeWidth={current === id ? 2.25 : 1.75} aria-hidden />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Stays in place while the page inside it changes. */
function AppShell() {
  const { pathname } = useLocation()
  const tasksHref = isListPath(pathname) ? pathname : readLastList() || '/start'

  useEffect(() => {
    writeLastList(pathname)
  }, [pathname])

  return (
    <div className="min-h-dvh bg-paper text-gray-950 lg:flex">
      <SideBar pathname={pathname} tasksHref={tasksHref} />
      <div className="min-w-0 flex-1">
        <header className="no-print mx-auto flex max-w-2xl items-center justify-between px-4 pt-2 sm:px-6 lg:hidden">
          <Wordmark />
          <AccountButton />
        </header>
        <main className="mx-auto max-w-2xl px-4 pb-28 pt-4 sm:px-6 lg:pb-16 lg:pt-12">
          <Outlet key={pathname} />
        </main>
      </div>
      <TabBar pathname={pathname} tasksHref={tasksHref} />
    </div>
  )
}

export default AppShell
