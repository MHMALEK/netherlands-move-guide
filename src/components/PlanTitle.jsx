import { ArrowLeftRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import PageTitle from './PageTitle'
import Pictogram from './Pictogram'

/** Says that this is your plan, which one it is, and how to open another. */
function PlanTitle({ title, intro, picture = 'route', children }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <PageTitle
      title={title}
      intro={intro}
      top={
        <div className="mb-2 flex min-h-11 items-center justify-between gap-3">
          <p className="flex items-center gap-2.5 font-semibold text-gray-600">
            <Pictogram name={picture} className="page-picture size-9" />
            {t('navPlan')}
          </p>
          <Link
            to="/start#plans"
            className="no-print inline-flex min-h-10 items-center gap-1.5 rounded-full border border-gray-300 px-3.5 text-sm font-semibold text-sign hover:border-sign"
          >
            <ArrowLeftRight className="size-4" aria-hidden />
            {t('planChange')}
          </Link>
        </div>
      }
    >
      {children}
    </PageTitle>
  )
}

export default PlanTitle
