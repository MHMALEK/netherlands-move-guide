import { ChevronDown, ChevronRight } from 'lucide-react'
import { useParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import Reveal from '../components/Reveal'
import SheetLink from '../components/SheetLink'
import { findSubject } from '../content/subjects'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useOpenRow } from '../hooks/useOpenRow'
import NotFound from './NotFound'

/** A question opens its short answer over this page, everything else is a page of its own. */
function Item({ href, title, main = false }) {
  const { language } = useLocale()
  return (
    <li className="border-b border-gray-200 last:border-b-0">
      <SheetLink to={href} className={`group flex touch-manipulation items-center gap-3 ${main ? 'min-h-16 py-3' : 'min-h-12 py-2.5'}`}>
        <span className={`min-w-0 flex-1 leading-snug group-hover:text-sign ${main ? 'text-lg font-semibold' : 'font-medium'}`}>{inLanguage(title, language)}</span>
        <ChevronRight className="size-5 shrink-0 text-gray-500 rtl:rotate-180" aria-hidden />
      </SheetLink>
    </li>
  )
}

/** `#renting` in the address opens that group. */
function Group({ id, title, items }) {
  const { language } = useLocale()
  const [open, toggle] = useOpenRow(id)
  return (
    <li id={id} className="scroll-mt-20 border-b border-gray-200 last:border-b-0">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-pages`}
          onClick={toggle}
          className="group flex min-h-16 w-full touch-manipulation items-center gap-3 py-3 text-start"
        >
          <span className="min-w-0 flex-1 text-lg font-semibold leading-snug group-hover:text-sign">{inLanguage(title, language)}</span>
          <ChevronDown className={`turn size-5 shrink-0 text-gray-500 ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h2>
      <Reveal id={`${id}-pages`} open={open}>
        <ul className="mb-3 rounded-xl bg-sign-tint px-4">
          {items.map((item) => (
            <Item key={item.href} {...item} />
          ))}
        </ul>
      </Reveal>
    </li>
  )
}

/** Everything about one subject, as a short list of closed groups. What is in it comes from subjects.js. */
function Subject() {
  const { id } = useParams()
  const { language } = useLocale()
  const subject = findSubject(id)
  if (!subject) return <NotFound />
  return (
    <>
      <PageTitle title={inLanguage(subject.title, language)} picture={subject.picture} />
      <ul className="panel">
        {subject.groups.map((group) =>
          group.items.length > 1 ? <Group key={group.id} {...group} /> : <Item key={group.id} {...group.items[0]} title={group.title} main />,
        )}
      </ul>
    </>
  )
}

export default Subject
