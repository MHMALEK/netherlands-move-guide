import { ExternalLink } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { CONTACT, PRIVACY, PRIVACY_CHANGED, privacySections, SERVICES, SERVICES_TEXT } from '../content/privacy'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const AI_IS_ON = import.meta.env.VITE_AI_SEARCH === 'true'

function Section({ id, title, text, children }) {
  return (
    <section aria-labelledby={id} className="mt-8 first-of-type:mt-0">
      <h2 id={id} className="text-lg font-bold">
        {title}
      </h2>
      {text ? <p className="mt-2 leading-relaxed text-gray-700">{text}</p> : null}
      {children}
    </section>
  )
}

function Privacy() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const say = (text) => inLanguage(text, language)
  const date = new Date(`${PRIVACY_CHANGED}T12:00:00Z`).toLocaleDateString(language === 'fa' ? 'fa-IR-u-ca-gregory' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={say(PRIVACY.title)} intro={say(PRIVACY.intro)} picture="privacy" />
      {privacySections({ ai: AI_IS_ON }).map(({ id, title, text, points }) => (
        <Section key={id} id={id} title={say(title)} text={text ? say(text) : ''}>
          <ul className="mt-2 list-disc space-y-1.5 ps-5 leading-relaxed text-gray-700">
            {say(points).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Section>
      ))}
      <Section id="services" title={say(SERVICES_TEXT.title)} text={say(SERVICES_TEXT.intro)}>
        <ul className="panel mt-3 divide-y divide-gray-200">
          {SERVICES.map(({ name, url, text }) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noreferrer" className="flex min-h-14 items-center gap-3 py-3 hover:text-sign">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{name}</span>
                  <span className="block text-sm leading-relaxed text-gray-600">{say(text)}</span>
                </span>
                <ExternalLink className="size-[1.125rem] shrink-0 text-gray-500" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="contact" title={say(CONTACT.title)} text={say(CONTACT.text).replace('{name}', CONTACT.name)}>
        <a href={`mailto:${CONTACT.email}`} dir="ltr" className="inline-flex min-h-11 items-center font-semibold text-sign underline">
          {CONTACT.email}
        </a>
      </Section>
      <p className="mt-6 text-sm text-gray-600">{say(PRIVACY.changed).replace('{date}', date)}</p>
    </>
  )
}

export default Privacy
