import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Ban, Check, PauseCircle, Search, ShieldCheck, Undo2 } from "lucide-react";
import { adminCompanies, candidaturesByMonth, globalStats, insertion, offers } from "../data";
import { Btn, CountUp, Mono, Panel, SectionHead, StatBand, Tag, cx } from "../components/ui";

const accounts = [
  { name: "Amina Belkacem", email: "amina.belkacem@etudiant.fr", role: "Étudiant", org: "Université de Lille", since: "03/2026", status: "Actif" },
  { name: "Naval Digital Services", email: "recrutement@naval-digital.fr", role: "Entreprise", org: "Brest", since: "04/2024", status: "Vérifié" },
  { name: "Marie Ferrand", email: "m.ferrand@univ-lille.fr", role: "Université", org: "Université de Lille", since: "01/2024", status: "Actif" },
  { name: "Studio Kerguelen", email: "hello@kerguelen.fr", role: "Entreprise", org: "Lille", since: "11/2025", status: "Suspendu" },
  { name: "Thomas Renaud", email: "t.renaud@etudiant.fr", role: "Étudiant", org: "INSA Lyon", since: "02/2026", status: "Actif" },
  { name: "Yanis Boukhalfa", email: "y.boukhalfa@etudiant.fr", role: "Étudiant", org: "Université de Lille", since: "03/2026", status: "En attente" },
];

const moderationQueue = [
  { ref: "CB-2441", title: "Stage community manager (6 mois)", company: "Studio Kerguelen", city: "Lille", flags: ["Salaire non renseigné", "Compte non vérifié"] },
  { ref: "CB-2439", title: "Alternance développeur full-stack", company: "Agence Nova", city: "Paris", flags: ["Offre en doublon"] },
  { ref: "CB-2436", title: "Stage marketing digital", company: "Back Market", city: "Bordeaux", flags: ["Domaine incohérent"] },
];

export default function Admin({ view }: { view: "vue" | "comptes" | "entreprises" | "moderation" | "stats" }) {
  if (view === "comptes") return <Accounts />;
  if (view === "entreprises") return <Companies />;
  if (view === "moderation") return <Moderation />;
  if (view === "stats") return <Stats />;
  return <Overview />;
}

function Overview() {
  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Mono className="text-signal">01 / Administration générale</Mono>
          <h1 className="display mt-2 text-[34px] sm:text-[44px]">Vue globale de la plateforme.</h1>
          <p className="mt-2 text-[14.5px] text-ink-3">Dernière synchronisation : aujourd'hui à 09 h 12 · environnement de démonstration.</p>
        </div>
        <div className="flex gap-2">
          <Btn variant="outline" size="sm">Journal d'activité</Btn>
          <Btn size="sm">Configurer la plateforme</Btn>
        </div>
      </div>

      <div className="grid gap-0 border border-ink bg-ink text-paper sm:grid-cols-2 lg:grid-cols-4">
        {globalStats.map((s, i) => (
          <div key={s.label} className={cx("px-5 py-7", i > 0 && "border-t border-paper/20 sm:border-t-0 sm:border-l", i === 2 && "lg:border-l")}>
            <Mono className="text-paper/50">{s.label}</Mono>
            <div className="mt-3 text-[40px] font-extrabold leading-none tracking-[-0.045em]">
              <CountUp to={s.value} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel n="A" title="Candidatures traitées — 7 mois" action={<Mono className="text-clay">28 716 au total</Mono>}>
            <div className="h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={candidaturesByMonth} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff5a1f" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#ff5a1f" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(22,24,29,.12)" strokeDasharray="2 4" vertical={false} />
                  <XAxis dataKey="m" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={{ stroke: "rgba(22,24,29,.25)" }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={false} tickLine={false} width={44} />
                  <Tooltip contentStyle={{ background: "#16181d", border: "none", borderRadius: 0, fontSize: 12, fontFamily: "IBM Plex Mono", color: "#f2efe7" }} labelStyle={{ color: "#ff5a1f" }} />
                  <Area type="monotone" dataKey="v" stroke="#16181d" strokeWidth={2} fill="url(#ga)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel n="B" title="Activité récente" flush>
            <ul>
              {[
                ["09:12", "Système", "Sauvegarde quotidienne terminée (412 Mo)", "pont"],
                ["08:47", "Modération", "Offre CB-2441 signalée par un étudiant", "signal"],
                ["08:15", "Entreprise", "Doctolib a publié 2 nouvelles offres", "chalk"],
                ["Hier 18:02", "Université", "Université de Lille a exporté 642 dossiers", "chalk"],
                ["Hier 16:40", "Comptes", "Compte entreprise approuvé : Agence Nova", "pont"],
              ].map(([t, who, what, tone]) => (
                <li key={what as string} className="flex gap-4 border-b border-ink/15 px-4 py-3.5 last:border-0 hover:bg-paper-2/60">
                  <span className="w-16 shrink-0 font-mono text-[11px] text-clay">{t}</span>
                  <Tag tone={tone as "pont" | "signal" | "chalk"}>{who}</Tag>
                  <span className="flex-1 text-[13.5px]">{what}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <div className="border border-signal bg-signal/8 p-4">
            <div className="flex items-center justify-between">
              <Mono className="text-signal-deep">File de modération</Mono>
              <span className="tnum text-[26px] font-extrabold leading-none text-signal-deep">3</span>
            </div>
            <p className="mt-2.5 text-[13.5px] leading-relaxed">Offres en attente de vérification manuelle.</p>
            <Btn size="sm" className="mt-4 w-full" to="/app/admin/moderation">Ouvrir la file</Btn>
          </div>

          <Panel n="C" title="Santé du système">
            <ul className="space-y-3 font-mono text-[11.5px]">
              {[
                ["API (future)", "non branchée", "clay"],
                ["Données simulées", "100 %", "pont"],
                ["Écrans livrés", "17 / 17", "pont"],
                ["Erreurs console", "0", "pont"],
              ].map(([k, v, tone]) => (
                <li key={k} className="flex justify-between border-b border-dotted border-ink/25 pb-2.5 last:border-0">
                  <span className="text-clay">{k}</span>
                  <span className={tone === "pont" ? "text-pont" : "text-clay"}>{v}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel n="D" title="Insertion — toutes filières">
            <ul className="space-y-2.5">
              {insertion.map((i) => (
                <li key={i.year} className="flex items-center gap-3">
                  <span className="w-10 font-mono text-[11.5px] text-clay">{i.year}</span>
                  <span className="h-2 flex-1 bg-paper-3">
                    <span className="block h-full growbar bg-pont" style={{ width: `${i.taux}%` }} />
                  </span>
                  <span className="tnum w-9 text-right font-mono text-[11.5px]">{i.taux}%</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Accounts() {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState(accounts);
  const list = rows.filter((r) => (r.name + r.email + r.role + r.org).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-6">
      <SectionHead n="02 / Comptes utilisateurs" title="Gestion des rôles et des accès" hint={`${rows.length} comptes`} action={<Btn size="sm">Créer un compte</Btn>} />

      <div className="flex items-center gap-0 border border-ink bg-white/70 focus-within:border-ink">
        <Search size={16} className="ml-4 shrink-0 text-clay" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nom, e-mail, rôle, établissement…" className="w-full bg-transparent px-3 py-3 text-[15px] placeholder:text-clay focus:outline-none" />
      </div>

      <div className="overflow-x-auto border border-ink/15 bg-paper">
        <table className="w-full min-w-[860px] text-left">
          <thead className="bg-paper-2/70">
            <tr className="border-b border-ink/20">
              {["Utilisateur", "E-mail", "Rôle", "Organisation", "Depuis", "Statut", "Actions"].map((h) => (
                <th key={h} className="mono-label px-4 py-3 text-clay">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.email} className="border-b border-ink/15 last:border-0 hover:bg-paper-2/60">
                <td className="px-4 py-3.5 text-[13.5px] font-semibold">{r.name}</td>
                <td className="px-4 py-3.5 font-mono text-[11.5px] text-ink-3">{r.email}</td>
                <td className="px-4 py-3.5"><Tag tone={r.role === "Entreprise" ? "signal" : r.role === "Université" ? "chalk" : "neutral"}>{r.role}</Tag></td>
                <td className="px-4 py-3.5 text-[13px] text-ink-3">{r.org}</td>
                <td className="px-4 py-3.5 font-mono text-[11.5px] text-clay">{r.since}</td>
                <td className="px-4 py-3.5">
                  <Tag tone={r.status === "Vérifié" || r.status === "Actif" ? "pont" : r.status === "Suspendu" ? "signal" : "neutral"}>{r.status}</Tag>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex gap-1.5">
                    <button className="border border-ink/25 p-1.5 text-ink-3 hover:border-pont hover:text-pont" aria-label="Activer"><Check size={13} /></button>
                    <button
                      onClick={() => setRows((rs) => rs.map((x) => (x.email === r.email ? { ...x, status: x.status === "Suspendu" ? "Actif" : "Suspendu" } : x)))}
                      className="border border-ink/25 p-1.5 text-ink-3 hover:border-signal hover:text-signal"
                      aria-label="Suspendre"
                    >
                      <PauseCircle size={13} />
                    </button>
                    <button className="border border-ink/25 p-1.5 text-ink-3 hover:border-signal-deep hover:text-signal-deep" aria-label="Bannir"><Ban size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && (
          <div className="px-6 py-14 text-center">
            <p className="text-[16px] font-bold">Aucun compte trouvé</p>
            <p className="mt-1.5 text-[13.5px] text-ink-3">Essayez un autre nom ou un autre rôle.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Companies() {
  const [rows, setRows] = useState(adminCompanies);
  return (
    <div className="space-y-6">
      <SectionHead n="03 / Entreprises" title="Vérification des comptes professionnels" hint={`${rows.length} comptes`} />

      <div className="grid gap-4 lg:grid-cols-2">
        {rows.map((c) => (
          <article key={c.name} className="border border-ink/15 bg-paper p-4 transition-colors hover:border-ink">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/20 bg-white font-mono text-[13px] font-semibold">
                {c.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[16px] font-extrabold tracking-[-0.02em]">{c.name}</span>
                  <Tag tone={c.status === "Vérifiée" ? "pont" : c.status === "Suspendue" ? "signal" : "neutral"}>{c.status}</Tag>
                </div>
                <div className="mt-0.5 font-mono text-[11.5px] text-clay">{c.sector} · partenaire depuis {c.since}</div>
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-dotted border-ink/25 pt-3">
                  <Mono className="text-clay">{c.offers} offres</Mono>
                  <span className="ml-auto flex gap-1.5">
                    <button
                      onClick={() => setRows((rs) => rs.map((x) => (x.name === c.name ? { ...x, status: "Vérifiée" } : x)))}
                      className="mono-label flex items-center gap-1 border border-ink bg-ink px-2.5 py-1.5 text-paper hover:bg-pont hover:border-pont"
                    >
                      <ShieldCheck size={11} /> Vérifier
                    </button>
                    <button
                      onClick={() => setRows((rs) => rs.map((x) => (x.name === c.name ? { ...x, status: "Suspendue" } : x)))}
                      className="mono-label border border-ink/25 px-2.5 py-1.5 text-ink-3 hover:border-signal-deep hover:text-signal-deep"
                    >
                      Suspendre
                    </button>
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Moderation() {
  const [queue, setQueue] = useState(moderationQueue);
  const [decision, setDecision] = useState<string | null>(null);

  const decide = (ref: string, ok: boolean) => {
    setDecision(`${ref} — ${ok ? "approuvée" : "rejetée"}`);
    setQueue((q) => q.filter((x) => x.ref !== ref));
    setTimeout(() => setDecision(null), 2600);
  };

  return (
    <div className="space-y-6">
      <SectionHead n="04 / Modération des offres" title="File de vérification manuelle" hint={`${queue.length} en attente`} />

      {decision && (
        <div className="flex items-center gap-3 border border-pont bg-pont/10 px-4 py-3">
          <Check size={15} className="text-pont" />
          <Mono className="text-pont">Décision enregistrée · {decision}</Mono>
        </div>
      )}

      {queue.length === 0 ? (
        <div className="flex flex-col items-center border border-dashed border-ink/30 bg-paper-2/50 px-6 py-20 text-center">
          <ShieldCheck size={28} className="text-pont" />
          <p className="mt-4 text-[18px] font-extrabold tracking-[-0.02em]">File vide — tout est traité</p>
          <p className="mt-1.5 max-w-[46ch] text-[13.5px] text-ink-3">
            Les nouvelles offres signalées apparaîtront ici automatiquement.
          </p>
          <Btn variant="outline" size="sm" className="mt-5" onClick={() => setQueue(moderationQueue)}>
            Recharger la file
          </Btn>
        </div>
      ) : (
        <ul className="grid gap-5 lg:grid-cols-2">
          {queue.map((o) => (
            <li key={o.ref} className="border border-ink/15 bg-paper">
              <div className="flex items-center justify-between border-b border-ink/15 bg-paper-2/60 px-4 py-2.5">
                <Mono className="text-signal">{o.ref}</Mono>
                <Mono className="text-clay">signalée · 08 h 47</Mono>
              </div>
              <div className="p-4">
                <h3 className="text-[16px] font-extrabold leading-snug tracking-[-0.02em]">{o.title}</h3>
                <div className="mt-1 font-mono text-[11.5px] text-clay">{o.company} · {o.city}</div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {o.flags.map((f) => (
                    <Tag key={f} tone="signal">{f}</Tag>
                  ))}
                </div>
                <p className="mt-3 border-t border-dotted border-ink/25 pt-3 text-[13.5px] leading-relaxed text-ink-3">
                  Contrôlez l'intitulé, la rémunération et le domaine avant publication. Les offres approuvées sont visibles
                  immédiatement par les étudiants.
                </p>
                <div className="mt-4 flex gap-2">
                  <Btn size="sm" onClick={() => decide(o.ref, true)}><Check size={13} /> Approuver</Btn>
                  <Btn variant="outline" size="sm" onClick={() => decide(o.ref, false)} className="border-signal text-signal-deep hover:bg-signal hover:text-white">
                    <Undo2 size={13} /> Rejeter
                  </Btn>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Stats() {
  const domainsCount = [
    { d: "Développement", v: 1420 },
    { d: "Data & IA", v: 780 },
    { d: "Marketing", v: 540 },
    { d: "Réseaux", v: 430 },
    { d: "Finance", v: 380 },
    { d: "Design", v: 392 },
  ];

  return (
    <div className="space-y-6">
      <SectionHead n="05 / Statistiques globales" title="Indicateurs d'activité et d'insertion" hint="mise à jour quotidienne" action={<Btn variant="outline" size="sm">Exporter en PDF</Btn>} />

      <StatBand
        items={[
          { label: "Offres publiées (12 mois)", value: "3 942", sub: "+18 % vs année précédente" },
          { label: "Taux de réponse moyen", value: "62 %", sub: "candidature → retour" },
          { label: "Insertion à 6 mois", value: "85 %", sub: "promo 2025" },
          { label: "Utilisateurs actifs / mois", value: "9 140", sub: "73 % du total" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel n="A" title="Offres par domaine">
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={domainsCount} layout="vertical" margin={{ top: 4, right: 16, left: 24, bottom: 0 }}>
                <CartesianGrid stroke="rgba(22,24,29,.12)" strokeDasharray="2 4" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={{ stroke: "rgba(22,24,29,.25)" }} tickLine={false} />
                <YAxis type="category" dataKey="d" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={false} tickLine={false} width={92} />
                <Tooltip cursor={{ fill: "rgba(255,90,31,.08)" }} contentStyle={{ background: "#16181d", border: "none", borderRadius: 0, fontSize: 12, fontFamily: "IBM Plex Mono", color: "#f2efe7" }} labelStyle={{ color: "#ff5a1f" }} />
                <Bar dataKey="v" fill="#ff5a1f" barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel n="B" title="Insertion par promotion">
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={insertion} margin={{ top: 6, right: 8, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="gi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0b6e5a" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#0b6e5a" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(22,24,29,.12)" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={{ stroke: "rgba(22,24,29,.25)" }} tickLine={false} />
                <YAxis domain={[50, 100]} tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={false} tickLine={false} width={44} />
                <Tooltip contentStyle={{ background: "#16181d", border: "none", borderRadius: 0, fontSize: 12, fontFamily: "IBM Plex Mono", color: "#f2efe7" }} labelStyle={{ color: "#ff5a1f" }} />
                <Area type="monotone" dataKey="taux" stroke="#0b6e5a" strokeWidth={2.5} fill="url(#gi)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Panel n="C" title="Tableau de bord consolidé" flush>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-paper-2/70">
              <tr className="border-b border-ink/20">
                {["Indicateur", "Valeur", "Variation", "Objectif", "Statut"].map((h) => (
                  <th key={h} className="mono-label px-4 py-3 text-clay">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Étudiants avec profil complet", "8 412", "+6,2 %", "9 000", "En cours"],
                ["Entreprises vérifiées", "1 046", "+11,4 %", "1 200", "En cours"],
                ["Offres modérées sous 24 h", "94 %", "+2,1 pts", "95 %", "En cours"],
                ["Candidatures avec retour recruteur", "62 %", "+4,8 pts", "70 %", "En cours"],
                ["Conventions signées", "388", "−1,2 %", "450", "En retard"],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-ink/15 last:border-0 hover:bg-paper-2/60">
                  <td className="px-4 py-3.5 text-[13.5px] font-semibold">{r[0]}</td>
                  <td className="tnum px-4 py-3.5 font-mono text-[13px]">{r[1]}</td>
                  <td className={cx("tnum px-4 py-3.5 font-mono text-[12.5px]", r[2].startsWith("−") ? "text-signal-deep" : "text-pont")}>{r[2]}</td>
                  <td className="tnum px-4 py-3.5 font-mono text-[12.5px] text-clay">{r[3]}</td>
                  <td className="px-4 py-3.5"><Tag tone={r[4] === "En retard" ? "signal" : "pont"}>{r[4]}</Tag></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel n="D" title="Top des offres les plus consultées">
        <ul className="divide-y divide-dotted divide-ink/25">
          {offers.slice(0, 5).map((o, i) => (
            <li key={o.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
              <span className="font-mono text-[11px] text-signal">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{o.title}</span>
              <span className="hidden font-mono text-[11.5px] text-clay sm:block">{o.company}</span>
              <span className="tnum font-mono text-[12.5px]">{o.applicants}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
