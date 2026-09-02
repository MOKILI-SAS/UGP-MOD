import { Navigate, Route, Routes } from "react-router-dom";
import { PublicLayout } from "@/components/PublicLayout";
import { AboutPage } from "@/pages/AboutPage";
import { AccessibilityPage, LegalPage, NotFoundPage } from "@/pages/NotFoundPage";
import { ContactPage } from "@/pages/ContactPage";
import { DocumentsPage } from "@/pages/DocumentsPage";
import { HomePage } from "@/pages/HomePage";
import { NewsDetailPage, NewsPage } from "@/pages/NewsPage";
import { PartnersPage } from "@/pages/PartnersPage";
import { ProgrammePage } from "@/pages/ProgrammePage";
import { ResultsPage } from "@/pages/ResultsPage";
import { SearchPage } from "@/pages/SearchPage";
import { ServiceRedirectPage } from "@/pages/ServiceRedirectPage";
import { ServicesPage } from "@/pages/ServicesPage";
import { TendersPage } from "@/pages/TendersPage";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/programme" element={<ProgrammePage />} />
        <Route path="/programme/phase-1" element={<ProgrammePage />} />
        <Route path="/programme/phase-2" element={<ProgrammePage />} />
        <Route path="/realisations" element={<ResultsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceRedirectPage />} />
        <Route path="/actualites" element={<NewsPage />} />
        <Route path="/actualites/:slug" element={<NewsDetailPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/marches" element={<TendersPage />} />
        <Route path="/partenaires" element={<PartnersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/recherche" element={<SearchPage />} />
        <Route path="/accessibilite" element={<AccessibilityPage />} />
        <Route path="/mentions-legales" element={<LegalPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}
