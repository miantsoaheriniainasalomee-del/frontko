import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Bookmark, Check, Clock, MapPin, Send, Share2, X } from "lucide-react";
import { offers } from "../../data";
import { Bar, Btn, Img, MatchRing, Mono, Panel, Status, Tag, cx } from "../../components/ui";

export default function OfferDetail() {
  const { id } = useParams();
  const offer = offers.find((o) => o.id === id) ?? offers[0];
  const [applied, setApplied] = useState(false);
  const [fav, setFav] = useState(false);
  const [motivation, setMotivation] = useState("");
  const [step, setStep] = useState(0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/app/offres" className="mono-label flex items-center gap-2 text-ink-3 hover:text-signal">
          <ArrowLeft size={13} /> Retour au registre des offres
        </Link>
        <div className="flex gap-2">
          <Btn variant="outline" size="sm" onClick={() => setFav(!fav)}>
            <Bookmark size={13} fill={fav ? "currentColor" : "none"} /> {fav ? "Enregistrée" : "Favori"}
          </Btn>
          <Btn variant="outline" size="sm"><Share2 size={13} /> Partager</Btn>
        </div>
      </div>

      {/* bandeau offre */}
      <div className="relative overflow-hidden border border-ink bg-ink text-paper">
        <Img src="images/atelier.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/55" />
        <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Mono className="text-signal">Réf. {offer.ref}</Mono>
              <Tag tone="ink" >{offer.contract}</Tag>
              {offer.verified ? <Tag tone="pont">vérifiée</Tag> : <Tag tone="signal">à vérifier</Tag>}
            </div>
            <h1 className="display mt-3 max-w-[22ch] text-[30px] sm:text-[42px]">{offer.title}</h1>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] text-paper/70">
              <span className="flex items-center gap-1.5"><span className="h-6 w-6 border border-paper/40 text-center leading-[22px] text-paper">{offer.initials}</span> {offer.company}</span>
              <span className="flex items-center gap-1.5"><MapPin size={12} /> {offer.city}</span>
              <span className="flex items-center gap-1.5"><Clock size={12} /> {offer.duration} · {offer.posted}</span>
              <span>{offer.remuneration}</span>
              <span>{offer.applicants} candidatures</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {offer.skills.map((s) => (
                <span key={s} className="mono-label border border-paper/35 px-2 py-1 text-paper/80">{s}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 border border-paper/25 bg-paper/8 p-5 text-center">
            <Mono className="text-paper/60">AI Job Matching</Mono>
            <MatchRing value={offer.match} size={104} stroke={7} />
            <p className="max-w-[24ch] font-mono text-[11px] leading-relaxed text-paper/55">
              calculé sur {offer.skills.length + offer.missing.length} compétences exigées
            </p>
            <Btn variant="signal" size="sm" onClick={() => setStep(1)} className="w-full">
              Postuler maintenant
            </Btn>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_330px]">
        <div className="space-y-6">
          <Panel n="A" title="Présentation du poste">
            <p className="text-[15px] leading-relaxed text-ink-2">{offer.summary}</p>
            <h3 className="mt-6 border-b border-ink/15 pb-2 text-[15px] font-extrabold tracking-[-0.02em]">Missions principales</h3>
            <ul className="mt-3 space-y-2.5">
              {offer.missions.map((m, i) => (
                <li key={m} className="flex gap-3 text-[14.5px] leading-relaxed text-ink-3">
                  <span className="mt-1 font-mono text-[10px] text-signal">{String(i + 1).padStart(2, "0")}</span>
                  {m}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 border-b border-ink/15 pb-2 text-[15px] font-extrabold tracking-[-0.02em]">Profil recherché</h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-3">{offer.profile}</p>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-ink/15 pt-4">
              <Tag>{offer.domain}</Tag>
              <Tag>{offer.city}</Tag>
              <Tag>{offer.duration}</Tag>
              <Tag>{offer.remuneration}</Tag>
            </div>
          </Panel>

          {/* candidature en 3 étapes */}
          <Panel
            n="B"
            title={applied ? "Candidature déposée" : "Déposer une candidature"}
            action={applied ? <Status value="En attente" /> : <Mono className="text-clay">étape {step} / 2</Mono>}
          >
            {applied ? (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center py-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center border border-pont bg-pont/10 text-pont">
                  <Check size={22} />
                </span>
                <p className="mt-4 text-[18px] font-extrabold tracking-[-0.02em]">Candidature enregistrée</p>
                <p className="mt-1.5 max-w-[46ch] text-[14px] text-ink-3">
                  Référence <span className="font-mono">C-1051</span> — vous recevrez une notification à chaque changement
                  de statut. Délai moyen de première réponse : 6 jours.
                </p>
                <div className="mt-5 flex gap-2">
                  <Btn to="/app/candidatures" size="sm">Suivre ma candidature</Btn>
                  <Btn to="/app/offres" variant="outline" size="sm">Continuer à explorer</Btn>
                </div>
              </motion.div>
            ) : step === 0 ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 border border-ink/15 bg-paper-2/60 p-3.5">
                  <Check size={15} className="text-pont" />
                  <span className="text-[13.5px]">CV_Amina_Belkacem.pdf · version 4 — joint automatiquement</span>
                </div>
                <div className="flex items-center gap-3 border border-ink/15 bg-paper-2/60 p-3.5">
                  <Check size={15} className="text-pont" />
                  <span className="text-[13.5px]">Profil complété à 84 % — conforme aux exigences</span>
                </div>
                <div className="flex items-center gap-3 border border-ink/15 bg-paper-2/60 p-3.5">
                  <X size={15} className="text-signal-deep" />
                  <span className="text-[13.5px]">
                    Lettre de motivation absente — <strong>facultative</strong> pour cette offre
                  </span>
                </div>
                <Btn onClick={() => setStep(1)} className="w-full">Continuer</Btn>
              </div>
            ) : (
              <div className="space-y-4">
                <label className="block">
                  <Mono className="mb-1.5 block text-ink-3">Message au recruteur (optionnel)</Mono>
                  <textarea
                    rows={5}
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    placeholder="Expliquez en 4 ou 5 lignes pourquoi ce poste vous correspond…"
                    className="w-full resize-none border border-ink/25 bg-white/70 px-3 py-2.5 text-[14px] leading-relaxed placeholder:text-clay focus:border-ink focus:outline-none"
                  />
                  <span className="mt-1 flex justify-between font-mono text-[10px] text-clay">
                    <span>{motivation.length} / 600 caractères</span>
                    <span>recommandé : 300</span>
                  </span>
                </label>
                <div className="flex flex-wrap gap-2">
                  <Btn variant="signal" onClick={() => setApplied(true)}>
                    <Send size={13} /> Envoyer la candidature
                  </Btn>
                  <Btn variant="outline" onClick={() => setStep(0)}>Retour</Btn>
                </div>
              </div>
            )}
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel n="C" title="Votre correspondance">
            <div className="flex items-center gap-4">
              <MatchRing value={offer.match} size={76} />
              <div className="text-[13.5px] leading-relaxed text-ink-3">
                <strong className="text-ink">{offer.skills.length - offer.missing.length} compétences</strong> déjà
                acquises sur {offer.skills.length + offer.missing.length} exigées.
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {offer.skills.map((s) => (
                <Bar key={s} label={s} value={Math.min(96, offer.match + 4 - offer.skills.indexOf(s) * 3)} tone="signal" />
              ))}
            </div>
            <div className="mt-4 border border-signal/40 bg-signal/8 p-3.5">
              <Mono className="text-signal-deep">Écart détecté</Mono>
              <p className="mt-1.5 text-[13.5px] leading-relaxed">
                {offer.missing.length > 0
                  ? `${offer.missing.join(", ")} — combler cet écart augmenterait votre score de ${Math.min(12, 100 - offer.match)} points.`
                  : "Aucun écart majeur : votre profil couvre l'intégralité des exigences."}
              </p>
            </div>
          </Panel>

          <Panel n="D" title="L'entreprise">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center border border-ink/20 bg-white font-mono text-[13px] font-semibold">
                {offer.initials}
              </div>
              <div>
                <div className="text-[14.5px] font-bold">{offer.company}</div>
                <Mono className="text-clay">{offer.domain} · {offer.city}</Mono>
              </div>
            </div>
            <dl className="mt-4 space-y-2 font-mono text-[11.5px] text-ink-3">
              {[
                ["Offres en ligne", "6"],
                ["Candidats suivis", "148"],
                ["Partenaire depuis", "avril 2024"],
                ["Compte", "vérifié par CampusBridge"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-dotted border-ink/25 pb-2 last:border-0">
                  <dt className="text-clay">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <Btn variant="outline" size="sm" className="mt-4 w-full">Voir le profil complet</Btn>
          </Panel>

          <Panel n="E" title="Offres similaires">
            <ul className="space-y-3">
              {offers.filter((o) => o.id !== offer.id && o.domain === offer.domain).slice(0, 3).map((o) => (
                <li key={o.id}>
                  <Link to={`/app/offres/${o.id}`} className="block border border-ink/15 p-3 transition-colors hover:border-ink hover:bg-paper-2/60">
                    <div className="text-[13.5px] font-semibold leading-snug">{o.title}</div>
                    <div className="mt-1 flex items-center justify-between font-mono text-[10.5px] text-clay">
                      <span>{o.company} · {o.city}</span>
                      <span className={cx("text-signal-deep")}>{o.match}%</span>
                    </div>
                  </Link>
                </li>
              ))}
              {offers.filter((o) => o.id !== offer.id && o.domain === offer.domain).length === 0 && (
                <li className="font-mono text-[11.5px] text-clay">Aucune offre similaire pour l'instant.</li>
              )}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
