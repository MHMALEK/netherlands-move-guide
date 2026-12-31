import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { ProgressStreet } from './Street'

const RADIUS = 9
const LENGTH = 2 * Math.PI * RADIUS

/** How far this list is, in words. With `houses` as a street whose windows light up, else as a ring that fills up. */
export function ListProgress({ houses = null }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { completedCount, totalCount } = useChecklistProgress()
  const number = new Intl.NumberFormat(language)
  if (!totalCount) return null
  const count = t('tasksDone').replace('{done}', number.format(completedCount)).replace('{total}', number.format(totalCount))

  if (houses) {
    return (
      <div className="ph-no-capture mt-4">
        <ProgressStreet houses={houses} />
        <p className="border-t-2 border-head pt-2 text-[0.9375rem] font-medium text-gray-700">
          {count} <span className="block text-sm font-normal text-gray-600 sm:inline sm:ps-1">{t('streetNote')}</span>
        </p>
      </div>
    )
  }

  return (
    <p className="mt-3 flex items-center gap-2 text-[0.9375rem] font-medium text-gray-700">
      <svg viewBox="0 0 24 24" className="size-6 -rotate-90 text-done" fill="none" strokeWidth="4" aria-hidden>
        <circle cx="12" cy="12" r={RADIUS} className="stroke-gray-300" />
        <circle
          cx="12"
          cy="12"
          r={RADIUS}
          stroke="currentColor"
          strokeDasharray={`${(completedCount / totalCount) * LENGTH} ${LENGTH}`}
          className="transition-[stroke-dasharray] duration-300 motion-reduce:transition-none"
        />
      </svg>
      {count}
    </p>
  )
}

/** Where the ticks are kept, and the offer to take them along. */
export function SavedNote() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { onAccount, openSignIn } = useChecklistProgress()
  return (
    <p className="mt-10 text-sm leading-relaxed text-gray-600">
      {onAccount ? t('savedAccount') : t('savedHere')}{' '}
      {openSignIn ? (
        <button type="button" onClick={openSignIn} className="inline-block min-h-11 font-semibold text-sign underline-offset-4 hover:underline">
          {t('savedSignIn')}
        </button>
      ) : null}
    </p>
  )
}
