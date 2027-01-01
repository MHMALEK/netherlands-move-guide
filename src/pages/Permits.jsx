import { ArrowLeftRight, ChevronDown } from 'lucide-react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { InsideLink, OutsideLink } from '../components/Entry'
import { GroupHeading, LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import { comparePermitsHead, permitHead } from '../content/pageHead'
import {
  COMPARE_PATH,
  COMPARE_ROWS,
  COMPARED,
  FEES_PAGE,
  findPermit,
  INCOME_PAGE,
  LESS_COMMON,
  OTHER_PERMITS,
  PERMIT_GROUPS,
  PERMIT_ROUTES,
  permitPath,
  PERMITS_CHECKED,
} from '../content/permits'
import { formatDate } from '../content/personalDeadlines'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useVisitState } from '../hooks/useVisitState'
import { useTranslations } from '../utils/translations'

const TEXT = {
  title: { en: 'Visas and residence permits', fa: 'ویزا و اجازهٔ اقامت' },
  intro: {
    en: 'Choose what sounds like you. Each page says what you need, what it costs, how long it takes and what you may do.',
    fa: 'چیزی را انتخاب کنید که به وضعیت شما می‌خورد. هر صفحه می‌گوید چه لازم دارید، چقدر هزینه دارد، چقدر طول می‌کشد و چه کاری مجاز است.',
  },
  compare: { en: 'Highly skilled, Blue Card or ordinary permit?', fa: 'هایلی اسکیلد، بلوکارت یا اقامت معمولی؟' },
  compareText: { en: 'The three work permits next to each other', fa: 'سه اقامت کاری کنار هم' },
  lessCommon: { en: 'Less common and special situations', fa: 'موارد کمتر رایج و وضعیت‌های خاص' },
  routes: { en: 'How long until a Dutch passport?', fa: 'تا پاسپورت هلندی چقدر طول می‌کشد؟' },
  routesNote: {
    en: 'The shortest usual time, if everything goes well. The rules can change while you are on your way.',
    fa: 'کوتاه‌ترین زمان معمول، اگر همه چیز خوب پیش برود. قانون ممکن است در این مدت عوض شود.',
  },
  routesMore: { en: 'The last steps, to tick off', fa: 'قدم‌های آخر، با تیک زدن' },
  routesMoreText: { en: 'Permanent residence and Dutch passport', fa: 'اقامت دائم و پاسپورت هلندی' },
  how: { en: 'How does applying go?', fa: 'درخواست دادن چطور پیش می‌رود؟' },
  howText: { en: 'Entry visa, papers, waiting, your card', fa: 'ویزای ورود، مدارک، انتظار و کارت' },
  ind: { en: 'Applying at IND, step by step', fa: 'درخواست از IND، قدم به قدم' },
  indText: { en: 'Five steps to tick off', fa: 'پنج قدم که تیک می‌زنید' },
  problems: { en: 'Something goes wrong', fa: 'مشکلی پیش آمده' },
  problemsText: {
    en: 'Refused, waiting too long, lost your job, relationship ended',
    fa: 'رد شدن، انتظار طولانی، از دست دادن کار، تمام شدن رابطه',
  },
  good: { en: 'Also good to know', fa: 'این‌ها را هم ببینید' },
  all: { en: 'All visas and permits', fa: 'همهٔ ویزاها و اقامت‌ها' },
  fee: { en: 'Cost', fa: 'هزینه' },
  decision: { en: 'Waiting for an answer', fa: 'انتظار برای جواب' },
  valid: { en: 'Valid for', fa: 'مدت اعتبار' },
  work: { en: 'Work', fa: 'کار' },
  needs: { en: 'What you need', fa: 'چه لازم دارید' },
  steps: { en: 'The order', fa: 'به ترتیب' },
  more: { en: 'And then', fa: 'بیشتر بدانید' },
  official: { en: 'Official pages', fa: 'صفحه‌های رسمی' },
  see: { en: 'On this site', fa: 'در همین سایت' },
  notAdvice: {
    en: 'A short summary, not legal advice. IND decides, and its page has all the conditions and exceptions.',
    fa: 'این خلاصه‌ای کوتاه است، نه مشاورهٔ حقوقی. IND تصمیم می‌گیرد و همهٔ شرط‌ها و استثناها در صفحهٔ آن است.',
  },
  compareTitle: { en: 'Highly skilled migrant, EU Blue Card or ordinary work permit', fa: 'هایلی اسکیلد، بلوکارت یا اقامت کاری معمولی' },
  compareIntro: {
    en: 'All three are for people with a job offer. Usually your employer chooses, but you can ask for the one that suits you.',
    fa: 'هر سه برای کسانی است که پیشنهاد کار دارند. معمولاً کارفرما انتخاب می‌کند، ولی می‌توانید آن را که به نفع شماست بخواهید.',
  },
  choose: { en: 'In short', fa: 'خلاصه' },
  differences: { en: 'The differences', fa: 'فرق‌ها' },
  allThree: { en: 'All three', fa: 'هر سه' },
  workRights: { en: 'Before you sign a work contract', fa: 'قبل از امضای قرارداد کار' },
  feesPage: { en: 'IND: all fees', fa: 'IND: همهٔ هزینه‌ها (به انگلیسی)' },
  incomePage: { en: 'IND: salary and income limits', fa: 'IND: حد حقوق و درآمد (به انگلیسی)' },
}

/** A closed row that opens in place. It stays open when someone comes back, and `#id` in the address opens it too. */
function Row({ id, title, note = '', children }) {
  const { hash } = useLocation()
  const [open, setOpen] = useVisitState(`permits.${id}`, null)
  return (
    <details id={id} open={open ?? hash === `#${id}`} onToggle={(event) => setOpen(event.currentTarget.open)} className="group scroll-mt-20">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug">{title}</span>
          {note ? <span className="mt-0.5 block text-sm text-gray-600">{note}</span> : null}
        </span>
        <ChevronDown className="size-5 shrink-0 text-gray-500 group-open:rotate-180" aria-hidden />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  )
}

function Steps({ steps }) {
  const { language } = useLocale()
  return (
    <ol>
      {steps.map(({ when, text }) => (
        <li key={when.en + text.en} className="relative pb-5 ps-7 last:pb-0 [&:last-child>:first-child]:hidden">
          <span aria-hidden className="absolute bottom-0 start-[0.4375rem] top-3 w-0.5 bg-line" />
          <span aria-hidden className="absolute start-0 top-1 size-4 rounded-full border-[3px] border-sign bg-white" />
          <p className="text-sm font-bold text-sign">{inLanguage(when, language)}</p>
          <p className="mt-0.5 leading-relaxed text-gray-800">{inLanguage(text, language)}</p>
        </li>
      ))}
    </ol>
  )
}

function Checked() {
  const { language } = useLocale()
  const t = useTranslations(language)
  return <p className="mt-8 text-sm leading-relaxed text-gray-600">{t('howChecked').replace('{date}', formatDate(PERMITS_CHECKED, language))}</p>
}

function PermitRow({ id }) {
  const { language } = useLocale()
  const permit = findPermit(id)
  return <LinkRow to={permitPath(id)} title={inLanguage(permit.title, language)} text={inLanguage(permit.fits, language)} />
}

export function PermitsPage() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const say = (key) => inLanguage(TEXT[key], language)
  return (
    <>
      <PageTitle parent={{ to: '/articles#residence', label: t('articles') }} title={say('title')} intro={say('intro')} picture="permit" />
      {PERMIT_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={group.id} className="mt-8 first-of-type:mt-0">
          <GroupHeading id={group.id} picture={group.picture} className="scroll-mt-20">
            {inLanguage(group.title, language)}
          </GroupHeading>
          {group.note ? <p className="mt-1 text-sm leading-relaxed text-gray-700">{inLanguage(group.note, language)}</p> : null}
          <ul className="panel mt-3">
            {group.permits.map((id) => (
              <PermitRow key={id} id={id} />
            ))}
            {group.id === 'job' ? <LinkRow to={COMPARE_PATH} title={say('compare')} text={say('compareText')} /> : null}
          </ul>
        </section>
      ))}
      <div className="panel mt-8">
        <Row id="less-common" title={say('lessCommon')}>
          <ul>
            {LESS_COMMON.map((id) => (
              <PermitRow key={id} id={id} />
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap gap-x-6">
            {OTHER_PERMITS.map(({ href, url, title }) =>
              href ? (
                <InsideLink key={href} to={href}>
                  {inLanguage(title, language)}
                </InsideLink>
              ) : (
                <OutsideLink key={url} href={url}>
                  {inLanguage(title, language)}
                </OutsideLink>
              ),
            )}
          </div>
        </Row>
      </div>
      <section aria-labelledby="routes" className="mt-10">
        <h2 id="routes" className="scroll-mt-20 text-lg font-bold">
          {say('routes')}
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-gray-700">{say('routesNote')}</p>
        <div className="panel mt-3 divide-y divide-gray-200">
          {PERMIT_ROUTES.map((route) => (
            <Row key={route.id} id={`route-${route.id}`} title={inLanguage(route.title, language)} note={inLanguage(route.total, language)}>
              <Steps steps={route.stops} />
            </Row>
          ))}
        </div>
      </section>
      <section aria-labelledby="good" className="mt-10">
        <h2 id="good" className="text-lg font-bold">
          {say('good')}
        </h2>
        <ul className="panel mt-3">
          <LinkRow to="/articles/understanding-dutch-immigration-process" picture="permit" title={say('how')} text={say('howText')} />
          <LinkRow to="/ind" picture="calendar" title={say('ind')} text={say('indText')} />
          <LinkRow to="/articles/problems-with-your-permit" picture="help" title={say('problems')} text={say('problemsText')} />
          <LinkRow to="/stay" picture="passport" title={say('routesMore')} text={say('routesMoreText')} />
        </ul>
      </section>
      <Checked />
    </>
  )
}

function Facts({ facts }) {
  const { language } = useLocale()
  return (
    <dl className="grid grid-cols-2 gap-3">
      {['fee', 'decision', 'valid', 'work'].map((key) => (
        <div key={key} className="rounded-2xl border border-line bg-white p-3 sm:p-4">
          <dt className="text-sm text-gray-700">{inLanguage(TEXT[key], language)}</dt>
          <dd className="mt-0.5 font-semibold leading-snug [overflow-wrap:anywhere]">{inLanguage(facts[key], language)}</dd>
        </div>
      ))}
    </dl>
  )
}

function Links({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="mt-6">
      <h2 id={id} className="text-sm font-bold">
        {title}
      </h2>
      <div className="flex flex-wrap gap-x-6">{children}</div>
    </section>
  )
}

export function PermitPage() {
  const { id } = useParams()
  const { language } = useLocale()
  const permit = findPermit(id)
  if (!permit) return <Navigate to="/permits" replace />
  const say = (key) => inLanguage(TEXT[key], language)
  return (
    <>
      <PageTitle
        parent={{ to: '/permits', label: say('all') }}
        title={inLanguage(permit.title, language)}
        intro={inLanguage(permit.fits, language)}
        head={permitHead(permit, language)}
      />
      <Facts facts={permit.facts} />
      <section aria-labelledby="needs" className="mt-8">
        <h2 id="needs" className="text-lg font-bold">
          {say('needs')}
        </h2>
        <ul className="panel mt-3 list-none space-y-3 py-4">
          {permit.needs.map((need) => (
            <li key={need.en} className="flex gap-3 leading-relaxed text-gray-800">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sign" />
              <span className="min-w-0">{inLanguage(need, language)}</span>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="steps" className="mt-8">
        <h2 id="steps" className="text-lg font-bold">
          {say('steps')}
        </h2>
        <div className="panel mt-3 py-4">
          <Steps steps={permit.steps} />
        </div>
      </section>
      {permit.more.length ? (
        <section aria-labelledby="more" className="mt-8">
          <h2 id="more" className="text-lg font-bold">
            {say('more')}
          </h2>
          <div className="panel mt-3 divide-y divide-gray-200">
            {permit.more.map((item) => (
              <Row key={item.id} id={`${permit.id}-${item.id}`} title={inLanguage(item.title, language)}>
                <p className="leading-relaxed text-gray-800">{inLanguage(item.text, language)}</p>
              </Row>
            ))}
          </div>
        </section>
      ) : null}
      <Links id="official" title={say('official')}>
        {permit.links.map(({ url, title }) => (
          <OutsideLink key={url} href={url}>
            {inLanguage(title, language)}
          </OutsideLink>
        ))}
      </Links>
      <Links id="see" title={say('see')}>
        {permit.see.map(({ href, title }) => (
          <InsideLink key={href} to={href}>
            {inLanguage(title, language)}
          </InsideLink>
        ))}
      </Links>
      <p className="mt-6 text-sm leading-relaxed text-gray-700">{say('notAdvice')}</p>
      <Checked />
    </>
  )
}

/** One block per question: under each other on a phone, side by side where there is room. */
export function ComparePermitsPage() {
  const { language } = useLocale()
  const say = (key) => inLanguage(TEXT[key], language)
  return (
    <>
      <PageTitle
        parent={{ to: '/permits', label: say('all') }}
        title={say('compareTitle')}
        intro={say('compareIntro')}
        head={comparePermitsHead(language)}
      />
      <section aria-labelledby="choose">
        <h2 id="choose" className="text-lg font-bold">
          {say('choose')}
        </h2>
        <ul className="panel mt-3">
          {COMPARED.map(({ id, short, best }) => (
            <LinkRow key={id} to={permitPath(id)} title={inLanguage(short, language)} text={inLanguage(best, language)} />
          ))}
        </ul>
      </section>
      <section aria-labelledby="differences" className="mt-8">
        <h2 id="differences" className="flex items-center gap-2 text-lg font-bold">
          <ArrowLeftRight className="size-5 text-sign" aria-hidden />
          {say('differences')}
        </h2>
        <div className="mt-3 space-y-3">
          {COMPARE_ROWS.map(({ id, title, note, cells, same }) => (
            <section key={id} id={id} className="panel scroll-mt-20 py-4">
              <h3 className="font-bold leading-snug">{inLanguage(title, language)}</h3>
              {note ? <p className="text-sm text-gray-600">{inLanguage(note, language)}</p> : null}
              <dl className={`mt-2 grid gap-x-6 gap-y-3 ${same ? '' : 'sm:grid-cols-3'}`}>
                {(same ? [{ id: 'all', name: TEXT.allThree, text: same }] : COMPARED.map((permit, index) => ({ id: permit.id, name: permit.short, text: cells[index] }))).map(
                  (cell) => (
                    <div key={cell.id} className="min-w-0">
                      <dt className="text-sm font-semibold text-sign">{inLanguage(cell.name, language)}</dt>
                      <dd className="mt-0.5 leading-relaxed text-gray-800">{inLanguage(cell.text, language)}</dd>
                    </div>
                  ),
                )}
              </dl>
            </section>
          ))}
        </div>
      </section>
      <Links id="official" title={say('official')}>
        {COMPARED.map(({ id }) => findPermit(id).links[0]).map(({ url, title }) => (
          <OutsideLink key={url} href={url}>
            {inLanguage(title, language)}
          </OutsideLink>
        ))}
        <OutsideLink href={INCOME_PAGE}>{say('incomePage')}</OutsideLink>
        <OutsideLink href={FEES_PAGE}>{say('feesPage')}</OutsideLink>
      </Links>
      <Links id="see" title={say('see')}>
        <InsideLink to="/articles/work-contracts">{say('workRights')}</InsideLink>
      </Links>
      <p className="mt-6 text-sm leading-relaxed text-gray-700">{say('notAdvice')}</p>
      <Checked />
    </>
  )
}
