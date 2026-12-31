import { LinkRow } from '../components/InfoSections'
import PageTitle from '../components/PageTitle'
import { LISTS } from '../content/lists'
import { PAGE_PICTURES, PLAN_PICTURES } from '../content/pictograms'
import { inLanguage, USEFUL_PAGES } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const TEXT = {
  title: { en: 'This page does not exist', fa: 'این صفحه وجود ندارد' },
  intro: {
    en: 'The address may be old or have a typo. Search at the top, or choose below.',
    fa: 'شاید آدرس قدیمی است یا اشتباه نوشته شده. از بالای صفحه جستجو کنید یا از پایین انتخاب کنید.',
  },
}
const PAGES = USEFUL_PAGES.filter(({ id }) => ['how', 'letters', 'urgent-help'].includes(id))

function NotFound() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [plan] = LISTS
  return (
    <>
      <PageTitle parent={{ to: '/start', label: t('navHome') }} title={inLanguage(TEXT.title, language)} intro={inLanguage(TEXT.intro, language)} picture="question" />
      <ul className="panel">
        <LinkRow to={plan.href} title={inLanguage(plan.title, language)} picture={PLAN_PICTURES[plan.id]} />
        {PAGES.map((page) => (
          <LinkRow key={page.id} to={page.href} title={inLanguage(page.title, language)} text={inLanguage(page.summary, language)} picture={PAGE_PICTURES[page.id]} />
        ))}
      </ul>
    </>
  )
}

export default NotFound
