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
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50/50 to-purple-50 rounded-3xl shadow-xl border border-gray-100/50 mb-12">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative px-8 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
        <div className={`max-w-4xl mx-auto ${isRTL ? 'text-right' : 'text-left'}`}>
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent leading-tight">
            {t('heroTitle')}
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl">
            {t('heroDescription')}
          </p>

          {/* Features Grid */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 ${isRTL ? 'text-right' : 'text-left'}`}>
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-white/80 hover:bg-white/80 transition-all duration-200"
              >
                <span className="text-2xl flex-shrink-0">{feature.icon}</span>
                <p className="text-gray-700 font-medium">{feature.text}</p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className={`mt-10 flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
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
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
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

