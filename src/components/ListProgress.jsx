import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const RADIUS = 9
const LENGTH = 2 * Math.PI * RADIUS

/** How far this list is: a ring that fills up, with the count next to it. */
export function ListProgress() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { completedCount, totalCount } = useChecklistProgress()
  const number = new Intl.NumberFormat(language)
  if (!totalCount) return null

  return (
    <p className="mt-3 flex items-center gap-2 text-[0.9375rem] font-medium text-gray-700">
      <svg viewBox="0 0 24 24" className="size-6 -rotate-90 text-sign" fill="none" strokeWidth="4" aria-hidden>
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
      {t('tasksDone').replace('{done}', number.format(completedCount)).replace('{total}', number.format(totalCount))}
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
