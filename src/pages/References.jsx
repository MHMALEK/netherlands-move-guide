import { useEffect } from 'react'
import Navigation from '../components/Navigation'
import OfficialSourceLinks from '../components/OfficialSourceLinks'
import { PageHeader } from '../components/Sign'
import UsefulApps from '../components/UsefulApps'
import UsefulPages from '../components/UsefulPages'
import UsefulWebResources from '../components/UsefulWebResources'
import { LocaleProvider } from '../contexts/LocaleContext'

function ReferenceShell({ place, title, children }) {
  useEffect(() => {
    document.title = `${title} — hometo.nl`
  }, [title])

  return (
    <LocaleProvider>
      <div className="min-h-screen bg-gray-50">
        <Navigation showChecklist={false} />
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="mb-6">
            <PageHeader place={place} title={title} />
          </div>
          {children}
          <UsefulPages />
        </main>
      </div>
    </LocaleProvider>
  )
}

export function AppsPage() {
  return (
    <ReferenceShell place="apps" title="Dutch apps">
      <UsefulApps />
    </ReferenceShell>
  )
}

export function WebsitesPage() {
  return (
    <ReferenceShell place="websites" title="Websites">
      <UsefulWebResources />
    </ReferenceShell>
  )
}

export function GovernmentPage() {
  return (
    <ReferenceShell place="government" title="Government pages">
      <OfficialSourceLinks />
    </ReferenceShell>
  )
}
