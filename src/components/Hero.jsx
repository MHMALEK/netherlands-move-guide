import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import {
  BookOpen,
  CalendarDays,
  Clock,
  ListChecks,
  Newspaper,
  Smartphone,
  iconClass,
} from './icons'

function Hero() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)

  const features = [
    { Icon: ListChecks, text: t('heroFeature1'), color: 'bg-gray-600' },
    { Icon: Smartphone, text: t('heroFeature2'), color: 'bg-gray-600' },
    { Icon: BookOpen, text: t('heroFeature3'), color: 'bg-gray-600' },
    { Icon: Clock, text: t('heroFeature4'), color: 'bg-gray-600' },
  ]

  const scrollToTimeline = () => {
    const element = document.getElementById('immigration-timeline')
    if (element) {
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
    }
  }

  return (
    <section className="mb-12 sm:mb-16 md:mb-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gray-50 -z-10"></div>

      <div className={`max-w-6xl mx-auto relative ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="space-y-6 sm:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
              <span className="w-2 h-2 bg-gray-600 rounded-full"></span>
              <span className="text-sm font-medium text-gray-700">
                Trusted by thousands of expats
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-[1.65rem] leading-snug sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 sm:leading-tight">
              {t('heroTitle')}
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
              {t('heroDescription')}
            </p>

            {/* Key Stats */}
            <div className="flex flex-wrap gap-4 sm:gap-6 pt-2 sm:pt-4">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 bg-gray-100 border border-gray-200 rounded-xl flex items-center justify-center p-1.5 sm:p-2">
                  <CalendarDays className={iconClass.heroStat} strokeWidth={2} aria-hidden />
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl font-bold text-gray-900 tabular-nums">100+</div>
                  <div className="text-[11px] sm:text-xs text-gray-600 leading-tight">Timeline Steps</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 bg-gray-100 border border-gray-200 rounded-xl flex items-center justify-center p-1.5 sm:p-2">
                  <Smartphone className={iconClass.heroStat} strokeWidth={2} aria-hidden />
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl font-bold text-gray-900 tabular-nums">50+</div>
                  <div className="text-[11px] sm:text-xs text-gray-600 leading-tight">Useful Apps</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 bg-gray-100 border border-gray-200 rounded-xl flex items-center justify-center p-1.5 sm:p-2">
                  <Newspaper className={iconClass.heroStat} strokeWidth={2} aria-hidden />
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl font-bold text-gray-900 tabular-nums">100+</div>
                  <div className="text-[11px] sm:text-xs text-gray-600 leading-tight">Articles</div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className={`flex flex-wrap gap-4 pt-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <button
                onClick={scrollToTimeline}
                className="group px-8 py-4 text-base font-semibold text-white bg-gray-900 rounded-xl hover:bg-gray-800 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
              >
                <span>{t('heroCTA')}</span>
                <svg 
                  className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('articles')
                  if (element) {
                    const offset = 100
                    const elementPosition = element.getBoundingClientRect().top
                    const offsetPosition = elementPosition + window.pageYOffset - offset
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                  }
                }}
                className="px-8 py-4 text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:border-gray-400 hover:text-gray-900 shadow-sm hover:shadow-md transition-all duration-200"
              >
                Explore Articles
              </button>
            </div>
          </div>

          {/* Right Column - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
            {features.map((feature, index) => {
              const { Icon } = feature
              return (
              <div
                key={index}
                className={`group relative p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className="relative flex flex-col gap-3">
                  <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className={iconClass.heroFeature} strokeWidth={2} aria-hidden />
                  </div>
                  <p className="text-sm sm:text-base font-medium text-gray-700 leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

