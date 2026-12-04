import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Loader2 } from "lucide-react";
import { Btn, Field, Img, Logo, Mono, Tag, cx, inputCls } from "../components/ui";

/* ————————————————— Connexion ————————————————— */

const loginSchema = z.object({
  email: z.string().min(1, "Requis").email("Adresse invalide"),
  password: z.string().min(8, "8 caractères minimum"),
  remember: z.boolean().optional(),
});
type LoginValues = z.infer<typeof loginSchema>;

const demos = [
  { role: "Étudiant", email: "amina.belkacem@etudiant.fr", pwd: "campus2026" },
  { role: "Entreprise", email: "recrutement@naval-digital.fr", pwd: "campus2026" },
  { role: "Université", email: "stages@univ-lille.fr", pwd: "campus2026" },
  { role: "Administrateur", email: "admin@campusbridge.fr", pwd: "campus2026" },
];

export function Login() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });

  const onSubmit = (v: LoginValues) => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      navigate(v.email.startsWith("recrutement") ? "/app/entreprise" : v.email.startsWith("stages") ? "/app/universite" : v.email.startsWith("admin") ? "/app/admin" : "/app/accueil");
    }, 700);
  };

  return (
    <AuthFrame title="Connexion" index="Écran 02">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="border border-ink/20 bg-paper-2/70 p-3">
          <Mono className="text-clay">Comptes de démonstration — clic pour pré-remplir</Mono>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {demos.map((d) => (
              <button
                type="button"
                key={d.role}
                onClick={() => {
                  setValue("email", d.email, { shouldValidate: true });
                  setValue("password", d.pwd, { shouldValidate: true });
                }}
                className="mono-label border border-ink/25 bg-paper px-2 py-2 text-ink-3 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                {d.role}
              </button>
            ))}
          </div>
        </div>

        <Field label="Adresse e-mail" error={errors.email?.message}>
          <input className={cx(inputCls, errors.email && "border-signal")} placeholder="prenom.nom@exemple.fr" {...register("email")} />
        </Field>

        <Field label="Mot de passe" error={errors.password?.message}>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              className={cx(inputCls, "pr-11", errors.password && "border-signal")}
              placeholder="••••••••"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-0 top-0 flex h-full items-center px-3 text-clay hover:text-ink"
              aria-label="Afficher le mot de passe"
            >
              {show ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-[13px] text-ink-3">
            <input type="checkbox" className="h-3.5 w-3.5 accent-[#ff5a1f]" {...register("remember")} />
            Rester connecté
          </label>
          <button type="button" className="mono-label text-ink-3 underline decoration-dotted hover:text-signal">
            Mot de passe oublié
          </button>
        </div>

        <Btn type="submit" variant="signal" className="w-full" disabled={busy}>
          {busy ? (
            <>
              <Loader2 size={14} className="animate-spin" /> Ouverture de la session…
            </>
          ) : (
            <>
              Entrer dans CampusBridge <ArrowRight size={14} />
            </>
          )}
        </Btn>

        <p className="border-t border-ink/15 pt-4 text-center text-[13.5px] text-ink-3">
          Pas encore de compte ?{" "}
          <Link to="/inscription" className="font-semibold text-signal-deep underline decoration-dotted">
            Créer un compte
          </Link>
        </p>
      </form>
    </AuthFrame>
  );
}

/* ————————————————— Inscription ————————————————— */

const registerSchema = z
  .object({
    nom: z.string().min(2, "2 caractères minimum"),
    email: z.string().min(1, "Requis").email("Adresse invalide"),
    org: z.string().min(2, "Indiquez un établissement ou une entreprise"),
    role: z.enum(["etudiant", "entreprise", "universite"]),
    password: z.string().min(8, "8 caractères minimum"),
    confirm: z.string(),
    terms: z.literal(true, { message: "Acceptation requise" }),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Les mots de passe diffèrent" });
type RegisterValues = z.infer<typeof registerSchema>;

export function Register() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { nom: "", email: "", org: "", role: "etudiant", password: "", confirm: "", terms: false as never },
  });

  const pwd = watch("password");
  const strength = Math.min(100, (pwd.length / 16) * 60 + (/[A-Z]/.test(pwd) ? 15 : 0) + (/\d/.test(pwd) ? 15 : 0) + (/[^A-Za-z0-9]/.test(pwd) ? 10 : 0));

  const onSubmit = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      navigate("/app/accueil");
    }, 800);
  };

  return (
    <AuthFrame title="Créer un compte" index="Écran 03">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nom complet" error={errors.nom?.message}>
            <input className={cx(inputCls, errors.nom && "border-signal")} placeholder="Amina Belkacem" {...register("nom")} />
          </Field>
          <Field label="E-mail" error={errors.email?.message}>
            <input className={cx(inputCls, errors.email && "border-signal")} placeholder="prenom.nom@exemple.fr" {...register("email")} />
          </Field>
        </div>

        <Field label="Établissement ou entreprise" error={errors.org?.message}>
          <input className={cx(inputCls, errors.org && "border-signal")} placeholder="Université de Lille" {...register("org")} />
        </Field>

        <div>
          <Mono className="mb-1.5 block text-ink-3">Type de compte</Mono>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["etudiant", "Étudiant"],
              ["entreprise", "Entreprise"],
              ["universite", "Université"],
            ].map(([v, l]) => (
              <label
                key={v}
                className={cx(
                  "mono-label flex cursor-pointer items-center justify-center border px-2 py-3 text-center transition-colors",
                  watch("role") === v ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink-3 hover:border-ink",
                )}
              >
                <input type="radio" className="sr-only" value={v} {...register("role")} />
                {l}
              </label>
            ))}
          </div>
          {errors.role && <span className="mt-1 block font-mono text-[10px] text-signal-deep">{errors.role.message}</span>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Mot de passe" error={errors.password?.message} hint="8 caractères minimum">
            <input type="password" className={cx(inputCls, errors.password && "border-signal")} placeholder="••••••••" {...register("password")} />
          </Field>
          <Field label="Confirmation" error={errors.confirm?.message}>
            <input type="password" className={cx(inputCls, errors.confirm && "border-signal")} placeholder="••••••••" {...register("confirm")} />
          </Field>
        </div>

        {pwd.length > 0 && (
          <div className="flex items-center gap-3">
            <div className="h-1.5 flex-1 bg-paper-3">
              <div
                className={cx("h-full transition-all duration-300", strength < 40 ? "bg-signal" : strength < 75 ? "bg-chalk" : "bg-pont")}
                style={{ width: `${strength}%` }}
              />
            </div>
            <Mono className={strength < 40 ? "text-signal-deep" : strength < 75 ? "text-chalk" : "text-pont"}>
              {strength < 40 ? "faible" : strength < 75 ? "correct" : "solide"}
            </Mono>
          </div>
        )}

        <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-ink-3">
          <input type="checkbox" className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#ff5a1f]" {...register("terms")} />
          <span>
            J'accepte les conditions d'utilisation et la politique de protection des données.
            {errors.terms && <span className="ml-1 text-signal-deep">— {String(errors.terms.message)}</span>}
          </span>
        </label>

        <Btn type="submit" className="w-full" disabled={busy}>
          {busy ? (
            <>
              <Loader2 size={14} className="animate-spin" /> Création du dossier…
            </>
          ) : (
            <>
              Créer mon compte <ArrowRight size={14} />
            </>
          )}
        </Btn>

        <div className="flex items-center gap-2 border-t border-ink/15 pt-4">
          <Check size={13} className="text-pont" />
          <span className="font-mono text-[11px] text-clay">
            Aucune donnée n'est envoyée : formulaire validé côté client (Zod).
          </span>
        </div>

        <p className="text-center text-[13.5px] text-ink-3">
          Déjà inscrit ?{" "}
          <Link to="/connexion" className="font-semibold text-signal-deep underline decoration-dotted">
            Se connecter
          </Link>
        </p>
      </form>
    </AuthFrame>
  );
}

/* ————————————————— Mise en page commune ————————————————— */

function AuthFrame({ title, index, children }: { title: string; index: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* colonne visuelle */}
      <div className="relative hidden overflow-hidden border-r border-ink bg-ink lg:block">
        <Img src="images/atelier.jpg" alt="Atelier technique d'une école d'ingénieurs" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/25" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Link to="/" className="flex items-center gap-2.5 text-paper hover:text-signal">
            <Logo className="h-6 w-6" />
            <span className="text-[17px] font-extrabold tracking-[-0.04em]">
              Campus<span className="font-serif font-normal italic tracking-normal text-signal">Bridge</span>
            </span>
          </Link>
          <div>
            <span className="mono-label border border-signal/60 px-2 py-1 text-signal">Écran {index.replace("Écran ", "")}</span>
            <p className="display mt-6 max-w-[16ch] text-[44px] text-paper">
              Du premier stage au premier poste.
            </p>
            <p className="mt-5 max-w-[46ch] text-[14.5px] leading-relaxed text-paper/65">
              12 480 étudiants, 1 260 entreprises et 38 établissements partagent déjà le même dossier. Rejoignez la
              démonstration — les données affichées sont fictives.
            </p>
            <div className="mt-7 flex flex-wrap gap-1.5">
              {["Stages", "Alternances", "Compétences", "Portfolio", "IA"].map((t) => (
                <span key={t} className="mono-label border border-paper/35 px-2 py-1 text-paper/70">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <Link to="/" className="mono-label flex items-center gap-2 text-paper/60 hover:text-signal">
            <ArrowLeft size={13} /> Retour à l'accueil
          </Link>
        </div>
      </div>

      {/* colonne formulaire */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between border-b border-ink/15 px-5 py-4 sm:px-10">
          <Link to="/" className="flex items-center gap-2.5 lg:hidden">
            <Logo className="h-6 w-6 text-signal" />
            <span className="text-[16px] font-extrabold tracking-[-0.04em]">CampusBridge</span>
          </Link>
          <Mono className="hidden text-clay lg:block">{index} · {title}</Mono>
          <Link to="/" className="mono-label flex items-center gap-1.5 text-ink-3 hover:text-signal lg:hidden">
            <ArrowLeft size={13} /> Accueil
          </Link>
          <Link to="/" className="mono-label hidden items-center gap-1.5 text-ink-3 hover:text-signal lg:flex">
            <ArrowLeft size={13} /> Accueil
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-[460px]">
            <div className="mb-7">
              <h1 className="display text-[34px] sm:text-[40px]">{title}</h1>
              <p className="mt-3 text-[14.5px] text-ink-3">
                {title === "Connexion"
                  ? "Ouvrez une session de démonstration — choisissez un rôle ci-dessous."
                  : "Trois champs, un rôle, et votre dossier professionnel est ouvert."}
              </p>
            </div>
            {children}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 px-5 py-4 sm:px-10">
          <Mono className="text-clay">CampusBridge v1.0 — phase front-end</Mono>
          <div className="flex gap-1.5">
            <Tag>React</Tag>
            <Tag>TypeScript</Tag>
            <Tag>Zod</Tag>
          </div>
        </div>
      </div>
    </div>
  );
}
