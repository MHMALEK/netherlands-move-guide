import { useLocale } from '../contexts/LocaleContext'
import { useChecklistProgress } from '../contexts/ChecklistProgressContext'
import { useTranslations } from '../utils/translations'
import { scrollToSection } from '../utils/scrollToSection'
import { trackEvent } from '../utils/analytics'
import { CalendarDays, Globe, Landmark, Smartphone, iconClass } from './icons'

const SCROLL_OPTS = { offset: 100 }

function Hero() {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const { nextIncompleteStep, totalCount } = useChecklistProgress()

  const goNextStep = () => {
    if (!nextIncompleteStep) return
    trackEvent('next_incomplete_jump', {
      step_id: nextIncompleteStep.id,
      source: 'hero',
    })
    scrollToSection(`step-${nextIncompleteStep.id}`, SCROLL_OPTS)
  }

  return (
    <section
      className="relative mb-12 sm:mb-16 md:mb-20 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background: soft mesh + noise feel without extra assets */}
      <div className="absolute inset-0 -z-10 bg-slate-50" aria-hidden="true">
        <div
          className={`absolute w-[min(42rem,90vw)] h-[min(42rem,90vw)] rounded-full bg-amber-200/35 blur-3xl opacity-90 ${isRTL ? '-left-32 top-0' : '-right-32 top-0'}`}
        />
        <div
          className={`absolute w-[min(36rem,85vw)] h-[min(36rem,85vw)] rounded-full bg-sky-200/30 blur-3xl opacity-80 ${isRTL ? '-right-24 bottom-0' : '-left-24 bottom-0'}`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.9),transparent)]" />
      </div>

      <div className={`max-w-6xl mx-auto relative ${isRTL ? 'text-right' : 'text-left'}`}>
        <div
          className="relative rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white/75 backdrop-blur-md shadow-[0_24px_64px_-16px_rgba(15,23,42,0.14)] overflow-hidden ring-1 ring-white/60"
        >
          <div
            className={`h-1.5 bg-gradient-to-r ${isRTL ? 'from-slate-700 via-amber-500 to-slate-800' : 'from-slate-800 via-amber-500 to-slate-700'}`}
            aria-hidden="true"
          />

          <div className="px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:px-12 lg:py-14">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 shadow-sm">
              <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.25)]" aria-hidden />
              {t('heroBadge')}
            </p>

            <h1
              id="hero-heading"
              className="mt-5 sm:mt-6 text-[1.7rem] leading-[1.15] sm:text-4xl md:text-5xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 max-w-4xl"
            >
              {t('heroTitle')}
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl">
              {t('heroDescription')}
            </p>

            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-xl">
              <div className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-slate-50/90 p-4 shadow-sm">
                <div className="shrink-0 rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-slate-100">
                  <CalendarDays className={iconClass.heroStat} strokeWidth={2} aria-hidden />
                </div>
                <div className="min-w-0">
                  <div className="text-2xl sm:text-[1.65rem] font-bold text-slate-900 tabular-nums leading-none">
                    10+
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                    {t('heroStatTimeline')}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-slate-50/90 p-4 shadow-sm">
                <div className="shrink-0 rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-slate-100">
                  <Smartphone className={iconClass.heroStat} strokeWidth={2} aria-hidden />
                </div>
                <div className="min-w-0">
                  <div className="text-2xl sm:text-[1.65rem] font-bold text-slate-900 tabular-nums leading-none">
                    50+
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                    {t('heroStatApps')}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 ${isRTL ? 'sm:flex-row-reverse' : ''}`}
            >
              <button
                type="button"
                onClick={() => scrollToSection('immigration-timeline', SCROLL_OPTS)}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                <span>{t('heroCTA')}</span>
                <svg
                  className={`size-5 shrink-0 transition-transform group-hover:translate-x-0.5 ${isRTL ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>

              {nextIncompleteStep && totalCount > 0 ? (
                <button
                  type="button"
                  onClick={goNextStep}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-7 py-3.5 text-base font-semibold text-emerald-900 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  <CalendarDays className="size-5 shrink-0 text-emerald-700" strokeWidth={2} aria-hidden />
                  {t('heroNextTask')}
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => scrollToSection('useful-apps', SCROLL_OPTS)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
              >
                <Smartphone className="size-5 shrink-0 text-slate-500" strokeWidth={2} aria-hidden />
                {t('usefulApps')}
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('useful-websites', SCROLL_OPTS)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
              >
                <Globe className="size-5 shrink-0 text-slate-500" strokeWidth={2} aria-hidden />
                {t('usefulWebsitesNavShort')}
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('official-sources', SCROLL_OPTS)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/60 px-7 py-3.5 text-base font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:ring-offset-2"
              >
                <Landmark className="size-5 shrink-0 text-amber-700/80" strokeWidth={2} aria-hidden />
                {t('officialSources')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
