import { useEffect } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function StructuredData({ steps, phases }) {
  const { language } = useLocale()
  const t = useTranslations(language)

  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "ExpatFriends",
      "description": t('heroDescription'),
      "url": window.location.origin,
      "applicationCategory": "ReferenceApplication",
      "operatingSystem": "Web",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "ratingCount": "1"
      }
    }

    // Add HowTo schema for checklist
    if (steps && steps.length > 0) {
      const howToSteps = steps.map((step, index) => ({
        "@type": "HowToStep",
        "position": index + 1,
        "name": step.title,
        "text": step.summary || step.description || step.title
      }))

      const howToData = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": t('immigrationChecklist'),
        "description": t('timelineDescription'),
        "step": howToSteps
      }

      // Add structured data to page
      const script1 = document.createElement('script')
      script1.type = 'application/ld+json'
      script1.text = JSON.stringify(structuredData)
      script1.id = 'structured-data-app'
      
      const script2 = document.createElement('script')
      script2.type = 'application/ld+json'
      script2.text = JSON.stringify(howToData)
      script2.id = 'structured-data-howto'

      // Remove existing scripts if they exist
      const existing1 = document.getElementById('structured-data-app')
      const existing2 = document.getElementById('structured-data-howto')
      if (existing1) existing1.remove()
      if (existing2) existing2.remove()

      document.head.appendChild(script1)
      document.head.appendChild(script2)
    }

    return () => {
      const script1 = document.getElementById('structured-data-app')
      const script2 = document.getElementById('structured-data-howto')
      if (script1) script1.remove()
      if (script2) script2.remove()
    }
  }, [steps, phases, language, t])

  return null
}

export default StructuredData

