import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { cities, contracts, domains, offers, savedOffers } from "../../data";
import { Btn, MatchRing, Mono, SectionHead, Tag, cx } from "../../components/ui";

type Sort = "pertinence" | "match" | "recent";

export default function Offers() {
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState("Tous domaines");
  const [city, setCity] = useState("Toutes villes");
  const [contract, setContract] = useState("Tous contrats");
  const [minMatch, setMinMatch] = useState(0);
  const [sort, setSort] = useState<Sort>("pertinence");
  const [fav, setFav] = useState<string[]>(savedOffers);
  const [showFilters, setShowFilters] = useState(true);

  const reset = () => {
    setQ("");
    setDomain("Tous domaines");
    setCity("Toutes villes");
    setContract("Tous contrats");
    setMinMatch(0);
    setSort("pertinence");
  };

  const results = useMemo(() => {
    let r = offers.filter(
      (o) =>
        (domain === "Tous domaines" || o.domain === domain) &&
        (city === "Toutes villes" || o.city === city) &&
        (contract === "Tous contrats" || o.contract === contract) &&
        o.match >= minMatch &&
        (q.trim() === "" ||
          (o.title + o.company + o.skills.join(" ") + o.city).toLowerCase().includes(q.toLowerCase())),
    );
    if (sort === "match") r = [...r].sort((a, b) => b.match - a.match);
    if (sort === "recent") r = [...r].sort((a, b) => a.posted.localeCompare(b.posted));
    return r;
  }, [q, domain, city, contract, minMatch, sort]);

  const activeCount =
    (domain !== "Tous domaines" ? 1 : 0) +
    (city !== "Toutes villes" ? 1 : 0) +
    (contract !== "Tous contrats" ? 1 : 0) +
    (minMatch > 0 ? 1 : 0) +
    (q ? 1 : 0);

  const selectCls = "w-full border border-ink/25 bg-white/70 px-3 py-2.5 text-[13.5px] focus:border-ink focus:outline-none";

  return (
    <div className="space-y-6">
      <SectionHead
        n="05 / Exploration des offres"
        title="Recherche multicritère"
        hint={`${offers.length} offres publiées · 3 942 au total`}
        action={
          <div className="flex gap-2">
            <Btn variant="outline" size="sm" onClick={() => setShowFilters((s) => !s)}>
              <SlidersHorizontal size={13} /> Filtres {activeCount > 0 && `(${activeCount})`}
            </Btn>
            <Btn variant="outline" size="sm">Mes favoris ({fav.length})</Btn>
          </div>
        }
      />

      {/* barre de recherche */}
      <div className="flex items-center gap-0 border border-ink bg-white/70 focus-within:border-ink">
        <Search size={16} className="ml-4 shrink-0 text-clay" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Poste, entreprise, compétence… ex. Django, data, Brest"
          className="w-full bg-transparent px-3 py-3.5 text-[15px] placeholder:text-clay focus:outline-none"
        />
        {q && (
          <button onClick={() => setQ("")} className="px-3 text-clay hover:text-signal" aria-label="Effacer">
            <X size={15} />
          </button>
        )}
        <button className="mono-label hidden shrink-0 self-stretch border-l border-ink bg-ink px-5 text-paper hover:bg-signal sm:block">
          Rechercher
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[266px_1fr]">
        {/* volet de filtres */}
        {showFilters && (
          <aside className="space-y-5 self-start border border-ink/15 bg-paper-2/50 p-4 lg:sticky lg:top-32">
            <div className="flex items-center justify-between border-b border-ink/15 pb-2.5">
              <Mono className="text-signal">Filtres</Mono>
              <button onClick={reset} className="mono-label text-clay hover:text-signal-deep">
                réinitialiser
              </button>
            </div>

            <div>
              <Mono className="mb-1.5 block text-ink-3">Domaine</Mono>
              <select value={domain} onChange={(e) => setDomain(e.target.value)} className={selectCls}>
                <option>Tous domaines</option>
                {domains.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <Mono className="mb-1.5 block text-ink-3">Localisation</Mono>
              <select value={city} onChange={(e) => setCity(e.target.value)} className={selectCls}>
                <option>Toutes villes</option>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <Mono className="mb-1.5 block text-ink-3">Type de contrat</Mono>
              <div className="flex flex-wrap gap-1.5">
                {["Tous contrats", ...contracts].map((c) => (
                  <button
                    key={c}
                    onClick={() => setContract(c)}
                    className={cx(
                      "mono-label border px-2 py-1.5 transition-colors",
                      contract === c ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink-3 hover:border-ink",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <Mono className="text-ink-3">Correspondance IA</Mono>
                <span className="tnum font-mono text-[11px] text-signal-deep">≥ {minMatch}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={95}
                step={5}
                value={minMatch}
                onChange={(e) => setMinMatch(Number(e.target.value))}
                className="h-1 w-full cursor-pointer appearance-none bg-paper-3 accent-[#ff5a1f]"
                aria-label="Correspondance minimale"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-clay">
                <span>0</span>
                <span>95</span>
              </div>
            </div>

            <div className="border-t border-ink/15 pt-3">
              <Mono className="mb-2 block text-ink-3">Alertes enregistrées</Mono>
              {["Stage · Dev · Hauts-de-France", "Alternance · Data"].map((a) => (
                <label key={a} className="flex cursor-pointer items-start gap-2 py-1.5 text-[13px] text-ink-3">
                  <input type="checkbox" defaultChecked className="mt-0.5 h-3.5 w-3.5 accent-[#ff5a1f]" />
                  {a}
                </label>
              ))}
            </div>
          </aside>
        )}

        {/* registre des offres */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 pb-3">
            <div className="flex items-baseline gap-2">
              <span className="tnum text-[26px] font-extrabold tracking-[-0.04em]">{results.length}</span>
              <Mono className="text-clay">
                résultat{results.length > 1 ? "s" : ""} · tri par{" "}
                {sort === "match" ? "correspondance" : sort === "recent" ? "fraîcheur" : "pertinence"}
              </Mono>
            </div>
            <div className="flex border border-ink/25">
              {(
                [
                  ["pertinence", "Pertinence"],
                  ["match", "Match IA"],
                  ["recent", "Fraîcheur"],
                ] as const
              ).map(([k, l]) => (
                <button
                  key={k}
                  onClick={() => setSort(k)}
                  className={cx("mono-label px-3 py-2 transition-colors", sort === k ? "bg-ink text-paper" : "text-ink-3 hover:bg-paper-2")}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col items-center border border-dashed border-ink/30 bg-paper-2/50 px-6 py-16 text-center">
              <Search size={24} className="text-clay" />
              <p className="mt-4 text-[16px] font-bold">Aucune offre ne correspond à ces critères</p>
              <p className="mt-1.5 max-w-[44ch] text-[13.5px] text-ink-3">
                Élargissez la localisation ou abaissez le seuil de correspondance. 14 offres sont ajoutées chaque semaine.
              </p>
              <Btn variant="outline" size="sm" className="mt-5" onClick={reset}>
                Réinitialiser les filtres
              </Btn>
            </div>
          ) : (
            <ul className="border-t border-ink/15">
              {results.map((o, i) => {
                const isFav = fav.includes(o.id);
                return (
                  <li
                    key={o.id}
                    className="rowin group border-b border-ink/15 transition-colors hover:bg-paper-2/60"
                    style={{ animationDelay: `${i * 30}ms` }}
                  >
                    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-ink/20 bg-white font-mono text-[14px] font-semibold">
                        {o.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Mono className="text-clay">{o.ref}</Mono>
                          {o.verified ? <Tag tone="pont">entreprise vérifiée</Tag> : <Tag tone="signal">à vérifier</Tag>}
                          <Tag>{o.contract}</Tag>
                        </div>
                        <Link to={`/app/offres/${o.id}`} className="mt-1.5 block text-[17px] font-extrabold leading-snug tracking-[-0.025em] hover:text-signal-deep">
                          {o.title}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11.5px] text-ink-3">
                          <span className="font-semibold text-ink">{o.company}</span>
                          <span className="flex items-center gap-1"><MapPin size={11} /> {o.city}</span>
                          <span>{o.domain}</span>
                          <span>{o.duration}</span>
                          <span>{o.remuneration}</span>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {o.skills.slice(0, 5).map((s) => (
                            <Tag key={s}>{s}</Tag>
                          ))}
                        </div>
                        <div className="mt-2.5 font-mono text-[10.5px] text-clay">
                          {o.posted} · {o.applicants} candidatures · candidater avant le {o.deadline}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                        <MatchRing value={o.match} size={58} stroke={5} />
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => setFav((f) => (f.includes(o.id) ? f.filter((x) => x !== o.id) : [...f, o.id]))}
                            className={cx(
                              "border p-2 transition-colors",
                              isFav ? "border-signal bg-signal text-white" : "border-ink/25 text-ink-3 hover:border-ink hover:text-ink",
                            )}
                            aria-label="Favori"
                          >
                            <Bookmark size={14} fill={isFav ? "currentColor" : "none"} />
                          </button>
                          <Link
                            to={`/app/offres/${o.id}`}
                            className="mono-label border border-ink bg-ink px-3.5 py-2.5 text-paper transition-colors hover:bg-signal hover:border-signal"
                          >
                            Voir l'offre
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
