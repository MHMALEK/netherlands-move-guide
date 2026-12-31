import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TOPIC_PICTURES } from '../content/pictograms'
import { TOPICS, topicPath } from '../content/topics'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import Pictogram from './Pictogram'
import PictureLink from './PictureLink'

/** What people look up most, under an empty search field. */
function TopicChips() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <>
      <ul className="-mx-2 mt-4 grid grid-cols-4 gap-y-1">
        {TOPICS.map(({ slug, label }) => (
          <li key={slug}>
            <PictureLink
              to={topicPath(slug)}
              className="press flex h-full touch-manipulation flex-col items-center gap-1.5 rounded-xl px-1 py-2 text-center text-[0.8125rem] font-medium leading-tight text-gray-900 hover:bg-sign-tint sm:text-sm"
            >
              <Pictogram name={TOPIC_PICTURES[slug]} className="size-10 sm:size-12" />
              {inLanguage(label, language)}
            </PictureLink>
          </li>
        ))}
      </ul>
      <Link to="/how" className="mt-1 inline-flex min-h-11 touch-manipulation items-center gap-0.5 font-semibold text-sign hover:underline">
        {t('allQuestions')}
        <ChevronRight className="size-5 rtl:rotate-180" aria-hidden />
      </Link>
    </>
  )
}

export default TopicChips
