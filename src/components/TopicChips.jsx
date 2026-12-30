import { Link } from 'react-router-dom'
import { TOPICS, topicPath } from '../content/topics'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'

/** What people look up most, under an empty search field. */
function TopicChips() {
  const { language } = useLocale()
  return (
    <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
      {TOPICS.map(({ slug, label }) => (
        <li key={slug}>
          <Link
            to={topicPath(slug)}
            className="inline-flex min-h-10 touch-manipulation items-center rounded-full bg-sign-tint px-3.5 text-sm font-semibold text-sign hover:underline"
          >
            {inLanguage(label, language)}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default TopicChips
