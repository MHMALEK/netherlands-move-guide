import { ChevronRight, ExternalLink, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { SCAMS } from '../content/scams'
import { urgentHelpIn } from '../content/persian'
import { taskLink } from '../content/taskNames'
import { URGENT_HELP } from '../content/urgentHelp'
import { englishProps, inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { WORDS } from '../content/words'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const COLLECTIONS = {
  words: {
    intro: 'wordsIntro',
    items: WORDS,
  },
  'urgent-help': {
    intro: 'urgentIntro',
    items: URGENT_HELP,
  },
  scams: {
    intro: 'scamsIntro',
    items: SCAMS,
  },
}

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline'

/** Entries with an official page. An entry may also lead to the task it belongs to. */
function Collection({ id }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { intro, items } = COLLECTIONS[id]
  const title = inLanguage(USEFUL_PAGES.find((page) => page.id === id).title, language)
  const shown = id === 'urgent-help' ? urgentHelpIn(items, language) : items.map((item) => ({ ...item, language: 'en' }))

  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={title} intro={t(intro)} />
      <ul className="space-y-4">
        {shown.map((item) => {
          const task = item.task ? taskLink(item.task, language) : null
          return (
            <li key={item.id} id={item.id} {...englishProps(item.language === 'en', language)} className="panel scroll-mt-20 py-5">
              <h2 className="text-lg font-bold leading-snug">{item.term}</h2>
              <p className="mt-1 leading-relaxed text-gray-700">{item.meaning}</p>
              {item.phones ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\D/g, '')}`}
                      className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-due px-5 font-semibold text-head hover:brightness-110"
                    >
                      <Phone className="size-4" aria-hidden />
                      {t('callPhone').replace('{phone}', phone)}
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
                    {task.title}
                    <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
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
