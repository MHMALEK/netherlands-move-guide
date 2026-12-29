import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";
import PostDetail from "./pages/PostDetail";
import Start from "./pages/Start";
import FamilyVisit from "./pages/FamilyVisit";
import BringFamily from "./pages/BringFamily";
import Ind from "./pages/Ind";
import Words from "./pages/Words";
import UrgentHelp from "./pages/UrgentHelp";
import Scams from "./pages/Scams";
import NextSteps from "./components/NextSteps";
import PersonalDates from "./components/PersonalDates";
import UsefulPages from "./components/UsefulPages";
import Timeline from "./components/Timeline";
import Navigation from "./components/Navigation";
import Sidebar, { SidebarProvider } from "./components/Sidebar";
import BackToTop from "./components/BackToTop";
import MetaTags from "./components/MetaTags";
import ErrorBoundary from "./components/ErrorBoundary";
import Blog from "./pages/Blog";
import { AppsPage, GovernmentPage, WebsitesPage } from "./pages/References";
import { fetchArticles, fetchChecklistItems, fetchPhases } from "./services/api";
import { readArrival, writeArrival } from "./content/personalDeadlines";
import { getAvailableLocales, useLocale } from "./contexts/LocaleContext";
import { applySettleInOfficial } from "./content/settleInLinks";
import { scrollToSection } from "./utils/scrollToSection";
import { useTranslations } from "./utils/translations";
import { LocaleProvider } from "./contexts/LocaleContext";
import { ChecklistProgressProvider } from "./contexts/ChecklistProgressContext";
import "./App.css";

function LegacyWizardRedirect() {
  const { locale } = useParams();
  return <Navigate to={`/${locale}`} replace />;
}

/** `/anything-else` used to show the settle-in guide, as if the address were right. */
function LocaleHome() {
  const { locale } = useParams();
  if (!getAvailableLocales().some(({ key }) => key === locale)) return <Navigate to="/start" replace />;
  return (
    <LocaleProvider>
      <HomePage />
    </LocaleProvider>
  );
}

function stepIdFromHash(hash) {
  return hash.startsWith("#step-") ? hash.slice("#step-".length) : "";
}

function HomePage() {
  const { language, country, isRTL } = useLocale();
  const { hash } = useLocation();
  const t = useTranslations(language);
  const [steps, setSteps] = useState([]);
  const [phases, setPhases] = useState({ byId: {}, order: [] });
  const [articlesByPhase, setArticlesByPhase] = useState({});
  const [loading, setLoading] = useState(true);
  const [arrival, setArrival] = useState(readArrival);
  // `/global#step-<id>` opens that step.
  const [linkedStepId] = useState(() => stepIdFromHash(hash));

  const changeArrival = (value) => {
    writeArrival(value);
    setArrival(value);
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const [phasesData, items, articles] = await Promise.all([
          fetchPhases(language, country, null, null),
          fetchChecklistItems(language, country, null, null),
          fetchArticles(language),
        ]);

        setPhases(phasesData);
        const groupedArticles = {};
        articles.forEach((article) => {
          if (!article.phaseId) return;
          if (!groupedArticles[article.phaseId]) groupedArticles[article.phaseId] = [];
          groupedArticles[article.phaseId].push(article);
        });
        setArticlesByPhase(groupedArticles);

        const phaseOrder = phasesData.order || [];
        const transformedSteps = [];

        phaseOrder.forEach((phaseId) => {
          const phaseItems = items[phaseId] || [];
          phaseItems.forEach((item) => {
            transformedSteps.push(applySettleInOfficial({
              language: item.language || "en",
              id: item._id,
              title: item.title,
              mainImage: item.mainImage,
              summary: item.summary,
              phase: item.phase,
              deadline: item.deadline,
              warning: item.warning,
              warningTitle: item.warningTitle,
              tip: item.tip,
              description: item.description || item.content,
              moreInfoLink: item.moreInfoLink,
              whatToBring: item.whatToBring,
              expanded: item._id === linkedStepId,
              order: item.order || 0,
            }));
          });
        });

        transformedSteps.sort((a, b) => {
          const phaseOrderA = phaseOrder.indexOf(a.phase);
          const phaseOrderB = phaseOrder.indexOf(b.phase);
          if (phaseOrderA !== phaseOrderB) return phaseOrderA - phaseOrderB;
          return (a.order || 0) - (b.order || 0);
        });

        setSteps(transformedSteps);
      } catch (error) {
        console.error("Error loading data:", error);
        setSteps([]);
        setPhases({ byId: {}, order: [] });
        setArticlesByPhase({});
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [language, country, linkedStepId]);

  const toggleStepExpanded = (id) => {
    setSteps((current) =>
      current.map((step) =>
        step.id === id ? { ...step, expanded: !step.expanded } : step,
      ),
    );
  };

  const openStep = (id) => {
    setSteps((current) =>
      current.map((step) => (step.id === id ? { ...step, expanded: true } : step)),
    );
    scrollToSection(`step-${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <MetaTags />
      <ChecklistProgressProvider steps={steps}>
        <Navigation />
        <Sidebar steps={steps} phases={phases} />
        <BackToTop />
        <div
          className={`mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 ${isRTL ? "lg:pr-72" : "lg:pl-72"}`}
        >
          <section id="immigration-timeline" className="scroll-mt-20 sm:scroll-mt-24">
            {loading ? (
              <p className="py-16 text-center text-gray-600">{t("loading")}</p>
            ) : steps.length === 0 ? (
              <p className="py-16 text-center text-gray-600">{t("noChecklist")}</p>
            ) : (
              <div className="mx-auto max-w-3xl">
                <h1 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl">
                  {t("timeline")}
                </h1>
                {language !== "en" && steps.every((step) => step.language === "en") ? (
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{t("stepsInEnglish")}</p>
                ) : null}
                <NextSteps steps={steps} arrival={arrival} onOpenStep={openStep} />
                <PersonalDates
                  steps={steps}
                  arrival={arrival}
                  onArrivalChange={changeArrival}
                  onOpenStep={openStep}
                />
                <Timeline
                  steps={steps}
                  phases={phases}
                  onToggle={toggleStepExpanded}
                  articlesByPhase={articlesByPhase}
                  arrival={arrival}
                  linkedStepId={linkedStepId}
                />
                <UsefulPages />
              </div>
            )}
          </section>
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
          <Route path="/" element={<Navigate to="/start" replace />} />
          <Route
            path="/start"
            element={
              <LocaleProvider>
                <Start />
              </LocaleProvider>
            }
          />
          <Route path="/family-visit" element={<FamilyVisit />} />
          <Route path="/bring-family" element={<BringFamily />} />
          <Route path="/ind" element={<Ind />} />
          <Route path="/words" element={<Words />} />
          <Route path="/urgent-help" element={<UrgentHelp />} />
          <Route path="/scams" element={<Scams />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="/websites" element={<WebsitesPage />} />
          <Route path="/government" element={<GovernmentPage />} />
          <Route
            path="/articles/:slug"
            element={
              <LocaleProvider>
                <Blog />
              </LocaleProvider>
            }
          />
          <Route
            path="/articles"
            element={
              <LocaleProvider>
                <Blog />
              </LocaleProvider>
            }
          />
          <Route
            path="/guides"
            element={<Navigate to="/start" replace />}
          />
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
            element={<LocaleHome />}
          />
          <Route
            path="/:locale/blog/:slug"
            element={
              <LocaleProvider>
                <Blog />
              </LocaleProvider>
            }
          />
          <Route
            path="/:locale/blog"
            element={
              <LocaleProvider>
                <Blog />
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
            element={<Navigate to="/start" replace />}
          />
          <Route path="*" element={<Navigate to="/start" replace />} />
        </Routes>
      </SidebarProvider>
    </ErrorBoundary>
  );
}

export default App;
