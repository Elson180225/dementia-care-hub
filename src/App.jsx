import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import CinematicStage from "./components/CinematicStage/CinematicStage";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

import ProjectServices from "./pages/ProjectServices";
import Home from "./pages/Home";
import Translations from "./admin/pages/Translations";
import TranslationNotice from "./i18n/TranslationNotice";
import WelcomeGuide from "./components/WelcomeGuide/WelcomeGuide";
import LearnEvents, { PublicEventPage } from "./pages/LearnEvents";
import PublicPageActions from "./components/PublicFeatures";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";
import PolicyPage from "./pages/PolicyPage";
import UnderstandDementia from "./pages/UnderstandDementia";
import CaregiverSupport from "./pages/CaregiverSupport";
import AboutProject from "./pages/AboutProject";

/* FIND HELP & SUPPORT */
import FindHelp from "./pages/find-help/FindHelp";
import AssessmentHealthcare from "./pages/find-help/AssessmentHealthcare";
import SupportServices from "./pages/find-help/SupportServices";
import GovernmentFinancial from "./pages/find-help/GovernmentFinancial";
import EquipmentPractical from "./pages/find-help/EquipmentPractical";
import ResourceFinder from "./pages/find-help/ResourceFinder";

/* Trainer Portal */
import AccountForm from "./trainer-portal/AccountForm";
import TrainerProvider from "./trainer-portal/TrainerContext";
import TrainerLayout from "./trainer-portal/TrainerLayout";
import TrainerDashboard from "./trainer-portal/pages/Dashboard";
import MyProfile from "./trainer-portal/pages/MyProfile";
import TrainerActivities from "./trainer-portal/pages/Activities";
import Conducted from "./trainer-portal/pages/Conducted";
import Hours from "./trainer-portal/pages/Hours";
import Eligibility from "./trainer-portal/pages/Eligibility";

/* Admin Dashboard */
import AdminLayout from "./admin/AdminLayout";
import AdminProfile from "./admin/pages/AdminProfile";
import AdminOverview from "./admin/pages/Overview";
import ReviewQueue from "./admin/pages/ReviewQueue";
import Records from "./admin/pages/Records";
import Users from "./admin/pages/Users";
import Contribution from "./admin/pages/Contribution";
import LearnEventsCMS from "./admin/pages/LearnEventsCMS";
import VolunteerManagement from "./admin/pages/VolunteerManagement";
import Participants from "./admin/pages/Participants";
import DcsRegistry from './admin/pages/DcsRegistry';
import DcsParticipantSearch from './pages/DcsParticipantSearch';

// The Admin Dashboard is a back-office area, so it hides the public site header and footer.
function PublicOnly({ children }) {
  const { pathname } = useLocation();
  return pathname.startsWith("/admin") || pathname.startsWith("/trainer-portal") ? null : children;
}

import {
  LanguageProvider,
  useLanguage
} from "./i18n/LanguageContext";


function SkipToContent() {
  const { language } = useLanguage();

  const labels = {
    en: "Skip to main content",
    ms: "Langkau ke kandungan utama",
    zh: "跳至主要内容"
  };

  function skipToMain(event) {
    const main = document.querySelector("main");

    if (!main) return;

    event.preventDefault();

    if (!main.hasAttribute("tabindex")) {
      main.setAttribute("tabindex", "-1");
    }

    main.focus({ preventScroll: true });

    main.scrollIntoView({
      behavior: "auto",
      block: "start"
    });
  }

  return (
    <a
      href="#main-content"
      className="skip-to-content"
      onClick={skipToMain}
    >
      {labels[language] || labels.en}
    </a>
  );
}


function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <PublicOnly>
          <SkipToContent />
          <Header />
          <TranslationNotice />
          <WelcomeGuide />
          <CinematicStage />
        </PublicOnly>
        <TrainerProvider>

        <Routes>
          <Route path="/get-updated" element={<ProjectServices />} />
          <Route path="/learn-events/verify-certificate" element={<ProjectServices certificate />} />
          <Route path="/caregiver-support/verify-certificate" element={<Navigate to="/learn-events/verify-certificate" replace />} />
          <Route path="/learn-events/dcs-participants" element={<DcsParticipantSearch />} />
          <Route path="/trainer-portal/application" element={<main className="tp-page"><div className="tp-container"><AccountForm application /></div></main>} />
          <Route path="/trainer-portal/eligibility" element={<main className="tp-page"><div className="tp-container"><Eligibility /></div></main>} />
          <Route path="/trainer-portal/signup" element={<main className="tp-page"><div className="tp-container"><AccountForm signup /></div></main>} />
          <Route path="/admin/signup" element={<main className="tp-page"><div className="tp-container"><AccountForm role="admin" signup /></div></main>} />
          <Route path="/trainer-portal/forgot-password" element={<main className="tp-page"><div className="tp-container"><AccountForm forgot /></div></main>} />
          <Route path="/trainer-portal/reset-password" element={<main className="tp-page"><div className="tp-container"><AccountForm reset /></div></main>} />
          <Route path="/admin/forgot-password" element={<main className="tp-page"><div className="tp-container"><AccountForm role="admin" forgot /></div></main>} />
          <Route path="/admin/reset-password" element={<main className="tp-page"><div className="tp-container"><AccountForm role="admin" reset /></div></main>} />
          <Route path="/about/contact" element={<Contact />} />
          <Route path="/contact" element={<Navigate to="/about/contact" replace />} />
          <Route path="/privacy-policy" element={<PolicyPage kind="privacy" />} />
          <Route path="/terms-of-use" element={<PolicyPage kind="terms" />} />
          {/* =========================
              HOME
          ========================== */}

          <Route
            path="/"
            element={<Home />}
          />


          {/* =========================
              UNDERSTANDING DEMENTIA
              One page; menu items scroll to sections.
          ========================== */}
          <Route path="/understand-dementia" element={<UnderstandDementia />} />
          <Route path="/understand-dementia/what-is-dementia" element={<Navigate to="/understand-dementia" replace />} />
          <Route path="/understand-dementia/alzheimers" element={<Navigate to="/understand-dementia#common-types" replace />} />
          <Route path="/understand-dementia/signs-and-changes" element={<Navigate to="/understand-dementia#early-signs" replace />} />
          <Route path="/understand-dementia/why-changes-matter" element={<Navigate to="/understand-dementia#why-changes-matter" replace />} />
          <Route path="/understand-dementia/medical-advice" element={<Navigate to="/understand-dementia#medical-advice" replace />} />
          <Route path="/understand-dementia/healthy-ageing" element={<Navigate to="/understand-dementia#healthy-living" replace />} />

          {/* =========================
              CAREGIVER SUPPORT
              Overview and guidance have separate pages.
          ========================== */}
          <Route path="/caregiver-support" element={<CaregiverSupport />} />
          <Route path="/caregiver-support/supporting-someone" element={<CaregiverSupport key="guidance-legacy" />} />
          <Route path="/caregiver-support/wellbeing" element={<CaregiverSupport key="wellbeing" />} />
          <Route path="/caregiver-support/family" element={<CaregiverSupport key="family" />} />
          <Route path="/caregiver-support/guidance" element={<CaregiverSupport key="guidance" />} />
          <Route path="/caregiver-support/training" element={<CaregiverSupport key="training" />} />
          <Route path="/caregiver-support/certificate-verification" element={<Navigate to="/learn-events/verify-certificate" replace />} />
          <Route path="/caregiver-support/support-groups" element={<CaregiverSupport key="support-groups" />} />
          <Route path="/caregiver-support/volunteer" element={<CaregiverSupport key="volunteer" />} />

          {/* =========================
              FIND HELP & SUPPORT
          ========================== */}

          <Route
            path="/find-help"
            element={<FindHelp />}
          />

          <Route
            path="/find-help/assessment-healthcare"
            element={<AssessmentHealthcare />}
          />

          <Route
            path="/find-help/support-services"
            element={<SupportServices />}
          />

          <Route
            path="/find-help/government-financial"
            element={<GovernmentFinancial />}
          />

          <Route
            path="/find-help/equipment-practical"
            element={<EquipmentPractical />}
          />

          <Route
            path="/find-help/resource-finder"
            element={<ResourceFinder />}
          />

          <Route
            path="/find-help/apply-for-listing"
            element={<Navigate to="/about/contact" replace />}
          />

          <Route
            path="/find-help/update-listing"
            element={<Navigate to="/about/contact" replace />}
          />

          {/* =========================
              LEARN & EVENTS
          ========================== */}

          <Route path="/learn-events/event/:eventId" element={<PublicEventPage />} />
          <Route
            path="/learn-events"
            element={
              <Navigate
                to="/learn-events/online-education"
                replace
              />
            }
          />

          <Route
            path="/learn-events/dementia-education"
            element={
              <Navigate
                to="/learn-events/online-education"
                replace
              />
            }
          />

          <Route
            path="/learn-events/training-resources"
            element={
              <Navigate
                to="/learn-events/physical-education"
                replace
              />
            }
          />

          <Route
            path="/learn-events/webinars"
            element={
              <Navigate
                to="/learn-events/online-education"
                replace
              />
            }
          />

          <Route
            path="/learn-events/online-education"
            element={
              <LearnEvents module="online-education" />
            }
          />

          <Route
            path="/learn-events/physical-education"
            element={
              <LearnEvents module="physical-education" />
            }
          />

          <Route
            path="/learn-events/events"
            element={
              <LearnEvents module="events" />
            }
          />

          <Route
            path="/learn-events/certified-trainers"
            element={
              <LearnEvents module="certified-trainers" />
            }
          />

          <Route
            path="/learn-events/upcoming-calendar"
            element={
              <LearnEvents module="upcoming-calendar" />
            }
          />

          {/* =========================
              About the Project
          ========================== */}

          <Route
            path="/about"
            element={<AboutProject />}
          />

          {/* =========================
              TRAINER PORTAL
          ========================== */}

          <Route path="/trainer-portal" element={<TrainerLayout />}>
            <Route path="translations" element={<Translations />} />
            <Route index element={<TrainerDashboard />} />
            <Route path="profile" element={<MyProfile />} />
            <Route path="activities" element={<TrainerActivities />} />
            <Route path="conducted" element={<Conducted />} />
            <Route path="training-records" element={<Hours />} />
            <Route path="hours" element={<Navigate to="/trainer-portal/training-records" replace />} />
          </Route>

{/* =========================
    ADMIN DASHBOARD
========================== */}

<Route path="/admin" element={<AdminLayout />}>
  <Route path="translations" element={<Translations />} />
  <Route index element={<AdminOverview />} />
  <Route path="learn-events" element={<LearnEventsCMS />} />
  <Route path="trainers" element={<LearnEventsCMS key="trainers" initialTab="trainers" />} />
  <Route path="participants" element={<Participants />} />
  <Route path="dcs-registry" element={<DcsRegistry />} />
  <Route path="volunteers" element={<VolunteerManagement />} />
  <Route path="review" element={<ReviewQueue />} />
  <Route path="contribution" element={<Contribution />} />
  <Route path="activities" element={<LearnEventsCMS />} />
  <Route path="conducted" element={<Conducted admin />} />
  <Route path="records" element={<Records key="website" />} />
  <Route path="directory" element={<Records key="directory" module="directory" />} />
  <Route path="enquiries-subscribers" element={<Records key="communications" module="communications" />} />
  <Route path="users" element={<Users />} />
  <Route path="profile" element={<AdminProfile />} />
</Route>

          {/* =========================
              NOT FOUND
          ========================== */}

          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </TrainerProvider>
      <PublicOnly>
      <PublicPageActions />
      <Footer />
      </PublicOnly>
      <ScrollToTop />
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
