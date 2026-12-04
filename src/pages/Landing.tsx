import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { modulesList, offers, spaces } from "../data";
import { Bar, Btn, CountUp, Img, Logo, MatchRing, Mono, Tag, cx } from "../components/ui";

const ticker =
  "CAMPUSBRIDGE v1.0 — APERÇU FRONT-END — 10 MODULES — 4 ESPACES — 17 ÉCRANS — DONNÉES FICTIVES — MASTER 1 ISII — ";

export default function Landing() {
  const [open, setOpen] = useState<string | null>("01");
  const [tab, setTab] = useState<"matching" | "gap" | "cv">("matching");
  const reduce = useReducedMotion();
  const featured = offers[0];

  return (
    <div className="min-h-screen bg-paper">
      {/* bandeau défilant */}
      <div className="flex h-7 items-center overflow-hidden border-b border-ink bg-ink">
        <div className="ticker flex shrink-0 whitespace-nowrap font-mono text-[10px] tracking-[0.2em] text-paper/70">
          <span className="px-4">{ticker.repeat(3)}</span>
          <span className="px-4">{ticker.repeat(3)}</span>
        </div>
      </div>

      <header className="sticky top-7 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-[62px] max-w-[1360px] items-center gap-6 px-4 sm:px-6 lg:px-10">
          <Link to="/" className="flex items-center gap-2.5">
            <Logo className="h-6 w-6 text-signal" />
            <span className="text-[17px] font-extrabold tracking-[-0.04em]">
              Campus<span className="font-serif font-normal italic tracking-normal text-signal">Bridge</span>
            </span>
          </Link>
          <nav className="ml-4 hidden items-center gap-6 md:flex">
            {[
              ["Les espaces", "#espaces"],
              ["Modules", "#modules"],
              ["Intelligence artificielle", "#ia"],
            ].map(([l, h]) => (
              <a key={h} href={h} className="mono-label text-ink-3 transition-colors hover:text-signal">
                {l}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Btn to="/connexion" variant="outline" size="sm">
              Connexion
            </Btn>
            <Btn to="/inscription" size="sm" className="hidden sm:inline-flex">
              Créer un compte
            </Btn>
          </div>
        </div>
      </header>

      {/* ————————————————— HÉROS ————————————————— */}
      <section className="relative overflow-hidden border-b border-ink bg-ink">
        <Img
          src="images/hero-bridge.jpg"
          alt="Passerelle piétonne entre deux bâtiments de campus au soleil couchant"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />

        <div className="relative mx-auto grid max-w-[1360px] gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="mono-label inline-flex items-center gap-2 border border-signal/60 px-2 py-1 text-signal">
                <span className="h-1.5 w-1.5 bg-signal" />
                Plateforme d'insertion professionnelle · Master 1 ISII
              </span>

              <h1 className="display mt-7 text-[46px] text-paper sm:text-[64px] lg:text-[78px]">
                La <span className="font-serif font-normal italic tracking-normal text-signal">passerelle</span>
                <br />
                entre le campus
                <br />
                et le terrain.
              </h1>

              <p className="mt-7 max-w-[54ch] text-[15.5px] leading-relaxed text-paper/75 sm:text-[17px]">
                Offres de stages, compétences, portfolio, candidatures, suivi universitaire et recommandations
                intelligentes : réunis dans une seule plateforme, pour les étudiants, les entreprises et les
                établissements.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Btn to="/inscription" variant="signal">
                  Créer un compte étudiant <ArrowRight size={14} />
                </Btn>
                <Btn
                  to="/connexion"
                  className="border-paper/40 bg-transparent text-paper hover:bg-paper hover:text-ink"
                >
                  Ouvrir la démonstration
                </Btn>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-paper/20 pt-5">
                {["17 écrans interactifs", "4 espaces utilisateurs", "Données simulées", "Responsive"].map((t) => (
                  <li key={t} className="mono-label flex items-center gap-1.5 text-paper/55">
                    <Check size={11} className="text-signal" /> {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* fiche de correspondance — ombre dure imprimée */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24, rotate: -2.4 }}
            animate={{ opacity: 1, y: 0, rotate: -1.1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="hard-shadow border border-ink bg-paper">
              <div className="flex items-center justify-between border-b border-ink/20 bg-paper-2 px-4 py-2.5">
                <Mono>Fiche de correspondance</Mono>
                <Mono className="text-signal-deep">{featured.ref}</Mono>
              </div>
              <div className="flex items-start gap-4 p-4">
                <MatchRing value={featured.match} size={78} />
                <div className="min-w-0">
                  <div className="mono-label text-clay">{featured.company}</div>
                  <div className="mt-1 text-[15px] font-bold leading-snug tracking-[-0.02em]">{featured.title}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {featured.skills.slice(0, 3).map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-3 border-t border-ink/15 px-4 py-4">
                <Bar label="Python" value={82} tone="signal" hint="acquis" />
                <Bar label="Django REST" value={68} tone="signal" hint="acquis" />
                <Bar label="Kubernetes" value={18} tone="chalk" hint="écart" />
              </div>
              <div className="flex items-center justify-between border-t border-ink/20 bg-ink px-4 py-2.5 text-paper">
                <Mono className="text-paper/60">AI Job Matching · v0.1</Mono>
                <Mono className="text-signal">5 / 6 compétences</Mono>
              </div>
            </div>
            <p className="mt-4 px-1 font-mono text-[11px] leading-relaxed text-paper/50">
              Comparaison automatique des compétences de l'étudiant avec les exigences de l'offre — module 08.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ————————————————— BANDE DE CHIFFRES ————————————————— */}
      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 lg:grid-cols-4">
          {[
            { l: "Étudiants", v: 12480, s: "profils complétés à 80 %" },
            { l: "Entreprises", v: 1260, s: "comptes vérifiés" },
            { l: "Offres publiées", v: 3942, s: "stages, alternances, emplois" },
            { l: "Candidatures", v: 28716, s: "suivies étape par étape" },
          ].map((it, i) => (
            <div
              key={it.l}
              className={cx(
                "px-5 py-7 sm:px-7",
                i % 2 === 1 && "border-l border-paper/20",
                i >= 2 && "border-t border-paper/20 lg:border-t-0",
                i >= 2 && "lg:border-l lg:border-paper/20",
              )}
            >
              <Mono className="text-paper/50">{it.l}</Mono>
              <div className="tnum mt-3 text-[38px] font-extrabold leading-none tracking-[-0.045em] sm:text-[52px]">
                <CountUp to={it.v} />
              </div>
              <div className="mt-2 font-mono text-[11px] text-paper/45">{it.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ————————————————— QUATRE ESPACES (registre dépliable) ————————————————— */}
      <section id="espaces" className="mx-auto max-w-[1360px] scroll-mt-24 px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
          <div>
            <Mono className="text-signal">Section 01</Mono>
            <h2 className="display mt-2 text-[36px] sm:text-[48px]">Quatre espaces, un seul dossier.</h2>
          </div>
          <p className="max-w-[38ch] text-[14px] leading-relaxed text-ink-3">
            Chaque acteur dispose de son propre rail, de ses propres indicateurs et de ses propres écrans. Ouvrez une
            ligne pour détailler les prérogatives.
          </p>
        </div>

        <div className="border-t border-ink/20">
          {spaces.map((s) => {
            const isOpen = open === s.n;
            return (
              <div key={s.n} className="border-b border-ink/20">
                <button
                  onClick={() => setOpen(isOpen ? null : s.n)}
                  className="group flex w-full items-center gap-4 py-5 text-left transition-colors hover:bg-paper-2/60 sm:gap-7"
                  aria-expanded={isOpen}
                >
                  <span className={cx("font-mono text-[13px]", isOpen ? "text-signal" : "text-clay")}>{s.n}</span>
                  <span
                    className={cx(
                      "text-[24px] font-extrabold tracking-[-0.035em] transition-colors sm:text-[34px]",
                      isOpen ? "text-ink" : "text-ink/45 group-hover:text-ink",
                    )}
                  >
                    {s.who}
                  </span>
                  <span className="hidden flex-1 items-center gap-3 md:flex">
                    <span className="dots" />
                    <span className="font-mono text-[12px] text-clay">{s.claim}</span>
                  </span>
                  <span className="ml-auto flex items-center gap-4 md:ml-0">
                    <span className="hidden text-right sm:block">
                      <span className="tnum block text-[18px] font-bold">{s.stat}</span>
                      <Mono className="text-clay">{s.statLabel}</Mono>
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center border border-ink/30 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.32, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 sm:grid-cols-2 lg:grid-cols-3">
                        <ul className="sm:col-span-2 lg:col-span-2">
                          {s.items.map((it, i) => (
                            <li
                              key={it}
                              className="flex items-baseline gap-3 border-b border-dotted border-ink/25 py-2.5 text-[14.5px]"
                            >
                              <span className="font-mono text-[10px] text-signal">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              {it}
                            </li>
                          ))}
                        </ul>
                        <div className="border border-ink/20 bg-paper-2/70 p-5">
                          <Mono className="text-clay">Accès direct</Mono>
                          <p className="mt-3 text-[14px] leading-relaxed text-ink-3">{s.claim}</p>
                          <Btn to="/connexion" variant="outline" size="sm" className="mt-5">
                            Entrer dans l'espace {s.who} <ArrowRight size={13} />
                          </Btn>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ————————————————— SOMMAIRE DES MODULES ————————————————— */}
      <section id="modules" className="border-y border-ink bg-paper-2/60">
        <div className="mx-auto max-w-[1360px] scroll-mt-24 px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Mono className="text-signal">Section 02</Mono>
              <h2 className="display mt-2 text-[36px] sm:text-[46px]">
                Dix modules,
                <br />
                un sommaire.
              </h2>
              <p className="mt-5 max-w-[34ch] text-[14.5px] leading-relaxed text-ink-3">
                Le périmètre fonctionnel du projet, tel qu'il sera livré phase par phase. Chaque module correspond à un
                ensemble d'écrans et de composants réutilisables.
              </p>
              <div className="mt-7 border border-ink/20 bg-paper p-4">
                <Mono className="text-clay">Pile technique</Mono>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Lucide", "Recharts", "React Hook Form", "Zod"].map(
                    (t) => (
                      <Tag key={t} tone="neutral">
                        {t}
                      </Tag>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="grid gap-x-10 sm:grid-cols-2">
                {modulesList.map((m) => (
                  <li key={m.n}>
                    <a
                      href="#ia"
                      className="group flex items-baseline border-b border-ink/20 py-3.5 transition-colors hover:bg-paper"
                    >
                      <span className="font-mono text-[11px] text-signal">{m.n}</span>
                      <span className="ml-3 text-[15px] font-semibold tracking-[-0.015em] group-hover:text-signal-deep">
                        {m.name}
                      </span>
                      <span className="dots hidden sm:block" />
                      <span className="ml-3 hidden font-mono text-[10.5px] text-clay sm:block">{m.note}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ————————————————— IA ————————————————— */}
      <section id="ia" className="mx-auto max-w-[1360px] scroll-mt-24 px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Mono className="text-signal">Section 03 · Module 08</Mono>
            <h2 className="display mt-2 text-[36px] sm:text-[46px]">
              L'IA ne remplace pas
              <br />
              <span className="font-serif font-normal italic tracking-normal text-signal">le recruteur.</span>
            </h2>
            <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-ink-3">
              Elle mesure l'écart. Quatre services progressifs, consommés depuis le centre IA : correspondance d'offre,
              analyse d'écart de compétences, recommandation de parcours et relecture de CV.
            </p>
            <ul className="mt-7 space-y-2.5">
              {[
                "AI Job Matching — score de correspondance sur 100",
                "Skill Gap Analysis — compétences manquantes, classées par criticité",
                "Career Recommendations — parcours et opportunités suggérés",
                "CV Analysis — reformulations et mots-clés prioritaires",
              ].map((t) => (
                <li key={t} className="flex gap-3 border-b border-dotted border-ink/25 pb-2.5 text-[14px]">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-signal" />
                  {t}
                </li>
              ))}
            </ul>
            <Btn to="/connexion" className="mt-8">
              Ouvrir le centre IA <ArrowRight size={14} />
            </Btn>
          </div>

          <div className="lg:col-span-7">
            <div className="hard-shadow border border-ink bg-paper">
              <div className="flex flex-wrap items-center gap-1 border-b border-ink/20 bg-paper-2 px-3 py-2.5">
                {(
                  [
                    ["matching", "AI Job Matching"],
                    ["gap", "Skill Gap"],
                    ["cv", "CV Analysis"],
                  ] as const
                ).map(([k, l]) => (
                  <button
                    key={k}
                    onClick={() => setTab(k)}
                    className={cx(
                      "mono-label px-3 py-2 transition-colors",
                      tab === k ? "bg-ink text-paper" : "text-ink-3 hover:text-signal",
                    )}
                  >
                    {l}
                  </button>
                ))}
                <span className="ml-auto pr-2 font-mono text-[10px] text-clay">simulation locale</span>
              </div>

              <div className="p-5 sm:p-6">
                {tab === "matching" && (
                  <div className="space-y-5">
                    <div className="flex items-start gap-5">
                      <MatchRing value={92} size={92} />
                      <div>
                        <Mono className="text-clay">Offre CB-2418 · Naval Digital Services</Mono>
                        <h3 className="mt-1.5 text-[19px] font-extrabold tracking-[-0.03em]">
                          Stage développement Back-end (Python / Django)
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-3">
                          5 compétences sur 6 déjà acquises. Le seul écart détecté — Kubernetes — pèse 8 points dans le
                          score global.
                        </p>
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {offers.slice(1, 5).map((o) => (
                        <div key={o.id} className="flex items-center gap-3 border border-ink/15 p-3">
                          <MatchRing value={o.match} size={46} stroke={4} />
                          <div className="min-w-0">
                            <div className="truncate text-[13px] font-semibold">{o.title}</div>
                            <div className="font-mono text-[10.5px] text-clay">
                              {o.company} · {o.city}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {tab === "gap" && (
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between border-b border-ink/15 pb-3">
                      <Mono>Écart détecté · 3 compétences</Mono>
                      <Mono className="text-signal-deep">score 74 / 100</Mono>
                    </div>
                    <Bar label="Python — requis 90, acquis 82" value={82} tone="signal" />
                    <Bar label="PostgreSQL — requis 85, acquis 71" value={71} tone="chalk" />
                    <Bar label="Kubernetes — requis 66, acquis 18" value={18} tone="chalk" />
                    <div className="border border-signal/40 bg-signal/8 p-4">
                      <Mono className="text-signal-deep">Recommandation</Mono>
                      <p className="mt-2 text-[13.5px] leading-relaxed">
                        Suivre « Docker & orchestration » (6 semaines, 4 h/semaine) avant de postuler aux offres
                        DevOps. Gain estimé : <strong>+14 points de correspondance</strong>.
                      </p>
                    </div>
                  </div>
                )}

                {tab === "cv" && (
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between border-b border-ink/15 pb-3">
                      <Mono>CV_Amina_Belkacem.pdf · 2 pages</Mono>
                      <Mono className="text-pont">score 78 / 100</Mono>
                    </div>
                    {[
                      ["Quantifier les expériences", "« Développer des API » → « 4 endpoints livrés, 12 000 req./j »", "+9 pts"],
                      ["Remonter les mots-clés techniques", "Python, Django et PostgreSQL apparaissent trop bas.", "+6 pts"],
                      ["Ajouter un lien portfolio", "68 % des recruteurs ouvrent le lien de portfolio.", "+4 pts"],
                    ].map(([t, d, p]) => (
                      <div key={t} className="flex items-start gap-4 border-b border-dotted border-ink/25 pb-3.5">
                        <span className="mono-label mt-0.5 shrink-0 border border-pont/50 bg-pont/10 px-1.5 py-1 text-pont">
                          {p}
                        </span>
                        <div>
                          <div className="text-[14px] font-semibold">{t}</div>
                          <div className="mt-0.5 text-[13px] text-ink-3">{d}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ————————————————— APPEL ————————————————— */}
      <section className="border-y border-ink bg-signal text-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-8 px-4 py-14 sm:px-6 lg:px-10">
          <div>
            <Mono className="text-white/70">Phase 1 · Front-End</Mono>
            <h2 className="display mt-3 max-w-[18ch] text-[38px] sm:text-[54px]">
              Votre premier jour commence par un profil.
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            <Btn
              to="/inscription"
              className="border-white bg-white text-ink hover:bg-ink hover:text-white"
            >
              Créer un compte gratuitement <ArrowRight size={14} />
            </Btn>
            <Btn to="/connexion" className="border-white/50 bg-transparent text-white hover:bg-white hover:text-ink">
              Voir les 17 écrans
            </Btn>
          </div>
        </div>
      </section>

      <footer className="bg-ink text-paper">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10">
          <div className="grid gap-10 border-b border-paper/20 pb-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <Logo className="h-6 w-6 text-signal" />
                <span className="text-[17px] font-extrabold tracking-[-0.04em]">
                  Campus<span className="font-serif font-normal italic tracking-normal text-signal">Bridge</span>
                </span>
              </div>
              <p className="mt-4 max-w-[30ch] text-[13.5px] leading-relaxed text-paper/60">
                La passerelle entre le monde universitaire et le monde professionnel.
              </p>
            </div>
            {[
              { t: "Espaces", l: ["Étudiant", "Entreprise", "Université", "Administrateur"] },
              { t: "Modules", l: ["Offres & candidatures", "Compétences & portfolio", "Intelligence artificielle", "Statistiques"] },
              { t: "Projet", l: ["Cahier des charges v1.0", "Master 1 — ISII", "Architecture future : Django REST + PostgreSQL", "Données fictives"] },
            ].map((c) => (
              <div key={c.t}>
                <Mono className="text-signal">{c.t}</Mono>
                <ul className="mt-4 space-y-2.5">
                  {c.l.map((x) => (
                    <li key={x} className="text-[13.5px] text-paper/60 transition-colors hover:text-paper">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <Mono className="text-paper/45">© 2026 CampusBridge — démonstration front-end, aucune donnée réelle</Mono>
            <Mono className="text-paper/45">v1.0 · 17 écrans · React + TypeScript + Tailwind</Mono>
          </div>
        </div>
      </footer>
    </div>
  );
}
