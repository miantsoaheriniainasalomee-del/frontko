import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bell,
  Briefcase,
  Building2,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
  LayoutGrid,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { Mono, Wordmark, cx, Logo } from "./ui";

export type RoleKey = "etudiant" | "entreprise" | "universite" | "admin";

type Item = { n: string; label: string; path: string; icon: typeof Bell; match?: string };

export const roles: { key: RoleKey; label: string; home: string; icon: typeof Users }[] = [
  { key: "etudiant", label: "Étudiant", home: "/app/accueil", icon: GraduationCap },
  { key: "entreprise", label: "Entreprise", home: "/app/entreprise", icon: Building2 },
  { key: "universite", label: "Université", home: "/app/universite", icon: Users },
  { key: "admin", label: "Admin", home: "/app/admin", icon: ShieldCheck },
];

const nav: Record<RoleKey, Item[]> = {
  etudiant: [
    { n: "01", label: "Tableau de bord", path: "/app/accueil", icon: LayoutDashboard },
    { n: "02", label: "Profil & CV", path: "/app/profil", icon: UserRound },
    { n: "03", label: "Compétences", path: "/app/competences", icon: Wrench },
    { n: "04", label: "Portfolio", path: "/app/portfolio", icon: LayoutGrid },
    { n: "05", label: "Offres", path: "/app/offres", icon: Briefcase, match: "/app/offres" },
    { n: "06", label: "Candidatures", path: "/app/candidatures", icon: FileCheck2 },
    { n: "07", label: "Centre IA", path: "/app/ia", icon: Sparkles },
    { n: "08", label: "Notifications", path: "/app/notifications", icon: Bell },
    { n: "09", label: "Paramètres", path: "/app/parametres", icon: Settings },
  ],
  entreprise: [
    { n: "01", label: "Vue d'ensemble", path: "/app/entreprise", icon: LayoutDashboard },
    { n: "02", label: "Mes offres", path: "/app/entreprise/offres", icon: Briefcase, match: "/app/entreprise/offres" },
    { n: "03", label: "Candidats", path: "/app/entreprise/candidats", icon: Users },
    { n: "04", label: "Notifications", path: "/app/notifications", icon: Bell },
    { n: "05", label: "Paramètres", path: "/app/parametres", icon: Settings },
  ],
  universite: [
    { n: "01", label: "Vue d'ensemble", path: "/app/universite", icon: LayoutDashboard },
    { n: "02", label: "Stages & conventions", path: "/app/universite/stages", icon: FileCheck2 },
    { n: "03", label: "Entreprises partenaires", path: "/app/universite/partenaires", icon: Building2 },
    { n: "04", label: "Notifications", path: "/app/notifications", icon: Bell },
    { n: "05", label: "Paramètres", path: "/app/parametres", icon: Settings },
  ],
  admin: [
    { n: "01", label: "Vue globale", path: "/app/admin", icon: LayoutDashboard },
    { n: "02", label: "Comptes", path: "/app/admin/comptes", icon: Users },
    { n: "03", label: "Entreprises", path: "/app/admin/entreprises", icon: Building2 },
    { n: "04", label: "Modération", path: "/app/admin/moderation", icon: ShieldCheck },
    { n: "05", label: "Statistiques", path: "/app/admin/stats", icon: LayoutGrid },
    { n: "06", label: "Paramètres", path: "/app/parametres", icon: Settings },
  ],
};

// Les écrans partagés (notifications, paramètres) conservent l'espace précédemment consulté.
let lastRole: RoleKey = "etudiant";

const roleOf = (path: string): RoleKey => {
  if (path.includes("entreprise")) lastRole = "entreprise";
  else if (path.includes("universite")) lastRole = "universite";
  else if (path.includes("admin")) lastRole = "admin";
  else if (path.includes("accueil") || path.includes("profil") || path.includes("competences") || path.includes("portfolio") || path.includes("offres") || path.includes("candidatures") || path.includes("ia"))
    lastRole = "etudiant";
  return lastRole;
};

const tickerText =
  "CAMPUSBRIDGE v1.0 — APERÇU FRONT-END — 10 MODULES FONCTIONNELS — 4 ESPACES UTILISATEUR — DONNÉES FICTIVES — MASTER 1 ISII — ";

export default function Shell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const role = roleOf(pathname);
  const items = nav[role];
  const active = (it: Item) => (it.match ? pathname.startsWith(it.match) : pathname === it.path);

  const rail = (
    <nav className="flex h-full flex-col">
      <div className="border-b border-paper/15 px-5 py-4">
        <Mono className="text-signal">Index des écrans</Mono>
        <div className="mt-1 font-mono text-[11px] text-paper/45">
          {items.length} entrées · {role}
        </div>
      </div>
      <ul className="flex-1 overflow-y-auto py-2">
        {items.map((it) => (
          <li key={it.path + it.label}>
            <NavLink
              to={it.path}
              onClick={() => setOpen(false)}
              className={cx(
                "group flex items-center gap-3 border-l-2 px-5 py-2.5 transition-colors",
                active(it)
                  ? "border-signal bg-paper/8 text-paper"
                  : "border-transparent text-paper/55 hover:border-paper/30 hover:bg-paper/5 hover:text-paper",
              )}
            >
              <span className={cx("font-mono text-[10px]", active(it) ? "text-signal" : "text-paper/35")}>{it.n}</span>
              <it.icon size={15} strokeWidth={1.75} className="shrink-0" />
              <span className="text-[13.5px] font-medium tracking-[-0.01em]">{it.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="border-t border-paper/15 px-5 py-4">
        <Mono className="text-paper/40">Session de démonstration</Mono>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-paper/45">
          Aucune authentification réelle. Les actions sont simulées côté client.
        </p>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-paper">
      {/* bandeau défilant */}
      <div className="sticky top-0 z-50 flex h-7 items-center overflow-hidden border-b border-ink bg-ink text-paper">
        <div className="ticker flex shrink-0 whitespace-nowrap font-mono text-[10px] tracking-[0.2em] text-paper/70">
          <span className="px-4">{tickerText.repeat(3)}</span>
          <span className="px-4">{tickerText.repeat(3)}</span>
        </div>
      </div>

      <div className="flex">
        {/* rail latéral */}
        <aside className="sticky top-7 hidden h-[calc(100vh-1.75rem)] w-[264px] shrink-0 border-r border-ink bg-ink lg:block">
          <div className="flex h-[60px] items-center border-b border-paper/15 px-5 text-paper">
            <NavLink to="/" className="hover:text-signal">
              <Wordmark />
            </NavLink>
          </div>
          {rail}
        </aside>

        {/* rail mobile */}
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-ink/70" onClick={() => setOpen(false)} />
            <div className="absolute left-0 top-0 h-full w-[280px] bg-ink">
              <button
                onClick={() => setOpen(false)}
                className="absolute right-3 top-3 text-paper/70 hover:text-signal"
                aria-label="Fermer le menu"
              >
                <X size={18} />
              </button>
              <div className="flex h-[60px] items-center px-5 text-paper">
                <Logo className="h-6 w-6 text-signal" />
                <span className="ml-2 text-[16px] font-extrabold tracking-[-0.04em]">CampusBridge</span>
              </div>
              {rail}
            </div>
          </div>
        )}

        <div className="min-w-0 flex-1">
          {/* barre supérieure */}
          <header className="sticky top-7 z-40 flex h-[60px] items-center gap-3 border-b border-ink/15 bg-paper/95 px-4 backdrop-blur sm:px-6">
            <button
              onClick={() => setOpen(true)}
              className="border border-ink/25 p-2 lg:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu size={16} />
            </button>

            <div className="hidden min-w-0 flex-1 items-center gap-2 border border-ink/20 bg-white/50 px-3 py-2 md:flex">
              <Search size={14} className="text-clay" />
              <input
                placeholder="Rechercher une offre, un candidat, une compétence…"
                className="w-full bg-transparent text-[13px] placeholder:text-clay focus:outline-none"
              />
              <Mono className="hidden shrink-0 border border-ink/20 px-1 py-0.5 text-clay lg:inline">⌘K</Mono>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <div className="flex border border-ink/25">
                {roles.map((r) => (
                  <button
                    key={r.key}
                    onClick={() => navigate(r.home)}
                    className={cx(
                      "mono-label px-2.5 py-2 transition-colors sm:px-3",
                      role === r.key ? "bg-ink text-paper" : "text-ink-3 hover:bg-paper-2",
                    )}
                    title={`Espace ${r.label}`}
                  >
                    <span className="hidden sm:inline">{r.label}</span>
                    <span className="sm:hidden">{r.label.slice(0, 3)}</span>
                  </button>
                ))}
              </div>
              <NavLink
                to="/app/notifications"
                className="relative border border-ink/25 p-2 text-ink-3 hover:border-ink hover:text-ink"
                aria-label="Notifications"
              >
                <Bell size={16} />
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center bg-signal px-1 font-mono text-[9px] font-semibold text-white">
                  3
                </span>
              </NavLink>
              <div className="flex items-center gap-2 border border-ink/25 py-1.5 pl-1.5 pr-3">
                <span className="flex h-7 w-7 items-center justify-center bg-ink font-mono text-[11px] font-semibold text-paper">
                  AB
                </span>
                <span className="hidden font-mono text-[11px] text-ink-3 sm:inline">A. Belkacem</span>
              </div>
            </div>
          </header>

          <main className="min-h-[calc(100vh-7rem)] px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
            <div className="mx-auto max-w-[1360px]">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Outlet />
              </motion.div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
