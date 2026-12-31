import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/react'
import { PostHogProvider } from '@posthog/react'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.jsx'
import { isPersianPath, pageOf, PERSIAN_BASE, readLanguage, startAddress, writeLanguage } from './content/siteLanguage.js'
import { startVisit } from './content/visitMemory.js'
import { fillStored } from './hooks/useStored.js'
import { loadPersian } from './content/persian.js'
import { moveOldPersianTicks } from './content/deviceTicks.js'
import { clerkPublishableKey } from './components/AccountButton.jsx'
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

function show() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      {clerkPublishableKey ? (
        <ClerkProvider publishableKey={clerkPublishableKey} afterSignOutUrl="/">
          {withAnalytics}
        </ClerkProvider>
      ) : (
        withAnalytics
      )}
      <Analytics beforeSend={visitToCount} />
    </StrictMode>,
  )
}

// Without the Persian texts the pages still work, with the English ones.
if (isPersian) loadPersian().catch(console.error).finally(show)
else show()
