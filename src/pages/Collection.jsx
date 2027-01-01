import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OutsideLink, PhoneButton } from '../components/Entry'
import { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import Pictogram from '../components/Pictogram'
import { PAGE_PICTURES } from '../content/pictograms'
import { urgentHelpIn } from '../content/persian'
import { HELP_PAGES } from '../content/subjects'
import { taskLink } from '../content/taskNames'
import { URGENT_HELP } from '../content/urgentHelp'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const COLLECTIONS = {
  'urgent-help': {
    intro: 'urgentIntro',
    items: URGENT_HELP,
  },
}

const ITEM_PICTURES = { police: 'police', 'after-hours-doctor': 'doctor', 'lost-passport': 'permit' }

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline'

/** Entries with an official page. An entry may also lead to the task it belongs to. */
function Collection({ id }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { intro, items } = COLLECTIONS[id]
  const title = inLanguage(USEFUL_PAGES.find((page) => page.id === id).title, language)

  return (
    <>
      <PageTitle title={title} intro={t(intro)} picture={PAGE_PICTURES[id]} urgent />
      <ul className="space-y-4">
        {urgentHelpIn(items, language).map((item) => {
          const task = item.task ? taskLink(item.task, language) : null
          return (
            <li key={item.id} id={item.id} className="panel relative scroll-mt-20 py-5">
              <Pictogram name={ITEM_PICTURES[item.id]} className="absolute end-4 top-4 size-10 sm:end-5" />
              <h2 className="pe-14 text-lg font-bold leading-snug">{item.term}</h2>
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
                    <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
                  </Link>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
      <h2 className="mt-8 text-lg font-bold">{t('notUrgent')}</h2>
      <ul className="panel mt-3">
        {HELP_PAGES.map(({ href, title: name }) => (
          <LinkRow key={href} to={href} title={inLanguage(name, language)} />
        ))}
      </ul>
    </>
  )
}

export default Collection
