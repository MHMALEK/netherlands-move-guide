import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { pathForChoice, readSavedChoice } from "./content/returnVisit";
import Timeline from "./components/Timeline";
import TimelineHorizontal from "./components/TimelineHorizontal";
import UsefulApps from "./components/UsefulApps";
import UsefulWebResources from "./components/UsefulWebResources";
import OfficialSourceLinks from "./components/OfficialSourceLinks";
import PostDetail from "./pages/PostDetail";
import Guides from "./pages/Guides";
import Start from "./pages/Start";
import FamilyVisit from "./pages/FamilyVisit";
import BringFamily from "./pages/BringFamily";
import Ind from "./pages/Ind";
import Words from "./pages/Words";
import UrgentHelp from "./pages/UrgentHelp";
import Scams from "./pages/Scams";
import MetaTags from "./components/MetaTags";
import Navigation from "./components/Navigation";
import Sidebar, { SidebarProvider } from "./components/Sidebar";
import Hero from "./components/Hero";
import ContinueChecklistBar from "./components/ContinueChecklistBar";
import TimelineHeaderNext from "./components/TimelineHeaderNext";
import BackToTop from "./components/BackToTop";
import LoadingSkeleton from "./components/LoadingSkeleton";
import ErrorBoundary from "./components/ErrorBoundary";
import StructuredData from "./components/StructuredData";
import { CalendarDays, Globe, Landmark, Smartphone, iconClass } from "./components/icons";
import { fetchChecklistItems, fetchPhases } from "./services/api";
import { useLocale } from "./contexts/LocaleContext";
import { useTranslations } from "./utils/translations";
import { LocaleProvider } from "./contexts/LocaleContext";
import { ChecklistProgressProvider } from "./contexts/ChecklistProgressContext";
import "./App.css";

const SCROLL_RESTORE_KEY = "hometo.scrollY";

function ReturnHome() {
  const path = pathForChoice(readSavedChoice());
  return <Navigate to={path} replace />;
}

function LegacyWizardRedirect() {
  const { locale } = useParams();
  return <Navigate to={`/${locale}`} replace />;
}

function HomePage() {
  const { language, country, isRTL, locale } = useLocale();
  const t = useTranslations(language);
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [phases, setPhases] = useState({ byId: {}, order: [] });
  /** 'classic' is the default vertical timeline; 'horizontal' is the alternate full-line layout */
  const [timelineView] = useState("classic");

  // Load phases and checklist items (locale only — no wizard filters)
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const [phasesData, items] = await Promise.all([
          fetchPhases(language, country, null, null),
          fetchChecklistItems(language, country, null, null),
        ]);

        setPhases(phasesData);

        // Transform checklist items to steps format using phase order from API
        const phaseOrder = phasesData.order || [];
        const transformedSteps = [];

        phaseOrder.forEach((phaseId) => {
          const phaseItems = items[phaseId] || [];
          phaseItems.forEach((item) => {
            transformedSteps.push({
              id: item._id,
              title: item.title,
              mainImage: item.mainImage,
              color: item.color || "blue",
              summary: item.summary,
              phase: item.phase,
              deadline: item.deadline,
              warning: item.warning,
              tip: item.tip,
              important: item.important === true,
              importanceRank:
                typeof item.importanceRank === "number"
                  ? item.importanceRank
                  : null,
              description: item.description || item.content, // Use description, fallback to content for backward compatibility
              content: item.content,
              moreInfoLink: item.moreInfoLink,
              whatToBring: item.whatToBring,
              links: item.sources || [],
              expanded: false,
              order: item.order || 0,
            });
          });
        });

        // Sort by phase and order
        transformedSteps.sort((a, b) => {
          const phaseOrderA = phaseOrder.indexOf(a.phase);
          const phaseOrderB = phaseOrder.indexOf(b.phase);
          if (phaseOrderA !== phaseOrderB) {
            return phaseOrderA - phaseOrderB;
          }
          return (a.order || 0) - (b.order || 0);
        });

        setSteps(transformedSteps);
      } catch (error) {
        console.error("Error loading data:", error);
        setSteps([]);
        // You could add error state here for better UX
        // setError(t('errorLoadingData'))
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [language, country]);

  useEffect(() => {
    const save = () => {
      if (typeof window === "undefined") return;
      if (document.visibilityState === "hidden") {
        sessionStorage.setItem(SCROLL_RESTORE_KEY, String(window.scrollY));
      }
    };
    const onPageHide = () => {
      if (typeof window !== "undefined") {
        sessionStorage.setItem(SCROLL_RESTORE_KEY, String(window.scrollY));
      }
    };
    document.addEventListener("visibilitychange", save);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", save);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, []);

  useEffect(() => {
    if (loading) return;
    const raw = sessionStorage.getItem(SCROLL_RESTORE_KEY);
    if (raw == null) return;
    const y = parseInt(raw, 10);
    sessionStorage.removeItem(SCROLL_RESTORE_KEY);
    if (Number.isNaN(y)) return;
    const savedTicks = localStorage.getItem(`hometo.checklist.v1.${locale}`);
    if (savedTicks && savedTicks !== "[]") return;
    requestAnimationFrame(() => {
      window.scrollTo(0, y);
    });
  }, [loading, locale]);

  const toggleStepExpanded = (id) => {
    setSteps(
      steps.map((step) =>
        step.id === id ? { ...step, expanded: !step.expanded } : step,
      ),
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MetaTags />
        <ChecklistProgressProvider steps={[]}>
          <Navigation />
          <Sidebar steps={[]} phases={{ order: [], byId: {} }} />
          <div
            className={`mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 lg:py-10 ${isRTL ? "lg:pr-72" : "lg:pl-72"}`}
          >
            <LoadingSkeleton />
          </div>
        </ChecklistProgressProvider>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MetaTags />
      <StructuredData steps={steps} phases={phases} />
      <ChecklistProgressProvider steps={steps}>
        <Navigation />
        <Sidebar steps={steps} phases={phases} />
        <BackToTop />
        <div
          className={`mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 ${isRTL ? "lg:pr-72" : "lg:pl-72"}`}
        >
        <ContinueChecklistBar />
        <Hero />

        {/* Main Content Sections */}
        <div className="space-y-8 sm:space-y-10 pb-12">
          {/* Timeline Section */}
          <section
            id="immigration-timeline"
            className="scroll-mt-20 sm:scroll-mt-24"
          >
            {loading ? (
              <div className="text-center py-16">
                <div className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">{t("loading")}</p>
              </div>
            ) : steps.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600">{t("noChecklist")}</p>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Section Header — same surface as body; hairline divider only */}
                <div className="bg-white px-4 sm:px-6 md:px-8 pt-5 sm:pt-6 pb-4 border-b border-gray-100">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div className="flex items-start sm:items-center gap-3 min-w-0">
                      <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 bg-gray-50 rounded-lg flex items-center justify-center p-1.5 sm:p-2">
                        <CalendarDays
                          className={iconClass.sectionBox}
                          strokeWidth={2}
                          aria-hidden
                        />
                      </div>
                      <div className="min-w-0 pt-0.5 sm:pt-0">
                        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                          {t("timeline")}
                        </h2>
                        <p className="text-xs text-gray-500 mt-1 hidden sm:block leading-relaxed">
                          {t("timelineDescription")}
                        </p>
                      </div>
                    </div>
                    <TimelineHeaderNext />
                  </div>
                </div>

                <div className="px-3 sm:px-6 md:px-8 pt-4 pb-5 sm:pt-6 sm:pb-8">
                  {timelineView === "horizontal" ? (
                    <TimelineHorizontal
                      steps={steps}
                      phases={phases}
                      onToggle={toggleStepExpanded}
                    />
                  ) : (
                    <Timeline
                      steps={steps}
                      phases={phases}
                      onToggle={toggleStepExpanded}
                    />
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Official sources — trust labels + government links */}
          <section
            id="official-sources"
            className="scroll-mt-20 sm:scroll-mt-24"
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-white px-4 sm:px-6 md:px-8 pt-5 sm:pt-6 pb-4 border-b border-gray-100">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 bg-gray-50 rounded-lg flex items-center justify-center p-1.5 sm:p-2">
                    <Landmark
                      className={iconClass.sectionBox}
                      strokeWidth={2}
                      aria-hidden
                    />
                  </div>
                  <div className="min-w-0 pt-0.5 sm:pt-0">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                      {t("officialSources")}
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">
                      {t("officialSourcesSubtitle")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6 md:p-8 bg-gradient-to-b from-slate-50/90 via-white to-white">
                <OfficialSourceLinks />
              </div>
            </div>
          </section>

          {/* Useful websites — expat guides, communities, news (not official) */}
          <section
            id="useful-websites"
            className="scroll-mt-20 sm:scroll-mt-24"
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-white px-4 sm:px-6 md:px-8 pt-5 sm:pt-6 pb-4 border-b border-gray-100">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 bg-gray-50 rounded-lg flex items-center justify-center p-1.5 sm:p-2">
                    <Globe
                      className={iconClass.sectionBox}
                      strokeWidth={2}
                      aria-hidden
                    />
                  </div>
                  <div className="min-w-0 pt-0.5 sm:pt-0">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                      {t("usefulWebsites")}
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">
                      {t("usefulWebsitesSubtitle")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6 md:p-8 bg-gradient-to-b from-slate-50/90 via-white to-white">
                <UsefulWebResources />
              </div>
            </div>
          </section>

          {/* Useful Apps Section */}
          <section id="useful-apps" className="scroll-mt-20 sm:scroll-mt-24">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-white px-4 sm:px-6 md:px-8 pt-5 sm:pt-6 pb-4 border-b border-gray-100">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 bg-gray-50 rounded-lg flex items-center justify-center p-1.5 sm:p-2">
                    <Smartphone
                      className={iconClass.sectionBox}
                      strokeWidth={2}
                      aria-hidden
                    />
                  </div>
                  <div className="min-w-0 pt-0.5 sm:pt-0">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                      {t("usefulApps")}
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">
                      {t("usefulAppsSubtitle")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6 md:p-8">
                <UsefulApps />
              </div>
            </div>
          </section>
        </div>
      </div>
      </ChecklistProgressProvider>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <SidebarProvider>
        <Routes>
          <Route path="/" element={<ReturnHome />} />
          <Route path="/start" element={<Start />} />
          <Route path="/family-visit" element={<FamilyVisit />} />
          <Route path="/bring-family" element={<BringFamily />} />
          <Route path="/ind" element={<Ind />} />
          <Route path="/words" element={<Words />} />
          <Route path="/urgent-help" element={<UrgentHelp />} />
          <Route path="/scams" element={<Scams />} />
          <Route
            path="/:locale/wizard"
            element={
              <LocaleProvider>
                <LegacyWizardRedirect />
              </LocaleProvider>
            }
          />
          <Route
            path="/:locale"
            element={
              <LocaleProvider>
                <HomePage />
              </LocaleProvider>
            }
          />
          <Route
            path="/:locale/post/:slug"
            element={
              <LocaleProvider>
                <PostDetail />
              </LocaleProvider>
            }
          />
          <Route
            path="/:locale/guides"
            element={
              <LocaleProvider>
                <Guides />
              </LocaleProvider>
            }
          />
        </Routes>
      </SidebarProvider>
    </ErrorBoundary>
  );
}

export default App;
