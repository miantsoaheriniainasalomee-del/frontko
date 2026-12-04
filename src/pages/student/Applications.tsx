import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarClock, Filter, Inbox } from "lucide-react";
import { applications, statusStyle } from "../../data";
import { Btn, Mono, Panel, SectionHead, Status, cx } from "../../components/ui";

const filters = ["Toutes", "En cours", "Entretien", "Acceptées", "Refusées"] as const;

const matchFilter = (status: string, f: (typeof filters)[number]) => {
  if (f === "Toutes") return true;
  if (f === "En cours") return ["En attente", "Vue par le recruteur", "Test technique", "Entretien"].includes(status);
  if (f === "Entretien") return status === "Entretien";
  if (f === "Acceptées") return status === "Acceptée";
  return status === "Refusée";
};

export default function Applications() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Toutes");
  const [open, setOpen] = useState<string | null>("C-1042");
  const rows = applications.filter((a) => matchFilter(a.status, filter));

  const funnel = [
    ["Déposées", applications.length, 100],
    ["Vues", 6, 75],
    ["En discussion", 3, 38],
    ["Entretiens", 2, 25],
    ["Acceptées", 1, 13],
  ] as const;

  return (
    <div className="space-y-6">
      <SectionHead
        n="06 / Candidatures"
        title="Suivi étape par étape"
        hint={`${applications.length} candidatures déposées · 8 actives`}
        action={
          <Btn variant="outline" size="sm">
            <Filter size={13} /> Exporter CSV
          </Btn>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cx(
                  "mono-label border px-3 py-2 transition-colors",
                  filter === f ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink-3 hover:border-ink",
                )}
              >
                {f}
                <span className="ml-1.5 opacity-60">
                  {applications.filter((a) => matchFilter(a.status, f)).length}
                </span>
              </button>
            ))}
          </div>

          <div className="overflow-x-auto border border-ink/15 bg-paper">
            <table className="w-full min-w-[860px] text-left">
              <thead className="bg-paper-2/70">
                <tr className="border-b border-ink/20">
                  {["Réf.", "Offre", "Entreprise", "Déposée", "Statut", "Étape", ""].map((h) => (
                    <th key={h} className="mono-label px-4 py-3 text-clay">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => (
                  <>
                    <tr
                      key={a.id}
                      className={cx("cursor-pointer border-b border-ink/15 transition-colors hover:bg-paper-2/60", open === a.id && "bg-paper-2")}
                      onClick={() => setOpen(open === a.id ? null : a.id)}
                    >
                      <td className="px-4 py-3.5 font-mono text-[11.5px] text-clay">{a.id}</td>
                      <td className="max-w-[260px] px-4 py-3.5">
                        <span className="block truncate text-[14px] font-semibold tracking-[-0.01em]">{a.offer}</span>
                      </td>
                      <td className="px-4 py-3.5 text-[13px] text-ink-3">{a.company}</td>
                      <td className="px-4 py-3.5 font-mono text-[11.5px] text-ink-3">{a.date}</td>
                      <td className="px-4 py-3.5"><Status value={a.status} /></td>
                      <td className="px-4 py-3.5">
                        <span className="flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <span
                              key={s}
                              className={cx("h-1.5 w-5", s <= a.step ? (a.status === "Refusée" ? "bg-clay" : "bg-signal") : "bg-paper-3")}
                            />
                          ))}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-[11px] text-clay">{open === a.id ? "−" : "+"}</td>
                    </tr>
                    {open === a.id && (
                      <tr key={a.id + "-d"} className="border-b border-ink/15 bg-paper-2/70">
                        <td colSpan={7} className="px-4 py-5">
                          <div className="grid gap-5 sm:grid-cols-3">
                            <div>
                              <Mono className="text-clay">Prochaine action</Mono>
                              <p className="mt-1.5 text-[13.5px] leading-relaxed">{a.next}</p>
                            </div>
                            <div>
                              <Mono className="text-clay">Chronologie</Mono>
                              <ol className="mt-1.5 space-y-1.5 font-mono text-[11.5px] text-ink-3">
                                <li>{a.date} — candidature déposée</li>
                                <li>— CV ouvert par le recruteur</li>
                                <li>— statut actuel : {a.status.toLowerCase()}</li>
                              </ol>
                            </div>
                            <div className="flex flex-col gap-2">
                              <Link
                                to="/app/offres"
                                className="mono-label border border-ink bg-ink px-3 py-2.5 text-center text-paper hover:bg-signal hover:border-signal"
                              >
                                Voir l'offre
                              </Link>
                              <button className="mono-label border border-ink/30 px-3 py-2.5 hover:border-ink hover:bg-paper">
                                Relancer le recruteur
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>

            {rows.length === 0 && (
              <div className="flex flex-col items-center px-6 py-16 text-center">
                <Inbox size={24} className="text-clay" />
                <p className="mt-4 text-[16px] font-bold">Aucune candidature dans cette catégorie</p>
                <p className="mt-1.5 text-[13.5px] text-ink-3">Explorez le registre des offres pour postuler.</p>
                <Btn to="/app/offres" size="sm" className="mt-5">Explorer les offres</Btn>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <Panel n="A" title="Entonnoir de candidature">
            <ul className="space-y-3.5">
              {funnel.map(([label, n, pct]) => (
                <li key={label}>
                  <div className="mb-1 flex items-baseline justify-between">
                    <span className="text-[13.5px] font-semibold">{label}</span>
                    <span className="tnum font-mono text-[12px] text-ink-3">{n}</span>
                  </div>
                  <div className="h-2 bg-paper-3">
                    <div className="h-full growbar bg-ink" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-ink/15 pt-3 font-mono text-[11px] leading-relaxed text-clay">
              Taux de passage déposé → entretien : <span className="text-signal-deep">25 %</span> (moyenne plateforme 18 %).
            </p>
          </Panel>

          <Panel n="B" title="Échéances">
            <ul className="space-y-3">
              {[
                ["26 mars", "Entretien technique — Naval Digital", "signal"],
                ["24 mars", "Rendu du test — Decathlon", "chalk"],
                ["2 avril", "Signature convention — Thales", "pont"],
              ].map(([d, t, tone]) => (
                <li key={d} className="flex gap-3 border-b border-dotted border-ink/25 pb-3 last:border-0">
                  <CalendarClock size={14} className={cx("mt-0.5 shrink-0", tone === "signal" ? "text-signal" : tone === "chalk" ? "text-chalk" : "text-pont")} />
                  <div>
                    <Mono className="text-clay">{d}</Mono>
                    <div className="text-[13.5px] leading-snug">{t}</div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <div className="border border-ink bg-ink p-5 text-paper">
            <Mono className="text-signal">Statut des statuts</Mono>
            <ul className="mt-3 space-y-2">
              {Object.keys(statusStyle).map((s) => (
                <li key={s} className="flex items-center justify-between gap-2">
                  <Status value={s} />
                  <span className="font-mono text-[10.5px] text-paper/50">
                    {applications.filter((a) => a.status === s).length} en cours
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
