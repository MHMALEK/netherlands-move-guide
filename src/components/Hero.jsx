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
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50/50 to-purple-50 rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100/50 mb-6 sm:mb-12">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative px-4 py-10 sm:px-8 sm:py-16 lg:px-16 lg:py-24">
        <div className={`max-w-4xl mx-auto ${isRTL ? 'text-right' : 'text-left'}`}>
          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent leading-tight">
            {t('heroTitle')}
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 leading-relaxed max-w-3xl">
            {t('heroDescription')}
          </p>

          {/* Features Grid */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-10 ${isRTL ? 'text-right' : 'text-left'}`}>
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-white/60 backdrop-blur-sm rounded-lg sm:rounded-xl border border-white/80 hover:bg-white/80 transition-all duration-200"
              >
                <span className="text-xl sm:text-2xl flex-shrink-0">{feature.icon}</span>
                <p className="text-sm sm:text-base text-gray-700 font-medium">{feature.text}</p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className={`mt-6 sm:mt-10 flex flex-wrap gap-3 sm:gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
            <button
              onClick={() => {
                const element = document.getElementById('immigration-checklist')
                if (element) {
                  const offset = 100
                  const elementPosition = element.getBoundingClientRect().top
                  const offsetPosition = elementPosition + window.pageYOffset - offset
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                }
              }}
              className="w-full sm:w-auto px-6 py-3 sm:py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm sm:text-base font-semibold rounded-xl shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 touch-manipulation"
            >
              {t('heroCTA')}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

