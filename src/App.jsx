import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import AppShell from './components/AppShell'
import ErrorBoundary from './components/ErrorBoundary'
import MetaTags from './components/MetaTags'
import PagePlace from './components/PagePlace'
import { readLastList } from './content/lists'
import { getAvailableLocales, LocaleProvider } from './contexts/LocaleContext'
import Blog from './pages/Blog'
import Collection from './pages/Collection'
import Info from './pages/Info'
import PostDetail from './pages/PostDetail'
import { AppsPage, GovernmentPage, WebsitesPage } from './pages/References'
import SettleIn from './pages/SettleIn'
import Start from './pages/Start'
import StoredList from './pages/StoredList'
import './App.css'

/** Someone with a list goes back to it. Someone new gets the choices. */
function Home() {
  return <Navigate to={readLastList() || '/start'} replace />
}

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
        <Route path="/" element={<Home />} />
        <Route element={<Shell />}>
          <Route path="/start" element={<Start />} />
          <Route path="/info" element={<Info />} />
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
        <Route path="/guides" element={<Navigate to="/start" replace />} />
        <Route path="/:locale/wizard" element={<LegacyWizardRedirect />} />
        <Route path="/:locale/guides" element={<Navigate to="/start" replace />} />
        <Route path="*" element={<Navigate to="/start" replace />} />
      </Routes>
    </ErrorBoundary>
  )
}

export default App
