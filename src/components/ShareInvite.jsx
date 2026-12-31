import { Link } from 'react-router-dom'
import { SHARING, SHARING_OPEN } from '../content/sharing'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import Pictogram from './Pictogram'

const BUTTON = 'inline-flex min-h-12 touch-manipulation items-center justify-center rounded-xl px-5 text-center font-semibold'

export function ShareButtons() {
  const { language } = useLocale()
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Link to="/shared/new" className={`${BUTTON} bg-sign text-white hover:bg-sign-dark`}>
        {inLanguage(SHARING.writeExperience, language)}
      </Link>
      <Link to="/shared/new?kind=service" className={`${BUTTON} border border-sign bg-white text-sign hover:bg-sign-tint`}>
        {inLanguage(SHARING.writeService, language)}
      </Link>
    </div>
  )
}

/** Asks who already lives here to help the next person. */
function ShareInvite() {
  const { language } = useLocale()
  if (!SHARING_OPEN) return null
  return (
    <section aria-labelledby="share-invite" className="panel mt-8 py-5">
      <div className="mb-4 flex items-start gap-3">
        <Pictogram name="shared" className="size-12 shrink-0" />
        <div className="min-w-0">
          <h2 id="share-invite" className="text-lg font-bold leading-snug">
            {inLanguage(SHARING.inviteTitle, language)}
          </h2>
          <p className="mt-1 leading-relaxed text-gray-700">{inLanguage(SHARING.inviteText, language)}</p>
        </div>
      </div>
      <ShareButtons />
      <Link to="/shared" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-sign underline-offset-4 hover:underline">
        {inLanguage(SHARING.readAll, language)}
      </Link>
    </section>
  )
}

export default ShareInvite
