import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import AccountSync from './components/AccountSync'
import AppShell from './components/AppShell'
import ErrorBoundary from './components/ErrorBoundary'
import MetaTags from './components/MetaTags'
import PagePlace from './components/PagePlace'
import { ACCOUNTS_OPEN } from './content/accounts'
import { PATH_IDS } from './content/paths'
import { getAvailableLocales, LocaleProvider, useLocale } from './contexts/LocaleContext'
import Account from './pages/Account'
import Allowances from './pages/Allowances'
import WhatToBring from './pages/WhatToBring'
import { AppGroupPage, AppsPage } from './pages/Apps'
import Blog from './pages/Blog'
import Collection from './pages/Collection'
import { ComparePermitsPage, PermitPage, PermitsPage } from './pages/Permits'
import NotFound from './pages/NotFound'
import Install from './pages/Install'
import { LetterPage, LettersPage } from './pages/Letters'
import PostDetail from './pages/PostDetail'
import { ExplorePage, HowToPage, QuestionPage, ScamsPage, TipsPage, WordsPage } from './pages/Guides'
import WebsitesPage from './pages/References'
import Help from './pages/Help'
import SignInPage from './pages/SignIn'
import { StepPage, StepsPage } from './pages/Steps'
import SettleIn from './pages/SettleIn'
import Asylum from './pages/Asylum'
import Dutch from './pages/Dutch'
import Job from './pages/Job'
import Stay from './pages/Stay'
import Housing from './pages/Housing'
import AfterMoving from './pages/AfterMoving'
import Privacy from './pages/Privacy'
import Shared from './pages/Shared'
import ShareForm from './pages/ShareForm'
import Start from './pages/Start'
import Subject from './pages/Subject'
import Topic from './pages/Topic'
import StoredList from './pages/StoredList'
import { SayPage, SayTextPage } from './pages/Say'
import './App.css'

function LegacyWizardRedirect() {
  const { locale } = useParams()
  return <Navigate to={`/${locale}`} replace />
}

function LocaleHome() {
  const { locale } = useParams()
  const { language } = useLocale()
  if (!getAvailableLocales().some(({ key }) => key === locale)) return <NotFound />
  // In Persian there is one plan. /fa/fr would be two languages at once.
  if (language === 'fa' && locale !== 'global') return <Navigate to="/global" replace />
  return <SettleIn />
}

function Shell() {
  return (
    <LocaleProvider>
      <MetaTags />
      <AppShell />
    </LocaleProvider>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <PagePlace />
      {ACCOUNTS_OPEN ? <AccountSync /> : null}
      <Routes>
        <Route path="/" element={<Navigate to="/start" replace />} />
        <Route element={<Shell />}>
          <Route path="/start" element={<Start />} />
          <Route path="/steps" element={<StepsPage />} />
          <Route path="/steps/:slug" element={<StepPage />} />
          <Route path="/subject/:id" element={<Subject />} />
          <Route path="/topic/:slug" element={<Topic />} />
          {PATH_IDS.map((id) => (
            <Route key={id} path={`/${id}`} element={<SettleIn path={id} />} />
          ))}
          <Route path="/asylum" element={<Asylum />} />
          <Route path="/stay" element={<Stay />} />
          <Route path="/permits" element={<PermitsPage />} />
          <Route path="/permits/compare" element={<ComparePermitsPage />} />
          <Route path="/permits/:id" element={<PermitPage />} />
          <Route path="/allowances" element={<Allowances />} />
          <Route path="/what-to-bring" element={<WhatToBring />} />
          <Route path="/dutch" element={<Dutch />} />
          <Route path="/job" element={<Job />} />
          <Route path="/housing" element={<Housing />} />
          <Route path="/family-visit" element={<StoredList id="family-visit" />} />
          <Route path="/bring-family" element={<StoredList id="bring-family" />} />
          <Route path="/ind" element={<StoredList id="ind" />} />
          <Route path="/timeline" element={<AfterMoving />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/letters/:id" element={<LetterPage />} />
          <Route path="/say" element={<SayPage />} />
          <Route path="/say/:id" element={<SayTextPage />} />
          <Route path="/how" element={<HowToPage />} />
          <Route path="/how/:id" element={<QuestionPage />} />
          <Route path="/words" element={<WordsPage />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/urgent-help" element={<Collection id="urgent-help" />} />
          <Route path="/scams" element={<ScamsPage />} />
          <Route path="/help" element={<Help />} />
          <Route path="/shared" element={<Shared />} />
          <Route path="/shared/new" element={<ShareForm />} />
          <Route path="/account" element={<Account />} />
          <Route path="/sign-in" element={<SignInPage key="sign-in" />} />
          <Route path="/sign-up" element={<SignInPage key="sign-up" isNew />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/install" element={<Install />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="/apps/:groupId" element={<AppGroupPage />} />
          <Route path="/websites" element={<WebsitesPage />} />
          <Route path="/government" element={<Navigate to="/websites" replace />} />
          <Route path="/articles/:slug" element={<Blog />} />
          <Route path="/articles" element={<Blog />} />
          <Route path="/:locale" element={<LocaleHome />} />
          <Route path="/:locale/blog/:slug" element={<Blog />} />
          <Route path="/:locale/blog" element={<Blog />} />
          <Route path="/:locale/post/:slug" element={<PostDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/info" element={<Navigate to="/start" replace />} />
        <Route path="/guides" element={<Navigate to="/start" replace />} />
        <Route path="/:locale/wizard" element={<LegacyWizardRedirect />} />
        <Route path="/:locale/guides" element={<Navigate to="/start" replace />} />
      </Routes>
    </ErrorBoundary>
  )
}

export default App
