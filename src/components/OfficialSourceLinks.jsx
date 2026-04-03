import { useMemo, useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { ExternalLink, ShieldCheck } from 'lucide-react'

/** UI grouping for filters and card accents (not the Sanity label on each card). */
const TOPIC_IDS = ['guides', 'immigration', 'moneyWork', 'digitalTransport']

const TOPIC_ACCENTS = {
  guides:
    'border-l-[3px] border-l-sky-500 bg-gradient-to-br from-sky-50/50 via-white to-white shadow-sm shadow-sky-900/[0.04]',
  immigration:
    'border-l-[3px] border-l-violet-600 bg-gradient-to-br from-violet-50/45 via-white to-white shadow-sm shadow-violet-900/[0.05]',
  moneyWork:
    'border-l-[3px] border-l-amber-500 bg-gradient-to-br from-amber-50/40 via-white to-white shadow-sm shadow-amber-900/[0.04]',
  digitalTransport:
    'border-l-[3px] border-l-teal-600 bg-gradient-to-br from-teal-50/40 via-white to-white shadow-sm shadow-teal-900/[0.04]',
}

function hostnameFromUrl(href) {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

/**
 * Curated official portals (.nl government / executive agencies).
 * category: topic filter + card accent (separate from trust labelKey / t()).
 */
const LINKS = [
  {
    id: 'government-nl',
    category: 'guides',
    href: 'https://www.government.nl/topics',
    labelKey: 'officialLabelGovernment',
    title: {
      en: 'Government.nl topics',
      fa: 'موضوعات Government.nl',
      fr: 'Sujets sur Government.nl',
    },
    description: {
      en: 'The central English portal for how the Dutch government works—rights, obligations, and everyday life topics in one place.',
      fa: 'درگاه رسمی انگلیسی دولت هلند برای نحوهٔ کار نهادها، حقوق، تکالیف و موضوعات روزمره.',
      fr: 'Le portail anglais central du gouvernement néerlandais : droits, obligations et vie quotidienne.',
    },
  },
  {
    id: 'working-nl',
    category: 'guides',
    href: 'https://www.government.nl/topics/working-in-the-netherlands',
    labelKey: 'officialLabelGovernment',
    title: {
      en: 'Working in the Netherlands',
      fa: 'کار در هلند',
      fr: 'Travailler aux Pays-Bas',
    },
    description: {
      en: 'Official guidance on contracts, permits linked to work, taxes at work, and where to get reliable answers—not forum gossip.',
      fa: 'راهنمای رسمی قرارداد، مجوزهای مرتبط با کار، مالیات شغلی و منابع قابل اعتماد—نه حرف فروم‌ها.',
      fr: 'Cadre officiel : contrats, titres liés au travail, fiscalité — des réponses fiables, pas les forums.',
    },
  },
  {
    id: 'netherlands-worldwide',
    category: 'guides',
    href: 'https://www.netherlandsworldwide.nl/',
    labelKey: 'officialLabelGovernment',
    title: {
      en: 'Netherlands Worldwide',
      fa: 'هلند در سراسر جهان',
      fr: 'Pays-Bas dans le monde',
    },
    description: {
      en: 'Official government information for Dutch nationals abroad and cross-border situations—travel, documents, and consular topics.',
      fa: 'اطلاعات رسمی برای وضعیت‌های فرامرزی، سفر و موضوعات کنسولی.',
      fr: 'Informations officielles pour les situations transfrontalières, voyages et sujets consulaires.',
    },
  },
  {
    id: 'municipalities',
    category: 'guides',
    href: 'https://www.government.nl/topics/municipalities',
    labelKey: 'officialLabelGovernment',
    title: {
      en: 'Municipalities (gemeente)',
      fa: 'شهرداری‌ها (gemeente)',
      fr: 'Communes (gemeente)',
    },
    description: {
      en: 'Registration with your municipality, local rules, and how gemeenten fit into national law—start here before trusting informal advice.',
      fa: 'ثبت‌نام در شهرداری، قوانین محلی و نقش gemeente در قانون ملی؛ قبل از توصیه‌های غیررسمی از اینجا شروع کنید.',
      fr: 'Inscription en commune, règles locales et cadre national : base fiable avant les conseils informels.',
    },
  },
  {
    id: 'health-insurance',
    category: 'guides',
    href: 'https://www.government.nl/topics/health-insurance',
    labelKey: 'officialLabelGovernment',
    title: {
      en: 'Health insurance (government guide)',
      fa: 'بیمه درمان (راهنمای دولتی)',
      fr: 'Assurance maladie (guide officiel)',
    },
    description: {
      en: 'How basic Dutch health insurance works, who must take out a policy, and what the rules are—straight from the national government.',
      fa: 'نحوهٔ کار بیمه پایه، الزام به قرارداد بیمه و قوانین؛ مستقیماً از دولت ملی.',
      fr: 'Fonctionnement de l’assurance de base, obligation de souscription et règles : texte gouvernemental.',
    },
  },
  {
    id: 'studying-nl',
    category: 'guides',
    href: 'https://www.government.nl/topics/studying-in-the-netherlands',
    labelKey: 'officialLabelGovernment',
    title: {
      en: 'Studying in the Netherlands',
      fa: 'تحصیل در هلند',
      fr: 'Étudier aux Pays-Bas',
    },
    description: {
      en: 'Official overview of study options, finance, and recognition of diplomas—with links through to DUO and other agencies when you need to apply.',
      fa: 'مرور رسمی گزینه‌های تحصیل، مالی و اعتبار مدارک؛ با لینک به DUO و نهادهای مرتبط هنگام درخواست.',
      fr: 'Vue d’ensemble officielle : études, financement, reconnaissance des diplômes, et renvoi vers le DUO pour les démarches.',
    },
  },
  {
    id: 'duo',
    category: 'guides',
    href: 'https://www.duo.nl/particulier/',
    labelKey: 'officialLabelAgency',
    title: {
      en: 'DUO (education administration)',
      fa: 'DUO (امور آموزش و مالی دانش‌آموزان)',
      fr: 'DUO (éducation et financement)',
    },
    description: {
      en: 'The executive agency for student finance, diplomas, and certifications. Much of the site is in Dutch; switch language or use the English pages where available.',
      fa: 'نهاد اجرایی مالی تحصیلی، مدارک و گواهی‌ها؛ بخش زیادی هلندی است؛ در صورت وجود از صفحات انگلیسی استفاده کنید.',
      fr: 'Agence exécutive pour financement étudiant, diplômes et certifications. Site surtout en néerlandais ; cherchez les pages EN.',
    },
  },
  {
    id: 'ind',
    category: 'immigration',
    href: 'https://ind.nl/en',
    labelKey: 'officialLabelImmigration',
    title: {
      en: 'Immigration and Naturalisation Service (IND)',
      fa: 'سازمان مهاجرت و تابعیت (IND)',
      fr: 'Service de l’immigration et de la naturalisation (IND)',
    },
    description: {
      en: 'Residence permits, visas, naturalisation, and formal immigration rules—always check IND for what applies to your situation.',
      fa: 'مجوز اقامت، ویزا، تابعیت و قوانین رسمی مهاجرت؛ برای وضعیت خود حتماً از IND تأیید بگیرید.',
      fr: 'Titres de séjour, visas, naturalisation et règles officielles : l’IND fait foi pour votre situation.',
    },
  },
  {
    id: 'belastingdienst',
    category: 'moneyWork',
    href: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/individuals',
    labelKey: 'officialLabelTax',
    title: {
      en: 'Dutch Tax Administration (Belastingdienst)',
      fa: 'اداره مالیات هلند (Belastingdienst)',
      fr: 'Administration fiscale néerlandaise (Belastingdienst)',
    },
    description: {
      en: 'Tax returns, allowances, and letters from the Belastingdienst—this is the authoritative source for deadlines and requirements.',
      fa: 'اظهارنامه مالیات، کمک‌هزینه‌ها و نامه‌های مالیاتی؛ منبع رسمی برای مهلت‌ها و الزامات.',
      fr: 'Déclarations, allocations et courriers fiscaux : source officielle pour délais et obligations.',
    },
  },
  {
    id: 'uwv',
    category: 'moneyWork',
    href: 'https://www.uwv.nl/en/',
    labelKey: 'officialLabelAgency',
    title: {
      en: 'UWV (work and benefits)',
      fa: 'UWV (کار و مزایا)',
      fr: 'UWV (emploi et prestations)',
    },
    description: {
      en: 'Employment insurance, benefits, and reintegration when work status changes—use UWV for procedures and letters about benefits.',
      fa: 'بیمه اشتغال، مزایا و بازگشت به کار؛ برای نامه‌ها و رویه‌های مربوط به مزایا به UWV مراجعه کنید.',
      fr: 'Assurance chômage, prestations et réinsertion : l’UWV pour les démarches et courriers officiels.',
    },
  },
  {
    id: 'svb',
    category: 'moneyWork',
    href: 'https://www.svb.nl/en/',
    labelKey: 'officialLabelAgency',
    title: {
      en: 'SVB (social benefits)',
      fa: 'SVB (مزایای اجتماعی)',
      fr: 'SVB (prestations sociales)',
    },
    description: {
      en: 'Official agency for AOW state pension, child benefit (kinderbijslag), and other SVB schemes—letters and payments often come from here.',
      fa: 'نهاد رسمی بازنشستگی AOW، کمک هزینه فرزند و سایر طرح‌ها؛ نامه‌ها و پرداخت‌ها اغلب از اینجاست.',
      fr: 'Agence officielle pour retraite AOW, allocations familiales et autres prestations SVB.',
    },
  },
  {
    id: 'business-gov-nl',
    category: 'moneyWork',
    href: 'https://business.gov.nl/',
    labelKey: 'officialLabelBusinessPortal',
    title: {
      en: 'Business.gov.nl',
      fa: 'Business.gov.nl',
      fr: 'Business.gov.nl',
    },
    description: {
      en: 'Official government guidance for starting and running a business in the Netherlands—registration, taxes, and employer obligations in one place.',
      fa: 'راهنمای رسمی برای راه‌اندازی و اداره کسب‌وکار در هلند—ثبت‌نام، مالیات و تکالیف کارفرما.',
      fr: 'Guide officiel pour créer et gérer une entreprise aux Pays-Bas : formalités, fiscalité et obligations employeur.',
    },
  },
  {
    id: 'digid',
    category: 'digitalTransport',
    href: 'https://www.digid.nl/en',
    labelKey: 'officialLabelDigital',
    title: {
      en: 'DigiD (digital identity)',
      fa: 'DigiD (هویت دیجیتال)',
      fr: 'DigiD (identité numérique)',
    },
    description: {
      en: 'Apply for and manage DigiD—the login many government and healthcare sites require for secure access.',
      fa: 'درخواست و مدیریت DigiD؛ ورودی که بسیاری از سایت‌های دولتی و درمان برای دسترسی امن لازم دارند.',
      fr: 'Demander et gérer votre DigiD, identifiant exigé par de nombreux services publics et de santé.',
    },
  },
  {
    id: 'rdw',
    category: 'digitalTransport',
    href: 'https://www.rdw.nl/english',
    labelKey: 'officialLabelAgency',
    title: {
      en: 'RDW (vehicles and driving)',
      fa: 'RDW (خودرو و رانندگی)',
      fr: 'RDW (véhicules et conduite)',
    },
    description: {
      en: 'Vehicle registration, driving licences, and importing a car—rules and applications are published by the RDW.',
      fa: 'ثبت خودرو، گواهینامه و واردات خودرو؛ قوانین و درخواست‌ها در RDW منتشر می‌شود.',
      fr: 'Immatriculation, permis et import de véhicule : règles et démarches auprès du RDW.',
    },
  },
]

function OfficialSourceLinks() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const lang = language === 'fa' || language === 'fr' ? language : 'en'
  const [activeTopic, setActiveTopic] = useState('all')

  const counts = useMemo(() => {
    const byTopic = { guides: 0, immigration: 0, moneyWork: 0, digitalTransport: 0 }
    for (const link of LINKS) {
      byTopic[link.category] += 1
    }
    return { all: LINKS.length, ...byTopic }
  }, [])

  const filtered = useMemo(() => {
    if (activeTopic === 'all') return LINKS
    return LINKS.filter((l) => l.category === activeTopic)
  }, [activeTopic])

  const filterButtons = useMemo(
    () => [
      { id: 'all', labelKey: 'officialFilterAll', count: counts.all },
      ...TOPIC_IDS.map((id) => ({
        id,
        labelKey: `officialFilter_${id}`,
        count: counts[id],
      })),
    ],
    [counts],
  )

  return (
    <div className={`space-y-6 sm:space-y-8 ${isRTL ? 'text-right' : 'text-left'}`}>
      {/* Intro */}
      <div
        className="relative overflow-hidden rounded-xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/40 px-4 py-4 sm:px-5 sm:py-5"
      >
        <div
          className={`absolute top-0 bottom-0 w-1 bg-emerald-500 ${isRTL ? 'right-0 rounded-l' : 'left-0 rounded-r'}`}
          aria-hidden
        />
        <div className={`flex gap-3 sm:gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="shrink-0 mt-0.5">
            <div className="flex size-10 sm:size-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-900/20">
              <ShieldCheck className="size-5 sm:size-[1.35rem]" strokeWidth={2} aria-hidden />
            </div>
          </div>
          <div className="min-w-0 space-y-1">
            <p className="text-sm sm:text-[0.9375rem] font-semibold text-emerald-950">
              {t('officialSourcesTrustLine')}
            </p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {t('officialSourcesIntro')}
            </p>
          </div>
        </div>
      </div>

      {/* Topic filters */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2.5">
          {t('officialSourcesBrowseBy')}
        </p>
        <div
          className={`flex flex-wrap gap-2 sm:gap-2.5 ${isRTL ? 'flex-row-reverse' : ''}`}
          aria-label={t('officialSourcesBrowseBy')}
        >
          {filterButtons.map((btn) => {
            const selected = activeTopic === btn.id
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveTopic(btn.id)}
                className={`
                  inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-medium transition-all touch-manipulation
                  ${selected
                    ? 'border-gray-900 bg-gray-900 text-white shadow-md'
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

      {/* Cards grid */}
      <ul className="grid list-none gap-4 p-0 m-0 sm:gap-5 md:grid-cols-2">
        {filtered.map((item) => {
          const host = hostnameFromUrl(item.href)
          const accent = TOPIC_ACCENTS[item.category] || TOPIC_ACCENTS.guides
          return (
            <li key={item.id}>
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200/90 p-4 sm:p-5 transition-shadow duration-200 hover:shadow-md ${accent}`}
              >
                <div className={`mb-3 flex flex-wrap items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="inline-flex max-w-full items-center rounded-full bg-white/90 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-gray-700 ring-1 ring-gray-200/80">
                    {t(item.labelKey)}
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
                    className={`inline-flex items-start gap-2 rounded-md text-gray-900 transition-colors hover:text-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <span className="min-w-0">{item.title[lang] || item.title.en}</span>
                    <ExternalLink
                      className="size-4 shrink-0 text-gray-400 transition-colors group-hover:text-emerald-600 mt-1"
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gray-800 touch-manipulation"
                  >
                    {t('officialSourcesVisit')}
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

      <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/80 px-4 py-4 sm:px-5">
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t('officialSourcesDisclaimer')}</p>
      </div>
    </div>
  )
}

export default OfficialSourceLinks
