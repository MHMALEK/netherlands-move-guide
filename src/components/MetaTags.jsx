import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { PERSIAN_BASE } from '../content/siteLanguage'
import { useLocale } from '../contexts/LocaleContext'

const metaDescriptions = {
  fa: 'راهنمای رایگان مهاجرت به هلند به فارسی: کارها به ترتیب، مهلت‌ها و صفحه‌های رسمی، قبل از سفر و بعد از رسیدن.',
  en: 'Free information for moving to the Netherlands: practical guidance, step-by-step timelines, and local resources—before you arrive and after you move.',
  fr: 'Information gratuite pour s\'installer aux Pays-Bas : conseils pratiques, chronologies et ressources locales—avant l\'arrivée et après le déménagement.',
}

const metaTitles = {
  fa: 'hometo.nl - راهنمای رایگان مهاجرت به هلند',
  en: 'hometo.nl - Welcome to the Netherlands',
  fr: 'hometo.nl - Guide pour vivre aux Pays-Bas',
}

function MetaTags() {
  const { language } = useLocale()
  const { pathname } = useLocation()

  useEffect(() => {
    // Update document title
    document.title = metaTitles[language] || metaTitles.en

    // Update or create meta tags
    const updateMetaTag = (name, content, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name'
      let meta = document.querySelector(`meta[${attribute}="${name}"]`)
      
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, name)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    }

    const description = metaDescriptions[language] || metaDescriptions.en
    const title = metaTitles[language] || metaTitles.en

    // Update primary meta tags
    updateMetaTag('title', title)
    updateMetaTag('description', description)
    
    // Update Open Graph tags
    updateMetaTag('og:title', title, true)
    updateMetaTag('og:description', description, true)
    updateMetaTag('og:site_name', 'hometo.nl', true)
    
    // Update Twitter tags
    updateMetaTag('twitter:title', title, true)
    updateMetaTag('twitter:description', description, true)

    // Search engines find the same page in the other language.
    const english = `${window.location.origin}${pathname}`
    const persian = `${window.location.origin}${PERSIAN_BASE}${pathname}`
    for (const [hreflang, href] of Object.entries({ en: english, fa: persian, 'x-default': english })) {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`)
      if (!link) {
        link = document.createElement('link')
        link.rel = 'alternate'
        link.hreflang = hreflang
        document.head.appendChild(link)
      }
      link.href = href
    }
  }, [language, pathname])

  return null
}

export default MetaTags

