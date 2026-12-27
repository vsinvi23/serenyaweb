import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";

import Layout from "./portal/components/Layout";
import Home from "./portal/pages/Home";
import XyberSec from "./portal/pages/XyberSec";
import CertAxis from "./portal/pages/CertAxis";
import PqcReadiness from "./portal/pages/PqcReadiness";
import PqcMigrationServices from "./portal/pages/PqcMigrationServices";
import Dms from "./portal/pages/Dms";
import MarkX from "./portal/pages/MarkX";
import Services from "./portal/pages/Services";
import Industries from "./portal/pages/Industries";
import Resources from "./portal/pages/Resources";
import About from "./portal/pages/About";
import Contact from "./portal/pages/Contact";
import NotFound from "./portal/pages/NotFound";

import WebAppPentest from "@/components/webAppPentest";
import WiMlPentest from "@/components/aiMlPentest";
import NetworkPentestPage from "./components/NetworkPentest";
import RedTeaming from "./components/redTeaming";
import CodeReview from "./components/codeReview";
import DigitalRiskAssessment from "./components/DigitalRiskAssessment";
import CloudReview from "./components/cloud-review";
import DynamicAppSec from "./components/DynamicAppSec";
import AttackSurfaceMgmt from "./components/AttackSurfaceMgmt";
import VulnerabilityMgmt from "./components/VulnerabilityMgmt";
import CyberThreat from "./components/CyberThreat";
import AttackPatch from "./components/AttackPath";
import PrivacyPolicy from "./components/ui/PrivacyPolicy";
import TermsConditions from "./components/ui/TermsConditions";
import BreachAttackSimulation from "./components/breachAttackSimulation";
import ContinuousPenetrationTesting from "./components/continuousPenetrationTesting";
import Howweworks from "@/components/ui/howweworks";
import PentestChaosSection from "./components/ui/PentestChaosSection";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ThemeProvider attribute="class" defaultTheme="light">
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route element={<Layout />}>
              {/* Primary portal pages */}
              <Route path="/" element={<Home />} />
              <Route path="/xybersec" element={<XyberSec />} />
              <Route path="/certaxis" element={<CertAxis />} />
              <Route path="/pqc-readiness" element={<PqcReadiness />} />
              <Route path="/pqc-migration-services" element={<PqcMigrationServices />} />
              <Route path="/dms" element={<Dms />} />
              <Route path="/markx" element={<MarkX />} />
              <Route path="/services" element={<Services />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />

              {/* Redirects from earlier URLs */}
              <Route path="/CertAxis" element={<Navigate to="/certaxis" replace />} />
              <Route path="/xyberguard-dlp" element={<Navigate to="/xybersec#dlp" replace />} />
              <Route path="/contact-us" element={<Navigate to="/contact" replace />} />

              {/* Service and assessment pages kept from the earlier site */}
              <Route path="/application-security/pentest" element={<WebAppPentest />} />
              <Route path="/ai-ml-penetration-testing" element={<WiMlPentest />} />
              <Route path="/NetworkPentest/pentest" element={<NetworkPentestPage />} />
              <Route path="/red-teaming" element={<RedTeaming />} />
              <Route path="/secure-code-review" element={<CodeReview />} />
              <Route path="/digital-risk-assessment" element={<DigitalRiskAssessment />} />
              <Route path="/cloud-security-review" element={<CloudReview />} />
              <Route path="/dast" element={<DynamicAppSec />} />
              <Route path="/asm" element={<AttackSurfaceMgmt />} />
              <Route path="/vulnerability-management" element={<VulnerabilityMgmt />} />
              <Route path="/cyber-threat-intelligence" element={<CyberThreat />} />
              <Route path="/attack-path-mapping" element={<AttackPatch />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/how-we-work" element={<Howweworks />} />
              <Route path="/terms-and-conditions" element={<TermsConditions />} />
              <Route path="/breach-attack-simulation" element={<BreachAttackSimulation />} />
              <Route path="/continuous-penetration-testing" element={<ContinuousPenetrationTesting />} />
              <Route path="/pentest-chaos-section" element={<PentestChaosSection />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);
export default App;
