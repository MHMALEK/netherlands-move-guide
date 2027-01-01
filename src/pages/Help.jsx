import { ChevronDown, ExternalLink, Phone } from 'lucide-react'
import { useId, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import { GroupHeading } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import Reveal from '../components/Reveal'
import { HELP_CHECKED, HELP_CITIES, HELP_NEEDS, helpByNeed, NATIONAL_HELP } from '../content/freeHelp'
import { formatDate } from '../content/personalDeadlines'
import { SUBJECT_PICTURES } from '../content/pictograms'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useOpenRow } from '../hooks/useOpenRow'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline-offset-4 hover:underline'
const OTHER_TOWN = 'other'
const CITY_HASH = '#city-'
const LIBRARY_DESK = NATIONAL_HELP.find(({ id }) => id === 'library-desk')

function OfficialLink({ link }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer" className={LINK}>
      <span>
        {inLanguage(link.text, language)}
        {link.dutch ? <span className="font-normal text-gray-600"> ({t('helpInDutch')})</span> : null}
      </span>
      <ExternalLink className="size-4 shrink-0" aria-hidden />
    </a>
  )
}

/** One organisation: what it does, for whom, what it costs, and how to reach it. */
function HelpEntry({ item }) {
  return (
    <>
      <h3 className="text-lg font-bold leading-snug">
        <HelpName item={item} />
      </h3>
      <HelpDetails item={item} />
    </>
  )
}

function HelpName({ item }) {
  const { language } = useLocale()
  const name = item.name ? inLanguage(item.name, language) : item.dutchName
  if (name === item.dutchName) return <bdi dir="ltr">{name}</bdi>
  return (
    <>
      {name}
      <span className="block text-sm font-medium text-gray-600">
        <bdi dir="ltr" lang="nl">
          {item.dutchName}
        </bdi>
      </span>
    </>
  )
}

/** One organisation in the long list: its name, and the rest on a tap. `#id` in the address opens it too. */
function HelpRow({ item }) {
  const [open, toggle] = useOpenRow(item.id)
  return (
    <li id={item.id} className="scroll-mt-20 border-b border-gray-200 last:border-b-0">
      <h4>
        <button type="button" aria-expanded={open} onClick={toggle} className="group flex min-h-14 w-full touch-manipulation items-start gap-3 py-3.5 text-start">
          <span className="min-w-0 flex-1 font-semibold leading-snug group-hover:text-sign">
            <HelpName item={item} />
          </span>
          <ChevronDown className={`mt-0.5 size-5 shrink-0 text-gray-500 turn ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h4>
      <Reveal open={open}>
        <div className="pb-4">
          <HelpDetails item={item} />
        </div>
      </Reveal>
    </li>
  )
}

function HelpDetails({ item }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <>
      <p className="mt-1.5 leading-relaxed text-gray-700">{inLanguage(item.what, language)}</p>
      <dl className="mt-2 space-y-1 text-sm leading-relaxed text-gray-700">
        <div>
          <dt className="inline font-semibold text-gray-900">{t('helpWho')}</dt> <dd className="inline">{inLanguage(item.who, language)}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-gray-900">{t('helpCost')}</dt> <dd className="inline">{inLanguage(item.cost, language)}</dd>
        </div>
      </dl>
      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1">
        {item.phone ? (
          <a
            href={`tel:${item.phone.replace(/\D/g, '')}`}
            className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-xl border border-sign px-4 text-sm font-semibold text-sign hover:bg-sign-tint"
          >
            <Phone className="size-4" aria-hidden />
            {t('helpCall')} <bdi dir="ltr">{item.phone}</bdi>
          </a>
        ) : null}
        <OfficialLink link={item.link} />
        {item.more ? <OfficialLink link={item.more} /> : null}
      </div>
    </>
  )
}

/** The city from an address like `/help#city-breda`. */
function cityInAddress(hash) {
  const id = hash.startsWith(CITY_HASH) ? hash.slice(CITY_HASH.length) : ''
  return HELP_CITIES.some((city) => city.id === id) ? id : ''
}

function CityHelp() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const isReturn = useNavigationType() === 'POP'
  const [saved, save] = useVisitState('city', '')
  const [cityId, setCityId] = useState(() => (isReturn ? saved || cityInAddress(hash) : cityInAddress(hash) || saved))
  const selectId = useId()
  const city = HELP_CITIES.find(({ id }) => id === cityId)

  return (
    <section id={city ? `city-${city.id}` : undefined} aria-labelledby="help-city" className="panel scroll-mt-20 py-5">
      <GroupHeading id="help-city" picture="townhall">
        {t('helpCityTitle')}
      </GroupHeading>
      <label htmlFor={selectId} className="mt-1 block leading-relaxed text-gray-700">
        {t('helpCityIntro')}
      </label>
      <select
        id={selectId}
        value={cityId}
        onChange={(event) => {
          setCityId(event.target.value)
          save(event.target.value)
        }}
        className="mt-3 min-h-12 w-full rounded-xl border border-gray-400 bg-white px-3 text-base font-medium sm:w-72"
      >
        <option value="">{t('helpCityChoose')}</option>
        {HELP_CITIES.map(({ id, name }) => (
          <option key={id} value={id}>
            {inLanguage(name, language)}
          </option>
        ))}
        <option value={OTHER_TOWN}>{t('helpCityOther')}</option>
      </select>
      <div aria-live="polite">
        {city ? (
          <ul>
            {city.places.map((place) => (
              <li key={place.id} className="mt-4 border-t border-gray-200 pt-4">
                <HelpEntry item={place} />
              </li>
            ))}
          </ul>
        ) : null}
        {cityId === OTHER_TOWN ? (
          <div className="mt-4 border-t border-gray-200 pt-4">
            <p className="leading-relaxed text-gray-700">{t('helpOtherTown')}</p>
            <OfficialLink link={LIBRARY_DESK.link} />
          </div>
        ) : null}
      </div>
    </section>
  )
}

function NationalHelp() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const { hash } = useLocation()
  const isReturn = useNavigationType() === 'POP'
  const [saved, save] = useVisitState('need', '')
  // A link to one entry must find it on the page, whatever was chosen before.
  const [needId, setNeedId] = useState(() => (!isReturn && hash ? '' : saved))
  const choose = (id) => {
    setNeedId(id)
    save(id)
  }
  const chip = (active) =>
    `press inline-flex min-h-10 touch-manipulation items-center rounded-full border px-3.5 text-sm font-medium ${
      active ? 'border-sign bg-sign text-white' : 'border-gray-300 bg-white text-gray-800 hover:border-sign'
    }`

  return (
    <section aria-labelledby="help-national" className="mt-10">
      <h2 id="help-national" className="text-xl font-bold">
        {t('helpNationalTitle')}
      </h2>
      <p id="help-need" className="mt-1 leading-relaxed text-gray-700">
        {t('helpNationalIntro')}
      </p>
      <div role="group" aria-labelledby="help-need" className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!needId} onClick={() => choose('')} className={chip(!needId)}>
          {t('helpAll')}
        </button>
        {HELP_NEEDS.map((need) => (
          <button key={need.id} type="button" aria-pressed={needId === need.id} onClick={() => choose(need.id)} className={chip(needId === need.id)}>
            {inLanguage(need.name, language)}
          </button>
        ))}
      </div>
      {helpByNeed(needId).map((need) => (
        <section key={need.id} aria-labelledby={`need-${need.id}`} className="mt-7">
          <GroupHeading as="h3" id={`need-${need.id}`} picture={SUBJECT_PICTURES[need.id]}>
            {inLanguage(need.name, language)}
          </GroupHeading>
          <ul className="panel mt-3">
            {need.items.map((item) => (
              <HelpRow key={item.id} item={item} />
            ))}
          </ul>
        </section>
      ))}
    </section>
  )
}

/** Who can help for free: first in the reader's own city, then in the whole country. */
function Help() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={t('helpTitle')} intro={t('helpIntro')} picture="help">
        <p className="mt-3 text-sm font-medium text-red-700">
          {t('helpDanger')}{' '}
          <a href="tel:112" className="font-bold underline underline-offset-4">
            {t('helpCall')} <bdi dir="ltr">112</bdi>
          </a>
          {' · '}
          <Link to="/urgent-help" className="font-bold underline underline-offset-4">
            {t('helpUrgent')}
          </Link>
        </p>
      </PageTitle>
      <CityHelp />
      <NationalHelp />
      <p className="mt-8 text-sm leading-relaxed text-gray-600">{t('helpChecked').replace('{date}', formatDate(HELP_CHECKED, language))}</p>
    </>
  )
}

export default Help
