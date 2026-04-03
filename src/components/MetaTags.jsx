import { useEffect } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const metaDescriptions = {
  fa: 'پلتفرم رایگان اطلاعات برای نقل‌مکان به هلند: راهنمای عملی، خط زمانی گام‌به‌گام و منابع محلی—قبل از ورود و بعد از اسباب‌کشی.',
  en: 'Free information for moving to the Netherlands: practical guidance, step-by-step timelines, and local resources—before you arrive and after you move.',
  fr: 'Information gratuite pour s\'installer aux Pays-Bas : conseils pratiques, chronologies et ressources locales—avant l\'arrivée et après le déménagement.',
}

const metaTitles = {
  fa: 'hometo.nl - Welcome to the Netherlands',
  en: 'hometo.nl - Welcome to the Netherlands',
  fr: 'hometo.nl - Guide pour vivre aux Pays-Bas',
}

function MetaTags() {
  const { language } = useLocale()
  const t = useTranslations(language)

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

    // Update HTML lang attribute
    const html = document.documentElement
    if (language === 'fa') {
      html.setAttribute('lang', 'fa')
      html.setAttribute('dir', 'rtl')
    } else if (language === 'fr') {
      html.setAttribute('lang', 'fr')
      html.setAttribute('dir', 'ltr')
    } else {
      html.setAttribute('lang', 'en')
      html.setAttribute('dir', 'ltr')
    }
  }, [language])

  return null
}

export default MetaTags

