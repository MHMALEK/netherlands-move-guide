import { Link } from 'react-router-dom'
import { GUIDE_PATH, GUIDE_STEPS, FIRST_AFTER_ARRIVAL, GUIDE_TEXT, guidePath } from '../content/guideSteps'
import { writeStage } from '../content/lists'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useGuide } from '../hooks/useGuide'
import StepHouses from './StepHouses'

const MAIN = 'press inline-flex min-h-[3.25rem] touch-manipulation items-center justify-center rounded-xl bg-due px-6 py-3 text-lg font-bold text-head hover:brightness-105'
const QUIET = 'inline-flex min-h-12 touch-manipulation items-center font-semibold text-sign underline-offset-4 hover:underline'

/** On Home: the next step of the guide with its last day, or for someone new where to begin. */
function HomeGuide() {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  const { steps, current, isNew } = useGuide()
  const step = steps[current]

  return (
    <section aria-labelledby="home-guide" className="page-band page-band-tint py-7">
      {isNew || !step ? (
        <>
          <h2 id="home-guide" className="text-2xl font-bold leading-snug text-head">
            {say(step ? GUIDE_TEXT.homeNew : GUIDE_TEXT.finished)}
          </h2>
          {step ? <p className="mt-1 leading-relaxed text-gray-800">{say(GUIDE_TEXT.homeNewText)}</p> : null}
          <StepHouses steps={steps} current={current} className="my-5 max-w-md" />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {step ? (
              <>
                <Link to={guidePath(GUIDE_STEPS[0].slug)} className={MAIN}>
                  {say(GUIDE_TEXT.start)}
                </Link>
                <Link to={guidePath(GUIDE_STEPS[FIRST_AFTER_ARRIVAL].slug)} onClick={() => writeStage('arrived')} className={QUIET}>
                  {say(GUIDE_TEXT.arrived)}
                </Link>
              </>
            ) : (
              <Link to="/timeline" className={MAIN}>
                {say(GUIDE_TEXT.after)}
              </Link>
            )}
          </div>
        </>
      ) : (
        <>
          <p className="text-gray-700">{say(GUIDE_TEXT.yourNext)}</p>
          <h2 id="home-guide" className="text-2xl font-bold leading-snug text-head">
            {say(step.title)}
          </h2>
          <p className={`ph-no-capture mt-1 font-semibold ${step.late ? 'text-red-700' : 'text-due-dark'}`}>{step.due}</p>
          <StepHouses steps={steps} current={current} className="my-5 max-w-md" />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link to={guidePath(step.slug)} className={MAIN}>
              {say(GUIDE_TEXT.go).replace('{number}', (current + 1).toLocaleString(language))}
            </Link>
            <Link to={GUIDE_PATH} className={QUIET}>
              {say(GUIDE_TEXT.all)}
            </Link>
          </div>
        </>
      )}
    </section>
  )
}

export default HomeGuide
