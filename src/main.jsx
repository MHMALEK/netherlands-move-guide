import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { PostHogProvider } from '@posthog/react'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.jsx'
import { isPersianPath, pageOf, PERSIAN_BASE, readLanguage, startAddress, writeLanguage } from './content/siteLanguage.js'
import { startVisit } from './content/visitMemory.js'
import { fillStored } from './hooks/useStored.js'
import { loadPersian } from './content/persian.js'
import { moveOldPersianTicks } from './content/deviceTicks.js'
import AccountProvider from './components/AccountProvider.jsx'
import { ENGLISH_FORMS, persianForms } from './content/accountFormTexts.js'
import { ACCOUNTS_OPEN } from './content/accounts.js'
import { deviceChanged } from './content/deviceStore.js'
import {
  posthogProjectToken,
  posthogProviderOptions,
  shouldEnablePostHog,
} from './utils/analytics.js'
import { visitToCount } from './utils/visitToCount.js'
import { startWebApp } from './utils/webApp.js'

startWebApp()

moveOldPersianTicks()
const address = startAddress(window.location, { saved: readLanguage(), browser: navigator.language })
if (address) window.history.replaceState(window.history.state, '', address)
const isPersian = isPersianPath(window.location.pathname)
startVisit(pageOf(window.location.pathname), performance.getEntriesByType('navigation')[0]?.type)
if (isPersian && !readLanguage()) writeLanguage('fa')

const app = (
  <BrowserRouter basename={isPersian ? PERSIAN_BASE : undefined}>
    <App />
  </BrowserRouter>
)

const withAnalytics = shouldEnablePostHog ? (
  <PostHogProvider apiKey={posthogProjectToken} options={posthogProviderOptions}>
    {app}
  </PostHogProvider>
) : (
  app
)

// The Sanity texts the build already put in this page, so it does not go back to "loading".
const stored = document.getElementById('stored-text')
if (stored) fillStored(JSON.parse(stored.textContent))

// Someone ticks something in another tab.
window.addEventListener('storage', deviceChanged)

function show(localization) {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      {ACCOUNTS_OPEN ? (
        <AccountProvider isPersian={isPersian} localization={localization}>
          {withAnalytics}
        </AccountProvider>
      ) : (
        withAnalytics
      )}
      <Analytics beforeSend={visitToCount} />
    </StrictMode>,
  )
}

// Without the Persian texts the pages still work, with the English ones.
if (isPersian) {
  const forms = ACCOUNTS_OPEN ? import('@clerk/localizations/fa-IR').then(({ faIR }) => persianForms(faIR)).catch(console.error) : undefined
  Promise.all([forms, loadPersian().catch(console.error)]).then(([localization]) => show(localization))
} else show(ENGLISH_FORMS)
