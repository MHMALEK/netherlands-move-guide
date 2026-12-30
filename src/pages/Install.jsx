import { Download, EllipsisVertical, Share, SquarePlus } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { INSTALL_STEPS, phoneKind } from '../content/installSteps'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { useInstalled, useInstallPrompt } from '../utils/webApp'

const ICONS = { share: Share, add: SquarePlus, more: EllipsisVertical }

function Steps({ title, steps, note }) {
  return (
    <section className="mt-8 first-of-type:mt-0">
      <h2 className="text-lg font-bold">{title}</h2>
      <ol className="panel mt-3">
        {steps.map(({ text, icon }, index) => {
          const Picture = ICONS[icon]
          return (
            <li key={text} className="flex min-h-14 items-center gap-3 border-b border-gray-200 py-3 last:border-b-0">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sign-tint text-sm font-bold text-sign">
                {index + 1}
              </span>
              <span className="min-w-0 flex-1 leading-relaxed">{text}</span>
              {Picture ? <Picture className="size-6 shrink-0 text-sign" aria-hidden /> : null}
            </li>
          )
        })}
      </ol>
      {note ? <p className="mt-3 text-sm leading-relaxed text-gray-700">{note}</p> : null}
    </section>
  )
}

function Install() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const installed = useInstalled()
  const install = useInstallPrompt()
  const mine = phoneKind(navigator)
  const kinds = Object.keys(INSTALL_STEPS).sort((a, b) => (b === mine) - (a === mine))

  return (
    <>
      <PageTitle
        parent={{ to: '/start', label: t('navHome') }}
        title="Put hometo.nl on your phone"
        intro="It gets its own icon and opens like an app. The plan, words, apps and urgent help also open without internet. Free, nothing to download from a store."
      >
        {install && !installed ? (
          <button
            type="button"
            onClick={install}
            className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-due px-5 font-semibold text-head hover:brightness-110"
          >
            <Download className="size-5" aria-hidden />
            Install hometo.nl
          </button>
        ) : null}
      </PageTitle>
      {installed ? (
        <p className="panel py-5 font-semibold text-done">Done: you opened hometo.nl from its own icon.</p>
      ) : (
        kinds.map((kind) => <Steps key={kind} {...INSTALL_STEPS[kind]} />)
      )}
    </>
  )
}

export default Install
