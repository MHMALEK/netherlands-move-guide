import { Check, ExternalLink } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ArrivalLine from '../components/ArrivalLine'
import DeadlineInfo, { CalendarButton } from '../components/DeadlineInfo'
import Fold from '../components/Fold'
import HelpRows from '../components/HelpRows'
import { LinkRow } from '../components/InfoSections'
import { SavedNote } from '../components/ListProgress'
import PageTitle from '../components/PageTitle'
import SheetLink from '../components/SheetLink'
import StepHouses from '../components/StepHouses'
import TaskCheckbox from '../components/TaskCheckbox'
import { FULL_PLANS, findGuideStep, GUIDE_PATH, GUIDE_STAGES, GUIDE_TEXT, guidePath, ONLY_FOR_SOME, stepAfter } from '../content/guideSteps'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useGuide } from '../hooks/useGuide'
import NotFound from './NotFound'

const MAIN = 'press flex min-h-14 w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-due px-5 py-3 text-center text-lg font-bold text-head hover:brightness-105'
const SECOND = 'press flex min-h-14 w-full touch-manipulation items-center justify-center rounded-xl border-2 border-head bg-white px-5 py-3 text-center text-lg font-bold text-head hover:bg-sign-tint'
const QUIET = 'inline-flex min-h-12 touch-manipulation items-center font-semibold text-sign underline-offset-4 hover:underline'
const dueColour = ({ late, deadline }) => (late ? 'text-red-700' : deadline ? 'text-due-dark' : 'text-gray-600')

/** The same nine steps as a list to tick, or one on a screen. */
function ViewSwitch({ steps, current, list = false }) {
  const { language } = useLocale()
  const views = [
    { to: GUIDE_PATH, title: GUIDE_TEXT.asList, here: list },
    { to: guidePath(steps[Math.max(current, 0)].slug), title: GUIDE_TEXT.asSteps, here: !list },
  ]
  return (
    <nav aria-label={inLanguage(GUIDE_TEXT.viewAs, language)} className="no-print inline-flex rounded-xl bg-sign-tint p-1">
      {views.map(({ to, title, here }) => (
        <Link
          key={to}
          to={to}
          aria-current={here ? 'page' : undefined}
          className={`inline-flex min-h-11 touch-manipulation items-center whitespace-nowrap rounded-lg px-4 font-semibold ${here ? 'bg-head text-white' : 'text-sign hover:underline'}`}
        >
          {inLanguage(title, language)}
        </Link>
      ))}
    </nav>
  )
}

function StageSteps({ stage, steps, current, setDone }) {
  const { language } = useLocale()
  return (
    <section aria-labelledby={`stage-${stage.id}`} className="border-t border-gray-300 py-4 first:border-t-0 first:pt-0 sm:flex sm:gap-6">
      <h2 id={`stage-${stage.id}`} className="font-semibold text-gray-600 sm:w-32 sm:shrink-0 sm:pt-3">
        {inLanguage(stage.title, language)}
      </h2>
      <ul className="min-w-0 flex-1">
        {steps
          .filter((step) => step.stage === stage.id)
          .map((step) => {
            const isCurrent = step === steps[current]
            return (
              <li key={step.slug} className={`-mx-2 flex items-center gap-1 rounded-xl px-2 ${isCurrent ? 'bg-sign-tint' : ''}`}>
                <span className="-ms-3">
                  <TaskCheckbox checked={step.done} onChange={(event) => setDone(step, event.target.checked)} label={inLanguage(step.title, language)} />
                </span>
                <Link to={guidePath(step.slug)} aria-current={isCurrent ? 'step' : undefined} className="group flex min-h-14 min-w-0 flex-1 touch-manipulation flex-col justify-center py-2">
                  <span className={`block leading-snug group-hover:text-sign ${step.done ? 'text-gray-600' : isCurrent ? 'text-lg font-bold text-head' : 'text-[1.0625rem]'}`}>{inLanguage(step.short, language)}</span>
                  {step.done || step.due === inLanguage(stage.title, language) ? null : <span className={`ph-no-capture block text-sm font-medium ${dueColour(step)}`}>{step.due}</span>}
                </Link>
              </li>
            )
          })}
      </ul>
    </section>
  )
}

const Links = ({ items }) => {
  const { language } = useLocale()
  return (
    <ul>
      {items.map(({ to, title }) => (
        <li key={to}>
          <SheetLink to={to} className={`${QUIET} !font-medium`}>
            {inLanguage(title, language)}
          </SheetLink>
        </li>
      ))}
    </ul>
  )
}

/** All nine steps as a list with their dates, and what is only for some people under them. */
export function StepsPage() {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  const { steps, current, arrival, setDone } = useGuide()
  return (
    <>
      <PageTitle title={say(GUIDE_TEXT.title)}>
        <div className="mb-3 mt-2">
          <ArrivalLine arrival={arrival} />
        </div>
        <ViewSwitch list steps={steps} current={current} />
      </PageTitle>
      {current < 0 ? (
        <ul className="panel mb-6">
          <LinkRow to="/timeline" title={say(GUIDE_TEXT.after)} text={say(GUIDE_TEXT.finished)} />
        </ul>
      ) : null}
      {GUIDE_STAGES.map((stage) => (
        <StageSteps key={stage.id} stage={stage} steps={steps} current={current} setDone={setDone} />
      ))}
      <div className="mt-4 border-t border-gray-300">
        <Fold summary={say(GUIDE_TEXT.some)}>
          <Links items={ONLY_FOR_SOME} />
        </Fold>
        <div className="border-y border-gray-300">
          <Fold summary={say(GUIDE_TEXT.full)}>
            <Links items={FULL_PLANS} />
          </Fold>
        </div>
      </div>
      <SavedNote />
    </>
  )
}

/** One step, one screen: until when, why, what to bring, the one thing to do, and under it what may help. */
export function StepPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  const number = (value) => value.toLocaleString(language)
  const { steps, arrival, setDone } = useGuide()
  if (!findGuideStep(slug)) return <NotFound />

  const index = steps.findIndex((item) => item.slug === slug)
  const step = steps[index]
  const { title, why, label, items, action, also, help, deadline, done, late, due } = step
  const before = steps[index - 1]
  const after = steps[index + 1]
  const next = stepAfter(index, steps.map((item) => item.done))
  const finish = () => {
    setDone(step, true)
    navigate(next < 0 ? GUIDE_PATH : guidePath(steps[next].slug))
  }

  return (
    <>
      <PageTitle
        title={say(title)}
        head={{ title: say(title), description: `${say(why)} ${say(label)}: ${say(items).join(language === 'fa' ? '، ' : ', ')}.` }}
        lead={
          <>
            <div className="-mt-3 flex items-center justify-between gap-3">
              <ViewSwitch steps={steps} current={index} />
              <p className="whitespace-nowrap text-[0.9375rem] text-gray-600">{say(GUIDE_TEXT.count).replace('{number}', number(index + 1))}</p>
            </div>
            <StepHouses steps={steps} current={index} className="my-5 max-w-md" />
            <div className="flex flex-wrap items-center gap-x-4">
              <p className={`ph-no-capture font-bold ${dueColour(step)}`}>{due}</p>
              {deadline?.dueDate && !done && !late ? <CalendarButton deadline={deadline} /> : null}
            </div>
          </>
        }
      >
        <p className="mt-2 max-w-prose text-lg leading-relaxed text-gray-800">{say(why)}</p>
        {deadline && !arrival && !done ? <ArrivalLine arrival={arrival} /> : null}
      </PageTitle>

      <section aria-labelledby="needed">
        <h2 id="needed" className="font-semibold text-gray-600">
          {say(label)}
        </h2>
        <ul className="mt-1">
          {say(items).map((item) => (
            <li key={item} className="flex gap-3 py-1.5 text-lg leading-relaxed">
              <span aria-hidden className="mt-3 size-2 shrink-0 bg-due" />
              {item}
            </li>
          ))}
        </ul>
        {also ? (
          <SheetLink to={also.to} className={`${QUIET} mt-1`}>
            {say(also.title)}
          </SheetLink>
        ) : null}
      </section>

      {deadline ? (
        <Fold quiet summary={say(GUIDE_TEXT.rule)} open={late || undefined} className="mt-3">
          <DeadlineInfo deadline={deadline} done={done} calendar={false} />
        </Fold>
      ) : null}

      <div className="no-print mt-6 max-w-md space-y-3">
        {action.href ? (
          <a href={action.href} target="_blank" rel="noopener noreferrer" className={MAIN}>
            {say(action.title)}
            <ExternalLink className="size-5 shrink-0" aria-hidden />
          </a>
        ) : (
          <SheetLink to={action.to} className={MAIN}>
            {say(action.title)}
          </SheetLink>
        )}
        {done ? (
          <div className="flex flex-wrap items-center gap-x-4">
            <p className="flex min-h-12 items-center gap-2 font-semibold text-done">
              <Check className="size-5" strokeWidth={3} aria-hidden />
              {say(GUIDE_TEXT.isDone)}
            </p>
            <button type="button" onClick={() => setDone(step, false)} className={QUIET}>
              {say(GUIDE_TEXT.undo)}
            </button>
          </div>
        ) : (
          <button type="button" onClick={finish} className={SECOND}>
            {say(next < 0 ? GUIDE_TEXT.doneLast : GUIDE_TEXT.done)}
          </button>
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          {before ? (
            <Link to={guidePath(before.slug)} className={QUIET}>
              {say(GUIDE_TEXT.previous)}
            </Link>
          ) : null}
          {after ? (
            <Link to={guidePath(after.slug)} className={QUIET}>
              {say(GUIDE_TEXT.next)}
            </Link>
          ) : null}
        </div>
      </div>

      <section aria-labelledby="step-help" className="no-print mt-6 max-w-md border-t border-gray-300 pt-5">
        <h2 id="step-help" className="font-semibold text-gray-600">
          {say(GUIDE_TEXT.help)}
        </h2>
        <HelpRows hrefs={help} kinds />
      </section>
    </>
  )
}
