import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cx = (...i: ClassValue[]) => twMerge(clsx(i));

/* ---------- Marque : arc de pont + piles, dessiné à la main ---------- */
export function Logo({ className = "h-7 w-7", tone = "currentColor" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 34 34" className={className} fill="none" aria-hidden="true">
      <path d="M2 21C6.5 8.5 27.5 8.5 32 21" stroke={tone} strokeWidth="2.4" strokeLinecap="square" />
      <path d="M2 21h30" stroke={tone} strokeWidth="2.4" />
      <path d="M9 21v7M25 21v7M2 28h30" stroke={tone} strokeWidth="2.4" strokeLinecap="square" />
      <path d="M9 15.4v5.6M17 12.8v8.2M25 15.4v5.6" stroke={tone} strokeWidth="1.4" opacity=".55" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={cx("flex items-center gap-2.5", className)}>
      <Logo className="h-6 w-6 shrink-0" />
      <span className="text-[17px] font-extrabold tracking-[-0.04em]">
        Campus<span className="font-serif font-normal italic tracking-normal text-signal">Bridge</span>
      </span>
    </span>
  );
}

/* ---------- Étiquettes & filets ---------- */
export function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={cx("mono-label", className)}>{children}</span>;
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "signal" | "chalk" | "pont" | "ink" }) {
  const tones = {
    neutral: "border-ink/20 text-ink-3 bg-paper-2/70",
    signal: "border-signal/50 text-signal-deep bg-signal/10",
    chalk: "border-chalk/40 text-chalk bg-chalk/8",
    pont: "border-pont/40 text-pont bg-pont/10",
    ink: "border-ink bg-ink text-paper",
  };
  return (
    <span className={cx("mono-label inline-flex items-center border px-1.5 py-[3px] leading-none", tones[tone])}>{children}</span>
  );
}

export function SectionHead({ n, title, hint, action }: { n: string; title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-3">
      <div className="flex items-baseline gap-3">
        <Mono className="text-signal">{n}</Mono>
        <h2 className="text-[22px] font-extrabold tracking-[-0.03em] sm:text-[26px]">{title}</h2>
        {hint && <span className="mono-label hidden text-clay sm:inline">{hint}</span>}
      </div>
      {action}
    </div>
  );
}

export function Panel({
  n,
  title,
  action,
  children,
  className = "",
  flush = false,
}: {
  n?: string;
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  flush?: boolean;
}) {
  return (
    <section className={cx("border border-ink/15 bg-paper", className)}>
      {title && (
        <header className="flex items-center justify-between gap-3 border-b border-ink/15 bg-paper-2/60 px-4 py-2.5">
          <span className="flex items-center gap-2">
            {n && <Mono className="text-signal">{n}</Mono>}
            <Mono>{title}</Mono>
          </span>
          {action}
        </header>
      )}
      <div className={flush ? "" : "p-4 sm:p-5"}>{children}</div>
    </section>
  );
}

/* ---------- Boutons ---------- */
type BtnProps = {
  children: ReactNode;
  variant?: "ink" | "signal" | "outline" | "ghost";
  size?: "sm" | "md";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  to?: string;
  disabled?: boolean;
};

export function Btn({ children, variant = "ink", size = "md", className = "", type = "button", onClick, to, disabled }: BtnProps) {
  const base =
    "mono-label inline-flex items-center justify-center gap-2 border transition-all duration-150 disabled:opacity-45 disabled:pointer-events-none";
  const sizes = { sm: "px-3 py-2", md: "px-5 py-3" };
  const variants = {
    ink: "border-ink bg-ink text-paper hover:bg-signal hover:border-signal active:translate-y-px",
    signal: "border-signal bg-signal text-white hover:bg-signal-deep hover:border-signal-deep active:translate-y-px",
    outline: "border-ink/35 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper active:translate-y-px",
    ghost: "border-transparent bg-transparent text-ink-3 hover:text-signal",
  };
  const cls = cx(base, sizes[size], variants[variant], className);
  if (to)
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

/* ---------- Anneau de correspondance IA ---------- */
export function MatchRing({ value, size = 72, stroke = 6 }: { value: number; size?: number; stroke?: number }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 120);
    return () => clearTimeout(t);
  }, []);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = value >= 85 ? "var(--color-signal)" : value >= 70 ? "var(--color-chalk)" : "var(--color-clay)";
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(22,24,29,.14)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={on ? c - (c * value) / 100 : c}
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)" }}
        />
      </svg>
      <span
        className="tnum absolute inset-0 flex items-center justify-center font-mono font-semibold"
        style={{ fontSize: size * 0.28 }}
      >
        {value}
        <span style={{ fontSize: size * 0.16 }}>%</span>
      </span>
    </div>
  );
}

/* ---------- Barre de niveau ---------- */
export function Bar({ label, value, tone = "ink", hint }: { label: string; value: number; tone?: "ink" | "signal" | "chalk" | "pont"; hint?: string }) {
  const colors = { ink: "bg-ink", signal: "bg-signal", chalk: "bg-chalk", pont: "bg-pont" };
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-semibold">{label}</span>
        <span className="tnum font-mono text-[12px] text-ink-3">
          {value}
          {hint && <span className="ml-1.5 text-clay">{hint}</span>}
        </span>
      </div>
      <div className="h-2 w-full bg-paper-3/80">
        <div className={cx("h-full growbar", colors[tone])} style={{ width: `${value}%`, animationDelay: "120ms" }} />
      </div>
    </div>
  );
}

/* ---------- Compteur ---------- */
export function CountUp({ to, duration = 1400, className = "" }: { to: number; duration?: number; className?: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return (
    <span ref={ref} className={cx("tnum", className)}>
      {v.toLocaleString("fr-FR")}
    </span>
  );
}

/* ---------- Statut ---------- */
export function Status({ value }: { value: string }) {
  const map: Record<string, string> = {
    "Vue par le recruteur": "border-chalk/40 bg-chalk/10 text-chalk",
    "Test technique": "border-signal/50 bg-signal/12 text-signal-deep",
    Entretien: "border-signal bg-signal text-white",
    Acceptée: "border-pont/45 bg-pont/12 text-pont",
    Refusée: "border-ink/20 bg-ink/8 text-clay",
    Nouveau: "border-ink bg-ink text-paper",
    "En revue": "border-chalk/40 bg-chalk/10 text-chalk",
    Écarté: "border-ink/20 bg-ink/8 text-clay",
    "Test envoyé": "border-signal/50 bg-signal/12 text-signal-deep",
    Vérifiée: "border-pont/45 bg-pont/12 text-pont",
    Suspendue: "border-signal/50 bg-signal/12 text-signal-deep",
    "En attente ": "border-ink/25 bg-paper-2 text-ink-3",
    "En stage": "border-pont/45 bg-pont/12 text-pont",
    "Stage validé": "border-pont/45 bg-pont/12 text-pont",
    Recherche: "border-signal/50 bg-signal/12 text-signal-deep",
    "En recherche": "border-signal/50 bg-signal/12 text-signal-deep",
    Signée: "border-pont/45 bg-pont/12 text-pont",
    "En attente": "border-ink/25 bg-paper-2 text-ink-3",
    Brouillon: "border-ink/25 bg-paper-2 text-ink-3",
    "Convention signée": "border-pont/45 bg-pont/12 text-pont",
  };
  return <span className={cx("mono-label inline-flex border px-1.5 py-[3px] leading-none", map[value] ?? "border-ink/20 bg-paper-2 text-ink-3")}>{value}</span>;
}

/* ---------- Champ de formulaire ---------- */
export function Field({
  label,
  error,
  hint,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cx("block", className)}>
      <span className="mono-label mb-1.5 flex items-baseline justify-between text-ink-3">
        <span>{label}</span>
        {error && <span className="text-signal-deep normal-case tracking-normal">{error}</span>}
      </span>
      {children}
      {!error && hint && <span className="mt-1 block font-mono text-[10px] text-clay">{hint}</span>}
    </label>
  );
}

export const inputCls =
  "w-full border border-ink/25 bg-white/60 px-3 py-2.5 text-[14px] text-ink placeholder:text-clay focus:border-ink focus:bg-white focus:outline-none transition-colors";

/* ---------- Image avec repli dessiné si le fichier n'est pas servi ---------- */
export function Img({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div
        aria-hidden="true"
        className={cx(className, "bg-ink")}
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,90,31,.14) 0 2px, transparent 2px 16px), linear-gradient(150deg, #262a32 0%, #16181d 60%, #3a3f49 100%)",
        }}
      />
    );
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}

/* ---------- Bande de chiffres (remplace la grille de KPI) ---------- */
export function StatBand({
  items,
  tone = "ink",
}: {
  items: { label: string; value: ReactNode; sub?: string }[];
  tone?: "ink" | "paper";
}) {
  const dark = tone === "ink";
  return (
    <div
      className={cx(
        "grid grid-cols-2 lg:grid-cols-4",
        dark ? "bg-ink text-paper" : "border border-ink/15 bg-paper-2/50 text-ink",
      )}
    >
      {items.map((it, i) => (
        <div
          key={it.label}
          className={cx(
            "px-5 py-6 sm:px-6 sm:py-7",
            i % 2 === 1 && "border-l",
            i >= 2 && "border-t lg:border-t-0",
            i === 2 && "lg:border-l",
            i === 3 && "lg:border-l",
            dark ? "border-paper/20" : "border-ink/15",
          )}
        >
          <div className={cx("mb-2", dark ? "text-paper/55" : "text-clay")}>
            <Mono>{it.label}</Mono>
          </div>
          <div className="tnum text-[34px] font-extrabold leading-none tracking-[-0.04em] sm:text-[46px]">{it.value}</div>
          {it.sub && (
            <div className={cx("mt-2 font-mono text-[11px]", dark ? "text-paper/50" : "text-clay")}>{it.sub}</div>
          )}
        </div>
      ))}
    </div>
  );
}
