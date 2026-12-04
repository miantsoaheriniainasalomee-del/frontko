import { Link } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, CalendarClock, FileText, Sparkles } from "lucide-react";
import { applications, offers, profileViews, recommendations } from "../../data";
import { Bar, Btn, MatchRing, Mono, Panel, Status, StatBand, Tag, cx } from "../../components/ui";

export default function Dashboard() {
  const active = applications.filter((a) => a.status !== "Refusée");

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Mono className="text-signal">01 / Tableau de bord étudiant</Mono>
          <h1 className="display mt-2 text-[34px] sm:text-[44px]">Bonjour Amina.</h1>
          <p className="mt-2 text-[14.5px] text-ink-3">
            M1 Génie Logiciel · Université de Lille · promos 2025-2026 — dossier complété à <strong>84 %</strong>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn to="/app/offres" variant="outline" size="sm">
            Explorer les offres
          </Btn>
          <Btn to="/app/ia" size="sm">
            <Sparkles size={13} /> Centre IA
          </Btn>
        </div>
      </div>

      <StatBand
        items={[
          { label: "Candidatures actives", value: active.length, sub: "dont 2 en entretien" },
          { label: "Correspondance moyenne", value: "87 %", sub: "sur 10 offres suivies" },
          { label: "Vues du profil (30 j)", value: "46", sub: "+18 % vs mois précédent" },
          { label: "Offres favorites", value: "3", sub: "1 expire cette semaine" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel n="02" title="Recommandations intelligentes" action={<Link to="/app/ia" className="mono-label text-signal-deep hover:underline">Tout voir →</Link>}>
            <ul className="divide-y divide-dotted divide-ink/25">
              {recommendations.map((r) => (
                <li key={r.title} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                  <MatchRing value={r.match} size={54} stroke={5} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag tone={r.kind === "Offre" ? "signal" : "chalk"}>{r.kind}</Tag>
                      <span className="truncate text-[14.5px] font-semibold tracking-[-0.01em]">{r.title}</span>
                    </div>
                    <p className="mt-1 text-[13px] text-ink-3">{r.why}</p>
                  </div>
                  <ArrowRight size={15} className="hidden shrink-0 text-clay sm:block" />
                </li>
              ))}
            </ul>
          </Panel>

          <Panel n="03" title="Vues du profil — 6 dernières semaines" action={<Mono className="text-clay">recruteurs uniques</Mono>}>
            <div className="h-[210px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={profileViews} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2b4c7e" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#2b4c7e" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(22,24,29,.12)" strokeDasharray="2 4" vertical={false} />
                  <XAxis dataKey="m" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={{ stroke: "rgba(22,24,29,.25)" }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8b857a" }} axisLine={false} tickLine={false} width={44} />
                  <Tooltip
                    contentStyle={{ background: "#16181d", border: "none", borderRadius: 0, fontSize: 12, fontFamily: "IBM Plex Mono", color: "#f2efe7" }}
                    labelStyle={{ color: "#ff5a1f" }}
                  />
                  <Area type="monotone" dataKey="v" stroke="#2b4c7e" strokeWidth={2} fill="url(#gv)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel n="04" title="Dernières candidatures" flush action={<Link to="/app/candidatures" className="mono-label text-signal-deep hover:underline">Suivi complet →</Link>}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left">
                <thead>
                  <tr className="border-b border-ink/15">
                    {["Réf.", "Offre", "Entreprise", "Déposée", "Statut"].map((h) => (
                      <th key={h} className="mono-label px-4 py-2.5 text-clay">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {applications.slice(0, 5).map((a) => (
                    <tr key={a.id} className="border-b border-dotted border-ink/20 transition-colors last:border-0 hover:bg-paper-2/60">
                      <td className="px-4 py-3 font-mono text-[11.5px] text-clay">{a.id}</td>
                      <td className="max-w-[240px] truncate px-4 py-3 text-[13.5px] font-semibold">{a.offer}</td>
                      <td className="px-4 py-3 text-[13px] text-ink-3">{a.company}</td>
                      <td className="px-4 py-3 font-mono text-[11.5px] text-ink-3">{a.date}</td>
                      <td className="px-4 py-3"><Status value={a.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <div className="border border-ink bg-ink p-5 text-paper">
            <div className="flex items-center gap-2 text-signal">
              <CalendarClock size={15} />
              <Mono>Prochaine échéance</Mono>
            </div>
            <p className="mt-4 text-[22px] font-extrabold leading-tight tracking-[-0.03em]">
              Signature de la convention Thales
            </p>
            <p className="mt-2 font-mono text-[12px] text-paper/60">2 avril 2026 · 17 h 00 · service des stages</p>
            <div className="mt-5 h-1.5 w-full bg-paper/20">
              <div className="h-full w-[72%] bg-signal" />
            </div>
            <p className="mt-2 font-mono text-[11px] text-paper/50">72 % du dossier constitué</p>
            <Btn to="/app/profil" variant="signal" size="sm" className="mt-5 w-full">
              Compléter le dossier
            </Btn>
          </div>

          <Panel n="05" title="Alertes offres actives">
            <ul className="space-y-3">
              {[
                ["Stage · Développement · Hauts-de-France", "14 nouvelles"],
                ["Alternance · Data · moins de 50 km", "6 nouvelles"],
                ["Primo-emploi · réseaux · France entière", "2 nouvelles"],
              ].map(([f, n]) => (
                <li key={f} className="border border-ink/15 p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13px] font-semibold leading-snug">{f}</span>
                    <Mono className="shrink-0 text-signal-deep">{n}</Mono>
                  </div>
                </li>
              ))}
            </ul>
            <Btn to="/app/offres" variant="outline" size="sm" className="mt-4 w-full">
              Gérer mes alertes
            </Btn>
          </Panel>

          <Panel n="06" title="Profil & CV">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center bg-ink font-mono text-[13px] font-semibold text-paper">AB</div>
              <div className="min-w-0">
                <div className="truncate text-[14.5px] font-bold">Amina Belkacem</div>
                <Mono className="text-clay">CV_Amina_Belkacem.pdf</Mono>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <Bar label="Complétude du profil" value={84} tone="signal" />
              <Bar label="Score CV (IA)" value={78} tone="chalk" />
            </div>
            <div className="mt-4 flex gap-2">
              <Btn to="/app/profil" variant="outline" size="sm" className="flex-1">
                <FileText size={13} /> Profil
              </Btn>
              <Btn to="/app/portfolio" variant="outline" size="sm" className="flex-1">
                Portfolio
              </Btn>
            </div>
          </Panel>

          <Panel n="07" title="Offres à fort potentiel">
            <ul className="space-y-3">
              {offers.slice(0, 3).map((o) => (
                <li key={o.id}>
                  <Link to={`/app/offres/${o.id}`} className={cx("flex items-center gap-3 border border-ink/15 p-3 transition-colors hover:border-ink hover:bg-paper-2/60")}>
                    <MatchRing value={o.match} size={44} stroke={4} />
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-semibold">{o.title}</span>
                      <span className="block font-mono text-[10.5px] text-clay">{o.company} · {o.city}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
