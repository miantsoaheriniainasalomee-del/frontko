import { useState } from "react";
import { Plus, Sparkles, Trash2, TrendingUp } from "lucide-react";
import { skills } from "../../data";
import { Bar, Btn, MatchRing, Mono, Panel, SectionHead, Tag, cx } from "../../components/ui";

const cats = ["Toutes", "Technique", "Comportementale", "Outils"] as const;

export default function Skills() {
  const [cat, setCat] = useState<(typeof cats)[number]>("Toutes");
  const [levels, setLevels] = useState<Record<string, number>>(() =>
    Object.fromEntries(skills.map((s) => [s.name, s.level])),
  );
  const [added, setAdded] = useState<string | null>(null);

  const list = skills.filter((s) => cat === "Toutes" || s.cat === cat);
  const gaps = [...skills]
    .map((s) => ({ ...s, gap: Math.max(0, s.demand - s.level) }))
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 4);

  return (
    <div className="space-y-7">
      <SectionHead
        n="03 / Gestion des compétences"
        title="Niveaux de maîtrise et écarts de marché"
        hint={`${skills.length} compétences · ${cats.length - 1} catégories`}
        action={
          <div className="flex gap-2">
            <Btn variant="outline" size="sm" onClick={() => setAdded("formulaire")}>
              <Plus size={13} /> Ajouter
            </Btn>
            <Btn size="sm">
              <Sparkles size={13} /> Évaluer par l'IA
            </Btn>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_330px]">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cx(
                  "mono-label border px-3 py-2 transition-colors",
                  cat === c ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink-3 hover:border-ink",
                )}
              >
                {c}
              </button>
            ))}
            <span className="ml-auto font-mono text-[11px] text-clay">{list.length} affichées</span>
          </div>

          {added === "formulaire" && (
            <div className="flex flex-wrap items-end gap-3 border border-signal bg-signal/8 p-4">
              <label className="flex-1">
                <Mono className="mb-1.5 block text-signal-deep">Nouvelle compétence</Mono>
                <input
                  autoFocus
                  placeholder="Ex. Kubernetes, Rust, tests d'accessibilité…"
                  className="w-full border border-ink/25 bg-white px-3 py-2.5 text-[14px] placeholder:text-clay focus:border-ink focus:outline-none"
                />
              </label>
              <label>
                <Mono className="mb-1.5 block text-signal-deep">Niveau initial</Mono>
                <select className="border border-ink/25 bg-white px-3 py-2.5 text-[14px] focus:border-ink focus:outline-none">
                  {[20, 40, 60, 80].map((n) => (
                    <option key={n}>{n} / 100</option>
                  ))}
                </select>
              </label>
              <Btn size="sm" onClick={() => setAdded(null)}>Ajouter</Btn>
              <Btn variant="ghost" size="sm" onClick={() => setAdded(null)}>Annuler</Btn>
            </div>
          )}

          <Panel n="A" title="Répertoire des compétences" flush>
            <ul>
              {list.map((s) => (
                <li key={s.name} className="border-b border-dotted border-ink/25 px-4 py-4 last:border-0 hover:bg-paper-2/50">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-bold tracking-[-0.015em]">{s.name}</span>
                        <Tag tone={s.cat === "Technique" ? "chalk" : s.cat === "Outils" ? "signal" : "pont"}>{s.cat}</Tag>
                        {s.cert && <Tag tone="pont">certifiée</Tag>}
                      </span>
                      <span className="mt-2 block">
                        <Bar
                          label={`Maîtrise ${levels[s.name]} / 100`}
                          value={levels[s.name]}
                          tone={levels[s.name] >= 70 ? "signal" : levels[s.name] >= 40 ? "ink" : "chalk"}
                          hint={`· marché ${s.demand}`}
                        />
                      </span>
                    </span>
                    <span className="flex w-full items-center gap-2 sm:w-auto">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={levels[s.name]}
                        onChange={(e) => setLevels((l) => ({ ...l, [s.name]: Number(e.target.value) }))}
                        className="h-1 w-full cursor-pointer appearance-none bg-paper-3 accent-[#ff5a1f] sm:w-32"
                        aria-label={`Niveau ${s.name}`}
                      />
                      <button
                        onClick={() => setLevels((l) => ({ ...l, [s.name]: Math.max(0, l[s.name] - 10) }))}
                        className="border border-ink/20 p-1.5 text-clay transition-colors hover:border-signal hover:text-signal"
                        aria-label={`Retirer 10 points à ${s.name}`}
                      >
                        <Trash2 size={12} />
                      </button>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <div className="border border-ink bg-ink p-5 text-paper">
            <Mono className="text-signal">Skill Gap Analysis</Mono>
            <p className="mt-3 text-[15px] leading-relaxed text-paper/80">
              Votre profil couvre <strong className="text-signal">76 %</strong> des compétences les plus demandées sur
              les offres que vous consultez.
            </p>
            <div className="mt-4 flex items-center gap-4">
              <MatchRing value={76} size={66} stroke={5} />
              <div className="font-mono text-[11px] leading-relaxed text-paper/55">
                échantillon : 148 offres
                <br />
                stage & alternance · 12 mois
              </div>
            </div>
          </div>

          <Panel n="B" title="Écarts prioritaires">
            <ul className="space-y-4">
              {gaps.map((g) => (
                <li key={g.name}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[14px] font-semibold">{g.name}</span>
                    <Mono className="text-signal-deep">−{g.gap} pts</Mono>
                  </div>
                  <div className="mt-1.5">
                    <Bar label="" value={g.level} tone="chalk" hint={`requis ${g.demand}`} />
                  </div>
                </li>
              ))}
            </ul>
            <Btn size="sm" className="mt-5 w-full" to="/app/ia">
              Voir les recommandations
            </Btn>
          </Panel>

          <Panel n="C" title="Répartition">
            {(["Technique", "Comportementale", "Outils"] as const).map((c) => {
              const n = skills.filter((s) => s.cat === c).length;
              const pct = Math.round((n / skills.length) * 100);
              return (
                <div key={c} className="mb-3.5 last:mb-0">
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="text-[13.5px] font-semibold">{c}</span>
                    <span className="tnum font-mono text-[12px] text-ink-3">
                      {n} · {pct}%
                    </span>
                  </div>
                  <div className="h-2 bg-paper-3">
                    <div
                      className={cx("h-full growbar", c === "Technique" ? "bg-ink" : c === "Outils" ? "bg-signal" : "bg-pont")}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="mt-4 flex items-center gap-2 border-t border-ink/15 pt-3">
              <TrendingUp size={13} className="text-pont" />
              <span className="font-mono text-[11px] text-clay">+2 compétences ajoutées ce mois-ci</span>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
