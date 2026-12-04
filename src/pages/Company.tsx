import { useState } from "react";
import { Link } from "react-router-dom";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Check, Eye, Pause, Plus, Search, Trash2, X } from "lucide-react";
import { candidaturesByMonth, companyCandidates, offers } from "../data";
import { Btn, MatchRing, Mono, Panel, SectionHead, StatBand, Tag, cx } from "../components/ui";

const myOffers = [offers[0], offers[3], offers[9], offers[5]];

export default function Company({ view }: { view: "dashboard" | "offres" | "candidats" }) {
  const [pipeline, setPipeline] = useState(companyCandidates);
  const [q, setQ] = useState("");

  const filtered = pipeline.filter((c) => (c.name + c.school + c.city).toLowerCase().includes(q.toLowerCase()));

  if (view === "offres") return <CompanyOffers />;
  if (view === "candidats") return <CompanyCandidates candidates={filtered} q={q} setQ={setQ} onMove={(id, status) => setPipeline((p) => p.map((c) => (c.name === id ? { ...c, status } : c)))} />;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Mono className="text-signal">01 / Espace entreprise</Mono>
          <h1 className="display mt-2 text-[34px] sm:text-[44px]">Naval Digital Services.</h1>
          <p className="mt-2 text-[14.5px] text-ink-3">
            Compte vérifié depuis avril 2024 · Brest — 6 offres en ligne, 148 candidats suivis.
          </p>
        </div>
        <div className="flex gap-2">
          <Btn variant="outline" size="sm" to="/app/entreprise/candidats">Voir les candidats</Btn>
          <Btn size="sm"><Plus size={13} /> Publier une offre</Btn>
        </div>
      </div>

      <StatBand
        items={[
          { label: "Offres publiées", value: "6", sub: "2 clôturent cette semaine" },
          { label: "Candidatures reçues", value: "148", sub: "+32 sur 30 jours" },
          { label: "Profils consultés", value: "421", sub: "dont 87 portfolios" },
          { label: "Délai moyen de réponse", value: "6 j", sub: "moyenne plateforme : 9 j" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel n="A" title="Candidatures reçues — 7 derniers mois" action={<Mono className="text-clay">total 4 120</Mono>}>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={candidaturesByMonth} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(22,24,29,.12)" strokeDasharray="2 4" vertical={false} />
                  <XAxis dataKey="m" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={{ stroke: "rgba(22,24,29,.25)" }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={false} tickLine={false} width={44} />
                  <Tooltip
                    cursor={{ fill: "rgba(255,90,31,.08)" }}
                    contentStyle={{ background: "#16181d", border: "none", borderRadius: 0, fontSize: 12, fontFamily: "IBM Plex Mono", color: "#f2efe7" }}
                    labelStyle={{ color: "#ff5a1f" }}
                  />
                  <Bar dataKey="v" fill="#16181d" barSize={26} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel n="B" title="Offres en ligne" flush action={<Link to="/app/entreprise/offres" className="mono-label text-signal-deep hover:underline">Gérer →</Link>}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead className="bg-paper-2/70">
                  <tr className="border-b border-ink/20">
                    {["Réf.", "Intitulé", "Ville", "Candidatures", "Statut"].map((h) => (
                      <th key={h} className="mono-label px-4 py-2.5 text-clay">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {myOffers.map((o) => (
                    <tr key={o.id} className="border-b border-ink/15 last:border-0 hover:bg-paper-2/60">
                      <td className="px-4 py-3 font-mono text-[11.5px] text-clay">{o.ref}</td>
                      <td className="px-4 py-3 text-[13.5px] font-semibold">{o.title}</td>
                      <td className="px-4 py-3 text-[13px] text-ink-3">{o.city}</td>
                      <td className="px-4 py-3 font-mono text-[12px]">{o.applicants}</td>
                      <td className="px-4 py-3"><Tag tone={o.verified ? "pont" : "signal"}>{o.verified ? "en ligne" : "à modérer"}</Tag></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel n="C" title="Pipeline de recrutement">
            <ul className="space-y-3">
              {[
                ["Nouveaux dossiers", 12, 100, "bg-ink"],
                ["En revue", 8, 66, "bg-chalk"],
                ["Test technique", 4, 33, "bg-signal"],
                ["Entretiens", 3, 25, "bg-signal"],
                ["Offres émises", 1, 8, "bg-pont"],
              ].map(([l, n, pct, c]) => (
                <li key={l as string}>
                  <div className="mb-1 flex items-baseline justify-between">
                    <span className="text-[13.5px] font-semibold">{l}</span>
                    <span className="tnum font-mono text-[12px] text-ink-3">{n}</span>
                  </div>
                  <div className="h-2 bg-paper-3">
                    <div className={cx("h-full growbar", c as string)} style={{ width: `${pct as number}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel n="D" title="Compétences les plus demandées">
            <ul className="space-y-2.5">
              {[["Python", 92], ["Docker", 74], ["PostgreSQL", 68], ["Django REST", 61], ["Kubernetes", 38]].map(([s, v]) => (
                <li key={s as string}>
                  <div className="mb-1 flex items-baseline justify-between text-[13.5px]">
                    <span className="font-semibold">{s}</span>
                    <span className="tnum font-mono text-[11.5px] text-clay">{v}</span>
                  </div>
                  <div className="h-1.5 bg-paper-3">
                    <div className="h-full growbar bg-signal" style={{ width: `${v as number}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function CompanyOffers() {
  const [rows, setRows] = useState(myOffers.map((o) => ({ ...o, state: o.verified ? "En ligne" : "Brouillon" })));

  return (
    <div className="space-y-6">
      <SectionHead
        n="02 / Mes offres"
        title="Publication et suivi"
        hint={`${rows.length} offres · 1 brouillon`}
        action={<Btn size="sm"><Plus size={13} /> Nouvelle offre</Btn>}
      />

      <div className="overflow-x-auto border border-ink/15 bg-paper">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-paper-2/70">
            <tr className="border-b border-ink/20">
              {["Réf.", "Intitulé", "Contrat", "Ville", "Candidatures", "Clôture", "Statut", "Actions"].map((h) => (
                <th key={h} className="mono-label px-4 py-3 text-clay">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} className="border-b border-ink/15 last:border-0 hover:bg-paper-2/60">
                <td className="px-4 py-3.5 font-mono text-[11.5px] text-clay">{r.ref}</td>
                <td className="px-4 py-3.5">
                  <Link to={`/app/offres/${r.id}`} className="text-[13.5px] font-semibold hover:text-signal-deep">{r.title}</Link>
                </td>
                <td className="px-4 py-3.5"><Tag>{r.contract}</Tag></td>
                <td className="px-4 py-3.5 text-[13px] text-ink-3">{r.city}</td>
                <td className="px-4 py-3.5 font-mono text-[12px]">{r.applicants}</td>
                <td className="px-4 py-3.5 font-mono text-[11.5px] text-ink-3">{r.deadline}</td>
                <td className="px-4 py-3.5">
                  <Tag tone={r.state === "En ligne" ? "pont" : "signal"}>{r.state}</Tag>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex gap-1.5">
                    <button className="border border-ink/25 p-1.5 text-ink-3 hover:border-ink hover:text-ink" aria-label="Voir"><Eye size={13} /></button>
                    <button
                      onClick={() => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, state: x.state === "En ligne" ? "Suspendue" : "En ligne" } : x)))}
                      className="border border-ink/25 p-1.5 text-ink-3 hover:border-signal hover:text-signal"
                      aria-label="Suspendre"
                    >
                      <Pause size={13} />
                    </button>
                    <button
                      onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}
                      className="border border-ink/25 p-1.5 text-ink-3 hover:border-signal-deep hover:text-signal-deep"
                      aria-label="Supprimer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="px-6 py-14 text-center">
            <p className="text-[16px] font-bold">Aucune offre</p>
            <p className="mt-1.5 text-[13.5px] text-ink-3">Publiez votre première offre pour recevoir des candidatures.</p>
            <Btn size="sm" className="mt-5"><Plus size={13} /> Publier une offre</Btn>
          </div>
        )}
      </div>

      <Panel n="A" title="Formulaire de publication — aperçu">
        <div className="grid gap-4 sm:grid-cols-2">
          {["Intitulé du poste", "Ville", "Type de contrat", "Durée", "Rémunération", "Date de clôture"].map((l) => (
            <label key={l} className="block">
              <Mono className="mb-1.5 block text-ink-3">{l}</Mono>
              <input
                placeholder={l === "Intitulé du poste" ? "Stage développement Back-end" : ""}
                className="w-full border border-ink/25 bg-white/70 px-3 py-2.5 text-[14px] placeholder:text-clay focus:border-ink focus:outline-none"
              />
            </label>
          ))}
          <label className="block sm:col-span-2">
            <Mono className="mb-1.5 block text-ink-3">Compétences recherchées</Mono>
            <div className="flex flex-wrap gap-1.5 border border-ink/25 bg-white/70 p-2.5">
              {["Python", "Django REST", "PostgreSQL", "Docker"].map((s) => (
                <span key={s} className="mono-label flex items-center gap-1.5 border border-ink/25 bg-paper px-2 py-1.5">
                  {s} <X size={10} className="text-clay" />
                </span>
              ))}
              <input placeholder="ajouter…" className="min-w-[100px] flex-1 bg-transparent px-1 text-[13px] placeholder:text-clay focus:outline-none" />
            </div>
          </label>
        </div>
        <div className="mt-4 flex gap-2">
          <Btn size="sm">Publier l'offre</Btn>
          <Btn variant="outline" size="sm">Enregistrer le brouillon</Btn>
        </div>
      </Panel>
    </div>
  );
}

function CompanyCandidates({
  candidates,
  q,
  setQ,
  onMove,
}: {
  candidates: typeof companyCandidates;
  q: string;
  setQ: (v: string) => void;
  onMove: (name: string, status: string) => void;
}) {
  return (
    <div className="space-y-6">
      <SectionHead n="03 / Candidats" title="Recherche et décision" hint={`${candidates.length} profils`} />

      <div className="flex items-center gap-0 border border-ink bg-white/70 focus-within:border-ink">
        <Search size={16} className="ml-4 shrink-0 text-clay" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Nom, école, ville…"
          className="w-full bg-transparent px-3 py-3 text-[15px] placeholder:text-clay focus:outline-none"
        />
      </div>

      <ul className="grid gap-4 lg:grid-cols-2">
        {candidates.map((c) => (
          <li key={c.name} className="border border-ink/15 bg-paper p-4 transition-colors hover:border-ink">
            <div className="flex items-start gap-4">
              <MatchRing value={c.match} size={62} stroke={5} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[16px] font-extrabold tracking-[-0.02em]">{c.name}</span>
                  <Tag tone={c.status === "Nouveau" ? "ink" : c.status === "Écarté" ? "neutral" : "signal"}>{c.status}</Tag>
                </div>
                <div className="mt-0.5 font-mono text-[11.5px] text-clay">{c.school}</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {c.skills.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-dotted border-ink/25 pt-3">
                  <button onClick={() => onMove(c.name, "Entretien")} className="mono-label flex items-center gap-1 border border-ink bg-ink px-2.5 py-1.5 text-paper hover:bg-signal hover:border-signal">
                    <Check size={11} /> Programmer entretien
                  </button>
                  <button onClick={() => onMove(c.name, "Écarté")} className="mono-label flex items-center gap-1 border border-ink/25 px-2.5 py-1.5 text-ink-3 hover:border-signal-deep hover:text-signal-deep">
                    <X size={11} /> Écarter
                  </button>
                  <span className="mono-label px-1 py-1.5 text-clay">{c.city}</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {candidates.length === 0 && (
        <div className="border border-dashed border-ink/30 bg-paper-2/50 px-6 py-14 text-center">
          <p className="text-[16px] font-bold">Aucun profil ne correspond</p>
          <p className="mt-1.5 text-[13.5px] text-ink-3">Essayez un autre nom, une autre école ou une autre ville.</p>
        </div>
      )}
    </div>
  );
}
