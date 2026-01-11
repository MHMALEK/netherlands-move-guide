import { useEffect } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

const metaDescriptions = {
  fa: 'راهنمای جامع و گام‌به‌گام برای نقل‌مکان و شروع زندگی جدید در هلند. شامل چک‌لیست کامل، مراحل مهم، و منابع مفید برای مهاجران.',
  en: 'Comprehensive step-by-step guide for moving and starting a new life in the Netherlands. Includes complete checklist, important phases, and useful resources for expats.',
  fr: 'Guide complet étape par étape pour déménager et commencer une nouvelle vie aux Pays-Bas. Comprend une liste de contrôle complète, des phases importantes et des ressources utiles pour les expatriés.',
}

const metaTitles = {
  fa: 'ExpatFriends - Living in the Netherlands Guide',
  en: 'ExpatFriends - Living in the Netherlands Guide',
  fr: 'ExpatFriends - Guide pour vivre aux Pays-Bas',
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
    updateMetaTag('og:site_name', 'ExpatFriends', true)
    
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

