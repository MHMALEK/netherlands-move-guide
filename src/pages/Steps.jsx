import { Check, ExternalLink } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ArrivalLine from '../components/ArrivalLine'
import DeadlineInfo, { CalendarButton } from '../components/DeadlineInfo'
import Fold from '../components/Fold'
import { LinkRow } from '../components/InfoSections'
import { SavedNote } from '../components/ListProgress'
import PageTitle from '../components/PageTitle'
import SheetLink from '../components/SheetLink'
import StepHouses from '../components/StepHouses'
import { FULL_PLANS, findGuideStep, GUIDE_PATH, GUIDE_STAGES, GUIDE_TEXT, guidePath, ONLY_FOR_SOME, stepAfter } from '../content/guideSteps'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useGuide } from '../hooks/useGuide'
import NotFound from './NotFound'

const MAIN = 'press flex min-h-14 w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-due px-5 py-3 text-center text-lg font-bold text-head hover:brightness-105'
const SECOND = 'press flex min-h-14 w-full touch-manipulation items-center justify-center rounded-xl border-2 border-head bg-white px-5 py-3 text-center text-lg font-bold text-head hover:bg-sign-tint'
const QUIET = 'inline-flex min-h-12 touch-manipulation items-center font-semibold text-sign underline-offset-4 hover:underline'
const dueColour = ({ late }) => (late ? 'text-red-700' : 'text-due-dark')

function StageSteps({ stage, steps, current }) {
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
              <li key={step.slug}>
                <Link to={guidePath(step.slug)} aria-current={isCurrent ? 'step' : undefined} className="group flex min-h-12 touch-manipulation items-center gap-3.5 py-2">
                  <span
                    aria-hidden
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full ${step.done ? 'bg-done text-white' : isCurrent ? 'bg-due' : 'border-2 border-gray-400'}`}
                  >
                    {step.done ? <Check className="size-4" strokeWidth={3} /> : null}
                  </span>
                  <span className="min-w-0">
                    <span className={`block leading-snug group-hover:text-sign ${step.done ? 'text-gray-600' : isCurrent ? 'text-lg font-bold text-head' : 'text-[1.0625rem]'}`}>
                      {inLanguage(step.short, language)}
                      {step.done ? <span className="sr-only">. {inLanguage(GUIDE_TEXT.isDone, language)}</span> : null}
                    </span>
                    {step.deadline && !step.done ? <span className={`ph-no-capture block text-sm font-medium ${dueColour(step)}`}>{step.due}</span> : null}
                  </span>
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

/** All nine steps on one screen, and what is only for some people under them. */
export function StepsPage() {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  const { steps, current, arrival } = useGuide()
  return (
    <>
      <PageTitle title={say(GUIDE_TEXT.title)}>
        <div className="mt-2">
          <ArrivalLine arrival={arrival} />
        </div>
      </PageTitle>
      {current < 0 ? (
        <ul className="panel mb-6">
          <LinkRow to="/timeline" title={say(GUIDE_TEXT.after)} text={say(GUIDE_TEXT.finished)} />
        </ul>
      ) : null}
      {GUIDE_STAGES.map((stage) => (
        <StageSteps key={stage.id} stage={stage} steps={steps} current={current} />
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

/** One step, one screen: until when, why, what to bring, and the one thing to do. */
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
  const { title, why, label, items, action, also, stuck, deadline, done, late, due } = step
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
        parent={{ to: GUIDE_PATH, label: say(GUIDE_TEXT.all) }}
        title={say(title)}
        head={{ title: say(title), description: `${say(why)} ${say(label)}: ${say(items).join(language === 'fa' ? '، ' : ', ')}.` }}
        lead={
          <>
            <p className="absolute end-0 top-3 flex min-h-11 items-center text-[0.9375rem] text-gray-600">{say(GUIDE_TEXT.count).replace('{number}', number(index + 1))}</p>
            <StepHouses steps={steps} current={index} className="mb-6 mt-2 max-w-md" />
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
          <SheetLink to={stuck} className={QUIET}>
            {say(GUIDE_TEXT.stuck)}
          </SheetLink>
          {after ? (
            <Link to={guidePath(after.slug)} className={QUIET}>
              {say(GUIDE_TEXT.next)}
            </Link>
          ) : null}
        </div>
      </div>
    </>
  )
}
