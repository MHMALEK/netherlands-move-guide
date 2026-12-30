import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import AppShell from './components/AppShell'
import ErrorBoundary from './components/ErrorBoundary'
import MetaTags from './components/MetaTags'
import PagePlace from './components/PagePlace'
import { PATH_IDS } from './content/paths'
import { getAvailableLocales, LocaleProvider } from './contexts/LocaleContext'
import Blog from './pages/Blog'
import Collection from './pages/Collection'
import PostDetail from './pages/PostDetail'
import { AppsPage, GovernmentPage, WebsitesPage } from './pages/References'
import SettleIn from './pages/SettleIn'
import Asylum from './pages/Asylum'
import Start from './pages/Start'
import Topic from './pages/Topic'
import StoredList from './pages/StoredList'
import './App.css'

function LegacyWizardRedirect() {
  const { locale } = useParams()
  return <Navigate to={`/${locale}`} replace />
}

/** `/anything-else` used to show the settle-in guide, as if the address were right. */
function LocaleHome() {
  const { locale } = useParams()
  if (!getAvailableLocales().some(({ key }) => key === locale)) return <Navigate to="/start" replace />
  return (
    <>
      <MetaTags />
      <SettleIn />
    </>
  )
}

function Shell() {
  return (
    <LocaleProvider>
      <AppShell />
    </LocaleProvider>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <PagePlace />
      <Routes>
        <Route path="/" element={<Navigate to="/start" replace />} />
        <Route element={<Shell />}>
          <Route path="/start" element={<Start />} />
          <Route path="/topic/:slug" element={<Topic />} />
          {PATH_IDS.map((id) => (
            <Route key={id} path={`/${id}`} element={<SettleIn path={id} />} />
          ))}
          <Route path="/asylum" element={<Asylum />} />
          <Route path="/family-visit" element={<StoredList id="family-visit" />} />
          <Route path="/bring-family" element={<StoredList id="bring-family" />} />
          <Route path="/ind" element={<StoredList id="ind" />} />
          <Route path="/words" element={<Collection id="words" />} />
          <Route path="/urgent-help" element={<Collection id="urgent-help" />} />
          <Route path="/scams" element={<Collection id="scams" />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="/websites" element={<WebsitesPage />} />
          <Route path="/government" element={<GovernmentPage />} />
          <Route path="/articles/:slug" element={<Blog />} />
          <Route path="/articles" element={<Blog />} />
          <Route path="/:locale" element={<LocaleHome />} />
          <Route path="/:locale/blog/:slug" element={<Blog />} />
          <Route path="/:locale/blog" element={<Blog />} />
          <Route path="/:locale/post/:slug" element={<PostDetail />} />
        </Route>
        <Route path="/info" element={<Navigate to="/start" replace />} />
        <Route path="/guides" element={<Navigate to="/start" replace />} />
        <Route path="/:locale/wizard" element={<LegacyWizardRedirect />} />
        <Route path="/:locale/guides" element={<Navigate to="/start" replace />} />
        <Route path="*" element={<Navigate to="/start" replace />} />
      </Routes>
    </ErrorBoundary>
  )
}

export default App
