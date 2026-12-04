import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileSearch, GitCompare, Route, Sparkles, Wand2 } from "lucide-react";
import { cvSuggestions, offers, recommendations } from "../../data";
import { Bar, Btn, MatchRing, Mono, Panel, SectionHead, Tag, cx } from "../../components/ui";

const services = [
  { key: "matching", n: "08.1", label: "AI Job Matching", icon: GitCompare, desc: "Comparaison des compétences de l'étudiant avec les exigences de l'offre." },
  { key: "gap", n: "08.2", label: "Skill Gap Analysis", icon: Sparkles, desc: "Identification des compétences manquantes, classées par criticité." },
  { key: "career", n: "08.3", label: "Career Recommendations", icon: Route, desc: "Recommandations de parcours et d'opportunités professionnelles." },
  { key: "cv", n: "08.4", label: "CV Analysis", icon: FileSearch, desc: "Analyse du CV et suggestions d'amélioration chiffrées." },
] as const;

type Key = (typeof services)[number]["key"];

export default function AI() {
  const [active, setActive] = useState<Key>("matching");
  const [running, setRunning] = useState(false);

  const run = () => {
    setRunning(true);
    setTimeout(() => setRunning(false), 1100);
  };

  return (
    <div className="space-y-7">
      <SectionHead
        n="07 / Centre d'intelligence artificielle"
        title="Quatre services, une simulation locale"
        hint="module 08 · données fictives"
        action={
          <Btn size="sm" onClick={run} disabled={running}>
            <Wand2 size={13} /> {running ? "Analyse en cours…" : "Relancer l'analyse"}
          </Btn>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <button
            key={s.key}
            onClick={() => setActive(s.key)}
            className={cx(
              "group border p-4 text-left transition-all",
              active === s.key ? "border-ink bg-ink text-paper hard-shadow-sm" : "border-ink/15 bg-paper hover:border-ink",
            )}
          >
            <div className="flex items-center justify-between">
              <Mono className={active === s.key ? "text-signal" : "text-clay"}>{s.n}</Mono>
              <s.icon size={15} className={active === s.key ? "text-signal" : "text-clay"} />
            </div>
            <div className="mt-3 text-[15px] font-extrabold tracking-[-0.02em]">{s.label}</div>
            <p className={cx("mt-1.5 text-[12.5px] leading-relaxed", active === s.key ? "text-paper/65" : "text-ink-3")}>
              {s.desc}
            </p>
          </button>
        ))}
      </div>

      {running && (
        <div className="flex items-center gap-3 border border-signal bg-signal/8 px-4 py-3">
          <span className="h-2 w-2 animate-ping bg-signal" />
          <Mono className="text-signal-deep">Calcul en cours — comparaison de 148 offres et 12 compétences…</Mono>
        </div>
      )}

      <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        {active === "matching" && (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <Panel n="08.1" title="Correspondances calculées pour votre profil" flush>
              <ul>
                {offers.slice(0, 6).map((o, i) => (
                  <li key={o.id} className="flex items-center gap-4 border-b border-dotted border-ink/25 px-4 py-4 last:border-0 hover:bg-paper-2/50">
                    <span className="hidden font-mono text-[11px] text-clay sm:block">{String(i + 1).padStart(2, "0")}</span>
                    <MatchRing value={o.match} size={56} stroke={5} />
                    <div className="min-w-0 flex-1">
                      <Link to={`/app/offres/${o.id}`} className="block truncate text-[14.5px] font-bold tracking-[-0.015em] hover:text-signal-deep">
                        {o.title}
                      </Link>
                      <div className="mt-0.5 font-mono text-[11px] text-clay">
                        {o.company} · {o.city} · {o.contract}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {o.skills.slice(0, 4).map((s) => (
                          <Tag key={s}>{s}</Tag>
                        ))}
                        {o.missing.map((m) => (
                          <Tag key={m} tone="signal">manque : {m}</Tag>
                        ))}
                      </div>
                    </div>
                    <span className="mono-label hidden shrink-0 border border-ink/25 px-2 py-1.5 text-ink-3 sm:block">
                      détail
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>

            <div className="space-y-6">
              <div className="border border-ink bg-ink p-5 text-paper">
                <Mono className="text-signal">Méthode</Mono>
                <p className="mt-3 text-[13.5px] leading-relaxed text-paper/70">
                  Le score pondère la présence et le niveau de chaque compétence exigée, la durée d'expérience et la
                  localisation. Aucun modèle n'est entraîné sur des données réelles en phase front-end.
                </p>
                <div className="mt-4 space-y-2.5 font-mono text-[11px] text-paper/55">
                  <div className="flex justify-between border-b border-paper/20 pb-2"><span>compétences</span><span className="text-paper">60 %</span></div>
                  <div className="flex justify-between border-b border-paper/20 pb-2"><span>expérience</span><span className="text-paper">25 %</span></div>
                  <div className="flex justify-between"><span>localisation</span><span className="text-paper">15 %</span></div>
                </div>
              </div>
              <Panel n="R" title="Score global du profil">
                <div className="flex items-center gap-4">
                  <MatchRing value={84} size={84} />
                  <p className="text-[13.5px] leading-relaxed text-ink-3">
                    Votre profil est <strong className="text-ink">au-dessus de la médiane</strong> des étudiants de M1
                    Génie Logiciel de votre établissement (68).
                  </p>
                </div>
              </Panel>
            </div>
          </div>
        )}

        {active === "gap" && (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <Panel n="08.2" title="Écart entre votre profil et le marché">
              <div className="space-y-5">
                {[
                  ["Python", 82, 91],
                  ["Django REST", 68, 74],
                  ["PostgreSQL", 71, 85],
                  ["TypeScript", 64, 87],
                  ["Docker", 55, 78],
                  ["Kubernetes", 18, 66],
                ].map(([n, mine, req]) => {
                  const gap = (req as number) - (mine as number);
                  return (
                    <div key={n as string} className="border-b border-dotted border-ink/25 pb-4 last:border-0">
                      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-[15px] font-bold tracking-[-0.015em]">{n}</span>
                        <span className="flex items-center gap-3 font-mono text-[11.5px]">
                          <span className="text-signal-deep">acquis {mine}</span>
                          <span className="text-clay">requis {req}</span>
                          <span className={cx("border px-1.5 py-0.5", gap > 20 ? "border-signal bg-signal/12 text-signal-deep" : "border-ink/25 text-ink-3")}>
                            −{gap}
                          </span>
                        </span>
                      </div>
                      <div className="relative h-3 bg-paper-3">
                        <div className="absolute inset-y-0 left-0 bg-ink" style={{ width: `${mine as number}%` }} />
                        <div className="absolute inset-y-0 border-r-2 border-signal bg-signal/25" style={{ width: `${req as number}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 flex items-center gap-4 font-mono text-[11px] text-clay">
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 bg-ink" /> votre niveau</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 border-r-2 border-signal bg-signal/25" /> niveau requis</span>
              </div>
            </Panel>

            <div className="space-y-6">
              <Panel n="P" title="Plan de progression proposé">
                <ol className="space-y-3">
                  {[
                    ["Semaines 1-2", "Docker : conteneuriser une API existante"],
                    ["Semaines 3-6", "Kubernetes : MOOC + cluster local"],
                    ["Semaines 7-8", "Certification d'assaut sur le projet tutoré"],
                  ].map(([w, t]) => (
                    <li key={w} className="border-b border-dotted border-ink/25 pb-3 last:border-0">
                      <Mono className="text-clay">{w}</Mono>
                      <div className="text-[13.5px] leading-snug">{t}</div>
                    </li>
                  ))}
                </ol>
                <Btn size="sm" className="mt-4 w-full">Ajouter à mon plan</Btn>
              </Panel>
              <div className="border border-pont/40 bg-pont/8 p-4">
                <Mono className="text-pont">Gain estimé</Mono>
                <p className="mt-2 text-[14px] leading-relaxed">
                  Comblets les trois premiers écarts : <strong>+14 points</strong> de correspondance moyenne sur les
                  offres DevOps et Back-end.
                </p>
              </div>
            </div>
          </div>
        )}

        {active === "career" && (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <Panel n="08.3" title="Recommandations de parcours">
              <ul className="divide-y divide-dotted divide-ink/25">
                {recommendations.map((r) => (
                  <li key={r.title} className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <MatchRing value={r.match} size={58} stroke={5} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Tag tone={r.kind === "Offre" ? "signal" : "chalk"}>{r.kind}</Tag>
                        <span className="text-[15px] font-bold tracking-[-0.015em]">{r.title}</span>
                      </div>
                      <p className="mt-1 text-[13.5px] text-ink-3">{r.why}</p>
                    </div>
                    <Btn variant="outline" size="sm">Ouvrir</Btn>
                  </li>
                ))}
              </ul>
            </Panel>
            <div className="space-y-6">
              <Panel n="T" title="Trajectoires suggérées">
                {[
                  ["Ingénieure back-end", "92 %", "Python / Django, 6 mois de stage puis CDI"],
                  ["Développeuse full-stack", "84 %", "Renforcer TypeScript et l'accessibilité"],
                  ["Ingénieure DevOps", "61 %", "Nécessite Kubernetes et l'CI/CD avancé"],
                ].map(([t, p, d]) => (
                  <div key={t} className="border-b border-dotted border-ink/25 py-3.5 first:pt-0 last:border-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[14.5px] font-bold">{t}</span>
                      <span className="tnum font-mono text-[13px] text-signal-deep">{p}</span>
                    </div>
                    <p className="mt-1 text-[13px] text-ink-3">{d}</p>
                  </div>
                ))}
              </Panel>
            </div>
          </div>
        )}

        {active === "cv" && (
          <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
            <div className="space-y-6">
              <Panel n="08.4" title="Document analysé">
                <div className="border border-ink/15 bg-white/60 p-4">
                  <div className="text-[15px] font-extrabold">CV_Amina_Belkacem.pdf</div>
                  <Mono className="text-clay">version 4 · 2 pages · 184 ko</Mono>
                  <div className="mt-4 space-y-3">
                    <Bar label="Clarté" value={81} tone="signal" />
                    <Bar label="Mots-clés" value={64} tone="chalk" />
                    <Bar label="Impact chiffré" value={52} tone="chalk" />
                    <Bar label="Format" value={92} tone="pont" />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-3">
                    <Mono className="text-clay">Score global</Mono>
                    <span className="tnum text-[30px] font-extrabold leading-none">78<span className="text-[16px] text-clay">/100</span></span>
                  </div>
                </div>
                <Btn variant="outline" size="sm" className="mt-4 w-full">Téléverser un autre CV</Btn>
              </Panel>
            </div>

            <div className="space-y-6">
              <Panel n="S" title="Suggestions d'amélioration" flush>
                <ul>
                  {cvSuggestions.map((s, i) => (
                    <li key={s.label} className="flex gap-4 border-b border-dotted border-ink/25 p-4 last:border-0">
                      <span className="font-mono text-[11px] text-signal">{String(i + 1).padStart(2, "0")}</span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-[15px] font-bold tracking-[-0.015em]">{s.label}</span>
                          <span className="mono-label border border-pont/50 bg-pont/10 px-1.5 py-1 text-pont">{s.impact}</span>
                        </div>
                        <p className="mt-1.5 text-[13.5px] text-ink-3">{s.detail}</p>
                        <div className="mt-2.5 flex gap-2">
                          <button className="mono-label border border-ink/25 px-2.5 py-1.5 text-ink-3 hover:border-ink hover:bg-ink hover:text-paper">
                            Appliquer
                          </button>
                          <button className="mono-label px-2.5 py-1.5 text-clay hover:text-signal">Ignorer</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </Panel>
              <Panel n="E" title="Réécriture proposée — expérience 1">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="border border-ink/20 bg-paper-2/60 p-4">
                    <Mono className="text-clay">Avant</Mono>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink-3">
                      « Développement d'API pour le suivi des stages avec Django et PostgreSQL. »
                    </p>
                  </div>
                  <div className="border border-pont/40 bg-pont/8 p-4">
                    <Mono className="text-pont">Après</Mono>
                    <p className="mt-2 text-[13.5px] leading-relaxed">
                      « 4 endpoints Django REST livrés pour 120 dossiers de stage, 12 000 requêtes/jour, couverture de
                      tests 86 %. »
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Btn size="sm">Garder cette version</Btn>
                  <Btn variant="outline" size="sm">Régénérer</Btn>
                </div>
              </Panel>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
