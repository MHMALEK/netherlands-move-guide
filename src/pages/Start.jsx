import { useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import HelpRows from '../components/HelpRows'
import HomeGuide from '../components/HomeGuide'
import PageTitle from '../components/PageTitle'
import Pictogram, { LetterTile } from '../components/Pictogram'
import QuestionRow from '../components/QuestionRow'
import SearchField from '../components/SearchField'
import SearchResults from '../components/SearchResults'
import { helpLink } from '../content/helpLinks'
import { HOME_APPS, HOME_ARTICLES, HOME_HELP_TEXT } from '../content/homeHelp'
import { HOME_QUESTIONS } from '../content/homeQuestions'
import { GUIDES_PATH } from '../content/subjects'
import { inLanguage } from '../content/usefulPages'
import { readVisit, writeVisit } from '../content/visitMemory'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const ALL = 'inline-flex min-h-12 items-center font-bold text-sign underline-offset-4 hover:underline'

/** Six apps as on a phone. Each opens on its own line of the apps page. */
function HomeApps() {
  const { language } = useLocale()
  return (
    <ul className="mt-3 grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-6">
      {HOME_APPS.map((href) => {
        const { to, title, picture, letter } = helpLink(href, language)
        return (
          <li key={to}>
            <Link to={to} className="group flex touch-manipulation flex-col items-center gap-1.5 text-center">
              {picture ? <Pictogram name={picture} className="size-12" /> : <LetterTile letter={letter} className="size-12" />}
              <span className="text-sm font-medium leading-snug group-hover:text-sign">{title}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** Search, the next step, four questions, six apps and four articles, in that order of importance. If something must be added, something leaves. */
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
            <Link to={GUIDES_PATH} className={ALL}>
              {t('allHow')}
            </Link>
          </section>
          <section aria-labelledby="home-apps" className="mt-8">
            <h2 id="home-apps" className="font-semibold text-gray-600">
              {inLanguage(HOME_HELP_TEXT.apps, language)}
            </h2>
            <HomeApps />
            <Link to="/apps" className={`${ALL} mt-2`}>
              {inLanguage(HOME_HELP_TEXT.allApps, language)}
            </Link>
          </section>
          <section aria-labelledby="home-articles" className="mt-8">
            <h2 id="home-articles" className="font-semibold text-gray-600">
              {inLanguage(HOME_HELP_TEXT.articles, language)}
            </h2>
            <HelpRows hrefs={HOME_ARTICLES} />
            <Link to="/articles" className={ALL}>
              {inLanguage(HOME_HELP_TEXT.allArticles, language)}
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
