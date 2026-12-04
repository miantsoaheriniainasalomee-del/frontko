import { useState } from "react";
import { Bell, Check, GraduationCap, Info, Mail, Sparkles, Trash2 } from "lucide-react";
import { notifications } from "../data";
import { Btn, Mono, Panel, SectionHead, Tag, cx } from "../components/ui";

const kinds = [
  { key: "toutes", label: "Toutes" },
  { key: "candidature", label: "Candidatures" },
  { key: "offre", label: "Offres" },
  { key: "ia", label: "IA" },
  { key: "universite", label: "Université" },
  { key: "systeme", label: "Système" },
] as const;

const iconFor = (k: string) =>
  k === "ia" ? Sparkles : k === "universite" ? GraduationCap : k === "offre" ? Mail : k === "systeme" ? Info : Bell;

export default function Notifications() {
  const [list, setList] = useState(notifications);
  const [kind, setKind] = useState<(typeof kinds)[number]["key"]>("toutes");
  const [prefs, setPrefs] = useState({ candidatures: true, offres: true, ia: true, universite: true, systeme: false });

  const shown = list.filter((n) => kind === "toutes" || n.kind === kind);
  const unread = list.filter((n) => n.unread).length;

  return (
    <div className="space-y-6">
      <SectionHead
        n="08 / Notifications"
        title="Centre de notifications"
        hint={`${unread} non lues · ${list.length} au total`}
        action={
          <div className="flex gap-2">
            <Btn variant="outline" size="sm" onClick={() => setList((l) => l.map((n) => ({ ...n, unread: false })))}>
              <Check size={13} /> Tout marquer comme lu
            </Btn>
            <Btn variant="outline" size="sm" onClick={() => setList([])}>
              <Trash2 size={13} /> Vider
            </Btn>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {kinds.map((k) => (
              <button
                key={k.key}
                onClick={() => setKind(k.key)}
                className={cx(
                  "mono-label border px-3 py-2 transition-colors",
                  kind === k.key ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink-3 hover:border-ink",
                )}
              >
                {k.label}
                <span className="ml-1.5 opacity-60">
                  {list.filter((n) => k.key === "toutes" || n.kind === k.key).length}
                </span>
              </button>
            ))}
          </div>

          <ul className="border border-ink/15 bg-paper">
            {shown.map((n) => {
              const Icon = iconFor(n.kind);
              return (
                <li
                  key={n.id}
                  className={cx(
                    "group flex gap-4 border-b border-ink/15 p-4 transition-colors last:border-0 hover:bg-paper-2/60",
                    n.unread && "bg-signal/6",
                  )}
                >
                  <span
                    className={cx(
                      "flex h-9 w-9 shrink-0 items-center justify-center border",
                      n.unread ? "border-signal bg-signal text-white" : "border-ink/25 text-clay",
                    )}
                  >
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className={cx("text-[14.5px] tracking-[-0.01em]", n.unread ? "font-extrabold" : "font-semibold text-ink-3")}>
                        {n.title}
                      </span>
                      <Mono className="shrink-0 text-clay">{n.time}</Mono>
                    </div>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-ink-3">{n.body}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <Tag tone={n.kind === "ia" ? "signal" : n.kind === "universite" ? "pont" : "neutral"}>{n.kind}</Tag>
                      {n.unread && (
                        <button
                          onClick={() => setList((l) => l.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))}
                          className="mono-label text-clay hover:text-signal"
                        >
                          marquer lu
                        </button>
                      )}
                      <button className="mono-label text-clay hover:text-signal-deep">supprimer</button>
                    </div>
                  </div>
                  {n.unread && <span className="mt-1.5 h-2 w-2 shrink-0 bg-signal" />}
                </li>
              );
            })}
          </ul>

          {shown.length === 0 && (
            <div className="flex flex-col items-center border border-dashed border-ink/30 bg-paper-2/50 px-6 py-16 text-center">
              <Bell size={24} className="text-clay" />
              <p className="mt-4 text-[16px] font-bold">Boîte vide</p>
              <p className="mt-1.5 text-[13.5px] text-ink-3">Aucune notification dans cette catégorie.</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <Panel n="A" title="Préférences d'alerte">
            <ul className="space-y-1">
              {(
                [
                  ["candidatures", "Changement de statut d'une candidature"],
                  ["offres", "Nouvelles offres correspondant à mes alertes"],
                  ["ia", "Recommandations IA hebdomadaires"],
                  ["universite", "Conventions et échéances universitaires"],
                  ["systeme", "Messages système et maintenance"],
                ] as const
              ).map(([k, l]) => (
                <li key={k} className="flex items-center justify-between gap-3 border-b border-dotted border-ink/25 py-2.5 last:border-0">
                  <span className="text-[13.5px] leading-snug">{l}</span>
                  <button
                    onClick={() => setPrefs((p) => ({ ...p, [k]: !p[k] }))}
                    role="switch"
                    aria-checked={prefs[k]}
                    aria-label={l}
                    className={cx(
                      "relative h-5 w-9 shrink-0 border transition-colors",
                      prefs[k] ? "border-signal bg-signal" : "border-ink/30 bg-paper-3",
                    )}
                  >
                    <span
                      className={cx(
                        "absolute top-[2px] h-[14px] w-[14px] transition-all",
                        prefs[k] ? "left-[20px] bg-white" : "left-[2px] bg-ink/60",
                      )}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel n="B" title="Canal de livraison">
            <div className="space-y-2.5">
              {["E-mail (amina.belkacem@etudiant.fr)", "Naviguateur (push)", "Résumé quotidien — 18 h 00"].map((c) => (
                <label key={c} className="flex cursor-pointer items-center gap-2.5 border border-ink/15 p-3 text-[13px] hover:border-ink">
                  <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-[#ff5a1f]" />
                  {c}
                </label>
              ))}
            </div>
          </Panel>

          <div className="border border-ink bg-ink p-5 text-paper">
            <Mono className="text-signal">Rappel</Mono>
            <p className="mt-3 text-[14px] leading-relaxed text-paper/75">
              3 notifications non lues, dont un entretien confirmé le <strong className="text-signal">26 mars à 14 h 00</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
