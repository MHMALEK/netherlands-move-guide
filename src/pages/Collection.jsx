import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OutsideLink, PhoneButton } from '../components/Entry'
import PageTitle from '../components/PageTitle'
import { taskLink } from '../content/taskNames'
import { URGENT_HELP } from '../content/urgentHelp'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const COLLECTIONS = {
  'urgent-help': {
    title: 'Urgent help',
    intro: 'Who to call, and the official page for each situation.',
    items: URGENT_HELP,
  },
}

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline'

/** Entries with an official page. An entry may also lead to the task it belongs to. */
function Collection({ id }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { title, intro, items } = COLLECTIONS[id]

  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={title} intro={intro} />
      <ul className="space-y-4">
        {items.map((item) => {
          const task = item.task ? taskLink(item.task) : null
          return (
            <li key={item.id} id={item.id} className="panel scroll-mt-20 py-5">
              <h2 className="text-lg font-bold leading-snug">{item.term}</h2>
              <p className="mt-1 leading-relaxed text-gray-700">{item.meaning}</p>
              {item.phones ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.phones.map((phone) => (
                    <PhoneButton key={phone} phone={phone} />
                  ))}
                </div>
              ) : null}
              <div className="mt-1 flex flex-wrap gap-x-6">
                <OutsideLink href={item.officialLink.url}>{item.officialLink.title}</OutsideLink>
                {task ? (
                  <Link to={task.href} className={LINK}>
                    {task.title}
                    <ChevronRight className="size-4" aria-hidden />
                  </Link>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default Collection
