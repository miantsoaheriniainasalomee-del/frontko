import { useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, FileCheck2, Search } from "lucide-react";
import { insertion, students } from "../data";
import { Bar, Btn, Img, Mono, Panel, SectionHead, StatBand, Status, Tag, cx } from "../components/ui";

const partners = [
  { name: "Naval Digital Services", city: "Brest", sector: "Défense / numérique", stages: 8, convention: "Cadre" },
  { name: "Decathlon", city: "Lille", sector: "Retail", stages: 12, convention: "Cadre" },
  { name: "Dassault Systèmes", city: "Vélizy", sector: "Logiciel", stages: 6, convention: "Cadre" },
  { name: "OVHcloud", city: "Roubaix", sector: "Cloud", stages: 5, convention: "À renouveler" },
  { name: "Studio Kerguelen", city: "Lille", sector: "Agence web", stages: 2, convention: "En cours" },
];

export default function University({ view }: { view: "dashboard" | "stages" | "partenaires" }) {
  const [q, setQ] = useState("");
  const rows = students.filter((s) => (s.name + s.filiere + s.company).toLowerCase().includes(q.toLowerCase()));

  if (view === "stages") return <Stages rows={rows} q={q} setQ={setQ} />;
  if (view === "partenaires") return <Partners />;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Mono className="text-signal">01 / Espace université</Mono>
          <h1 className="display mt-2 text-[34px] sm:text-[44px]">Université de Lille.</h1>
          <p className="mt-2 text-[14.5px] text-ink-3">
            642 étudiants inscrits · 3 filières · suivi des stages et de l'insertion professionnelle.
          </p>
        </div>
        <div className="flex gap-2">
          <Btn variant="outline" size="sm">Exporter le rapport</Btn>
          <Btn size="sm"><FileCheck2 size={13} /> Nouvelle convention</Btn>
        </div>
      </div>

      <StatBand
        items={[
          { label: "Étudiants suivis", value: "642", sub: "M1 et M2 · 3 filières" },
          { label: "Stages en cours", value: "412", sub: "64 % de la promotion" },
          { label: "Conventions à traiter", value: "38", sub: "dont 9 en retard" },
          { label: "Taux d'insertion 2025", value: "85 %", sub: "+4 pts vs 2024" },
        ]}
      />

      {/* bandeau campus */}
      <div className="relative overflow-hidden border border-ink bg-ink">
        <Img
          src="images/campus.jpg"
          alt="Vue aérienne du campus universitaire en début de soirée"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25" />
        <div className="relative flex flex-wrap items-end justify-between gap-6 p-6 sm:p-8">
          <div>
            <Mono className="text-signal">Campus · UFR Sciences et technologies</Mono>
            <p className="display mt-3 max-w-[20ch] text-[28px] text-paper sm:text-[36px]">
              642 dossiers, une seule chaîne de suivi.
            </p>
          </div>
          <div className="flex gap-6 border-l border-paper/25 pl-6">
            {[
              ["412", "stages en cours"],
              ["38", "conventions"],
              ["85 %", "insertion"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="tnum text-[26px] font-extrabold leading-none text-paper">{v}</div>
                <Mono className="text-paper/55">{l}</Mono>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel n="A" title="Taux d'insertion professionnelle — 5 promotions" action={<Mono className="text-clay">en % en poste à 6 mois</Mono>}>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={insertion} margin={{ top: 8, right: 10, left: -22, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(22,24,29,.12)" strokeDasharray="2 4" vertical={false} />
                  <XAxis dataKey="year" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={{ stroke: "rgba(22,24,29,.25)" }} tickLine={false} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={false} tickLine={false} width={44} />
                  <Tooltip
                    contentStyle={{ background: "#16181d", border: "none", borderRadius: 0, fontSize: 12, fontFamily: "IBM Plex Mono", color: "#f2efe7" }}
                    labelStyle={{ color: "#ff5a1f" }}
                  />
                  <Line type="monotone" dataKey="taux" stroke="#ff5a1f" strokeWidth={2.5} dot={{ r: 4, fill: "#16181d", strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-2 border-t border-ink/15 pt-3">
              {insertion.map((i) => (
                <div key={i.year} className="text-center">
                  <div className="tnum text-[15px] font-extrabold">{i.taux}%</div>
                  <Mono className="text-clay">{i.year}</Mono>
                </div>
              ))}
            </div>
          </Panel>

          <Panel n="B" title="Stages à traiter en priorité" flush>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead className="bg-paper-2/70">
                  <tr className="border-b border-ink/20">
                    {["Étudiant", "Filière", "Entreprise", "Tuteur", "Convention"].map((h) => (
                      <th key={h} className="mono-label px-4 py-2.5 text-clay">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {students.slice(0, 5).map((s) => (
                    <tr key={s.name} className="border-b border-ink/15 last:border-0 hover:bg-paper-2/60">
                      <td className="px-4 py-3 text-[13.5px] font-semibold">{s.name}</td>
                      <td className="px-4 py-3 text-[13px] text-ink-3">{s.filiere}</td>
                      <td className="px-4 py-3 text-[13px] text-ink-3">{s.company}</td>
                      <td className="px-4 py-3 font-mono text-[11.5px] text-clay">{s.tutor}</td>
                      <td className="px-4 py-3"><Status value={s.convention} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <div className="border border-signal bg-signal/8 p-4">
            <div className="flex items-center gap-2 text-signal-deep">
              <AlertTriangle size={15} />
              <Mono>9 conventions en retard</Mono>
            </div>
            <p className="mt-2.5 text-[13.5px] leading-relaxed">
              Les étudiants suivants n'ont pas encore déposé leur convention signée : Fatou Ndiaye, Yanis Boukhalfa et
              7 autres.
            </p>
            <Btn variant="outline" size="sm" className="mt-4">Envoyer un rappel</Btn>
          </div>

          <Panel n="C" title="Répartition des filières">
            {[
              ["M1 Génie Logiciel", 248, 39],
              ["M2 Systèmes intégrés", 196, 31],
              ["M1 Data Science", 198, 30],
            ].map(([l, n, pct]) => (
              <div key={l as string} className="mb-3.5 last:mb-0">
                <div className="mb-1.5 flex items-baseline justify-between">
                  <span className="text-[13.5px] font-semibold">{l}</span>
                  <span className="tnum font-mono text-[12px] text-ink-3">{n} · {pct}%</span>
                </div>
                <div className="h-2 bg-paper-3">
                  <div className="h-full growbar bg-ink" style={{ width: `${pct as number}%` }} />
                </div>
              </div>
            ))}
            <div className="mt-4 border-t border-ink/15 pt-3">
              <Bar label="Dossiers complétés (moyenne)" value={78} tone="signal" />
            </div>
          </Panel>

          <Panel n="D" title="Insertion par secteur — promo 2025">
            <ul className="space-y-2.5">
              {[["Développement logiciel", 38], ["Data & IA", 22], ["Réseaux & cloud", 17], ["Conseil", 13], ["Autres", 10]].map(([s, v]) => (
                <li key={s as string} className="flex items-center gap-3">
                  <span className="w-[150px] shrink-0 text-[13px]">{s}</span>
                  <span className="h-2 flex-1 bg-paper-3">
                    <span className="block h-full growbar bg-pont" style={{ width: `${v as number}%` }} />
                  </span>
                  <span className="tnum w-9 text-right font-mono text-[11.5px] text-ink-3">{v}%</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Stages({ rows, q, setQ }: { rows: typeof students; q: string; setQ: (v: string) => void }) {
  const [only, setOnly] = useState("Tous");
  const list = rows.filter((s) =>
    only === "Tous" ? true : only === "En stage" ? s.status.includes("stage") || s.status === "Stage validé" : s.status === "En recherche",
  );

  return (
    <div className="space-y-6">
      <SectionHead n="02 / Stages & conventions" title="Suivi des étudiants" hint={`${list.length} dossiers affichés`} />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-[260px] flex-1 items-center gap-0 border border-ink bg-white/70 focus-within:border-ink">
          <Search size={15} className="ml-3.5 shrink-0 text-clay" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Étudiant, filière, entreprise…" className="w-full bg-transparent px-3 py-2.5 text-[14px] placeholder:text-clay focus:outline-none" />
        </div>
        <div className="flex border border-ink/25">
          {["Tous", "En stage", "En recherche"].map((f) => (
            <button key={f} onClick={() => setOnly(f)} className={cx("mono-label px-3 py-2.5 transition-colors", only === f ? "bg-ink text-paper" : "text-ink-3 hover:bg-paper-2")}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border border-ink/15 bg-paper">
        <table className="w-full min-w-[880px] text-left">
          <thead className="bg-paper-2/70">
            <tr className="border-b border-ink/20">
              {["Étudiant", "Filière", "Promotion", "Statut", "Entreprise", "Convention", "Tuteur", "Action"].map((h) => (
                <th key={h} className="mono-label px-4 py-3 text-clay">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.name} className="border-b border-ink/15 last:border-0 hover:bg-paper-2/60">
                <td className="px-4 py-3.5 text-[13.5px] font-semibold">{s.name}</td>
                <td className="px-4 py-3.5 text-[13px] text-ink-3">{s.filiere}</td>
                <td className="px-4 py-3.5 font-mono text-[11.5px] text-clay">{s.promo}</td>
                <td className="px-4 py-3.5"><Status value={s.status} /></td>
                <td className="px-4 py-3.5 text-[13px] text-ink-3">{s.company}</td>
                <td className="px-4 py-3.5"><Status value={s.convention} /></td>
                <td className="px-4 py-3.5 font-mono text-[11.5px] text-clay">{s.tutor}</td>
                <td className="px-4 py-3.5">
                  <button className="mono-label border border-ink/25 px-2.5 py-1.5 text-ink-3 transition-colors hover:border-ink hover:bg-ink hover:text-paper">
                    ouvrir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && (
          <div className="px-6 py-14 text-center">
            <p className="text-[16px] font-bold">Aucun dossier ne correspond</p>
            <p className="mt-1.5 text-[13.5px] text-ink-3">Modifiez la recherche ou le filtre de statut.</p>
          </div>
        )}
      </div>

      <Panel n="A" title="Légende des statuts" className="max-w-3xl">
        <div className="flex flex-wrap gap-2">
          {["En stage", "Stage validé", "Recherche", "Signée", "En attente", "Brouillon"].map((s) => (
            <span key={s} className="flex items-center gap-2">
              <Status value={s} />
            </span>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Partners() {
  return (
    <div className="space-y-6">
      <SectionHead n="03 / Entreprises partenaires" title="Réseau de stage de l'établissement" hint={`${partners.length} conventions cadre`} action={<Btn size="sm">Ajouter une entreprise</Btn>} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((p, i) => (
          <article key={p.name} className="group border border-ink/15 bg-paper p-4 transition-all hover:border-ink hover:hard-shadow-sm">
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center border border-ink/20 bg-white font-mono text-[13px] font-semibold">
                {p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </span>
              <Mono className="text-clay">{String(i + 1).padStart(2, "0")}</Mono>
            </div>
            <h3 className="mt-3 text-[16px] font-extrabold tracking-[-0.025em]">{p.name}</h3>
            <div className="mt-1 font-mono text-[11.5px] text-clay">{p.sector} · {p.city}</div>
            <div className="mt-4 flex items-end justify-between border-t border-dotted border-ink/25 pt-3">
              <div>
                <div className="tnum text-[22px] font-extrabold leading-none">{p.stages}</div>
                <Mono className="text-clay">stages / an</Mono>
              </div>
              <Tag tone={p.convention === "Cadre" ? "pont" : p.convention === "En cours" ? "signal" : "neutral"}>{p.convention}</Tag>
            </div>
          </article>
        ))}
      </div>

      <Panel n="A" title="Conventions cadre — échéances">
        <ul className="divide-y divide-dotted divide-ink/25">
          {partners.map((p) => (
            <li key={p.name} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
              <span className="text-[14px] font-semibold">{p.name}</span>
              <span className="flex items-center gap-4">
                <Mono className="text-clay">renouvellement {p.convention === "À renouveler" ? "immédiat" : "déc. 2026"}</Mono>
                <button className="mono-label border border-ink/25 px-2.5 py-1.5 text-ink-3 hover:border-ink hover:bg-ink hover:text-paper">
                  contacter
                </button>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
