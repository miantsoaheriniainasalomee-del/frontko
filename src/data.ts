// Données fictives — phase Front-End uniquement, aucun back-end branché.

export type Contract = "Stage" | "Alternance" | "CDD" | "CDI" | "Primo-emploi";

export type Offer = {
  id: string;
  ref: string;
  title: string;
  company: string;
  initials: string;
  city: string;
  domain: string;
  contract: Contract;
  duration: string;
  remuneration: string;
  posted: string;
  deadline: string;
  applicants: number;
  match: number;
  skills: string[];
  missing: string[];
  summary: string;
  missions: string[];
  profile: string;
  verified: boolean;
};

export const offers: Offer[] = [
  {
    id: "o1",
    ref: "CB-2418",
    title: "Stage développement Back-end (Python / Django)",
    company: "Naval Digital Services",
    initials: "ND",
    city: "Brest",
    domain: "Développement logiciel",
    contract: "Stage",
    duration: "6 mois",
    remuneration: "1 450 € / mois",
    posted: "il y a 2 jours",
    deadline: "31 mars 2026",
    applicants: 34,
    match: 92,
    skills: ["Python", "Django REST", "PostgreSQL", "Docker", "Git"],
    missing: ["Kubernetes"],
    summary:
      "Vous intégrez l'équipe plateforme qui construit les outils internes de suivi des chantiers navals. Code revu en continu, déploiements hebdomadaires, mentorat assuré par un ingénieur sénior.",
    missions: [
      "Développer et maintenir des API REST sous Django REST Framework.",
      "Modéliser des données métier et écrire les migrations PostgreSQL.",
      "Rédiger les tests unitaires et d'intégration (coverage > 80 %).",
      "Participer aux revues de code et à l'écriture de la documentation technique.",
    ],
    profile:
      "Master 1 ou 2 informatique, bases solides en Python, curiosité pour le domaine industriel. Aucune expérience professionnelle exigée.",
    verified: true,
  },
  {
    id: "o2",
    ref: "CB-2405",
    title: "Alternance Data Analyst — pilotage des ventes",
    company: "Decathlon",
    initials: "DK",
    city: "Lille",
    domain: "Data & IA",
    contract: "Alternance",
    duration: "24 mois",
    remuneration: "1 900 € / mois",
    posted: "il y a 4 jours",
    deadline: "15 avril 2026",
    applicants: 61,
    match: 88,
    skills: ["SQL", "Python", "Power BI", "pandas", "Statistiques"],
    missing: ["dbt"],
    summary:
      "Au sein du pôle retail, vous construisez les tableaux de bord utilisés par 12 régions et vous industrialisez les extractions critiques.",
    missions: [
      "Modéliser les jeux de ventes et fiabiliser les indicateurs régionaux.",
      "Automatiser les rapports hebdomadaires (Power BI + SQL).",
      "Mener des analyses de saisonnalité et de elasticité prix.",
      "Présenter les conclusions aux responsables régionaux.",
    ],
    profile:
      "Master 1 statistiques, économétrie ou informatique. Sens du détail et capacité à vulgariser une analyse.",
    verified: true,
  },
  {
    id: "o3",
    ref: "CB-2390",
    title: "Stage Ingénierie logicielle — simulation système",
    company: "Dassault Systèmes",
    initials: "DS",
    city: "Vélizy-Villacoublay",
    domain: "Développement logiciel",
    contract: "Stage",
    duration: "6 mois",
    remuneration: "1 600 € / mois",
    posted: "il y a 6 jours",
    deadline: "10 avril 2026",
    applicants: 88,
    match: 81,
    skills: ["C++", "Algorithmes", "UML", "Linux", "CI"],
    missing: ["OpenGL"],
    summary:
      "Contribution au moteur de simulation 3D : structures de données, optimisation des boucles de calcul et outillage CI.",
    missions: [
      "Profiler et optimiser les modules de calcul critiques.",
      "Développer des prototypes C++ et des bancs de test.",
      "Rédiger les spécifications UML des briques livrées.",
    ],
    profile: "Master 1 informatique, sciences du numérique. Goût pour la performance et les bas niveaux.",
    verified: true,
  },
  {
    id: "o4",
    ref: "CB-2431",
    title: "Alternance Cybersécurité — SOC junior",
    company: "OVHcloud",
    initials: "OV",
    city: "Roubaix",
    domain: "Cybersécurité",
    contract: "Alternance",
    duration: "12 mois",
    remuneration: "1 750 € / mois",
    posted: "il y a 1 jour",
    deadline: "28 mars 2026",
    applicants: 27,
    match: 76,
    skills: ["Réseaux", "Linux", "SIEM", "Scripting", "Analyse de logs"],
    missing: ["Certification SC-200"],
    summary:
      "Vous rejoignez la centrale d'opérations de sécurité : détection, qualification des alertes et rédaction de rapports d'incident.",
    missions: [
      "Qualifier les alertes remontées par le SIEM.",
      "Enrichir les playbooks de détection.",
      "Produire un rapport hebdomadaire de menace.",
    ],
    profile: "Master 1 sécurité des SI ou réseaux. Rigueur, sens de l'écrit, astreinte possible.",
    verified: true,
  },
  {
    id: "o5",
    ref: "CB-2377",
    title: "Stage Produit — conception d'une app mobile",
    company: "BlaBlaCar",
    initials: "BB",
    city: "Paris",
    domain: "Product / Design",
    contract: "Stage",
    duration: "6 mois",
    remuneration: "1 500 € / mois",
    posted: "il y a 9 jours",
    deadline: "5 avril 2026",
    applicants: 112,
    match: 74,
    skills: ["Figma", "User research", "Design system", "Agile"],
    missing: ["Tests utilisateurs quantitatifs"],
    summary:
      "Vous travaillez avec deux designers et un product manager sur le parcours de réservation covoiturage.",
    missions: [
      "Cartographier le parcours actuel et identifier les irritants.",
      "Prototyper et tester trois pistes de refonte.",
      "Faire évoluer le design system (composants, tokens).",
    ],
    profile: "Master 1 design d'interaction, HCI ou école de design. Portfolio obligatoire.",
    verified: false,
  },
  {
    id: "o6",
    ref: "CB-2402",
    title: "Primo-emploi Ingénieur d'études — réseaux",
    company: "SNCF Réseau",
    initials: "SR",
    city: "Toulouse",
    domain: "Réseaux & Telecom",
    contract: "Primo-emploi",
    duration: "CDI",
    remuneration: "34 500 € / an",
    posted: "il y a 3 jours",
    deadline: "30 avril 2026",
    applicants: 45,
    match: 70,
    skills: ["Réseaux", "TCP/IP", "Fibre optique", "Virtualisation"],
    missing: ["BGP"],
    summary:
      "Accompagnement des projets de modernisation des réseaux de gestion ferroviaire.",
    missions: [
      "Dimensionner les liens et rédiger les cahiers des charges.",
      "Superviser les recettes en région.",
      "Assurer le support niveau 2 sur les incidents réseau.",
    ],
    profile: "Master 1 ingénieur généraliste ou télécoms. Mobilité régionale.",
    verified: true,
  },
  {
    id: "o7",
    ref: "CB-2396",
    title: "Stage Marketing digital & acquisition",
    company: "Back Market",
    initials: "BM",
    city: "Bordeaux",
    domain: "Marketing",
    contract: "Stage",
    duration: "6 mois",
    remuneration: "1 400 € / mois",
    posted: "il y a 12 jours",
    deadline: "18 mars 2026",
    applicants: 96,
    match: 65,
    skills: ["SEO", "SEA", "Analytics", "Rédaction"],
    missing: ["SQL"],
    summary: "Pilotage des campagnes d'acquisition sur les marchés européens secondaires.",
    missions: [
      "Suivre les campagnes search et social au quotidien.",
      "Rédiger les briefs créatifs et analyser les performances.",
      "Produire un point hebdomadaire de acquisition.",
    ],
    profile: "Master 1 marketing, communication ou e-commerce. Anglais courant.",
    verified: false,
  },
  {
    id: "o8",
    ref: "CB-2428",
    title: "Stage Développement Front-end (React / TypeScript)",
    company: "Doctolib",
    initials: "DL",
    city: "Nantes",
    domain: "Développement logiciel",
    contract: "Stage",
    duration: "6 mois",
    remuneration: "1 550 € / mois",
    posted: "il y a 5 jours",
    deadline: "12 avril 2026",
    applicants: 74,
    match: 90,
    skills: ["React", "TypeScript", "Tailwind", "Accessibilité", "Jest"],
    missing: ["Storybook"],
    summary:
      "Contribution aux écrans de prise de rendez-vous : accessibilité RGAA, performance et refonte progressive du design system.",
    missions: [
      "Développer des composants accessibles (ARIA, clavier).",
      "Réduire le temps d'affichage des pages de prise de RDV.",
      "Écrire les tests de composants et les stories.",
    ],
    profile: "Master 1 informatique ou école d'ingénieurs, solides bases React et TS.",
    verified: true,
  },
  {
    id: "o9",
    ref: "CB-2412",
    title: "CDD Analyste financier — contrôle de gestion",
    company: "Michelin",
    initials: "MI",
    city: "Clermont-Ferrand",
    domain: "Finance",
    contract: "CDD",
    duration: "9 mois",
    remuneration: "2 100 € / mois",
    posted: "il y a 8 jours",
    deadline: "22 mars 2026",
    applicants: 38,
    match: 58,
    skills: ["Excel avancé", "IFRS", "Analyse budgétaire"],
    missing: ["Power BI", "Python"],
    summary: "Suivi des écarts budgétaires sur trois sites industriels et préparation des comités mensuels.",
    missions: [
      "Collecter et fiabiliser les données de charge.",
      "Analyser les écarts et rédiger les commentaires.",
      "Préparer les supports du comité de direction.",
    ],
    profile: "Master 1 finance, comptabilité, contrôle de gestion.",
    verified: true,
  },
  {
    id: "o10",
    ref: "CB-2385",
    title: "Stage Qualité & tests logiciels",
    company: "Thales",
    initials: "TH",
    city: "Palaiseau",
    domain: "Développement logiciel",
    contract: "Stage",
    duration: "6 mois",
    remuneration: "1 500 € / mois",
    posted: "il y a 14 jours",
    deadline: "8 mars 2026",
    applicants: 52,
    match: 79,
    skills: ["Tests automatisés", "Python", "CI", "Reduction de dette"],
    missing: ["Helm"],
    summary: "Mise en place d'une chaîne de tests automatisés pour les systèmes embarqués de bord.",
    missions: [
      "Écrire les jeux de tests et les intégrer à la CI.",
      "Suivre la couverture et la dette technique.",
      "Annoncer les non-conformités aux équipes projet.",
    ],
    profile: "Master 1 informatique, rigueur et goût pour la qualité logicielle.",
    verified: false,
  },
];

export const applications = [
  { id: "C-1042", offer: "Stage développement Back-end (Python / Django)", company: "Naval Digital Services", city: "Brest", date: "12 mars 2026", status: "Entretien", step: 3, next: "Entretien technique — 26 mars, 14 h 00" },
  { id: "C-1038", offer: "Stage Développement Front-end (React / TypeScript)", company: "Doctolib", city: "Nantes", date: "10 mars 2026", status: "Vue par le recruteur", step: 2, next: "—" },
  { id: "C-1031", offer: "Alternance Data Analyst — pilotage des ventes", company: "Decathlon", city: "Lille", date: "6 mars 2026", status: "Test technique", step: 3, next: "Rendu du test — 24 mars" },
  { id: "C-1027", offer: "Stage Ingénierie logicielle — simulation", company: "Dassault Systèmes", city: "Vélizy", date: "2 mars 2026", status: "En attente", step: 1, next: "Relance possible le 16 mars" },
  { id: "C-1019", offer: "Stage Qualité & tests logiciels", company: "Thales", city: "Palaiseau", date: "24 févr. 2026", status: "Acceptée", step: 5, next: "Signature convention — 2 avr." },
  { id: "C-1014", offer: "Stage Produit — conception d'une app mobile", company: "BlaBlaCar", city: "Paris", date: "19 févr. 2026", status: "Refusée", step: 5, next: "—" },
  { id: "C-1009", offer: "Primo-emploi Ingénieur d'études — réseaux", company: "SNCF Réseau", city: "Toulouse", date: "14 févr. 2026", status: "En attente", step: 1, next: "—" },
  { id: "C-1003", offer: "Stage Marketing digital & acquisition", company: "Back Market", city: "Bordeaux", date: "8 févr. 2026", status: "Refusée", step: 5, next: "—" },
];

export const statusStyle: Record<string, string> = {
  "En attente": "bg-paper-2 text-ink border-ink/20",
  "Vue par le recruteur": "bg-chalk/10 text-chalk border-chalk/30",
  "Test technique": "bg-signal/15 text-signal-deep border-signal/40",
  Entretien: "bg-signal text-white border-signal",
  Acceptée: "bg-pont/10 text-pont border-pont/40",
  Refusée: "bg-ink/8 text-ink-3 border-ink/20 line-through decoration-clay",
};

export const skills = [
  { name: "Python", cat: "Technique", level: 82, demand: 91, cert: true },
  { name: "Django REST", cat: "Technique", level: 68, demand: 74, cert: false },
  { name: "PostgreSQL", cat: "Technique", level: 71, demand: 83, cert: false },
  { name: "React", cat: "Technique", level: 76, demand: 89, cert: true },
  { name: "TypeScript", cat: "Technique", level: 64, demand: 87, cert: false },
  { name: "Docker", cat: "Outils", level: 55, demand: 78, cert: false },
  { name: "Git / GitHub", cat: "Outils", level: 88, demand: 80, cert: true },
  { name: "SQL", cat: "Technique", level: 74, demand: 92, cert: false },
  { name: "Anglais technique", cat: "Comportementale", level: 79, demand: 71, cert: true },
  { name: "Travail en équipe", cat: "Comportementale", level: 90, demand: 85, cert: false },
  { name: "Communication écrite", cat: "Comportementale", level: 84, demand: 88, cert: false },
  { name: "Kubernetes", cat: "Outils", level: 18, demand: 66, cert: false },
];

export const notifications = [
  { id: 1, kind: "candidature", title: "Votre candidature a été vue", body: "Naval Digital Services a consulté votre dossier CB-2418.", time: "il y a 12 min", unread: true },
  { id: 2, kind: "ia", title: "Nouvelle offre à 92 % de correspondance", body: "Stage Django à Brest — 5 compétences sur 6 déjà acquises.", time: "il y a 1 h", unread: true },
  { id: 3, kind: "entretien", title: "Entretien confirmé", body: "26 mars 2026 à 14 h 00 — visio, lien transmis par le recruteur.", time: "il y a 3 h", unread: true },
  { id: 4, kind: "offre", title: "Alerte offres : 14 nouvelles", body: "Filtre « Stage · Développement · Hauts-de-France ».", time: "hier, 07 h 30", unread: false },
  { id: 5, kind: "universite", title: "Convention de stage à signer", body: "Service des stages — Université de Lille, avant le 2 avril.", time: "hier, 16 h 05", unread: false },
  { id: 6, kind: "systeme", title: "CV analysé par l'IA", body: "3 suggestions d'amélioration disponibles dans le centre IA.", time: "12 mars 2026", unread: false },
];

export const companyCandidates = [
  { name: "Amina Belkacem", school: "Université de Lille — M1 Génie Logiciel", city: "Lille", match: 92, status: "Entretien", skills: ["Python", "Django", "SQL"] },
  { name: "Thomas Renaud", school: "INSA Lyon — M2 Systèmes", city: "Lyon", match: 87, status: "Test technique", skills: ["Python", "Docker", "PostgreSQL"] },
  { name: "Fatou Ndiaye", school: "Université de Rennes — M1 Informatique", city: "Rennes", match: 84, status: "Nouveau", skills: ["Python", "Git", "React"] },
  { name: "Lucas Ferreira", school: "ENSEEIHT — M1 Réseaux", city: "Toulouse", match: 71, status: "En revue", skills: ["Linux", "Réseaux", "Bash"] },
  { name: "Chloé Marchand", school: "Université de Nantes — M1 Data", city: "Nantes", match: 66, status: "Écarté", skills: ["SQL", "pandas"] },
];

export const students = [
  { name: "Amina Belkacem", filiere: "M1 Génie Logiciel", promo: "2025-2026", status: "En stage", company: "Naval Digital Services", convention: "Signée", tutor: "M. Guérin" },
  { name: "Thomas Renaud", filiere: "M2 Systèmes intégrés", promo: "2025-2026", status: "En stage", company: "Dassault Systèmes", convention: "Signée", tutor: "Mme Ferrand" },
  { name: "Fatou Ndiaye", filiere: "M1 Informatique", promo: "2025-2026", status: "Recherche", company: "—", convention: "En attente", tutor: "—" },
  { name: "Lucas Ferreira", filiere: "M1 Réseaux", promo: "2025-2026", status: "En stage", company: "OVHcloud", convention: "Brouillon", tutor: "M. Adaoui" },
  { name: "Chloé Marchand", filiere: "M1 Data Science", promo: "2025-2026", status: "Stage validé", company: "Decathlon", convention: "Signée", tutor: "Mme Lenoir" },
  { name: "Yanis Boukhalfa", filiere: "M2 Génie Logiciel", promo: "2025-2026", status: "En recherche", company: "—", convention: "En attente", tutor: "—" },
];

export const adminCompanies = [
  { name: "Naval Digital Services", sector: "Défense / numérique", offers: 6, status: "Vérifiée", since: "04/2024" },
  { name: "Decathlon", sector: "Retail", offers: 12, status: "Vérifiée", since: "01/2024" },
  { name: "BlaBlaCar", sector: "Mobilité", offers: 3, status: "En attente", since: "03/2026" },
  { name: "Studio Kerguelen", sector: "Agence web", offers: 1, status: "Suspendue", since: "11/2025" },
  { name: "Doctolib", sector: "Santé numérique", offers: 8, status: "Vérifiée", since: "06/2024" },
];

export const modulesList = [
  { n: "01", name: "Authentification et gestion des comptes", note: "Inscription · rôles · profil" },
  { n: "02", name: "Gestion des étudiants", note: "Parcours · expériences · CV · portfolio" },
  { n: "03", name: "Gestion des compétences", note: "Catégories · niveau de maîtrise" },
  { n: "04", name: "Gestion des offres", note: "Publication · recherche multicritère" },
  { n: "05", name: "Gestion des candidatures", note: "Dépôt · statuts · historique" },
  { n: "06", name: "Gestion des entreprises", note: "Profils · recrutements" },
  { n: "07", name: "Gestion universitaire", note: "Stages · conventions · insertion" },
  { n: "08", name: "Intelligence artificielle", note: "Matching · skill gap · CV" },
  { n: "09", name: "Notifications", note: "Candidatures · offres · système" },
  { n: "10", name: "Tableau de bord et statistiques", note: "Indicateurs · graphiques" },
];

export const spaces = [
  {
    n: "01",
    who: "Étudiant",
    claim: "Construire un dossier qui parle aux recruteurs.",
    items: [
      "Profil académique et expériences",
      "Compétences techniques et comportementales",
      "CV déposé et portfolio en ligne",
      "Recherche multicritère et favoris",
      "Suivi des candidatures étape par étape",
      "Recommandations intelligentes",
    ],
    stat: "12 480",
    statLabel: "profils étudiants",
  },
  {
    n: "02",
    who: "Entreprise",
    claim: "Publier une offre, trouver le bon profil.",
    items: [
      "Compte professionnel vérifié",
      "Publication et suivi des offres",
      "Définition des compétences recherchées",
      "Consultation des candidatures",
      "Recherche de candidats et portfolios",
      "Pipeline de recrutement",
    ],
    stat: "1 260",
    statLabel: "entreprises partenaires",
  },
  {
    n: "03",
    who: "Université",
    claim: "Suivre les stages et mesurer l'insertion.",
    items: [
      "Gestion des dossiers étudiants",
      "Suivi des stages en cours",
      "Conventions de stage dématérialisées",
      "Entreprises partenaires",
      "Statistiques d'insertion professionnelle",
      "Rappels et échéances",
    ],
    stat: "38",
    statLabel: "établissements",
  },
  {
    n: "04",
    who: "Administrateur",
    claim: "Tenir la plateforme, voir tout le monde.",
    items: [
      "Gestion des comptes et des rôles",
      "Vérification des comptes professionnels",
      "Modération des offres publiées",
      "Supervision des activités",
      "Statistiques globales",
      "Configuration de la plateforme",
    ],
    stat: "99,4 %",
    statLabel: "disponibilité",
  },
];

export const insertion = [
  { year: "2021", taux: 68, offres: 1980 },
  { year: "2022", taux: 72, offres: 2410 },
  { year: "2023", taux: 76, offres: 2870 },
  { year: "2024", taux: 81, offres: 3320 },
  { year: "2025", taux: 85, offres: 3942 },
];

export const candidaturesByMonth = [
  { m: "Sep", v: 210 },
  { m: "Oct", v: 340 },
  { m: "Nov", v: 420 },
  { m: "Déc", v: 380 },
  { m: "Jan", v: 610 },
  { m: "Fév", v: 840 },
  { m: "Mar", v: 1120 },
];

export const profileViews = [
  { m: "S1", v: 12 },
  { m: "S2", v: 19 },
  { m: "S3", v: 16 },
  { m: "S4", v: 28 },
  { m: "S5", v: 34 },
  { m: "S6", v: 46 },
];

export const recommendations = [
  { title: "Stage Back-end Python — Brest", why: "5 de vos 6 compétences clés sont déjà acquises", match: 92, kind: "Offre" },
  { title: "Front-end React — Nantes", why: "Votre portfolio correspond à leur besoin d'accessibilité", match: 90, kind: "Offre" },
  { title: "Certification Docker — parcours 6 semaines", why: "Comble votre principal écart détecté", match: 86, kind: "Compétence" },
  { title: "Alternance Data — Lille", why: "Proche de votre ville et de votre rythme d'études", match: 88, kind: "Offre" },
];

export const cvSuggestions = [
  { label: "Quantifier les expériences", detail: "« Développer des API » → « 4 endpoints livrés, 12 000 req./j »", impact: "+9 pts" },
  { label: "Remonter les mots-clés techniques", detail: "Python, Django et PostgreSQL apparaissent trop bas dans le CV.", impact: "+6 pts" },
  { label: "Ajouter un lien portfolio", detail: "Les recruteurs ouvrent le lien dans 68 % des consults.", impact: "+4 pts" },
];

export const globalStats = [
  { label: "Étudiants", value: 12480, suffix: "" },
  { label: "Entreprises", value: 1260, suffix: "" },
  { label: "Offres publiées", value: 3942, suffix: "" },
  { label: "Candidatures", value: 28716, suffix: "" },
];

export const domains = [...new Set(offers.map((o) => o.domain))];
export const cities = [...new Set(offers.map((o) => o.city))];
export const contracts: Contract[] = ["Stage", "Alternance", "CDD", "CDI", "Primo-emploi"];

export const savedOffers = ["o2", "o8", "o4"];
