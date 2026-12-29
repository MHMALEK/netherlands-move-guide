import { useEffect } from 'react'
import Navigation from '../components/Navigation'
import OfficialSourceLinks from '../components/OfficialSourceLinks'
import UsefulApps from '../components/UsefulApps'
import UsefulPages from '../components/UsefulPages'
import UsefulWebResources from '../components/UsefulWebResources'
import { LocaleProvider } from '../contexts/LocaleContext'

function ReferenceShell({ title, children }) {
  useEffect(() => {
    document.title = `${title} — hometo.nl`
  }, [title])

  return (
    <LocaleProvider>
      <div className="min-h-screen bg-gray-50">
        <Navigation showChecklist={false} />
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          <h1 className="mb-6 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">{title}</h1>
          {children}
          <UsefulPages />
        </main>
      </div>
    </LocaleProvider>
  )
}

export function AppsPage() {
  return (
    <ReferenceShell title="Dutch apps">
      <UsefulApps />
    </ReferenceShell>
  )
}

export function WebsitesPage() {
  return (
    <ReferenceShell title="Websites">
      <UsefulWebResources />
    </ReferenceShell>
  )
}

export function GovernmentPage() {
  return (
    <ReferenceShell title="Government pages">
      <OfficialSourceLinks />
    </ReferenceShell>
  )
}
