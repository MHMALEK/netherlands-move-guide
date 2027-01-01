import { FileText, Flag, FolderCheck, Hourglass, House } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ListProgress, SavedNote } from '../components/ListProgress'
import MoreLinks from '../components/MoreLinks'
import PlanTitle from '../components/PlanTitle'
import { InfoRows, StagePlan } from '../components/StagePlan'
import { LISTS } from '../content/lists'
import { STAY_CHECKED, STAY_CHOICES, STAY_PROPOSALS, STAY_SITUATIONS, STAY_STORAGE_KEY, stayStages } from '../content/stay'
import { inLanguage } from '../content/usefulPages'
import { ChecklistProgressProvider } from '../contexts/ChecklistProgressContext'
import { useLocale } from '../contexts/LocaleContext'

const ICONS = { count: <Hourglass />, prepare: <FolderCheck />, permanent: <House />, dutch: <FileText />, after: <Flag /> }

const TITLE = LISTS.find((list) => list.id === 'stay').title
const TEXT = {
  intro: {
    en: 'This plan counts from your years with a valid permit, not from the day you arrived.',
    fa: 'این برنامه از سال‌های اقامت معتبر شما حساب می‌شود، نه از روز رسیدن.',
  },
  choices: { en: 'Two goals', fa: 'دو هدف' },
  choicesNote: {
    en: 'You do not need permanent residence before you ask for Dutch nationality. You can also do only one of the two.',
    fa: 'برای درخواست تابعیت لازم نیست اول اقامت دائم بگیرید. می‌توانید فقط یکی را هم انتخاب کنید.',
  },
  notAdvice: {
    en: 'This is a short summary, not legal advice. IND decides, and its pages have all the conditions.',
    fa: 'این خلاصه‌ای کوتاه است، نه مشاورهٔ حقوقی. IND تصمیم می‌گیرد و همهٔ شرط‌ها در صفحه‌های آن است.',
  },
  situations: { en: 'What is different for you', fa: 'برای شما چه فرقی دارد' },
  proposals: { en: 'Only plans, not law', fa: 'فقط طرح است، نه قانون' },
  proposalsNote: {
    en: 'You may read about these in the news. They did not apply on {date}. IND’s page always shows today’s rules.',
    fa: 'شاید در خبرها دربارهٔ این‌ها بخوانید. در {date} هیچ‌کدام اجرا نمی‌شد. صفحهٔ IND همیشه قانون امروز را نشان می‌دهد.',
  },
  children: { en: 'Is my child Dutch?', fa: 'بچهٔ من هلندی است؟' },
  routes: { en: 'How long it takes from the start', fa: 'از اول چقدر طول می‌کشد' },
  earlier: { en: 'Just moved? See what comes first', fa: 'تازه آمده‌اید؟ ببینید اول چه چیزی مهم است' },
}

const LINK = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4'

function Choices({ language }) {
  return (
    <section aria-labelledby="stay-choices">
      <h2 id="stay-choices" className="text-lg font-bold">
        {inLanguage(TEXT.choices, language)}
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {STAY_CHOICES.map((choice) => (
          <div key={choice.id} className="rounded-2xl bg-head p-4 text-white">
            <h3 className="font-bold">{inLanguage(choice.title, language)}</h3>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm leading-relaxed">
              {choice.points.map((point) => (
                <li key={point.en}>{inLanguage(point, language)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-3 leading-relaxed">{inLanguage(TEXT.choicesNote, language)}</p>
      <p className="mt-2 text-sm leading-relaxed text-gray-700">{inLanguage(TEXT.notAdvice, language)}</p>
    </section>
  )
}

/** No dates: which day counts depends on the permits someone had, and IND decides about that. */
function Stay() {
  const { language } = useLocale()
  const stages = useMemo(() => stayStages(language), [language])
  const steps = useMemo(() => stages.flatMap((stage) => stage.steps), [stages])
  const checked = new Intl.DateTimeFormat(language === 'fa' ? 'fa-u-ca-gregory' : language, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(STAY_CHECKED),
  )

  return (
    <ChecklistProgressProvider steps={steps} storageKey={STAY_STORAGE_KEY}>
      <PlanTitle title={inLanguage(TITLE, language)} intro={inLanguage(TEXT.intro, language)} picture="passport">
        <ListProgress />
      </PlanTitle>
      <Choices language={language} />
      <InfoRows id="stay-situations" title={inLanguage(TEXT.situations, language)} items={STAY_SITUATIONS} />
      <StagePlan stages={stages} icons={ICONS} />
      <SavedNote />
      <InfoRows
        id="stay-proposals"
        title={inLanguage(TEXT.proposals, language)}
        note={inLanguage(TEXT.proposalsNote, language).replace('{date}', checked)}
        items={STAY_PROPOSALS}
      />
      <div className="mt-6">
        <MoreLinks lead>
          <Link to="/articles/dutch-passport-and-nationality" className={LINK}>
            {inLanguage(TEXT.children, language)}
          </Link>
          <Link to="/permits#routes" className={LINK}>
            {inLanguage(TEXT.routes, language)}
          </Link>
          <Link to="/timeline" className={LINK}>
            {inLanguage(TEXT.earlier, language)}
          </Link>
        </MoreLinks>
      </div>
    </ChecklistProgressProvider>
  )
}

export default Stay
