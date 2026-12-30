import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/react'
import { PostHogProvider } from '@posthog/react'
import './index.css'
import App from './App.jsx'
import { isPersianPath, PERSIAN_BASE, readLanguage, startAddress, writeLanguage } from './content/siteLanguage.js'
import { moveOldPersianTicks } from './content/deviceTicks.js'
import { clerkPublishableKey } from './components/AccountButton.jsx'
import {
  posthogProjectToken,
  posthogProviderOptions,
  shouldEnablePostHog,
} from './utils/analytics.js'

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration)
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError)
      })
  })
}

moveOldPersianTicks()
const address = startAddress(window.location, { saved: readLanguage(), browser: navigator.language })
if (address) window.history.replaceState(window.history.state, '', address)
const isPersian = isPersianPath(window.location.pathname)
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

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {clerkPublishableKey ? (
      <ClerkProvider publishableKey={clerkPublishableKey} afterSignOutUrl="/">
        {withAnalytics}
      </ClerkProvider>
    ) : (
      withAnalytics
    )}
  </StrictMode>,
)
