import { Link, Outlet, useLocation } from 'react-router-dom'
import { CircleUserRound, House, ListChecks, MessageCircleQuestion, Phone } from 'lucide-react'
import { useEffect } from 'react'
import { ACCOUNT_TEXT, ACCOUNTS_OPEN } from '../content/accounts'
import { GUIDE_PATH } from '../content/guideSteps'
import { isOwnPlan, writeLastList } from '../content/lists'
import { canReport, REPORTS_OPEN } from '../content/pageReport'
import { otherLanguage, writeLanguage } from '../content/siteLanguage'
import { keepSearchOnLoad } from '../content/visitMemory'
import { GUIDES_PATH, HELP_PAGES, placeOfPage, SUBJECTS, subjectPath } from '../content/subjects'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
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

const URGENT_PAGES = ['/urgent-help', ...HELP_PAGES.map(({ href }) => href)]
const NO_PLACE = [...ACCOUNT_PAGES, '/install', '/privacy']

/** Which place of the menu a page belongs to: everything to look up is under the questions. Urgent help is in the header. */
function placeOf(pathname) {
  if (pathname === '/start') return 'home'
  if (pathname.startsWith(GUIDE_PATH) || isOwnPlan(pathname) || pathname === '/timeline') return 'plan'
  if (URGENT_PAGES.includes(pathname)) return 'urgent'
  return NO_PLACE.includes(pathname) ? '' : 'guides'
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

function SideLink({ to, active, strong = false, icon: Icon = null, picture = '', children }) {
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
      {picture ? <Pictogram name={picture} className="size-6" /> : null}
      {children}
    </Link>
  )
}

function useMenu() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return [
    { id: 'home', to: '/start', label: t('navHome'), icon: House },
    { id: 'plan', to: GUIDE_PATH, label: t('navPlan'), icon: ListChecks },
    { id: 'guides', to: GUIDES_PATH, label: t('navGuides'), icon: MessageCircleQuestion },
  ]
}

function SideBar({ pathname }) {
  const { language } = useLocale()
  const current = placeOf(pathname)
  const subject = placeOfPage(pathname)?.subject.id

  return (
    <div className="no-print sticky top-[calc(3.5rem+env(safe-area-inset-top))] hidden h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] w-72 shrink-0 flex-col overflow-y-auto border-e border-gray-200 bg-white px-3 py-4 lg:flex">
      <nav aria-label="hometo.nl">
        <ul className="space-y-1">
          {useMenu().map(({ id, to, label, icon }) => (
            <li key={id}>
              <SideLink to={to} active={id === 'guides' ? pathname === to : id === current} strong icon={icon}>
                {label}
              </SideLink>
              {id === 'guides' ? (
                <ul className="mb-3 mt-0.5 ps-3">
                  {SUBJECTS.map(({ id: subjectId, picture, short }) => (
                    <li key={subjectId}>
                      <SideLink to={subjectPath(subjectId)} active={subject === subjectId || pathname === subjectPath(subjectId)} picture={picture}>
                        {inLanguage(short, language)}
                      </SideLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
          {ACCOUNTS_OPEN ? (
            <li>
              <SideLink to="/account" active={ACCOUNT_PAGES.includes(pathname)} strong icon={CircleUserRound}>
                {inLanguage(ACCOUNT_TEXT.title, language)}
              </SideLink>
            </li>
          ) : null}
        </ul>
      </nav>
    </div>
  )
}

function TabBar({ pathname }) {
  const current = placeOf(pathname)
  const tabs = useMenu()
  return (
    <nav
      aria-label="hometo.nl"
      className="no-print safe-x fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="relative mx-auto flex max-w-lg">
        {/* The mark behind the picture of this tab. It slides to the next one. */}
        <li
          aria-hidden
          hidden={!tabs.some(({ id }) => id === current)}
          className="absolute top-1.5 flex justify-center transition-[inset-inline-start] duration-200 ease-out"
          style={{ width: `${100 / tabs.length}%`, insetInlineStart: `${(tabs.findIndex(({ id }) => id === current) * 100) / tabs.length}%` }}
        >
          <span className="h-8 w-16 rounded-full bg-sign-tint" />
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
                  current === id ? 'text-sign' : 'text-gray-600'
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
  const t = useTranslations(language)
  const { pathname } = useLocation()

  useOfflineText(language)

  useEffect(() => {
    writeLastList(pathname)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col bg-paper text-gray-950">
      <header className="no-print safe-x sticky top-0 z-40 bg-head pt-[env(safe-area-inset-top)] text-white">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-1 px-4 sm:gap-2 sm:px-6 lg:max-w-none">
          <Wordmark />
          <span className="flex-1" />
          {/* Home and the questions have their own search field. */}
          {pathname === '/start' || pathname === GUIDES_PATH ? null : <SiteSearch />}
          <Link
            to="/urgent-help"
            aria-current={placeOf(pathname) === 'urgent' ? 'page' : undefined}
            className="inline-flex min-h-11 touch-manipulation items-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-sm font-semibold hover:underline focus-visible:outline-white"
          >
            <Phone className="size-[1.125rem]" aria-hidden />
            <span className="max-[359px]:sr-only">{t('navUrgent')}</span>
          </Link>
          <LanguageLink />
          <AccountButton />
        </div>
      </header>
      <OfflineNote />
      <div className="safe-x flex flex-1">
        <SideBar pathname={pathname} />
        <div className="flex min-w-0 flex-1 flex-col overflow-x-clip">
          <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-12 sm:px-6">
            <Outlet key={pathname} />
          </main>
          {REPORTS_OPEN && canReport(pathname) ? <PageReport key={pathname} /> : null}
          <SiteFooter />
        </div>
      </div>
      <TabBar pathname={pathname} />
      <AnswerSheet />
    </div>
  )
}

export default AppShell
