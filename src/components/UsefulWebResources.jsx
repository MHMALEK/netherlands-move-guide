import { useMemo, useState } from 'react'
import { ExternalLink, Users, Info } from 'lucide-react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { trackEvent } from '../utils/analytics'

const CATEGORY_IDS = ['community', 'guides', 'news']

const CATEGORY_ACCENTS = {
  community:
    'border-l-[3px] border-l-violet-500 bg-gradient-to-br from-violet-50/50 via-white to-white shadow-sm shadow-violet-900/[0.04]',
  guides:
    'border-l-[3px] border-l-sky-500 bg-gradient-to-br from-sky-50/45 via-white to-white shadow-sm shadow-sky-900/[0.04]',
  news:
    'border-l-[3px] border-l-amber-500 bg-gradient-to-br from-amber-50/40 via-white to-white shadow-sm shadow-amber-900/[0.04]',
}

function hostnameFromUrl(href) {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

/**
 * Independent expat guides, news, communities, and local centres—not government sources.
 */
const LINKS = [
  {
    id: 'reddit-netherlands',
    category: 'community',
    kindKey: 'usefulWebKindCommunity',
    href: 'https://www.reddit.com/r/Netherlands/',
    title: {
      en: 'r/Netherlands (Reddit)',
      fa: 'r/Netherlands (ردیت)',
      fr: 'r/Netherlands (Reddit)',
    },
    description: {
      en: 'Large community for life, visas, housing, and culture questions—useful anecdotes, but always verify important answers with official sources.',
      fa: 'جامعهٔ بزرگ برای زندگی، ویزا، مسکن و فرهنگ—تجربه‌های مفید، اما برای مسائل مهم حتماً با منابع رسمی بسنجید.',
      fr: 'Grande communauté sur la vie quotidienne, visas, logement—utile pour des retours d’expérience ; vérifiez toujours auprès d’une source officielle.',
    },
  },
  {
    id: 'reddit-expats4nl',
    category: 'community',
    kindKey: 'usefulWebKindCommunity',
    href: 'https://www.reddit.com/r/expats4nl/',
    title: {
      en: 'r/expats4nl (Reddit)',
      fa: 'r/expats4nl (ردیت)',
      fr: 'r/expats4nl (Reddit)',
    },
    description: {
      en: 'Focused on people moving to or living in the Netherlands—practical threads on BSN, rentals, and bureaucracy from other newcomers.',
      fa: 'متمرکز بر مهاجران به هلند—بحث‌های عملی دربارهٔ BSN، اجاره و بوروکراسی از تجربهٔ تازه‌واردان.',
      fr: 'Axé sur les personnes qui s’installent aux Pays-Bas : BSN, location, démarches vues par d’autres expatriés.',
    },
  },
  {
    id: 'iamexpat',
    category: 'guides',
    kindKey: 'usefulWebKindGuides',
    href: 'https://www.iamexpat.nl/',
    title: {
      en: 'IamExpat Netherlands',
      fa: 'IamExpat هلند',
      fr: 'IamExpat Pays-Bas',
    },
    description: {
      en: 'English-language articles on housing, work, healthcare, and family life—handy overview articles; cross-check dates and rules that change often.',
      fa: 'مقالات انگلیسی دربارهٔ مسکن، کار، درمان و خانواده—مرور خوب؛ تاریخ و قوانین پرتغییر را با منابع رسمی چک کنید.',
      fr: 'Articles en anglais sur logement, travail, santé, vie de famille—bon panorama ; vérifiez les règles qui évoluent souvent.',
    },
  },
  {
    id: 'expatica',
    category: 'guides',
    kindKey: 'usefulWebKindGuides',
    href: 'https://www.expatica.com/nl/',
    title: {
      en: 'Expatica (Netherlands)',
      fa: 'Expatica (هلند)',
      fr: 'Expatica (Pays-Bas)',
    },
    description: {
      en: 'News and how-to guides aimed at internationals—useful starting points for taxes, insurance, and daily life topics.',
      fa: 'اخبار و راهنما برای بین‌المللی‌ها—نقطهٔ شروع خوب برای مالیات، بیمه و زندگی روزمره.',
      fr: 'Actualités et guides pratiques pour les internationaux : fiscalité, assurance, vie quotidienne.',
    },
  },
  {
    id: 'access-nl',
    category: 'guides',
    kindKey: 'usefulWebKindGuides',
    href: 'https://www.access-nl.org/',
    title: {
      en: 'ACCESS Netherlands',
      fa: 'ACCESS هلند',
      fr: 'ACCESS Pays-Bas',
    },
    description: {
      en: 'Volunteer-run nonprofit helping internationals settle—helpdesks, guides, and community events in several cities.',
      fa: 'سازمان داوطلبانه برای اسکان بین‌المللی‌ها—میز راهنما، راهنما و رویدادها در چند شهر.',
      fr: 'Association à but non lucratif : permanences, guides et événements pour s’installer dans plusieurs villes.',
    },
  },
  {
    id: 'iwcn',
    category: 'guides',
    kindKey: 'usefulWebKindGuides',
    href: 'https://iwcn.nl/',
    title: {
      en: 'IWCN (International Welcome Centers)',
      fa: 'IWCN (مراکز خوش‌آمدگویی)',
      fr: 'IWCN (centres d’accueil internationaux)',
    },
    description: {
      en: 'Network of welcome centres (e.g. Groningen, Rotterdam, The Hague region) with onboarding sessions and practical information for newcomers.',
      fa: 'شبکهٔ مراکز خوش‌آمدگویی با جلسات راه‌اندازی و اطلاعات عملی برای تازه‌واردان.',
      fr: 'Réseau de centres d’accueil avec sessions d’intégration et infos pratiques pour les nouveaux arrivants.',
    },
  },
  {
    id: 'in-amsterdam',
    category: 'guides',
    kindKey: 'usefulWebKindGuides',
    href: 'https://www.inamsterdam.nl/en',
    title: {
      en: 'IN Amsterdam',
      fa: 'IN Amsterdam',
      fr: 'IN Amsterdam',
    },
    description: {
      en: 'Amsterdam’s one-stop municipal desk for registration, permits, and official matters—especially useful if you live or work in the capital.',
      fa: 'میز واحد شهرداری آمستردام برای ثبت‌نام، مجوزها و امور رسمی—مخصوصاً اگر در پایتخت زندگی یا کار می‌کنید.',
      fr: 'Guichet unique d’Amsterdam pour l’enregistrement, les titres et démarches officielles si vous vivez dans la capitale.',
    },
  },
  {
    id: 'hague-international',
    category: 'guides',
    kindKey: 'usefulWebKindGuides',
    href: 'https://www.thehagueinternationalcentre.nl/',
    title: {
      en: 'The Hague International Centre',
      fa: 'مرکز بین‌المللی لاهه',
      fr: 'The Hague International Centre',
    },
    description: {
      en: 'Official regional desk for internationals in The Hague area—registration help, events, and reliable local pointers.',
      fa: 'میز رسمی منطقه‌ای برای بین‌المللی‌های لاهه و حومه—کمک ثبت‌نام، رویدادها و معرفی منابع محلی.',
      fr: 'Guichet officiel pour la région de La Haye : formalités, événements et informations locales fiables.',
    },
  },
  {
    id: 'rotterdam-living',
    category: 'guides',
    kindKey: 'usefulWebKindGuides',
    href: 'https://www.rotterdam.nl/en/living/',
    title: {
      en: 'Rotterdam — Living (municipal)',
      fa: 'روتردام — زندگی (شهرداری)',
      fr: 'Rotterdam — Vivre (commune)',
    },
    description: {
      en: 'English section of the City of Rotterdam on living, work, and local services—official municipal information for residents.',
      fa: 'بخش انگلیسی شهرداری روتردام دربارهٔ زندگی، کار و خدمات محلی.',
      fr: 'Rubrique anglophone de la ville de Rotterdam : vie quotidienne, travail et services locaux.',
    },
  },
  {
    id: 'undutchables',
    category: 'guides',
    kindKey: 'usefulWebKindGuides',
    href: 'https://undutchables.nl/',
    title: {
      en: 'Undutchables Recruitment',
      fa: 'Undutchables (استخدام)',
      fr: 'Undutchables (recrutement)',
    },
    description: {
      en: 'Agency focused on English-friendly and multilingual roles in the Netherlands—one of several options when job hunting as an international.',
      fa: 'آژانس تمرکز بر مشاغل چندزبانه در هلند—یکی از گزینه‌ها در جستجوی کار.',
      fr: 'Cabinet orienté emplois en anglais et profils multilingues—une piste parmi d’autres pour chercher un poste.',
    },
  },
  {
    id: 'dutchnews',
    category: 'news',
    kindKey: 'usefulWebKindNews',
    href: 'https://www.dutchnews.nl/',
    title: {
      en: 'Dutch News',
      fa: 'Dutch News',
      fr: 'Dutch News',
    },
    description: {
      en: 'Independent English-language news about politics, society, and daily life—good context for what is happening in the country.',
      fa: 'خبر انگلیسی مستقل دربارهٔ سیاست، جامعه و زندگی روزمره—زمینهٔ خوب برای فهم اتفاقات کشور.',
      fr: 'Actualités en anglais sur la politique, la société et la vie quotidienne aux Pays-Bas.',
    },
  },
  {
    id: 'nltimes',
    category: 'news',
    kindKey: 'usefulWebKindNews',
    href: 'https://nltimes.nl/',
    title: {
      en: 'NL Times',
      fa: 'NL Times',
      fr: 'NL Times',
    },
    description: {
      en: 'English news site covering national headlines and expat-relevant stories—useful to skim alongside Dutch-language sources.',
      fa: 'سایت خبری انگلیسی با تیترهای ملی و موضوعات مرتبط با مهاجران.',
      fr: 'Site d’actualités en anglais : grands titres nationaux et sujets utiles aux expatriés.',
    },
  },
]

function UsefulWebResources() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const lang = language === 'fa' || language === 'fr' ? language : 'en'
  const [activeCategory, setActiveCategory] = useState('all')

  const counts = useMemo(() => {
    const by = { community: 0, guides: 0, news: 0 }
    for (const link of LINKS) {
      by[link.category] += 1
    }
    return { all: LINKS.length, ...by }
  }, [])

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return LINKS
    return LINKS.filter((l) => l.category === activeCategory)
  }, [activeCategory])

  const filterButtons = useMemo(
    () => [
      { id: 'all', labelKey: 'usefulWebFilterAll', count: counts.all },
      ...CATEGORY_IDS.map((id) => ({
        id,
        labelKey: `usefulWebFilter_${id}`,
        count: counts[id],
      })),
    ],
    [counts],
  )

  return (
    <div className={`space-y-6 sm:space-y-8 ${isRTL ? 'text-right' : 'text-left'}`}>
      <div className="relative overflow-hidden rounded-xl border border-violet-200/80 bg-gradient-to-br from-violet-50/80 via-white to-amber-50/30 px-4 py-4 sm:px-5 sm:py-5">
        <div
          className={`absolute top-0 bottom-0 w-1 bg-violet-500 ${isRTL ? 'right-0 rounded-l' : 'left-0 rounded-r'}`}
          aria-hidden
        />
        <div className={`flex gap-3 sm:gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="shrink-0 mt-0.5">
            <div className="flex size-10 sm:size-11 items-center justify-center rounded-xl bg-violet-600 text-white shadow-md shadow-violet-900/20">
              <Users className="size-5 sm:size-[1.35rem]" strokeWidth={2} aria-hidden />
            </div>
          </div>
          <div className="min-w-0 space-y-1">
            <p className="text-sm sm:text-[0.9375rem] font-semibold text-violet-950">
              {t('usefulWebTrustLine')}
            </p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {t('usefulWebIntro')}
            </p>
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2.5">
          {t('usefulWebBrowseBy')}
        </p>
        <div
          className={`flex flex-wrap gap-2 sm:gap-2.5 ${isRTL ? 'flex-row-reverse' : ''}`}
          aria-label={t('usefulWebBrowseBy')}
        >
          {filterButtons.map((btn) => {
            const selected = activeCategory === btn.id
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCategory(btn.id)}
                className={`
                  inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-medium transition-all touch-manipulation
                  ${selected
                    ? 'border-violet-700 bg-violet-700 text-white shadow-md'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                <span>{t(btn.labelKey)}</span>
                <span
                  className={`
                    tabular-nums rounded-md px-1.5 py-0.5 text-xs font-semibold
                    ${selected ? 'bg-white/15 text-white' : 'bg-gray-100 text-gray-600'}
                  `}
                >
                  {btn.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <ul className="grid list-none gap-4 p-0 m-0 sm:gap-5 md:grid-cols-2">
        {filtered.map((item) => {
          const host = hostnameFromUrl(item.href)
          const accent = CATEGORY_ACCENTS[item.category] || CATEGORY_ACCENTS.guides
          return (
            <li key={item.id}>
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200/90 p-4 sm:p-5 transition-shadow duration-200 hover:shadow-md ${accent}`}
              >
                <div className={`mb-3 flex flex-wrap items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="inline-flex max-w-full items-center rounded-full bg-white/90 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-violet-800 ring-1 ring-violet-200/80">
                    {t(item.kindKey)}
                  </span>
                  {host ? (
                    <span
                      className="inline-flex items-center rounded-md bg-gray-900/[0.06] px-2 py-0.5 font-mono text-[11px] text-gray-600"
                      title={item.href}
                    >
                      {host}
                    </span>
                  ) : null}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('useful_web_link_click', {
                        link_id: item.id,
                        category: item.category,
                      })
                    }
                    className={`inline-flex items-start gap-2 rounded-md text-gray-900 transition-colors hover:text-violet-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <span className="min-w-0">{item.title[lang] || item.title.en}</span>
                    <ExternalLink
                      className="size-4 shrink-0 text-gray-400 transition-colors group-hover:text-violet-600 mt-1"
                      aria-hidden
                    />
                  </a>
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                  {item.description[lang] || item.description.en}
                </p>

                <div className={`mt-4 flex items-center pt-3 border-t border-gray-200/60 ${isRTL ? 'flex-row-reverse justify-between' : 'justify-between'}`}>
                  <span className="text-xs text-gray-400">{t('officialSourcesOpensNewTab')}</span>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('useful_web_link_click', {
                        link_id: item.id,
                        category: item.category,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-800 touch-manipulation"
                  >
                    {t('usefulWebVisit')}
                    <ExternalLink className="size-3.5 opacity-90" aria-hidden />
                  </a>
                </div>
              </article>
            </li>
          )
        })}
      </ul>

      {filtered.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-6">{t('noResults')}</p>
      ) : null}

      <div className={`rounded-xl border border-dashed border-amber-200/90 bg-amber-50/50 px-4 py-4 sm:px-5 ${isRTL ? 'text-right' : ''}`}>
        <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Info className="size-4 shrink-0 text-amber-800 mt-0.5" strokeWidth={2} aria-hidden />
          <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">{t('usefulWebDisclaimer')}</p>
        </div>
      </div>
    </div>
  )
}

export default UsefulWebResources
