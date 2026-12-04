import { useState } from "react";
import { Download, LogOut, Monitor, Shield, Trash2 } from "lucide-react";
import { Btn, Field, Mono, Panel, SectionHead, Tag, cx, inputCls } from "../components/ui";

const tabs = ["Compte", "Sécurité", "Apparence", "Confidentialité"] as const;

export default function Settings() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Compte");
  const [dense, setDense] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <SectionHead
        n="09 / Paramètres"
        title="Configuration de l'espace"
        hint="préférences locales · non synchronisées"
        action={
          <Btn size="sm" onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}>
            {saved ? "Enregistré ✓" : "Enregistrer"}
          </Btn>
        }
      />

      <div className="flex flex-wrap gap-1 border-b border-ink/20">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cx(
              "mono-label -mb-px border-b-2 px-4 py-3 transition-colors",
              tab === t ? "border-signal text-ink" : "border-transparent text-clay hover:text-ink",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {tab === "Compte" && (
            <>
              <Panel n="A" title="Informations du compte">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Nom complet"><input className={inputCls} defaultValue="Amina Belkacem" /></Field>
                  <Field label="Adresse e-mail"><input className={inputCls} defaultValue="amina.belkacem@etudiant.fr" /></Field>
                  <Field label="Établissement"><input className={inputCls} defaultValue="Université de Lille" /></Field>
                  <Field label="Rôle" hint="modifiable par un administrateur">
                    <select className={inputCls} defaultValue="Étudiant">
                      <option>Étudiant</option>
                      <option>Entreprise</option>
                      <option>Université</option>
                      <option>Administrateur</option>
                    </select>
                  </Field>
                  <Field label="Langue de l'interface">
                    <select className={inputCls} defaultValue="Français (France)">
                      <option>Français (France)</option>
                      <option>English (UK)</option>
                      <option>Français (Belgique)</option>
                    </select>
                  </Field>
                  <Field label="Fuseau horaire">
                    <select className={inputCls} defaultValue="Europe/Paris (UTC+1)">
                      <option>Europe/Paris (UTC+1)</option>
                      <option>Europe/Brussels (UTC+1)</option>
                    </select>
                  </Field>
                </div>
              </Panel>

              <Panel n="B" title="Alertes d'échéance">
                <ul className="space-y-1">
                  {[
                    ["Relancer une candidature après 10 jours sans réponse", true],
                    ["Me rappeler la signature des conventions", true],
                    ["Résumé hebdomadaire des nouvelles offres", false],
                  ].map(([l, on]) => (
                    <li key={String(l)} className="flex items-center justify-between gap-3 border-b border-dotted border-ink/25 py-2.5 last:border-0">
                      <span className="text-[13.5px]">{l}</span>
                      <input type="checkbox" defaultChecked={on as boolean} className="h-3.5 w-3.5 shrink-0 accent-[#ff5a1f]" />
                    </li>
                  ))}
                </ul>
              </Panel>
            </>
          )}

          {tab === "Sécurité" && (
            <>
              <Panel n="A" title="Mot de passe">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Mot de passe actuel"><input type="password" className={inputCls} defaultValue="campus2026" /></Field>
                  <span />
                  <Field label="Nouveau mot de passe" hint="8 caractères minimum"><input type="password" className={inputCls} placeholder="••••••••" /></Field>
                  <Field label="Confirmation"><input type="password" className={inputCls} placeholder="••••••••" /></Field>
                </div>
                <Btn size="sm" className="mt-4">Mettre à jour le mot de passe</Btn>
              </Panel>

              <Panel n="B" title="Sessions ouvertes" flush>
                <ul>
                  {[
                    ["Chrome · macOS", "Lille, France · actif maintenant", true],
                    ["Safari · iPhone", "Lille, France · il y a 2 h", false],
                    ["Firefox · Windows", "Paris, France · 12 mars 2026", false],
                  ].map(([d, m, current]) => (
                    <li key={String(d)} className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 px-4 py-3.5 last:border-0">
                      <div>
                        <div className="flex items-center gap-2 text-[14px] font-semibold">
                          <Monitor size={14} className="text-clay" /> {d}
                          {current && <Tag tone="pont">session courante</Tag>}
                        </div>
                        <Mono className="text-clay">{m}</Mono>
                      </div>
                      {!current && (
                        <button className="mono-label border border-ink/25 px-2.5 py-1.5 text-ink-3 hover:border-signal hover:text-signal-deep">
                          déconnecter
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </Panel>
            </>
          )}

          {tab === "Apparence" && (
            <Panel n="A" title="Présentation des écrans">
              <div className="space-y-1">
                {(
                  [
                    ["Densité compacte des tableaux", dense, () => setDense(!dense)],
                    ["Afficher le rail numéroté sur grand écran", true, () => {}],
                    ["Animations d'entrée", true, () => {}],
                    ["Grain d'impression sur le fond", true, () => {}],
                  ] as [string, boolean, () => void][]
                ).map(([l, on, fn]) => (
                  <label key={String(l)} className="flex cursor-pointer items-center justify-between gap-3 border-b border-dotted border-ink/25 py-3 last:border-0">
                    <span className="text-[14px]">{l}</span>
                    <input type="checkbox" checked={on as boolean} onChange={fn as () => void} className="h-3.5 w-3.5 accent-[#ff5a1f]" />
                  </label>
                ))}
              </div>
              <div className="mt-5 border border-ink/20 bg-paper-2/60 p-4">
                <Mono className="text-clay">Aperçu</Mono>
                <div className="mt-3 flex gap-3">
                  <div className="flex h-14 w-14 items-center justify-center bg-ink font-mono text-[11px] text-paper">AB</div>
                  <div className="flex-1">
                    <div className="text-[15px] font-extrabold tracking-[-0.02em]">Amina Belkacem</div>
                    <div className="mt-1.5 h-2 w-full bg-paper-3">
                      <div className="h-full w-[84%] bg-signal" />
                    </div>
                    <Mono className="mt-1.5 block text-clay">complétude 84 %</Mono>
                  </div>
                </div>
              </div>
            </Panel>
          )}

          {tab === "Confidentialité" && (
            <>
              <Panel n="A" title="Visibilité des données">
                <ul className="space-y-1">
                  {[
                    ["Profil visible par les entreprises partenaires", true],
                    ["Portfolio accessible via lien public", true],
                    ["Apparaître dans les statistiques d'insertion de l'université", true],
                    ["Partage des données de candidature avec des tiers", false],
                  ].map(([l, on]) => (
                    <li key={String(l)} className="flex items-center justify-between gap-3 border-b border-dotted border-ink/25 py-2.5 last:border-0">
                      <span className="text-[13.5px]">{l}</span>
                      <input type="checkbox" defaultChecked={on as boolean} className="h-3.5 w-3.5 shrink-0 accent-[#ff5a1f]" />
                    </li>
                  ))}
                </ul>
              </Panel>
              <Panel n="B" title="Données personnelles">
                <div className="flex flex-wrap gap-2">
                  <Btn variant="outline" size="sm"><Download size={13} /> Exporter mes données</Btn>
                  <Btn variant="outline" size="sm" className="border-signal text-signal-deep hover:border-signal hover:bg-signal hover:text-white">
                    <Trash2 size={13} /> Supprimer mon compte
                  </Btn>
                </div>
                <p className="mt-4 font-mono text-[11px] leading-relaxed text-clay">
                  Phase front-end : aucune donnée n'est transmise. Les préférences sont conservées uniquement dans la
                  mémoire du navigateur.
                </p>
              </Panel>
            </>
          )}
        </div>

        <div className="space-y-6">
          <div className="border border-ink bg-ink p-5 text-paper">
            <Shield size={16} className="text-signal" />
            <p className="mt-3 text-[14px] leading-relaxed text-paper/75">
              L'authentification réelle, le chiffrement et la gestion des rôles seront implémentés avec Django REST
              Framework en phase 3.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["JWT (prévu)", "RBAC", "HTTPS", "RGPD"].map((t) => (
                <span key={t} className="mono-label border border-paper/35 px-2 py-1 text-paper/70">{t}</span>
              ))}
            </div>
          </div>

          <Panel n="C" title="Session">
            <Btn variant="outline" size="sm" className="w-full" to="/">
              <LogOut size={13} /> Se déconnecter
            </Btn>
            <p className="mt-3 font-mono text-[11px] text-clay">Retour à la landing page publique.</p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
