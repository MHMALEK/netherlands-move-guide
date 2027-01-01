import { useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import HomeGuide from '../components/HomeGuide'
import PageTitle from '../components/PageTitle'
import QuestionRow from '../components/QuestionRow'
import SearchField from '../components/SearchField'
import SearchResults from '../components/SearchResults'
import { HOME_QUESTIONS } from '../content/homeQuestions'
import { GUIDES_PATH } from '../content/subjects'
import { inLanguage } from '../content/usefulPages'
import { readVisit, writeVisit } from '../content/visitMemory'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

/** Search, the next step and four questions, and nothing else. If something must be added, something leaves. */
function Home({ firstQuery }) {
  const { pathname } = useLocation()
  const { language } = useLocale()
  const t = useTranslations(language)
  const [query, setText] = useState(firstQuery)
  const setQuery = (text) => {
    setText(text)
    writeVisit(pathname, 'query', text)
  }
  const searching = query.trim().length >= 2

  return (
    <>
      <PageTitle title={t('homeTitle')} intro={t('homeIntro')} dark>
        <div className="mt-5">
          <SearchField
            id="info-search"
            value={query}
            onChange={setQuery}
            label={t('homeSearchLabel')}
            placeholder={t('homeSearchExample')}
          />
        </div>
      </PageTitle>
      {searching ? (
        <div className="ph-no-capture">
          <SearchResults query={query.trim()} />
        </div>
      ) : (
        <>
          <div className="-mt-6">
            <HomeGuide />
          </div>
          <section aria-labelledby="home-questions" className="mt-7">
            <h2 id="home-questions" className="font-semibold text-gray-600">
              {t('homeSubjects')}
            </h2>
            <ul>
              {HOME_QUESTIONS.map(({ to, title, text }) => (
                <QuestionRow key={to} to={to} title={inLanguage(title, language)} text={inLanguage(text, language)} />
              ))}
            </ul>
            <Link to={GUIDES_PATH} className="inline-flex min-h-12 items-center font-bold text-sign underline-offset-4 hover:underline">
              {t('allHow')}
            </Link>
          </section>
        </>
      )}
    </>
  )
}

/** Back returns to the results. A refresh does not: `startVisit` forgets the search before this. Opening Home, also from Home itself, starts with every choice again. */
function Start() {
  const { key, pathname } = useLocation()
  const isBack = useNavigationType() === 'POP'
  return <Home key={key} firstQuery={isBack ? readVisit(pathname, 'query', '') : ''} />
}

export default Start
