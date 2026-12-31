import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { headFor, isIndexed, pageAddresses } from '../content/pageHead'
import { showHead } from '../utils/documentHead'

/** The address and language of the page for search engines. PageTitle adds the title. */
function MetaTags() {
  const { language } = useLocale()
  const { pathname } = useLocation()
  const first = useRef(pathname)

  useEffect(() => {
    showHead({ ...headFor({ pathname, language }), ...pageAddresses(pathname, language), language, indexed: isIndexed(pathname) })
    // The build describes the page that was opened first. It says nothing about the next one.
    if (pathname !== first.current) document.getElementById('page-data')?.remove()
  }, [language, pathname])

  return null
}

export default MetaTags
