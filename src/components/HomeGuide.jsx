import { Link, useNavigate } from 'react-router-dom'
import { GUIDE_PATH, GUIDE_TEXT, guidePath } from '../content/guideSteps'
import { writeArrival } from '../content/personalDeadlines'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useGuide } from '../hooks/useGuide'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'
import ArrivalForm from './ArrivalForm'
import StepHouses from './StepHouses'

const MAIN = 'press inline-flex min-h-[3.25rem] touch-manipulation items-center justify-center rounded-xl bg-due px-6 py-3 text-lg font-bold text-head hover:brightness-105'
const QUIET = 'inline-flex min-h-12 touch-manipulation items-center font-semibold text-sign underline-offset-4 hover:underline'

/** Someone new first says when they come. Then the list opens, with a date at each step. */
function AskArrival() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const navigate = useNavigate()
  const say = (text) => inLanguage(text, language)
  return (
    <>
      <h2 id="home-guide" className="text-2xl font-bold leading-snug text-head">
        {say(GUIDE_TEXT.homeNew)}
      </h2>
      <p className="mb-3 mt-1 leading-relaxed text-gray-800">{say(GUIDE_TEXT.homeNewText)}</p>
      <div className="ph-no-capture">
        <ArrivalForm
          arrival=""
          button={say(GUIDE_TEXT.makePlan)}
          onSave={(date) => {
            trackEvent('arrival_date_set')
            writeArrival(date)
            navigate(GUIDE_PATH)
          }}
        >
          <Link to={GUIDE_PATH} className={QUIET}>
            {say(GUIDE_TEXT.noDate)}
          </Link>
        </ArrivalForm>
      </div>
      <p className="mt-2 text-sm text-gray-600">{t('datesPrivacy')}</p>
    </>
  )
}

/** On Home: the next step of the guide with its last day, or for someone new the day of arrival. */
function HomeGuide() {
  const { language } = useLocale()
  const say = (text) => inLanguage(text, language)
  const { steps, current, isNew } = useGuide()
  const step = steps[current]

  return (
    <section aria-labelledby="home-guide" className="page-band page-band-tint py-7">
      {isNew ? (
        <AskArrival />
      ) : (
        <>
          {step ? <p className="text-gray-700">{say(GUIDE_TEXT.yourNext)}</p> : null}
          <h2 id="home-guide" className="text-2xl font-bold leading-snug text-head">
            {say(step ? step.title : GUIDE_TEXT.finished)}
          </h2>
          {step ? <p className={`ph-no-capture mt-1 font-semibold ${step.late ? 'text-red-700' : step.deadline ? 'text-due-dark' : 'text-gray-700'}`}>{step.due}</p> : null}
          <StepHouses steps={steps} current={current} className="my-5 max-w-md" />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link to={step ? guidePath(step.slug) : '/timeline'} className={MAIN}>
              {step ? say(GUIDE_TEXT.go).replace('{number}', (current + 1).toLocaleString(language)) : say(GUIDE_TEXT.after)}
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
