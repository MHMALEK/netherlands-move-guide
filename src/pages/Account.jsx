import { useUser } from '@clerk/react'
import { Check, CloudOff, CloudUpload, LogOut, Trash2, UserRoundCog } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useHref } from 'react-router-dom'
import { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import { readOwner } from '../content/accountChanges'
import { ACCOUNT_TEXT, ACCOUNTS_OPEN } from '../content/accounts'
import { clearDevice } from '../content/accountSync'
import { ASYLUM_STORAGE_KEY } from '../content/asylum'
import { readDeviceTicks } from '../content/deviceTicks'
import { GUIDE_PLANS } from '../content/guidePlans'
import { DATED_PATHS, LISTS, readLastList, STORED_LISTS } from '../content/lists'
import { readOwnTasks } from '../content/ownTasks'
import { formatDate, readArrival } from '../content/personalDeadlines'
import { PLAN_PICTURES } from '../content/pictograms'
import { STAY_STORAGE_KEY } from '../content/stay'
import { PRIVACY } from '../content/privacy'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useAccount, useKeptIn } from '../hooks/useAccount'
import { useDevice } from '../hooks/useDevice'
import { deleteAccount, lastSaveFailed, saveNow, signOutHere } from '../utils/keepSynced'
import { useTranslations } from '../utils/translations'
import { useOnline } from '../utils/webApp'

const STORAGE_KEYS = { 'settle-in': 'hometo.checklist.v1.global', asylum: ASYLUM_STORAGE_KEY, stay: STAY_STORAGE_KEY }
/** The plans by reason for coming share the ticks of the plan for everyone, so they are one row. */
const PLANS = [...LISTS, ...GUIDE_PLANS].map((list) => ({ ...list, storageKey: list.storageKey ?? STORAGE_KEYS[list.id] ?? STORED_LISTS[list.id]?.storageKey })).filter(
  ({ storageKey }) => storageKey,
)

const MAIN_BUTTON = 'inline-flex min-h-12 items-center justify-center rounded-xl bg-sign px-6 font-semibold text-white hover:bg-sign-dark disabled:bg-gray-200 disabled:text-gray-600'
const QUIET_BUTTON = 'min-h-11 font-semibold text-sign underline-offset-4 hover:underline'
const DANGER_BUTTON = 'min-h-12 rounded-xl bg-red-700 px-5 font-semibold text-white hover:bg-red-800 disabled:bg-gray-200 disabled:text-gray-600'

const useText = () => {
  const { language } = useLocale()
  return (name) => inLanguage(ACCOUNT_TEXT[name], language)
}

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="mt-8">
      <h2 id={id} className="text-lg font-bold">
        {title}
      </h2>
      {children}
    </section>
  )
}

function PrivacyLink() {
  const { language } = useLocale()
  return (
    <Link to="/privacy" className="mt-2 inline-flex min-h-11 items-center font-semibold text-sign underline-offset-4 hover:underline">
      {inLanguage(PRIVACY.link, language)}
    </Link>
  )
}

function WhatWeKeep() {
  const text = useText()
  return (
    <Section id="account-what" title={text('whatTitle')}>
      <ul className="mt-2 list-disc space-y-1.5 ps-5 leading-relaxed text-gray-700">
        {text('what').map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <PrivacyLink />
    </Section>
  )
}

function Guest() {
  const text = useText()
  return (
    <>
      <div className="panel py-5">
        <ul className="space-y-3">
          {text('guestPoints').map((point) => (
            <li key={point} className="flex items-start gap-3 leading-relaxed">
              <Check className="mt-1 size-5 shrink-0 text-done" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
          <Link to="/sign-up" className={MAIN_BUTTON}>
            {text('createAccount')}
          </Link>
          <Link to="/sign-in" className={`inline-flex items-center justify-center ${QUIET_BUTTON}`}>
            {text('signIn')}
          </Link>
        </div>
      </div>
      <WhatWeKeep />
    </>
  )
}

/** The data of someone whose sign-in ran out is still here. On a shared computer they must be able to take it off. */
function Paused() {
  const text = useText()
  return (
    <div className="panel py-5">
      <h2 className="text-lg font-bold">{text('pausedTitle')}</h2>
      <p className="mt-1 leading-relaxed text-gray-700">{text('paused')}</p>
      <Link to="/sign-in" className={`mt-4 ${MAIN_BUTTON}`}>
        {text('signIn')}
      </Link>
      <div className="mt-5 border-t border-gray-200 pt-3">
        <button type="button" onClick={clearDevice} className={QUIET_BUTTON}>
          {text('forget')}
        </button>
        <p className="text-sm leading-relaxed text-gray-600">{text('forgetNote')}</p>
      </div>
    </div>
  )
}

function SaveState() {
  const text = useText()
  const online = useOnline()
  const failed = useDevice(lastSaveFailed)
  const owner = useDevice(readOwner)
  const waiting = !owner || !owner.savedAt || owner.pending.length > 0
  const state = !online ? 'offline' : failed ? 'waiting' : waiting ? 'saving' : 'saved'
  const Icon = { offline: CloudOff, waiting: CloudOff, saving: CloudUpload, saved: Check }[state]
  return (
    <p role="status" className={`mt-3 flex items-start gap-2 text-[0.9375rem] font-medium ${state === 'saved' ? 'text-done' : 'text-gray-700'}`}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      {text(state)}
    </p>
  )
}

function MyPlans() {
  const { language } = useLocale()
  const text = useText()
  const lastList = useDevice(readLastList)
  const arrival = useDevice(readArrival)
  const ownTasks = useDevice(readOwnTasks)
  const number = new Intl.NumberFormat(language)
  const main = DATED_PATHS.includes(lastList) ? lastList : '/global'
  const plans = PLANS.map((plan) => ({ ...plan, done: readDeviceTicks(plan.storageKey).length })).filter(({ done }) => done > 0)
  const open = ownTasks.filter(({ done }) => !done).length
  const mainList = LISTS.find(({ href }) => href === main) ?? LISTS[0]
  return (
    <Section id="account-plans" title={text('myPlans')}>
      <ul className="panel mt-3">
        {plans.map(({ id, href, title, done }) => {
          const list = id === 'settle-in' ? mainList : { id, href, title }
          return (
            <LinkRow
              key={id}
              to={id === 'settle-in' ? main : href}
              picture={PLAN_PICTURES[list.id]}
              title={inLanguage(list.title, language)}
              text={text('done').replace('{count}', number.format(done))}
            />
          )
        })}
        {plans.length ? null : <LinkRow to="/start#plans" picture="compass" title={text('choosePlan')} text={text('noPlans')} />}
        <LinkRow to={main} picture="calendar" title={text('arrival')} text={arrival ? formatDate(arrival, language) : text('noArrival')} />
        <LinkRow
          to={`${main}#own-tasks`}
          picture="route"
          title={text('ownTasks')}
          text={ownTasks.length ? text('ownTasksOpen').replace('{count}', number.format(open)) : text('ownTasksNone')}
        />
      </ul>
    </Section>
  )
}

function Row({ icon, title, note = '', danger = false, ...button }) {
  const Icon = icon
  return (
    <button type="button" className="flex min-h-14 w-full items-center gap-3 py-3 text-start" {...button}>
      <Icon className={`size-5 shrink-0 ${danger ? 'text-red-700' : 'text-sign'}`} aria-hidden />
      <span className="min-w-0">
        <span className={`block font-semibold ${danger ? 'text-red-700' : ''}`}>{title}</span>
        {note ? <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">{note}</span> : null}
      </span>
    </button>
  )
}

/** Asks once more, in the page itself. */
function Sure({ text, yes, busy, onYes, onCancel }) {
  const words = useText()
  return (
    <div className="pb-4">
      <p role="alert" className="leading-relaxed">
        {text}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={onYes} disabled={busy} className={DANGER_BUTTON}>
          {yes}
        </button>
        <button type="button" onClick={onCancel} disabled={busy} className={QUIET_BUTTON}>
          {words('cancel')}
        </button>
      </div>
    </div>
  )
}

function Settings() {
  const text = useText()
  const { clerk, getToken, userId } = useAccount()
  const home = useHref('/start')
  /** 'unsaved' and 'delete' ask a question, 'leaving' and 'deleting' are busy. */
  const [step, setStep] = useState('')
  const [problem, setProblem] = useState('')
  const busy = step === 'leaving' || step === 'deleting'

  const leave = async () => {
    setStep('leaving')
    try {
      await signOutHere(clerk, home)
    } catch {
      setStep('')
      setProblem('signOutFailed')
    }
  }
  const signOut = async () => {
    setProblem('')
    setStep('leaving')
    if (readOwner()?.pending.length) await saveNow(userId, getToken).catch(() => {})
    if (readOwner()?.pending.length) setStep('unsaved')
    else await leave()
  }
  const remove = async () => {
    setProblem('')
    setStep('deleting')
    try {
      await deleteAccount(clerk, getToken, home)
    } catch {
      setStep('')
      setProblem('deleteFailed')
    }
  }

  return (
    <Section id="account-settings" title={text('settings')}>
      <div className="panel mt-3 divide-y divide-gray-200">
        <Row icon={UserRoundCog} title={text('details')} disabled={busy} onClick={() => clerk.openUserProfile()} />
        <div>
          <Row icon={LogOut} title={text('signOut')} note={text('signOutNote')} disabled={busy} onClick={signOut} />
          {step === 'unsaved' ? <Sure text={text('signOutUnsaved')} yes={text('signOutAnyway')} onYes={leave} onCancel={() => setStep('')} /> : null}
        </div>
        <div>
          <Row icon={Trash2} title={text('delete')} danger disabled={busy} aria-expanded={step === 'delete'} onClick={() => setStep(step === 'delete' ? '' : 'delete')} />
          {step === 'delete' || step === 'deleting' ? (
            <Sure
              text={text('deleteSure')}
              yes={text(step === 'deleting' ? 'deleting' : 'deleteYes')}
              busy={step === 'deleting'}
              onYes={remove}
              onCancel={() => setStep('')}
            />
          ) : null}
        </div>
      </div>
      <div role="alert">{problem ? <p className="mt-3 font-medium text-red-700">{text(problem)}</p> : null}</div>
    </Section>
  )
}

function Email() {
  const { user } = useUser()
  const email = user?.primaryEmailAddress?.emailAddress
  return email ? (
    <p dir="ltr" className="mt-1 truncate text-gray-700 rtl:text-right">
      {email}
    </p>
  ) : null
}

function Account() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const text = useText()
  const { isSignedIn } = useAccount()
  const keptIn = useKeptIn()
  if (!ACCOUNTS_OPEN) return <Navigate to="/start" replace />
  const member = keptIn === 'account'
  return (
    <div className="ph-no-capture">
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={text('title')} intro={keptIn === 'device' ? text('guestIntro') : ''} picture="key">
        {isSignedIn ? <Email /> : null}
        {member ? <SaveState /> : null}
      </PageTitle>
      {keptIn === 'device' ? <Guest /> : null}
      {keptIn === 'paused' ? <Paused /> : null}
      {member || keptIn === 'paused' ? <MyPlans /> : null}
      {isSignedIn ? <Settings /> : null}
      {member ? <WhatWeKeep /> : null}
    </div>
  )
}

export default Account
