/**
 * Home.tsx -- Portfolio de Joel Tchinda
 * Design: "Minimal Craft Lumineux" -- Japandi meets Contemporary Portfolio
 * Colors: Stone/beige (#F5F2EE bg), Charcoal (#1A1A1A text), Teal (#0D9488 accent)
 * Fonts: Syne (titles) + Geist (body) + Geist Mono (labels)
 * Structure recruiter-first: accroche > experiences > projets differenciants > competences > formation > contact
 */
import {
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  Database,
  BarChart3,
  Cloud,
  Code2,
  GitBranch,
  Mail,
  Phone,
  Linkedin,
  ExternalLink,
  ChevronDown,
  ArrowUpRight,
  Cpu,
  Layers,
  Terminal,
  Globe,
  Award,
  GraduationCap,
  Briefcase,
  FolderOpen,
  CheckCircle2,
  Menu,
  X,
  TrendingUp,
  Shield,
  Zap,
  Star,
  Github,
} from "lucide-react";

// --- Scroll Reveal Hook -------------------------------------------------------
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// --- Data ---------------------------------------------------------------------

// Pillars shown in hero
const pillars = [
  { icon: <Database className="w-4 h-4" />, label: "Data" },
  { icon: <Zap className="w-4 h-4" />, label: "Automatisation" },
  { icon: <Shield className="w-4 h-4" />, label: "Test Logiciel & QA" },
  { icon: <TrendingUp className="w-4 h-4" />, label: "Analytics" },
  { icon: <BarChart3 className="w-4 h-4" />, label: "Data Analyst" },
  { icon: <Cpu className="w-4 h-4" />, label: "Data Science" },
  { icon: <Layers className="w-4 h-4" />, label: "IA" },
];

const heroPhotoSrc = "/images/joel_cartoon.png";

function HeroPhoto({
  size,
  imageClassName,
}: {
  size: "mobile" | "desktop";
  imageClassName: string;
}) {
  const [hasError, setHasError] = useState(false);

  const frameClassName =
    size === "mobile"
      ? "relative w-[200px] h-[240px] sm:w-[240px] sm:h-[290px]"
      : "relative w-[380px] h-[450px] xl:w-[420px] xl:h-[500px]";

  if (hasError) {
    return (
      <div className={frameClassName}>
        <div
          className="absolute inset-0 rounded-[2rem] opacity-20"
          style={{ background: "radial-gradient(ellipse at 60% 40%, #0D9488 0%, transparent 70%)" }}
        />
        <div className="relative z-10 w-full h-full rounded-[2rem] border border-teal-200/60 bg-white/90 flex items-center justify-center shadow-xl">
          <div className="text-center">
            <div
              className="text-5xl font-extrabold text-teal-600"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              JT
            </div>
            <div
              className="mt-2 text-[0.65rem] uppercase tracking-[0.3em] text-[#666]"
              style={{ fontFamily: "Geist Mono, monospace" }}
            >
              Photo manquante
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={frameClassName}>
      <div
        className="absolute inset-0 rounded-[2rem] opacity-20"
        style={{ background: "radial-gradient(ellipse at 60% 40%, #0D9488 0%, transparent 70%)" }}
      />
      <img
        src={heroPhotoSrc}
        alt="Joel Tchinda"
        onError={() => setHasError(true)}
        className={imageClassName}
      />
    </div>
  );
}

const experiences = [
  {
    role: "Ingenieur d'Application",
    type: "Alternance",
    company: "Connect France Financial Services",
    location: "Reims",
    period: "Oct. 2025 – Aout 2026",
    project: "CeynaPay — Transfert d'argent Europe-Afrique",
    description: "Assurance qualite et analyse de donnees sur une fintech de transfert international.",
    highlights: [
      "Conception et execution de tests API automatises (Postman & Newman)",
      "Tests UI/UX web avec Cypress et Maestro Studio",
      "Audit et test de l'infrastructure AWS de l'application",
      "Construction d'un outil de veille concurrentielle sur les taux de change (React, Python, PostgreSQL)",
      "Collecte, traitement et analyse de donnees concurrentielles pour la strategie marche",
    ],
    tags: ["Postman", "Newman", "Cypress", "AWS", "Python", "PostgreSQL", "React"],
    color: "teal",
  },
  {
    role: "Data Engineer & Data Analyst",
    type: "Stage",
    company: "Symetrie",
    location: "Nimes",
    period: "Avr. – Sept. 2025",
    project: "",
    description: "Conception et mise en production de pipelines de donnees et tableaux de bord BI.",
    highlights: [
      "Developpement de tableaux de bord Power BI (DAX, Power Query) pour le suivi financier et de facturation",
      "Construction d'un pipeline ETL complet : Python, SQL, Apache Airflow, MariaDB, Docker",
      "Mise en place d'un pipeline ETL dans Microsoft Fabric",
      "Administration de base de donnees et requetes SQL optimisees",
      "Analyse financiere des projets clotures pour affiner les chiffrages futurs",
    ],
    tags: ["Power BI", "Python", "Airflow", "Docker", "SQL", "MariaDB", "Microsoft Fabric"],
    color: "blue",
  },
  {
    role: "Developpeur JavaFX & Data Analyst",
    type: "Stage",
    company: "Boston Sarl",
    location: "",
    period: "2022 – 2023",
    project: "",
    description: "Developpement d'une application metier et mise en place de reporting SQL/BI.",
    highlights: [
      "Application JavaFX de visualisation des ventes et stocks (PostgreSQL/JDBC)",
      "Generation automatique de rapports PDF",
      "Dashboard Power BI connecte aux vues SQL",
      "Modelisation de tables en etoile et vues SQL metier",
    ],
    tags: ["JavaFX", "PostgreSQL", "Power BI", "SQL", "Java"],
    color: "stone",
  },
];

const projects = [
  {
    key: "ratewatch",
    title: "RateWatch",
    subtitle: "Outil de veille sur les taux de change",
    badge: "Produit deploye",
    badgeColor: "bg-teal-600",
    description:
      "Projet de data engineering & analytics applique a la fintech remittance : pipeline de collecte concurrentielle multi-sources, normalisation, historisation, calcul d'indicateurs metiers, alerting et restitution temps reel pour accelerer les decisions pricing et renforcer la competitivite business.",
    tags: ["React", "Python", "PostgreSQL", "Autonomie produit"],
    accent: "bg-teal-500",
    icon: <TrendingUp className="w-5 h-5" />,
    mockupBg: "bg-gradient-to-br from-teal-100 to-emerald-200",
    image: "/images/ratewatch.png",
    link: "https://ratewatch.deboston.space/",
    highlight: true,
  },
  {
    key: "pentestlab",
    title: "Raaj Shop / PentestLab",
    subtitle: "Backend & infrastructure securite",
    badge: "Deploye sur VPS",
    badgeColor: "bg-red-600",
    description:
      "Marketplace C2C pedagogique avec module CTF integre. 10 challenges de securite web (SQL Injection, XSS, IDOR, CSRF, Path Traversal...), scoring dynamique HMAC-SHA256, 118 tests, 252 assertions. Stack : Laravel, React, PostgreSQL, Docker, Traefik, VPS.",
    tags: ["Laravel", "React", "PostgreSQL", "Docker", "Traefik", "Securite web"],
    accent: "bg-red-500",
    icon: <Shield className="w-5 h-5" />,
    mockupBg: "bg-gradient-to-br from-red-100 to-orange-200",
    image: "/images/raaj-shop.png",
    link: "https://raaj-shop.deboston.space/",
    highlight: true,
  },
  {
    key: "gcp",
    title: "Pipeline ELT — Google Cloud",
    subtitle: "NYC Yellow Taxi Data Engineering",
    badge: "Cloud GCP",
    badgeColor: "bg-blue-600",
    description:
      "Pipeline ELT complet sur GCP : ingestion de fichiers Parquet, transformation Python/SQL, stockage GCS, orchestration Airflow, analyse et modelisation des tendances avec BigQuery ML.",
    tags: ["GCP", "BigQuery", "Airflow", "Python", "SQL", "Parquet"],
    accent: "bg-blue-500",
    icon: <Cloud className="w-5 h-5" />,
    mockupBg: "bg-gradient-to-br from-blue-100 to-sky-200",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663603463991/D2zue6JCGu7exhmfpyz7Po/proj_gcp-UmJB7fYUUzYdLy9opYRqUL.webp",
    link:"https://github.com/TCHINDAJOEL/nyc-yellow-taxi-trips.git",
    highlight: true,
  },
  {
    key: "agenticbi",
    title: "Agentic BI Platform",
    subtitle: "Assistant IA d'analyse de donnees",
    badge: "En cours",
    badgeColor: "bg-violet-600",
    description:
      "Assistant capable d'interroger des sources de donnees en langage naturel. Architecture agentique SaaS/Enterprise avec orchestrateur, memoire persistante, connecteurs multi-sources, generation et validation SQL automatisees.",
    tags: ["IA", "LLM", "Python", "SQL"],
    accent: "bg-violet-500",
    icon: <Cpu className="w-5 h-5" />,
    mockupBg: "bg-gradient-to-br from-violet-100 to-purple-200",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663603463991/D2zue6JCGu7exhmfpyz7Po/proj_agenticbi-RtgTtyg8NKhKCh8juaNCJt.webp",
    link: null,
    highlight: false,
  },
  {
    key: "deeplungnet",
    title: "DeepLungNet",
    subtitle: "Detection d'anomalies medicales par IA",
    badge: "Deep Learning",
    badgeColor: "bg-indigo-600",
    description:
      "Classification d'images medicales (COVID-19 / pneumonie) avec transfer learning. Modeles : MobileNetV2, VGG16, ResNet. Meilleur resultat : ResNet a 78% d'accuracy. Interface Tkinter pour l'analyse de nouvelles images.",
    tags: ["TensorFlow", "ResNet", "MobileNetV2", "Transfer Learning", "Python"],
    accent: "bg-indigo-500",
    icon: <Layers className="w-5 h-5" />,
    mockupBg: "bg-gradient-to-br from-indigo-100 to-blue-200",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663603463991/D2zue6JCGu7exhmfpyz7Po/proj_deeplungnet-i795sjhsKeteNdP7eaagUr.webp",
    link: "https://github.com/TCHINDAJOEL/Medical-VisionAI.git",
    highlight: false,
  },
  {
    key: "germancredit",
    title: "German Credit Scoring",
    subtitle: "Scoring de credit & segmentation",
    badge: "ML",
    badgeColor: "bg-amber-600",
    description:
      "Scoring de credit sur 1000 lignes / 21 colonnes. Regression logistique et Random Forest (accuracy ~0.76). Segmentation K-Means + PCA. Analyse interpretable orientee metier finance/risque.",
    tags: ["Python", "scikit-learn", "Random Forest", "K-Means", "PCA"],
    accent: "bg-amber-500",
    icon: <BarChart3 className="w-5 h-5" />,
    mockupBg: "bg-gradient-to-br from-amber-100 to-yellow-200",
    highlight: false,
  },
  {
    key: "quiz",
    title: "Application Quiz Enfants",
    subtitle: "Java, JavaFX, SQLite — equipe Agile",
    badge: "Equipe",
    badgeColor: "bg-green-600",
    description:
      "Application ludique developpee en equipe Agile de 4 personnes. Cas d'utilisation, tests unitaires et d'integration. Methodologie rigoureuse et livraison en sprint.",
    tags: ["Java", "JavaFX", "SQLite", "Agile", "Tests"],
    accent: "bg-green-500",
    icon: <Code2 className="w-5 h-5" />,
    mockupBg: "bg-gradient-to-br from-green-100 to-emerald-200",
    highlight: false,
  },
];

const skillGroups = [
  {
    category: "Data Engineering",
    icon: <GitBranch className="w-5 h-5" />,
    items: ["Apache Airflow", "ETL/ELT", "Docker", "Microsoft Fabric", "GCP", "BigQuery"],
    level: "Coeur de metier",
    levelColor: "text-teal-600 bg-teal-50",
  },
  {
    category: "Bases de donnees & SQL",
    icon: <Database className="w-5 h-5" />,
    items: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "BigQuery", "SQL avance"],
    level: "Coeur de metier",
    levelColor: "text-teal-600 bg-teal-50",
  },
  {
    category: "Programmation",
    icon: <Code2 className="w-5 h-5" />,
    items: ["Python", "SQL", "Java", "JavaScript", "PHP", "R", "C#"],
    level: "Solide",
    levelColor: "text-blue-600 bg-blue-50",
  },
  {
    category: "BI & Visualisation",
    icon: <BarChart3 className="w-5 h-5" />,
    items: ["Power BI", "DAX", "Power Query", "Tableau", "Matplotlib", "Seaborn"],
    level: "Solide",
    levelColor: "text-blue-600 bg-blue-50",
  },
  {
    category: "QA & Automatisation",
    icon: <CheckCircle2 className="w-5 h-5" />,
    items: ["Postman", "Newman", "Cypress", "Maestro Studio", "PHPUnit"],
    level: "Experimente",
    levelColor: "text-violet-600 bg-violet-50",
  },
  {
    category: "Cloud & DevOps",
    icon: <Cloud className="w-5 h-5" />,
    items: ["AWS", "GCP", "Linux", "Git", "Docker", "Traefik", "VPS"],
    level: "Experimente",
    levelColor: "text-violet-600 bg-violet-50",
  },
  {
    category: "Securite & Backend",
    icon: <Shield className="w-5 h-5" />,
    items: ["Laravel", "React", "OWASP", "API REST", "JWT", "HMAC-SHA256"],
    level: "Notions avancees",
    levelColor: "text-orange-600 bg-orange-50",
  },
  {
    category: "Machine Learning",
    icon: <Cpu className="w-5 h-5" />,
    items: ["TensorFlow", "Keras", "scikit-learn", "Transfer Learning", "K-Means"],
    level: "Notions avancees",
    levelColor: "text-orange-600 bg-orange-50",
  },
];

const education = [
  {
    degree: "Diplome d'Ingenieur Informatique (BAC+5)",
    school: "Ecole d'Ingenieurs 3iL",
    location: "Limoges",
    period: "2023 – 2026",
    detail: "Data & IA, SQL, Machine Learning, AWS, Cloud, Cybersecurite — Moy. 2A : 13,88/20 | UE Info : 14,95/20",
    current: false,
  },
  {
    degree: "Classes Preparatoires MPSI",
    school: "Preparavogt",
    location: "",
    period: "2021 – 2023",
    detail: "Algebre, Analyse, Electromagnetisme, Mecanique, Informatique",
    current: false,
  },
];

const certifications = [
  { label: "Python, Java, Data Engineers", org: "Certification professionnelle" },
  { label: "Power BI Analyst & SQL", org: "Microsoft" },
  { label: "Data Science & ANSSI Securite Numerique", org: "ANSSI" },
  { label: "AWS Cloud Practitioner", org: "Amazon Web Services" },
];

// --- NavBar ------------------------------------------------------------------
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navLinks = [
    { label: "Profil", href: "#about" },
    { label: "Experiences", href: "#experience" },
    { label: "Projets", href: "#projects" },
    { label: "Competences", href: "#skills" },
    { label: "Formation", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F5F2EE]/95 backdrop-blur-md shadow-sm border-b border-[#E8E4DF]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 h-14 sm:h-16 flex items-center justify-between">
        <a href="#" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
          className="text-lg text-[#1A1A1A] tracking-tight hover:text-teal-600 transition-colors">
          JT<span className="text-teal-600">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}
              className="text-sm font-medium text-[#555] hover:text-[#1A1A1A] teal-underline transition-colors"
              style={{ fontFamily: "Geist, sans-serif" }}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="#contact"
            className="flex items-center gap-2 bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-teal-700 transition-all"
            style={{ fontFamily: "Geist Mono, monospace" }}>
            Me contacter <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        <button className="md:hidden p-2 rounded-lg hover:bg-[#E8E4DF] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F5F2EE]/98 backdrop-blur-md border-t border-[#E8E4DF] px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}
              className="text-base font-medium text-[#333] hover:text-teal-600 transition-colors py-3 px-2 border-b border-[#E8E4DF] last:border-0"
              onClick={() => setMobileOpen(false)} style={{ fontFamily: "Geist, sans-serif" }}>
              {link.label}
            </a>
          ))}
          <a href="#contact"
            className="mt-3 flex items-center justify-center gap-2 bg-teal-600 text-white text-xs font-semibold uppercase tracking-widest px-5 py-3 rounded-full"
            style={{ fontFamily: "Geist Mono, monospace" }}
            onClick={() => setMobileOpen(false)}>
            Me contacter <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      )}
    </header>
  );
}

// --- Main Component -----------------------------------------------------------
export default function Home() {
  useScrollReveal();

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#F5F2EE", fontFamily: "Geist, sans-serif" }}>
      <NavBar />

      {/* ===== HERO ========================================================= */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-14 sm:pt-16"
        style={{ background: "linear-gradient(135deg, #F5F2EE 0%, #EDE9E3 50%, #E8E4DF 100%)" }}>
        <div className="absolute inset-0 opacity-25 sm:opacity-30"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663603463991/D2zue6JCGu7exhmfpyz7Po/hero_bg-Ez56FzFMWFHu6PF7wUxuxF.webp)`,
            backgroundSize: "cover", backgroundPosition: "center",
          }} />

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 w-full">
          <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-20 lg:items-center min-h-[calc(100vh-3.5rem)]">

            {/* Photo mobile */}
            <div className="flex lg:hidden justify-center pt-6 pb-2">
              <HeroPhoto
                size="mobile"
                imageClassName="relative z-10 w-full h-full object-contain"
              />
            </div>

            {/* Text */}
            <div className="flex flex-col justify-center py-4 sm:py-8 lg:py-0">
              <div className="mb-3 sm:mb-5 inline-flex items-center gap-2">
                <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-teal-600"
                  style={{ fontFamily: "Geist Mono, monospace" }}>
                  DATA · AUTOMATISATION · TEST LOGICIEL · QA
                </span>
                <span className="w-6 h-px bg-teal-600" />
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tighter leading-[0.88] text-[#1A1A1A] mb-3"
                style={{ fontFamily: "Syne, sans-serif" }}>
                JOEL<br /><span className="text-teal-600">TCHINDA</span>
              </h1>

              <div className="mb-5 sm:mb-7">
                <span className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[0.6rem] sm:text-[0.65rem] font-bold uppercase tracking-widest -rotate-1 hover:rotate-0 transition-transform shadow-lg"
                  style={{ fontFamily: "Geist Mono, monospace" }}>
                  Ingenieur informatique
                </span>
              </div>

              {/* Accroche recruteur */}
              <p className="text-sm sm:text-base text-[#555] leading-relaxed max-w-lg mb-5 sm:mb-7"
                style={{ fontFamily: "Geist, sans-serif" }}>
                    Ingenieur informatique specialise en data engineering, backend et automatisation.
                J'ai concu, teste et deploye des{" "}
                <strong className="text-[#1A1A1A]">pipelines, applications et outils en production</strong>.
              </p>

              {/* Pillars */}
              <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                {pillars.map((p) => (
                  <div key={p.label} className="flex items-center gap-1.5 bg-white border border-[#E0DCD7] px-3 py-1.5 rounded-full text-xs font-medium text-[#444] shadow-sm"
                    style={{ fontFamily: "Geist, sans-serif" }}>
                    <span className="text-teal-600">{p.icon}</span>
                    {p.label}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 sm:gap-4">
                <a href="#experience"
                  className="inline-flex items-center gap-2 bg-teal-600 text-white px-5 sm:px-7 py-3 sm:py-3.5 rounded-full text-[0.65rem] sm:text-xs font-semibold uppercase tracking-widest hover:bg-teal-700 hover:scale-105 transition-all shadow-lg shadow-teal-200"
                  style={{ fontFamily: "Geist Mono, monospace" }}>
                  Voir mon parcours <ArrowUpRight className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                </a>
                <a href="#contact"
                  className="inline-flex items-center gap-2 bg-white text-[#1A1A1A] border border-[#E0DCD7] px-5 sm:px-7 py-3 sm:py-3.5 rounded-full text-[0.65rem] sm:text-xs font-semibold uppercase tracking-widest hover:border-teal-600 hover:text-teal-600 transition-all"
                  style={{ fontFamily: "Geist Mono, monospace" }}>
                  Me contacter
                </a>
              </div>

              {/* Stats */}
              <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-4 sm:gap-6 max-w-sm">
                {[
                  { value: "2 ans", label: "Experience pro" },
                  { value: "10+", label: "Projets realises" },
                  { value: "BAC+5", label: "Niveau ingenieur" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center sm:text-left">
                    <div className="text-xl sm:text-2xl font-bold text-[#1A1A1A]"
                      style={{ fontFamily: "Syne, sans-serif" }}>{stat.value}</div>
                    <div className="text-[0.58rem] sm:text-[0.6rem] text-[#888] uppercase tracking-widest mt-0.5"
                      style={{ fontFamily: "Geist Mono, monospace" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo desktop */}
            <div className="hidden lg:flex relative items-center justify-end pb-8 lg:pb-0">
              <div className="absolute w-[460px] h-[460px] rounded-full border-2 border-teal-200/50 animate-pulse" />
              <div className="absolute w-[400px] h-[400px] rounded-full border border-teal-300/30" />
              <HeroPhoto
                size="desktop"
                imageClassName="relative z-10 w-full h-full object-contain drop-shadow-2xl"
              />

              <div className="absolute bottom-14 -right-10 z-20 bg-[#1A1A1A] rounded-2xl px-4 py-3 shadow-xl"
                style={{ fontFamily: "Geist Mono, monospace" }}>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-teal-400" />
                  <span className="text-xs font-medium text-white">Mobile France entiere</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
            <span className="text-[0.55rem] uppercase tracking-widest text-[#888]"
              style={{ fontFamily: "Geist Mono, monospace" }}>Scroll</span>
            <ChevronDown className="w-4 h-4 text-[#888] animate-bounce" />
          </div>
        </div>
      </section>

      {/* ===== RECRUITER PITCH ============================================== */}
      <section className="relative overflow-hidden">
        <div className="relative w-full px-4 sm:px-8 py-14 sm:py-20 md:px-16 md:py-28 text-center"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663603463991/D2zue6JCGu7exhmfpyz7Po/dark_section_bg-gAeWVtcRM5hJAeUG3cWcCB.webp)`,
            backgroundSize: "cover", backgroundPosition: "center",
          }}>
          <div className="absolute inset-0 bg-[#0A0F1E]/88" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <span className="inline-block text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-teal-400 mb-4 sm:mb-6"
              style={{ fontFamily: "Geist Mono, monospace" }}>
              Ce que je fais vraiment
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.2] mb-5 sm:mb-8"
              style={{ fontFamily: "Syne, sans-serif" }}>
              Je connecte la{" "}<span className="text-teal-400">donnee</span>,{" "}
              le{" "}<span className="text-teal-400">logiciel</span>,{" "}
              les{" "}<span className="text-teal-400">tests</span>{" "}
              et la{" "}<span className="text-teal-400">mise en production</span>.
            </h2>
            <p className="text-sm sm:text-base text-white/60 max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10"
              style={{ fontFamily: "Geist, sans-serif" }}>
              Pas un profil junior standard. Un profil technique polyvalent, deja capable de livrer des systemes utiles, avec une vraie base data, backend, automatisation et securite.
            </p>
            {/* 3 value props */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {[
                { icon: <Database className="w-5 h-5" />, title: "Pipelines en production", desc: "ETL Python/Airflow/Docker deployes chez Symetrie" },
                { icon: <Shield className="w-5 h-5" />, title: "Securite & qualite", desc: "10 challenges OWASP, 118 tests, audit AWS" },
                { icon: <Zap className="w-5 h-5" />, title: "Autonomie produit", desc: "RateWatch realise et deploye en solo" },
              ].map((vp) => (
                <div key={vp.title} className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 text-left hover:bg-white/10 transition-all">
                  <div className="w-9 h-9 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 mb-3">{vp.icon}</div>
                  <div className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "Syne, sans-serif" }}>{vp.title}</div>
                  <div className="text-xs text-white/50 leading-relaxed" style={{ fontFamily: "Geist, sans-serif" }}>{vp.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE =================================================== */}
      <section id="experience" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20 max-w-[1400px] mx-auto">
        <div className="reveal mb-10 sm:mb-14">
          <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-teal-600"
            style={{ fontFamily: "Geist Mono, monospace" }}>Parcours professionnel</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1A1A1A] mt-2"
            style={{ fontFamily: "Syne, sans-serif" }}>Experiences</h2>
          <p className="text-sm text-[#888] mt-2 max-w-xl" style={{ fontFamily: "Geist, sans-serif" }}>
            Deux alternances et un stage avec de la production de valeur reelle dans chaque mission.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 lg:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-teal-400 via-teal-200 to-transparent hidden md:block" />
          <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
            {experiences.map((exp, i) => (
              <div key={i} className="reveal md:pl-20 relative" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="absolute left-2 lg:left-6 top-3 w-4 h-4 rounded-full bg-teal-500 border-4 border-[#F5F2EE] shadow-md hidden md:block" />
                <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-sm border border-[#E8E4DF] hover:shadow-md hover:border-teal-200 transition-all group">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-base sm:text-xl font-bold text-[#1A1A1A] group-hover:text-teal-700 transition-colors"
                          style={{ fontFamily: "Syne, sans-serif" }}>{exp.role}</h3>
                        <span className="text-[0.6rem] font-bold uppercase tracking-widest bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full"
                          style={{ fontFamily: "Geist Mono, monospace" }}>{exp.type}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                        <span className="text-sm font-semibold text-teal-600" style={{ fontFamily: "Geist, sans-serif" }}>{exp.company}</span>
                        {exp.location && <span className="text-xs text-[#888]">· {exp.location}</span>}
                      </div>
                    </div>
                    <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-[#888] bg-[#F5F2EE] px-3 py-1.5 rounded-full whitespace-nowrap self-start"
                      style={{ fontFamily: "Geist Mono, monospace" }}>{exp.period}</span>
                  </div>

                  {exp.project && (
                    <p className="text-xs sm:text-sm font-medium text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg inline-block mb-3"
                      style={{ fontFamily: "Geist, sans-serif" }}>{exp.project}</p>
                  )}

                  <p className="text-xs sm:text-sm text-[#777] italic mb-3" style={{ fontFamily: "Geist, sans-serif" }}>{exp.description}</p>

                  <ul className="flex flex-col gap-1.5 sm:gap-2 mb-4">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />
                        <span className="text-xs sm:text-sm text-[#555] leading-relaxed"
                          style={{ fontFamily: "Geist, sans-serif" }}>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="skill-badge">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECTS ===================================================== */}
      <section id="projects" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20"
        style={{ backgroundColor: "#EFEBE5" }}>
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal mb-10 sm:mb-14">
            <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-teal-600"
              style={{ fontFamily: "Geist Mono, monospace" }}>Portfolio</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1A1A1A] mt-2"
              style={{ fontFamily: "Syne, sans-serif" }}>Projets</h2>
            <p className="text-sm text-[#888] mt-2 max-w-xl" style={{ fontFamily: "Geist, sans-serif" }}>
              Projets differenciants en premier — systemes reels, deployes, avec des preuves concretes.
            </p>
          </div>

          {/* Highlighted projects — large cards */}
          <div className="flex flex-col gap-5 sm:gap-6 mb-8 sm:mb-10">
            <div className="reveal">
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-teal-600 mb-3 block"
                style={{ fontFamily: "Geist Mono, monospace" }}>
                <Star className="w-3 h-3 inline mr-1" />Projets differenciants
              </span>
            </div>
            {projects.filter(p => p.highlight).map((project, i) => (
              <div key={project.key}
                className={`reveal group grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 xl:gap-14 items-center ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}
                style={{ transitionDelay: `${i * 80}ms` }}>
                {/* Visual — real image */}
                <div className={`relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg [direction:ltr] ${!project.image ? project.mockupBg : ""}`}>
                  {project.image ? (
                    <img src={project.image} alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <>
                      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                      <div className="relative z-10 flex flex-col items-center justify-center gap-3 sm:gap-4 p-6 sm:p-8 h-full">
                        <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${project.accent} flex items-center justify-center text-white shadow-lg`}>
                          {project.icon}
                        </div>
                      </div>
                    </>
                  )}
                  {/* Badge overlay */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className={`text-[0.6rem] font-bold uppercase tracking-widest text-white px-3 py-1 rounded-full shadow-md ${project.badgeColor}`}
                      style={{ fontFamily: "Geist Mono, monospace" }}>{project.badge}</span>
                  </div>
                </div>
                {/* Content */}
                <div className="flex flex-col justify-center [direction:ltr]">
                  <div className="flex items-center gap-2 mb-2">
                    <FolderOpen className="w-4 h-4 text-teal-500" />
                    <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-teal-600"
                      style={{ fontFamily: "Geist Mono, monospace" }}>{project.subtitle}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1A1A1A] mb-3 sm:mb-4"
                    style={{ fontFamily: "Syne, sans-serif" }}>{project.title}</h3>
                  <p className="text-sm sm:text-base text-[#666] leading-relaxed mb-4 sm:mb-5"
                    style={{ fontFamily: "Geist, sans-serif" }}>{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
                    {project.tags.map((tag) => <span key={tag} className="skill-badge">{tag}</span>)}
                  </div>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-teal-700 transition-all self-start shadow-md"
                      style={{ fontFamily: "Geist Mono, monospace" }}>
                      Voir le site <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Other projects — compact grid */}
          <div className="reveal mb-4">
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#888] mb-4 block"
              style={{ fontFamily: "Geist Mono, monospace" }}>Autres projets</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projects.filter(p => !p.highlight).map((project, i) => (
              <div key={project.key}
                className="reveal bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E8E4DF] hover:shadow-md hover:border-teal-200 transition-all group"
                style={{ transitionDelay: `${i * 60}ms` }}>
                <div className={`relative h-36 sm:h-40 overflow-hidden ${!project.image ? project.mockupBg : ""}`}>
                  {project.image ? (
                    <img src={project.image} alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <>
                      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-2">
                        <div className={`w-10 h-10 rounded-xl ${project.accent} flex items-center justify-center text-white shadow-md`}>
                          {project.icon}
                        </div>
                      </div>
                    </>
                  )}
                  <div className="absolute top-2 left-2 z-10">
                    <span className={`text-[0.55rem] font-bold uppercase tracking-widest text-white px-2 py-0.5 rounded-full shadow-sm ${project.badgeColor}`}
                      style={{ fontFamily: "Geist Mono, monospace" }}>{project.badge}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-[#1A1A1A] mb-1 leading-snug"
                    style={{ fontFamily: "Syne, sans-serif" }}>{project.title}</h4>
                  <p className="text-xs text-[#666] leading-relaxed line-clamp-2 mb-3"
                    style={{ fontFamily: "Geist, sans-serif" }}>{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[0.55rem] font-semibold uppercase tracking-wider bg-[#F5F2EE] text-[#666] px-2 py-0.5 rounded-full border border-[#E8E4DF]"
                        style={{ fontFamily: "Geist Mono, monospace" }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SKILLS ======================================================= */}
      <section id="skills" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20 max-w-[1400px] mx-auto">
        <div className="reveal mb-10 sm:mb-14">
          <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-teal-600"
            style={{ fontFamily: "Geist Mono, monospace" }}>Expertise technique</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1A1A1A] mt-2"
            style={{ fontFamily: "Syne, sans-serif" }}>Competences</h2>
          <p className="text-sm text-[#888] mt-2 max-w-xl" style={{ fontFamily: "Geist, sans-serif" }}>
            Classes par niveau de maitrise — de "coeur de metier" a "notions avancees".
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {skillGroups.map((group, i) => {
            const icons: Record<string, ReactNode> = {
              "Data Engineering": <GitBranch className="w-5 h-5" />,
              "Bases de donnees & SQL": <Database className="w-5 h-5" />,
              "Programmation": <Code2 className="w-5 h-5" />,
              "BI & Visualisation": <BarChart3 className="w-5 h-5" />,
              "QA & Automatisation": <CheckCircle2 className="w-5 h-5" />,
              "Cloud & DevOps": <Cloud className="w-5 h-5" />,
              "Securite & Backend": <Shield className="w-5 h-5" />,
              "Machine Learning": <Cpu className="w-5 h-5" />,
            };
            return (
              <div key={group.category}
                className="reveal bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-[#E8E4DF] hover:shadow-md hover:border-teal-200 transition-all"
                style={{ transitionDelay: `${i * 50}ms` }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                      {icons[group.category]}
                    </div>
                    <h3 className="font-bold text-[#1A1A1A] text-xs leading-tight"
                      style={{ fontFamily: "Syne, sans-serif" }}>{group.category}</h3>
                  </div>
                </div>
                <span className={`text-[0.55rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-3 inline-block ${group.levelColor}`}
                  style={{ fontFamily: "Geist Mono, monospace" }}>{group.level}</span>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span key={skill} className="skill-badge text-[0.6rem]">{skill}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== ABOUT ======================================================== */}
      <section id="about" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20"
        style={{ backgroundColor: "#EFEBE5" }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div className="reveal">
            <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-teal-600"
              style={{ fontFamily: "Geist Mono, monospace" }}>A propos</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1A1A1A] mt-2 mb-5"
              style={{ fontFamily: "Syne, sans-serif" }}>Qui suis-je ?</h2>
            <div className="text-sm sm:text-base text-[#555] leading-relaxed space-y-3 sm:space-y-4"
              style={{ fontFamily: "Geist, sans-serif" }}>
              <p>
                Je suis <strong className="text-[#1A1A1A]">Joel Deboston Tchinda Tchouala</strong>, ingenieur informatique diplome de 3iL Ingenieurs (BAC+5).
              </p>
              <p>
                Mon profil est hybride : <strong className="text-[#1A1A1A]">data engineering, backend, automatisation et securite applicative</strong>. J'ai deja livre des pipelines ETL en production, des outils de veille deployes publiquement, et des systemes de tests automatises sur des projets reels.
              </p>
              <p>
                Je suis anime par un <strong className="text-[#1A1A1A]">esprit d'analyse</strong>, une forte <strong className="text-[#1A1A1A]">autonomie</strong> et une passion pour les <strong className="text-[#1A1A1A]">echecs</strong> — qui m'ont appris la rigueur strategique et la patience.
              </p>
            </div>
        
          </div>

          <div className="reveal grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: <Database className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Data Engineering", desc: "Pipelines ETL robustes en production" },
              { icon: <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Business Intelligence", desc: "Dashboards Power BI & analyses financieres" },
              { icon: <Shield className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Securite & QA", desc: "OWASP, tests automatises, audit AWS" },
              { icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Autonomie & Livraison", desc: "Produits deployes, systemes en production" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-[#E8E4DF] hover:border-teal-200 hover:shadow-md transition-all group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 mb-3 group-hover:bg-teal-600 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h4 className="font-bold text-[#1A1A1A] text-xs sm:text-sm mb-1"
                  style={{ fontFamily: "Syne, sans-serif" }}>{item.title}</h4>
                <p className="text-[0.65rem] sm:text-xs text-[#888] leading-relaxed"
                  style={{ fontFamily: "Geist, sans-serif" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EDUCATION & CERTIFICATIONS =================================== */}
      <section id="education" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16">
          {/* Education */}
          <div>
            <div className="reveal mb-8 sm:mb-10">
              <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-teal-600"
                style={{ fontFamily: "Geist Mono, monospace" }}>Formation</span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] mt-2"
                style={{ fontFamily: "Syne, sans-serif" }}>Parcours Academique</h2>
            </div>
            <div className="flex flex-col gap-4 sm:gap-5">
              {education.map((edu, i) => (
                <div key={i} className="reveal bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-[#E8E4DF] hover:border-teal-200 transition-all"
                  style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0 mt-0.5">
                      <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <h3 className="font-bold text-[#1A1A1A] text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
                          {edu.degree}
                          {edu.current && <span className="ml-2 text-[0.55rem] font-bold uppercase tracking-wider bg-teal-500 text-white px-2 py-0.5 rounded-full">En cours</span>}
                        </h3>
                        <span className="text-[0.6rem] font-semibold text-teal-600 bg-teal-50 px-2 py-1 rounded-full shrink-0"
                          style={{ fontFamily: "Geist Mono, monospace" }}>{edu.period}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-teal-700 mt-1" style={{ fontFamily: "Geist, sans-serif" }}>
                        {edu.school}{edu.location && ` · ${edu.location}`}
                      </p>
                      <p className="text-xs text-[#888] mt-1.5 leading-relaxed" style={{ fontFamily: "Geist, sans-serif" }}>{edu.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications + Languages */}
          <div>
            <div className="reveal mb-8 sm:mb-10">
              <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-teal-600"
                style={{ fontFamily: "Geist Mono, monospace" }}>Certifications</span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] mt-2"
                style={{ fontFamily: "Syne, sans-serif" }}>Certifications & Langues</h2>
            </div>
            <div className="flex flex-col gap-3 sm:gap-4 mb-7 sm:mb-8">
              {certifications.map((cert, i) => (
                <div key={i} className="reveal flex items-center gap-3 sm:gap-4 bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-[#E8E4DF] hover:border-teal-200 transition-all"
                  style={{ transitionDelay: `${i * 60}ms` }}>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-medium text-[#333]" style={{ fontFamily: "Geist, sans-serif" }}>{cert.label}</div>
                    <div className="text-[0.6rem] text-[#888] mt-0.5" style={{ fontFamily: "Geist Mono, monospace" }}>{cert.org}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="reveal bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-[#E8E4DF]">
              <h3 className="font-bold text-[#1A1A1A] text-sm mb-4" style={{ fontFamily: "Syne, sans-serif" }}>Langues</h3>
              <div className="flex flex-col gap-4">
                {[
                  { lang: "Francais", level: "Natif", pct: 100 },
                  { lang: "Anglais", level: "B1+ Professionnel", pct: 65 },
                ].map((l) => (
                  <div key={l.lang}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-[#333]" style={{ fontFamily: "Geist, sans-serif" }}>{l.lang}</span>
                      <span className="text-xs text-teal-600 font-semibold" style={{ fontFamily: "Geist Mono, monospace" }}>{l.level}</span>
                    </div>
                    <div className="h-1.5 bg-[#E8E4DF] rounded-full overflow-hidden">
                      <div className="h-full bg-teal-500 rounded-full" style={{ width: `${l.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ====================================================== */}
      <section id="contact" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20"
        style={{ backgroundColor: "#1A1A1A" }}>
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal text-center mb-10 sm:mb-14">
            <span className="text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-teal-400"
              style={{ fontFamily: "Geist Mono, monospace" }}>Contact</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-3 mb-4"
              style={{ fontFamily: "Syne, sans-serif" }}>Travaillons ensemble</h2>
            <p className="text-sm sm:text-base text-white/50 max-w-lg mx-auto leading-relaxed"
              style={{ fontFamily: "Geist, sans-serif" }}>
              Disponible en alternance des septembre 2026 (3 jours ecole / 2 jours entreprise). N'hesitez pas a me contacter.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-4xl mx-auto">
            {[
              { icon: <Mail className="w-5 h-5" />, label: "Email", value: "tchindajoel25120@gmail.com", href: "mailto:tchindajoel25120@gmail.com" },
              { icon: <Phone className="w-5 h-5" />, label: "Telephone", value: "07 44 82 17 80", href: "tel:+33744821780" },
              { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", value: "Joel Tchinda", href: "https://www.linkedin.com/in/jo%C3%ABl-deboston-tchinda-b12311226/" },
              { icon: <Github className="w-5 h-5" />, label: "GitHub", value: "TCHINDAJOEL", href: "https://github.com/TCHINDAJOEL/" },
            ].map((contact, i) => (
              <a key={i} href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="reveal flex sm:flex-col items-center sm:items-center gap-4 sm:gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 hover:bg-white/10 hover:border-teal-500/50 transition-all group"
                style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-white transition-all shrink-0">
                  {contact.icon}
                </div>
                <div className="flex-1 sm:text-center">
                  <div className="text-[0.6rem] font-semibold uppercase tracking-widest text-white/40 mb-0.5"
                    style={{ fontFamily: "Geist Mono, monospace" }}>{contact.label}</div>
                  <div className="text-sm font-medium text-white group-hover:text-teal-300 transition-colors break-all sm:break-normal"
                    style={{ fontFamily: "Geist, sans-serif" }}>{contact.value}</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-teal-400 transition-colors shrink-0 hidden sm:block" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ======================================================= */}
      <footer className="py-6 sm:py-8 px-4 sm:px-6 lg:px-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3"
        style={{ backgroundColor: "#1A1A1A" }}>
        <span className="text-xl sm:text-2xl font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
          JT<span className="text-teal-500">.</span>
        </span>
        <p className="text-[0.65rem] sm:text-xs text-white/30 text-center" style={{ fontFamily: "Geist, sans-serif" }}>
          2026 Joel Deboston Tchinda Tchouala · Data Engineer & IA
        </p>
        <div className="flex items-center gap-4">
          <a href="mailto:tchindajoel25120@gmail.com" className="text-white/30 hover:text-teal-400 transition-colors">
            <Mail className="w-4 h-4" />
          </a>
          <a href="https://www.linkedin.com/in/jo%C3%ABl-deboston-tchinda-b12311226/" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-teal-400 transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="https://github.com/TCHINDAJOEL/" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-teal-400 transition-colors">
            <Github className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
