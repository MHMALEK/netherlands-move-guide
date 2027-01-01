import { Link } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const CHIPS = [
  { id: 'settle-in', href: '/global', label: 'pathEveryone' },
  { id: 'work', href: '/work', label: 'pathWork' },
  { id: 'study', href: '/study', label: 'pathStudy' },
  { id: 'partner', href: '/partner', label: 'pathPartner' },
  { id: 'asylum', href: '/asylum', label: 'pathAsylum' },
]

/** Opens the plan for a reason for coming. Plain links: nothing is asked. Without `current` nobody chose yet, so the plan for everyone comes last. */
function PathChips({ current = '', question = 'pathQuestion' }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const chips = current ? CHIPS : [...CHIPS.slice(1), { ...CHIPS[0], label: 'pathOther' }]
  return (
    <nav aria-label={t(question)} className="no-print">
      <p className={current ? 'text-sm font-semibold text-gray-700' : 'text-lg font-bold'} aria-hidden>
        {t(question)}
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {chips.map(({ id, href, label }) => (
          <li key={id}>
            <Link
              to={href}
              aria-current={id === current ? 'page' : undefined}
              className={`inline-flex min-h-11 touch-manipulation items-center rounded-full border px-3.5 text-sm font-semibold ${
                id === current ? 'border-sign bg-sign text-white' : 'border-gray-300 bg-white text-sign hover:border-sign'
              }`}
            >
              {t(label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default PathChips
