import { ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { ShareButtons } from '../components/ShareInvite'
import { formatDate } from '../content/personalDeadlines'
import { contactLink, inReadingOrder, SHARING, SHARING_OPEN, textLanguage } from '../content/sharing'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useStored } from '../hooks/useStored'
import { useVisitState } from '../hooks/useVisitState'
import { fetchSharedPosts } from '../services/api'
import { useTranslations } from '../utils/translations'

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline'
const LONG = 500

function Contact({ contact }) {
  const { language } = useLocale()
  const { href, text, external } = contactLink(contact)
  return (
    <p className="flex flex-wrap items-center gap-x-1.5 text-sm">
      <span className="font-semibold">{inLanguage(SHARING.contactAt, language)}</span>
      {href ? (
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer nofollow ugc' } : {})} className={`${LINK} min-w-0 [overflow-wrap:anywhere]`}>
          <bdi dir="ltr">{text}</bdi>
          {external ? <ExternalLink className="size-4 shrink-0" aria-hidden /> : null}
        </a>
      ) : (
        <bdi className="[overflow-wrap:anywhere]">{text}</bdi>
      )}
    </p>
  )
}

function Post({ post }) {
  const { language } = useLocale()
  const { hash } = useLocation()
  const [opened, setOpen] = useVisitState(`post.${post._id}`, null)
  const open = opened ?? hash === `#${post._id}`
  const long = post.body.length > LONG || post.body.split('\n').length > 8
  const own = textLanguage(post.body)
  const text = { lang: own, dir: own === 'fa' ? 'rtl' : 'ltr' }
  const about = [inLanguage(post.kind === 'service' ? SHARING.oneService : SHARING.oneExperience, language), post.city, post.name].filter(Boolean)

  return (
    <li id={post._id} className="panel scroll-mt-20 py-5">
      <h2 {...text} className="text-lg font-bold leading-snug [overflow-wrap:anywhere]">
        {post.title}
      </h2>
      <p className="mt-1 text-sm text-gray-600">
        {about.map((part, index) => (
          <span key={index}>
            <bdi>{part}</bdi>
            {' · '}
          </span>
        ))}
        {formatDate(post.sentAt.slice(0, 10), language)}
      </p>
      <p {...text} className={`mt-2 whitespace-pre-line leading-relaxed text-gray-800 [overflow-wrap:anywhere] ${long && !open ? 'line-clamp-6' : ''}`}>
        {post.body}
      </p>
      {long ? (
        <div>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={LINK}>
            {inLanguage(open ? SHARING.less : SHARING.more, language)}
          </button>
        </div>
      ) : null}
      {post.cost ? (
        <p className="mt-2 text-sm">
          <span className="font-semibold">{inLanguage(SHARING.costs, language)}</span> <bdi>{post.cost}</bdi>
        </p>
      ) : null}
      {post.contact ? <Contact contact={post.contact} /> : null}
      {SHARING_OPEN ? (
        <Link to={`/shared/new?about=${encodeURIComponent(post._id)}`} className="inline-flex min-h-11 items-center text-sm text-gray-600 underline underline-offset-4 hover:text-gray-950">
          {inLanguage(SHARING.reportLink, language)}
        </Link>
      ) : null}
    </li>
  )
}

/** What people who already live here wrote for others. Each text was read and published in the Studio first. */
function Shared() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const { data, loading } = useStored('shared', fetchSharedPosts)
  const [saved, save] = useVisitState('kind', '')
  // A link to one text must find it, whatever was chosen before.
  const [kind, setKind] = useState(hash ? '' : saved)
  const posts = inReadingOrder(data ?? [], language)
  const kinds = new Set(posts.map((post) => post.kind))
  const shown = kinds.size > 1 && kind ? posts.filter((post) => post.kind === kind) : posts

  return (
    <>
      <PageTitle
        parent={{ to: '/start', label: t('navHome') }}
        title={inLanguage(SHARING.title, language)}
        intro={inLanguage(SHARING.intro, language)}
        picture="shared"
      >
        {SHARING_OPEN ? (
          <div className="mt-5">
            <ShareButtons />
          </div>
        ) : null}
      </PageTitle>
      {kinds.size > 1 ? (
        <div role="group" aria-label={inLanguage(SHARING.title, language)} className="mb-4 flex flex-wrap gap-2">
          {[['', SHARING.all], ['experience', SHARING.experiences], ['service', SHARING.services]].map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={kind === id}
              onClick={() => {
                setKind(id)
                save(id)
              }}
              className={`inline-flex min-h-11 touch-manipulation items-center rounded-full border px-4 text-sm font-medium ${
                kind === id ? 'border-sign bg-sign text-white' : 'border-gray-300 bg-white text-gray-800 hover:border-sign'
              }`}
            >
              {inLanguage(label, language)}
            </button>
          ))}
        </div>
      ) : null}
      {posts.length ? (
        <>
          <ul className="space-y-4">
            {shown.map((post) => (
              <Post key={post._id} post={post} />
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-gray-600">{inLanguage(SHARING.caution, language)}</p>
        </>
      ) : (
        <p role="status" className="py-4 leading-relaxed text-gray-700">
          {inLanguage(loading ? SHARING.loading : data ? SHARING.empty : SHARING.notLoaded, language)}
        </p>
      )}
    </>
  )
}

export default Shared
