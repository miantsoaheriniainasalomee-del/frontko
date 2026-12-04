import { useState } from "react";
import { ExternalLink, GitBranch, Plus, Trash2 } from "lucide-react";
import { Btn, Img, Mono, Panel, SectionHead, Tag, cx } from "../../components/ui";

const projects = [
  {
    id: 1,
    title: "StageLink — suivi des conventions",
    year: "2026",
    role: "Développeuse back-end + design de la base",
    stack: ["Django REST", "PostgreSQL", "React"],
    desc: "Application de suivi des conventions de stage pour 4 filières : dépôt, validation tutorat, alertes d'échéance. 120 dossiers traités en avant-première.",
    metrics: [["120", "dossiers"], ["4", "endpoints"], ["86%", "couverture de tests"]],
    image: "images/portfolio.jpg",
    link: "github.com/aminabelkacem/stagelink",
  },
  {
    id: 2,
    title: "Atelier Python — plateforme de TP",
    year: "2025",
    role: "Projet tutoré · binôme de 2",
    stack: ["Python", "Flask", "Docker"],
    desc: "Exécution de devoirs Python en bac à sable pour 300 étudiants, correction automatique par tests unitaires et tableau de bord enseignant.",
    metrics: [["300", "utilisateurs"], ["1,2 k", "corrections/mois"]],
    image: "images/atelier.jpg",
    link: "github.com/aminabelkacem/atelier-python",
  },
  {
    id: 3,
    title: "OpenCampus — site de l'association",
    year: "2024 — 2025",
    role: "Responsable technique bénévole",
    stack: ["React", "TypeScript", "Tailwind"],
    desc: "Refonte du site et des inscriptions aux ateliers. Passage de 40 à 300 participants par an grâce au formulaire en ligne et aux relances automatiques.",
    metrics: [["+650%", "inscriptions"], ["98", "score Lighthouse"]],
    image: "images/campus.jpg",
    link: "opencampus-lille.fr",
  },
];

export default function Portfolio() {
  const [view, setView] = useState<"grille" | "liste">("grille");
  const [hidden, setHidden] = useState<number[]>([]);

  return (
    <div className="space-y-7">
      <SectionHead
        n="04 / Portfolio"
        title="Projets et réalisations"
        hint="3 projets · 1 brouillon"
        action={
          <div className="flex gap-2">
            <div className="flex border border-ink/25">
              {(["grille", "liste"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={cx("mono-label px-3 py-2 transition-colors", view === v ? "bg-ink text-paper" : "text-ink-3 hover:text-ink")}
                >
                  {v}
                </button>
              ))}
            </div>
            <Btn size="sm"><Plus size={13} /> Nouveau projet</Btn>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className={cx(view === "grille" ? "grid gap-6 sm:grid-cols-2" : "space-y-6")}>
          {projects
            .filter((p) => !hidden.includes(p.id))
            .map((p) => (
              <article
                key={p.id}
                className={cx(
                  "group flex flex-col border border-ink/15 bg-paper transition-all hover:border-ink hover:hard-shadow-sm",
                  view === "liste" && "sm:flex-row",
                )}
              >
                <div className={cx("relative overflow-hidden bg-ink", view === "grille" ? "aspect-[16/10]" : "sm:w-[240px] sm:shrink-0")}>
                  <Img src={p.image} alt={`Illustration du projet ${p.title}`} className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-0 top-0 bg-ink px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-paper">
                    {p.year}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-[17px] font-extrabold tracking-[-0.025em]">{p.title}</h3>
                  <Mono className="mt-1 block text-signal-deep">{p.role}</Mono>
                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-ink-3">{p.desc}</p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-end gap-4 border-t border-dotted border-ink/25 pt-3">
                    {p.metrics.map(([v, l]) => (
                      <div key={l}>
                        <div className="tnum text-[19px] font-extrabold leading-none">{v}</div>
                        <Mono className="text-clay">{l}</Mono>
                      </div>
                    ))}
                    <span className="ml-auto flex items-center gap-3">
                      <a href="#!" className="mono-label flex items-center gap-1 text-ink-3 hover:text-signal">
                        <ExternalLink size={11} /> Lien
                      </a>
                      <a href="#!" className="mono-label flex items-center gap-1 text-ink-3 hover:text-signal">
                        <GitBranch size={11} /> Code
                      </a>
                      <button
                        onClick={() => setHidden((h) => [...h, p.id])}
                        className="text-clay transition-colors hover:text-signal-deep"
                        aria-label="Masquer le projet"
                      >
                        <Trash2 size={13} />
                      </button>
                    </span>
                  </div>
                </div>
              </article>
            ))}
        </div>

        <div className="space-y-6">
          <Panel n="A" title="Visibilité du portfolio">
            <ul className="space-y-3">
              {projects.map((p) => (
                <li key={p.id} className="flex items-center justify-between border-b border-dotted border-ink/25 pb-2.5 text-[13.5px] last:border-0">
                  <span className="truncate pr-2">{p.title}</span>
                  <input type="checkbox" defaultChecked className="h-3.5 w-3.5 shrink-0 accent-[#ff5a1f]" aria-label={`Visibilité ${p.title}`} />
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-clay">
              Le lien public du portfolio est partagé dans vos candidatures et votre CV.
            </p>
          </Panel>

          <Panel n="B" title="Lien public">
            <div className="border border-ink/20 bg-paper-2 px-3 py-2.5 font-mono text-[12px] text-ink-3">
              campusbridge.fr/p/amina.belkacem
            </div>
            <div className="mt-3 flex gap-2">
              <Btn variant="outline" size="sm" className="flex-1">Copier</Btn>
              <Btn variant="outline" size="sm" className="flex-1">Ouvrir</Btn>
            </div>
          </Panel>

          <Panel n="C" title="Recommandation IA">
            <p className="text-[13.5px] leading-relaxed text-ink-3">
              Ajoutez une capture d'écran à <strong>Atelier Python</strong> : les projets avec visuel reçoivent{" "}
              <strong className="text-signal-deep">2,3 fois</strong> plus de consultations.
            </p>
            <Btn size="sm" className="mt-4 w-full" to="/app/ia">Ouvrir le centre IA</Btn>
          </Panel>
        </div>
      </div>
    </div>
  );
}
