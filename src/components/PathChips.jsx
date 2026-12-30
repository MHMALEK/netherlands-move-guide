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

/** Opens the same plan for another reason for coming. Plain links: nothing is asked and nothing is stored about it. */
function PathChips({ current }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <nav aria-label={t('pathQuestion')} className="no-print mt-4">
      <p className="text-sm font-semibold text-gray-700" aria-hidden>
        {t('pathQuestion')}
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {CHIPS.map(({ id, href, label }) => (
          <li key={id}>
            <Link
              to={href}
              aria-current={id === current ? 'page' : undefined}
              className={`inline-flex min-h-10 touch-manipulation items-center rounded-full border px-3.5 text-sm font-semibold ${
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
