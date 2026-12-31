import { Download, EllipsisVertical, Share, SquarePlus } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { installStepsIn } from '../content/persian'
import { INSTALL_STEPS, phoneKind } from '../content/installSteps'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { useInstalled, useInstallPrompt } from '../utils/webApp'

const ICONS = { share: Share, add: SquarePlus, more: EllipsisVertical }

function Steps({ title, steps, note }) {
  const { language } = useLocale()
  return (
    <section className="mt-8 first-of-type:mt-0">
      <h2 className="text-lg font-bold">{title}</h2>
      <ol className="panel mt-3">
        {steps.map(({ text, icon }, index) => {
          const Picture = ICONS[icon]
          return (
            <li key={text} className="flex min-h-14 items-center gap-3 border-b border-gray-200 py-3 last:border-b-0">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sign-tint text-sm font-bold text-sign">
                {(index + 1).toLocaleString(language)}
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
        title={t('installTitle')}
        picture="install"
        intro={t('installIntro')}
      >
        {install && !installed ? (
          <button
            type="button"
            onClick={install}
            className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-due px-5 font-semibold text-head hover:brightness-110"
          >
            <Download className="size-5" aria-hidden />
            {t('installButton')}
          </button>
        ) : null}
      </PageTitle>
      {installed ? (
        <p className="panel py-5 font-semibold text-done">{t('installDone')}</p>
      ) : (
        kinds.map((kind) => <Steps key={kind} {...installStepsIn(kind, INSTALL_STEPS[kind], language)} />)
      )}
    </>
  )
}

export default Install
