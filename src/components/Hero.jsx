import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function Hero() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)

  const features = [
    { icon: '📋', text: t('heroFeature1') },
    { icon: '📱', text: t('heroFeature2') },
    { icon: '📚', text: t('heroFeature3') },
    { icon: '⏰', text: t('heroFeature4') },
  ]

  return (
    <section className="mb-12 sm:mb-16">
      <div className={`max-w-4xl mx-auto ${isRTL ? 'text-right' : 'text-left'}`}>
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-gray-900 leading-tight">
          {t('heroTitle')}
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-10 leading-relaxed">
          {t('heroDescription')}
        </p>

        {/* Features Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-8 sm:mb-10 ${isRTL ? 'text-right' : 'text-left'}`}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-2xl flex-shrink-0">{feature.icon}</span>
              <p className="text-sm text-gray-700 leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={`flex flex-wrap gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <button
            onClick={() => {
              const element = document.getElementById('immigration-timeline')
              if (element) {
                const offset = 100
                const elementPosition = element.getBoundingClientRect().top
                const offsetPosition = elementPosition + window.pageYOffset - offset
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
              }
            }}
            className="px-8 py-3 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:shadow-md transition-all touch-manipulation"
          >
            {t('heroCTA')}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero

