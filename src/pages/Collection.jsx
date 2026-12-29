import { ChevronRight, ExternalLink, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageTitle, { ParentLink } from '../components/PageTitle'
import { SCAMS } from '../content/scams'
import { taskLink } from '../content/taskNames'
import { URGENT_HELP } from '../content/urgentHelp'
import { WORDS } from '../content/words'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const COLLECTIONS = {
  words: {
    title: 'Words on Dutch letters',
    intro: 'Each word points at its official page. Amounts and who qualifies stay there.',
    items: WORDS,
  },
  'urgent-help': {
    title: 'Urgent help',
    intro: 'Who to call, and the official page for each situation.',
    items: URGENT_HELP,
  },
  scams: {
    title: 'Common scams',
    intro: 'Only scams with an official page. Cancellation periods and amounts stay on that page.',
    items: SCAMS,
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
      <ParentLink to="/info">{t('navInfo')}</ParentLink>
      <PageTitle title={title} intro={intro} />
      <ul className="mt-6 border-t border-gray-200">
        {items.map((item) => {
          const task = item.task ? taskLink(item.task) : null
          return (
            <li key={item.id} id={item.id} className="scroll-mt-4 border-b border-gray-200 py-5">
              <h2 className="text-lg font-bold leading-snug">{item.term}</h2>
              <p className="mt-1 leading-relaxed text-gray-700">{item.meaning}</p>
              {item.phones ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\D/g, '')}`}
                      className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-sign px-5 font-semibold text-white hover:bg-sign-dark"
                    >
                      <Phone className="size-4" aria-hidden />
                      Call {phone}
                    </a>
                  ))}
                </div>
              ) : null}
              <div className="mt-1 flex flex-wrap gap-x-6">
                <a href={item.officialLink.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {item.officialLink.title}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
                {task ? (
                  <Link to={task.href} className={LINK}>
                    Task: {task.title}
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
