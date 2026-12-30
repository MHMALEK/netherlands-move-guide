import Directory from '../components/Directory'
import Entry, { PhoneButton } from '../components/Entry'
import PageTitle from '../components/PageTitle'
import { inGroups, scamEntry, tipEntry, wordEntry } from '../content/entries'
import { AFTER_A_SCAM, SCAMS } from '../content/scams'
import { TIP_GROUPS, TIPS } from '../content/tips'
import { WORD_GROUPS, WORDS } from '../content/words'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const WORD_ENTRIES = inGroups(WORD_GROUPS, WORDS, wordEntry)
const TIP_ENTRIES = inGroups(TIP_GROUPS, TIPS, tipEntry)
const SCAM_ENTRIES = SCAMS.map(scamEntry)

const showEntry = (item) => <Entry key={item.id} {...item} />

function useHome() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return { t, parent: { to: '/start', label: t('navHome') } }
}

export function WordsPage() {
  const { t, parent } = useHome()
  return (
    <>
      <PageTitle
        parent={parent}
        title="Dutch words you will meet"
        intro="On letters, bills, contracts and at the counter. Tap a word for how it sounds, what it means and what to do."
      />
      <Directory groups={WORD_ENTRIES} searchLabel="Search a Dutch or English word" noResults={t('noResults')} renderItem={showEntry} />
    </>
  )
}

export function TipsPage() {
  const { t, parent } = useHome()
  return (
    <>
      <PageTitle
        parent={parent}
        title="Good to know"
        intro="Things people only find out after a while. Each one has the official page with it."
      />
      <Directory groups={TIP_ENTRIES} searchLabel="Search the tips" noResults={t('noResults')} renderItem={showEntry} />
    </>
  )
}

export function ScamsPage() {
  const { parent } = useHome()
  return (
    <>
      <PageTitle
        parent={parent}
        title="Common scams"
        intro="How they go, how you notice, and what to do. The rule for all of them: someone who hurries you is a reason to stop."
      />
      <section aria-labelledby="after" className="panel py-5">
        <h2 id="after" className="text-lg font-bold">
          Already paid, or shared your details?
        </h2>
        <p className="mt-1 leading-relaxed text-gray-700">It happens to many people. Do this now, in this order.</p>
        <ol className="mt-3 space-y-4">
          {AFTER_A_SCAM.map((step, index) => (
            <li key={step.id} className="flex gap-3">
              <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sign-tint text-sm font-bold text-sign">
                {index + 1}
              </span>
              <div className="min-w-0 space-y-2">
                <p className="leading-relaxed text-gray-800">{step.text}</p>
                {step.phone ? <PhoneButton phone={step.phone} /> : null}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="kinds" className="mt-8">
        <h2 id="kinds" className="text-lg font-bold">
          Know them before they find you
        </h2>
        <ul className="panel mt-3">{SCAM_ENTRIES.map(showEntry)}</ul>
      </section>
    </>
  )
}
