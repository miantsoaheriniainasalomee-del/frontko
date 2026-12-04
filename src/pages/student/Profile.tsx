import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Download, MapPin, Paperclip, Pencil, Save, Sparkles, Trash2, Upload } from "lucide-react";
import { Bar, Btn, Field, Mono, Panel, SectionHead, Tag, cx, inputCls } from "../../components/ui";

const schema = z.object({
  telephone: z.string().min(10, "10 chiffres minimum"),
  ville: z.string().min(2, "Requis"),
  linkedin: z.string().url("URL invalide").or(z.literal("")),
  bio: z.string().min(40, "40 caractères minimum"),
  objectif: z.string().min(10, "Requis"),
});
type Values = z.infer<typeof schema>;

const experiences = [
  {
    period: "09/2025 — aujourd'hui",
    role: "Développeuse back-end (projet tutoré)",
    org: "Université de Lille — laboratoire CRM",
    details: "API Django REST de suivi des stages, 4 endpoints livrés, 12 000 requêtes/jour.",
  },
  {
    period: "06/2025 — 08/2025",
    role: "Stagiaire qualité logicielle",
    org: "Studio Kerguelen, Lille",
    details: "Automatisation de 60 scénarios de test sous pytest, réduction de 30 % du temps de recette.",
  },
  {
    period: "2024 — 2025",
    role: "Bénévole — association OpenCampus",
    org: "Lille",
    details: "Encadrement de 12 ateliers Python pour lycéens, 300 participants.",
  },
];

export default function Profile() {
  const [tab, setTab] = useState<"infos" | "cv" | "portfolio">("infos");
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      telephone: "06 24 51 88 03",
      ville: "Lille, France",
      linkedin: "https://linkedin.com/in/aminabelkacem",
      bio: "Étudiante en M1 Génie Logiciel, je construis des API robustes et j'aime documenter ce que je livre. Je cherche un stage de 6 mois en développement back-end à partir de juin 2026.",
      objectif: "Stage développement back-end Python / Django — juin 2026",
    },
  });

  const onSubmit = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="space-y-7">
      <SectionHead
        n="02 / Profil & CV"
        title="Dossier académique et professionnel"
        hint="M1 Génie Logiciel · 2025-2026"
        action={
          <div className="flex gap-2">
            <Btn variant="outline" size="sm">
              <Download size={13} /> Exporter PDF
            </Btn>
            <Btn size="sm" onClick={handleSubmit(onSubmit)}>
              {saved ? <><Save size={13} /> Enregistré</> : <><Save size={13} /> Enregistrer</>}
            </Btn>
          </div>
        }
      />

      {/* en-tête identité */}
      <div className="grid gap-0 border border-ink/15 bg-paper sm:grid-cols-[auto_1fr_auto]">
        <div className="flex items-center justify-center border-b border-ink/15 bg-ink px-7 py-7 text-paper sm:border-b-0 sm:border-r">
          <span className="text-[38px] font-extrabold tracking-[-0.05em]">AB</span>
        </div>
        <div className="px-5 py-5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Amina Belkacem</h1>
            <Tag tone="pont">Profil vérifié</Tag>
          </div>
          <p className="mt-1 text-[14.5px] text-ink-3">M1 Génie Logiciel · Université de Lille · promo 2025-2026</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11.5px] text-clay">
            <span className="flex items-center gap-1.5"><MapPin size={12} /> Lille, France</span>
            <span>amina.belkacem@etudiant.fr</span>
            <span>06 24 51 88 03</span>
            <span className="text-signal-deep">linkedin.com/in/aminabelkacem</span>
          </div>
        </div>
        <div className="flex flex-row gap-2 border-t border-ink/15 px-5 py-4 sm:flex-col sm:border-l sm:border-t-0">
          <div className="flex-1 sm:flex-none">
            <Mono className="text-clay">Complétude</Mono>
            <div className="tnum text-[30px] font-extrabold leading-none">84%</div>
          </div>
          <div className="flex-1 sm:flex-none">
            <Mono className="text-clay">Score CV</Mono>
            <div className="tnum text-[30px] font-extrabold leading-none text-signal-deep">78</div>
          </div>
        </div>
      </div>

      {/* onglets */}
      <div className="flex flex-wrap gap-1 border-b border-ink/20">
        {(
          [
            ["infos", "Informations & expériences"],
            ["cv", "CV déposé"],
            ["portfolio", "Portfolio"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={cx(
              "mono-label -mb-px border-b-2 px-4 py-3 transition-colors",
              tab === k ? "border-signal text-ink" : "border-transparent text-clay hover:text-ink",
            )}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === "infos" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 lg:col-span-2">
            <Panel n="A" title="Informations personnelles">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Téléphone" error={errors.telephone?.message}>
                  <input className={cx(inputCls, errors.telephone && "border-signal")} {...register("telephone")} />
                </Field>
                <Field label="Ville" error={errors.ville?.message}>
                  <input className={cx(inputCls, errors.ville && "border-signal")} {...register("ville")} />
                </Field>
                <Field label="LinkedIn / portfolio" error={errors.linkedin?.message} className="sm:col-span-2">
                  <input className={cx(inputCls, errors.linkedin && "border-signal")} {...register("linkedin")} />
                </Field>
                <Field label="Profil" error={errors.bio?.message} hint="Visible par les recruteurs" className="sm:col-span-2">
                  <textarea rows={4} className={cx(inputCls, "resize-none leading-relaxed", errors.bio && "border-signal")} {...register("bio")} />
                </Field>
                <Field label="Objectif professionnel" error={errors.objectif?.message} className="sm:col-span-2">
                  <input className={cx(inputCls, errors.objectif && "border-signal")} {...register("objectif")} />
                </Field>
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-ink/15 pt-4">
                <Btn type="submit" size="sm">{saved ? "Enregistré ✓" : "Mettre à jour"}</Btn>
                {isDirty && !saved && <Mono className="text-signal-deep">Modifications non enregistrées</Mono>}
                {saved && <Mono className="text-pont">Profil mis à jour (simulation)</Mono>}
              </div>
            </Panel>

            <Panel n="B" title="Parcours académique">
              <ol className="relative border-l border-ink/20 pl-5">
                {[
                  ["2025 — 2026", "M1 Génie Logiciel (ISII)", "Université de Lille — en cours · moyenne 15,4/20"],
                  ["2024 — 2025", "Licence Informatique", "Université de Lille — mention Bien"],
                  ["2021 — 2024", "Baccalauréat scientifique", "Lycée Faidherbe, Lille — 17,2/20"],
                ].map(([p, t, d]) => (
                  <li key={t} className="relative pb-5 last:pb-0">
                    <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 border border-ink bg-signal" />
                    <Mono className="text-clay">{p}</Mono>
                    <div className="mt-0.5 text-[15px] font-bold tracking-[-0.015em]">{t}</div>
                    <div className="text-[13.5px] text-ink-3">{d}</div>
                  </li>
                ))}
              </ol>
            </Panel>

            <Panel n="C" title="Expériences professionnelles" action={<button type="button" className="mono-label flex items-center gap-1 text-signal-deep hover:underline"><Pencil size={11} /> Ajouter</button>}>
              <ul className="divide-y divide-dotted divide-ink/25">
                {experiences.map((e) => (
                  <li key={e.role} className="first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pt-4 first:pt-0">
                      <span className="text-[15px] font-bold tracking-[-0.015em]">{e.role}</span>
                      <Mono className="text-clay">{e.period}</Mono>
                    </div>
                    <div className="text-[13.5px] font-medium text-signal-deep">{e.org}</div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-3">{e.details}</p>
                    <div className="mt-2 flex gap-1.5">
                      <button type="button" className="mono-label flex items-center gap-1 text-clay hover:text-ink"><Pencil size={10} /> Modifier</button>
                      <button type="button" className="mono-label flex items-center gap-1 text-clay hover:text-signal-deep"><Trash2 size={10} /> Supprimer</button>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          </form>

          <div className="space-y-6">
            <Panel n="D" title="Champs manquants">
              <ul className="space-y-2.5">
                {["Lien vers le portfolio", "2 références professionnelles", "Langues niveau CECRL"].map((m) => (
                  <li key={m} className="flex items-start gap-2.5 border-b border-dotted border-ink/25 pb-2.5 text-[13.5px] last:border-0">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-signal" />
                    {m}
                  </li>
                ))}
              </ul>
              <Btn variant="outline" size="sm" className="mt-4 w-full">
                <Sparkles size={13} /> Analyser avec l'IA
              </Btn>
            </Panel>

            <Panel n="E" title="Visibilité">
              <Bar label="Complétude du profil" value={84} tone="signal" />
              <div className="mt-4 space-y-2.5">
                {[
                  ["Visible des entreprises", true],
                  ["Visible de mon université", true],
                  ["Apparaître dans les recherches", false],
                ].map(([l, on]) => (
                  <label key={String(l)} className="flex cursor-pointer items-center justify-between border-b border-dotted border-ink/25 pb-2.5 text-[13.5px]">
                    {l}
                    <input type="checkbox" defaultChecked={on as boolean} className="h-3.5 w-3.5 accent-[#ff5a1f]" />
                  </label>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      )}

      {tab === "cv" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <Panel n="A" title="CV_Amina_Belkacem.pdf · version 4 · 2 pages" action={<Mono className="text-pont">déposé le 12/03/2026</Mono>}>
            <div className="space-y-4 border border-ink/15 bg-white/60 p-6">
              <div className="border-b border-ink/20 pb-3">
                <div className="text-[20px] font-extrabold tracking-[-0.03em]">Amina Belkacem</div>
                <Mono className="text-clay">Développeuse back-end · Python / Django · Lille</Mono>
              </div>
              {[
                ["Profil", "Étudiante en M1 Génie Logiciel, 8 mois d'expérience cumulative en développement et qualité logicielle."],
                ["Compétences", "Python, Django REST, PostgreSQL, React, TypeScript, Git, Docker (notions)."],
                ["Expériences", "Projet tutoré API stages (12 000 req./j) · Stagiaire qualité logicielle (60 scénarios automatisés) · Association OpenCampus (12 ateliers)."],
                ["Formation", "M1 Génie Logiciel — Université de Lille · Licence Informatique — mention Bien."],
              ].map(([t, d]) => (
                <div key={t}>
                  <Mono className="text-signal-deep">{t}</Mono>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-3">{d}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Btn size="sm"><Paperclip size={13} /> Remplacer le fichier</Btn>
              <Btn variant="outline" size="sm"><Download size={13} /> Télécharger</Btn>
            </div>
          </Panel>
          <div className="space-y-6">
            <Panel n="B" title="Analyse du CV (IA)">
              <ul className="space-y-3">
                {[
                  ["Quantifier les expériences", "+9 pts"],
                  ["Remonter les mots-clés techniques", "+6 pts"],
                  ["Ajouter un lien portfolio", "+4 pts"],
                ].map(([t, p]) => (
                  <li key={t} className="border border-ink/15 p-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13.5px] font-semibold">{t}</span>
                      <Mono className="text-pont">{p}</Mono>
                    </div>
                  </li>
                ))}
              </ul>
              <Btn variant="outline" size="sm" className="mt-4 w-full" to="/app/ia">
                Ouvrir l'analyse complète
              </Btn>
            </Panel>
            <Panel n="C" title="Versions antérieures">
              <ul className="space-y-2 font-mono text-[11.5px] text-ink-3">
                {["v3 — 28/02/2026", "v2 — 14/01/2026", "v1 — 03/12/2025"].map((v) => (
                  <li key={v} className="flex items-center justify-between border-b border-dotted border-ink/25 pb-2 last:border-0">
                    {v}
                    <button className="text-clay hover:text-signal">restaurer</button>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      )}

      {tab === "portfolio" && (
        <div className="flex flex-col items-center justify-center border border-dashed border-ink/30 bg-paper-2/50 px-6 py-16 text-center">
          <Upload size={26} className="text-clay" />
          <p className="mt-4 text-[17px] font-bold tracking-[-0.02em]">Votre portfolio contient 3 projets</p>
          <p className="mt-1.5 max-w-[46ch] text-[14px] text-ink-3">
            Présentez vos réalisations avec captures, rôles, stack technique et liens. Les recruteurs ouvrent le portfolio
            dans 68 % des consultations de profil.
          </p>
          <Btn to="/app/portfolio" className="mt-6">
            Gérer le portfolio
          </Btn>
        </div>
      )}
    </div>
  );
}
