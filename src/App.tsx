import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation, Link } from "react-router-dom";
import Shell from "./components/Shell";
import Landing from "./pages/Landing";
import { Login, Register } from "./pages/Auth";
import Dashboard from "./pages/student/Dashboard";
import Profile from "./pages/student/Profile";
import Skills from "./pages/student/Skills";
import Portfolio from "./pages/student/Portfolio";
import Offers from "./pages/student/Offers";
import OfferDetail from "./pages/student/OfferDetail";
import Applications from "./pages/student/Applications";
import AI from "./pages/student/AI";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Company from "./pages/Company";
import University from "./pages/University";
import Admin from "./pages/Admin";
import { Btn, Mono } from "./components/ui";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-ink/30 bg-paper-2/50 px-6 py-24 text-center">
      <span className="text-[64px] font-extrabold leading-none tracking-[-0.06em] text-ink/20">404</span>
      <h1 className="display mt-4 text-[30px]">Écran introuvable</h1>
      <p className="mt-2 max-w-[46ch] text-[14px] text-ink-3">
        Cette adresse ne correspond à aucun des 17 écrans de la maquette. Revenez au registre ou à l'accueil.
      </p>
      <div className="mt-6 flex gap-2">
        <Btn to="/app/accueil" size="sm">Tableau de bord</Btn>
        <Btn to="/" variant="outline" size="sm">Accueil publique</Btn>
      </div>
      <Mono className="mt-6 text-clay">CampusBridge v1.0 · erreur 404</Mono>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="grain">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Register />} />

          <Route path="/app" element={<Shell />}>
            <Route index element={<Navigate to="/app/accueil" replace />} />
            <Route path="accueil" element={<Dashboard />} />
            <Route path="profil" element={<Profile />} />
            <Route path="competences" element={<Skills />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="offres" element={<Offers />} />
            <Route path="offres/:id" element={<OfferDetail />} />
            <Route path="candidatures" element={<Applications />} />
            <Route path="ia" element={<AI />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="parametres" element={<Settings />} />

            <Route path="entreprise" element={<Company view="dashboard" />} />
            <Route path="entreprise/offres" element={<Company view="offres" />} />
            <Route path="entreprise/candidats" element={<Company view="candidats" />} />

            <Route path="universite" element={<University view="dashboard" />} />
            <Route path="universite/stages" element={<University view="stages" />} />
            <Route path="universite/partenaires" element={<University view="partenaires" />} />

            <Route path="admin" element={<Admin view="vue" />} />
            <Route path="admin/comptes" element={<Admin view="comptes" />} />
            <Route path="admin/entreprises" element={<Admin view="entreprises" />} />
            <Route path="admin/moderation" element={<Admin view="moderation" />} />
            <Route path="admin/stats" element={<Admin view="stats" />} />

            <Route path="*" element={<NotFound />} />
          </Route>

          <Route
            path="*"
            element={
              <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper px-6 text-center">
                <p className="display text-[40px]">Page introuvable</p>
                <Link to="/" className="mono-label text-signal-deep underline decoration-dotted">
                  Retour à CampusBridge
                </Link>
              </div>
            }
          />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
