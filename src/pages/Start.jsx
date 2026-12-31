import { useState } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import AskInWords from '../components/AskInWords'
import InstallRow from '../components/InstallRow'
import Options from '../components/Options'
import PageTitle from '../components/PageTitle'
import SearchField from '../components/SearchField'
import SearchResults from '../components/SearchResults'
import ShareInvite from '../components/ShareInvite'
import { HomeStreet } from '../components/Street'
import TopicChips from '../components/TopicChips'
import { readVisit, writeVisit } from '../content/visitMemory'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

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
      <PageTitle title={t('homeTitle')} intro={t('homeIntro')}>
        <div className="mt-5">
          <SearchField
            id="info-search"
            value={query}
            onChange={setQuery}
            label={t('homeSearchLabel')}
            placeholder={t('homeSearchExample')}
          />
          {searching ? null : <TopicChips />}
        </div>
        {searching ? null : <HomeStreet className="-mx-[50vw] -mb-6 mt-3 h-[4.5rem] w-[calc(100%+100vw)] max-w-none sm:h-24" />}
      </PageTitle>
      {searching ? (
        <div className="ph-no-capture">
          <SearchResults query={query.trim()} />
        </div>
      ) : (
        <>
          <Options />
          <AskInWords />
          <ShareInvite />
          <InstallRow />
        </>
      )}
    </>
  )
}

/** Back returns to the results. Opening Home, also from Home itself, starts with every choice again. */
function Start() {
  const { key, pathname } = useLocation()
  const isBack = useNavigationType() === 'POP'
  return <Home key={key} firstQuery={isBack ? readVisit(pathname, 'query', '') : ''} />
}

export default Start
