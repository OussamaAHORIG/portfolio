export type Lang = "fr" | "en";
export type Theme = "dark" | "light";
export type LocalizedText = { fr: string; en: string };
export type LocalizedList = { fr: string[]; en: string[] };

export type SkillCategoryId =
  | "languages"
  | "backend"
  | "frontend"
  | "databases"
  | "devops"
  | "methods";

export type ProjectCategoryId =
  | "all"
  | "fullstack"
  | "mobile"
  | "web"
  | "data";

export interface ProfileData {
  name: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: LocalizedText;
  github: string;
  linkedin: string;
  cvUrl: string;
  role: LocalizedText;
  availability: LocalizedText;
  greeting: LocalizedText;
  summary: LocalizedText;
  aboutP1: LocalizedText;
  aboutP2: LocalizedText;
  softSkills: LocalizedText[];
  languages: LocalizedText[];
}

export interface SkillGroup {
  id: SkillCategoryId;
  label: LocalizedText;
  items: string[];
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategoryId, "all">;
  categoryLabel: LocalizedText;
  accent: string;
  badgeClass: "tag-accent" | "tag-emerald" | "tag-amber";
  date: LocalizedText;
  title: LocalizedText;
  org: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedList;
  tags: string[];
  github: string;
  demo: string;
}

export interface ExperienceItem {
  date: LocalizedText;
  title: LocalizedText;
  org: LocalizedText;
  tags: string[];
}

export interface EducationItem {
  date: string;
  title: LocalizedText;
  org: LocalizedText;
}

export interface ProjectCategoryOption {
  id: ProjectCategoryId;
  label: LocalizedText;
}

/* =====================================================================
   DATA CONFIGURATION
   Modifiez simplement les objets ci-dessous pour mettre à jour vos liens
   GitHub, LinkedIn, CV, descriptions ou nouveaux projets.
   ===================================================================== */

export const PROFILE_DATA: ProfileData = {
  name: "Oussama Ahorig",
  email: "ahorigue@gmail.com",
  phone: "06 21 24 80 86",
  phoneHref: "+212621248086",
  location: { fr: "Maroc", en: "Morocco" },
  // Renseignez vos liens ci-dessous pour afficher automatiquement les boutons correspondants :
  github: "", // ex: "https://github.com/OussamaAHORIG"
  linkedin: "", // ex: "https://www.linkedin.com/in/votre-profil"
  cvUrl: "", // ex: "/CV_Finale.pdf"
  role: {
    fr: "Ingénieur Logiciel — Développeur Full Stack Java",
    en: "Software Engineer — Full Stack Java Developer",
  },
  availability: {
    fr: "Disponible · Développeur Java / Full Stack Junior",
    en: "Available · Junior Java / Full Stack Developer",
  },
  greeting: { fr: "Bonjour, je suis", en: "Hello, I'm" },
  summary: {
    fr: "Diplômé d’un Master en Ingénierie Logicielle, avec une expérience pratique en développement d’applications web et mobiles. Compétences en Java, Spring Boot, REST API, Angular, React, React Native, SQL et Docker, avec une approche orientée conception logicielle, bases de données et architecture.",
    en: "Software Engineering Master’s graduate with hands-on experience developing web and mobile applications. Skilled in Java, Spring Boot, REST APIs, Angular, React, React Native, SQL, and Docker, focused on application design, database management, and software architecture.",
  },
  aboutP1: {
    fr: "Diplômé d’un Master d’Excellence en Ingénierie Logicielle (Faculté des Sciences, Agadir), j’ai consolidé un socle technique couvrant le développement backend Java / Spring Boot, les architectures microservices, le frontend moderne (Angular, React.js) et le mobile cross-platform (React Native, Flutter).",
    en: "With a Master of Excellence in Software Engineering (Faculty of Sciences, Agadir), I have built a strong foundation spanning Java / Spring Boot backend systems, microservices architecture, modern frontend frameworks (Angular, React.js), and cross-platform mobile apps (React Native, Flutter).",
  },
  aboutP2: {
    fr: "Mon parcours m’a également mené à travailler sur la modélisation de bases de données (MySQL, PostgreSQL, Oracle), la conteneurisation Docker et l’analyse de données Python / Power BI. Je recherche un poste de Développeur Java / Full Stack Junior au sein d’un environnement technologique stimulant.",
    en: "My background also covers relational database design (MySQL, PostgreSQL, Oracle), Docker containerization, and Python / Power BI data analysis. I am currently looking for a Junior Java / Full Stack Developer position in a stimulating technical environment.",
  },
  softSkills: [
    {
      fr: "Esprit d’analyse et résolution de problèmes",
      en: "Analytical mindset & problem solving",
    },
    {
      fr: "Esprit d’équipe & leadership",
      en: "Team spirit & leadership",
    },
  ],
  languages: [
    { fr: "Français", en: "French" },
    { fr: "Anglais", en: "English" },
    { fr: "Arabe", en: "Arabic" },
  ],
};

export const SKILLS_DATA: SkillGroup[] = [
  {
    id: "languages",
    label: { fr: "Langages", en: "Languages" },
    items: ["Java", "PHP", "Python", "JavaScript", "SQL", "HTML/CSS", "Dart"],
  },
  {
    id: "backend",
    label: { fr: "Backend", en: "Backend" },
    items: ["Spring Boot", "REST API", "CodeIgniter 4", "PHP"],
  },
  {
    id: "frontend",
    label: { fr: "Frontend / Mobile", en: "Frontend / Mobile" },
    items: ["Angular", "React.js", "React Native", "Flutter"],
  },
  {
    id: "databases",
    label: { fr: "Bases de données", en: "Databases" },
    items: [
      "MySQL",
      "PostgreSQL",
      "SQL",
      "Oracle",
      "Conception & modélisation",
      "Firebase",
    ],
  },
  {
    id: "devops",
    label: { fr: "Outils & DevOps", en: "Tools & DevOps" },
    items: ["Git", "Docker", "Maven", "Jira", "Kubernetes"],
  },
  {
    id: "methods",
    label: { fr: "Méthodologies", en: "Methodologies" },
    items: ["Agile / Scrum", "Git", "Bonnes pratiques logicielles"],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "ghila",
    category: "mobile",
    categoryLabel: { fr: "Mobile & Full Stack", en: "Mobile & Full Stack" },
    accent: "var(--accent)",
    badgeClass: "tag-accent",
    date: { fr: "févr. 2026 – août 2026", en: "Feb 2026 – Aug 2026" },
    title: {
      fr: "GHILA — Application mobile de gestion des commandes et de livraison",
      en: "GHILA — Order & Delivery Management Mobile App",
    },
    org: {
      fr: "Projet de Fin d’Études (PFE)",
      en: "Final Year Project (PFE)",
    },
    description: {
      fr: "Conception et développement d’une application mobile complète de gestion des commandes et de suivi de livraison adossée à une API backend Java Spring Boot et conteneurisée avec Docker.",
      en: "Design and development of an end-to-end mobile application for order management and delivery tracking, powered by a Java Spring Boot backend API and containerized with Docker.",
    },
    highlights: {
      fr: [
        "Backend REST développé avec Java, Spring Boot et Maven",
        "Interface mobile cross-platform réalisée avec React Native",
        "Persistance relationnelle sous MySQL et déploiement conteneurisé Docker",
        "Gestion de version et collaboration via Git",
      ],
      en: [
        "REST backend built with Java, Spring Boot, and Maven",
        "Cross-platform mobile client built with React Native",
        "Relational storage using MySQL with Docker containerization",
        "Version control and workflow managed with Git",
      ],
    },
    tags: [
      "Java",
      "Spring Boot",
      "React Native",
      "MySQL",
      "Docker",
      "Git",
      "Maven",
    ],
    github: "",
    demo: "",
  },
  {
    id: "reservation-microservices",
    category: "fullstack",
    categoryLabel: { fr: "Architecture", en: "Architecture" },
    accent: "var(--accent-2)",
    badgeClass: "tag-emerald",
    date: { fr: "oct. 2025 – nov. 2025", en: "Oct 2025 – Nov 2025" },
    title: {
      fr: "Système de réservation en architecture microservices",
      en: "Microservices Reservation System",
    },
    org: {
      fr: "Projet d’architecture logicielle",
      en: "Software Architecture Project",
    },
    description: {
      fr: "Développement d’un système de réservation basé sur une architecture microservices, combinant un frontend moderne React.js, une base de données PostgreSQL et l’orchestration par Docker.",
      en: "Development of a reservation platform structured around a microservices architecture, combining a React.js frontend, PostgreSQL persistence, and Docker containers.",
    },
    highlights: {
      fr: [
        "Découpage fonctionnel en services indépendants",
        "Stockage des données structuré avec PostgreSQL",
        "Interface web réactive développée avec React.js",
        "Environnement reproductible et isolé avec Docker",
      ],
      en: [
        "Modular decomposition into independent services",
        "Structured relational persistence with PostgreSQL",
        "Responsive web frontend developed with React.js",
        "Reproducible isolated runtime powered by Docker",
      ],
    },
    tags: ["PostgreSQL", "React.js", "Docker"],
    github: "",
    demo: "",
  },
  {
    id: "exam-management",
    category: "web",
    categoryLabel: { fr: "Web", en: "Web" },
    accent: "var(--accent-warm)",
    badgeClass: "tag-amber",
    date: { fr: "avr. 2024 – mai 2024", en: "Apr 2024 – May 2024" },
    title: {
      fr: "Application web de gestion des examens",
      en: "Exam Management Web Application",
    },
    org: { fr: "Projet Web Full Stack", en: "Full Stack Web Project" },
    description: {
      fr: "Application web dédiée à la gestion des examens, conçue en méthodologie Agile avec un backend CodeIgniter 4 et un frontend Angular.",
      en: "Web application for managing academic exams, delivered using Agile methodology with a CodeIgniter 4 backend and an Angular frontend.",
    },
    highlights: {
      fr: [
        "Architecture backend structurée sous CodeIgniter 4 (PHP)",
        "Interface SPA développée avec Angular",
        "Travail itératif guidé par la méthodologie Agile",
        "Suivi du code source avec Git",
      ],
      en: [
        "Structured backend architecture using CodeIgniter 4 (PHP)",
        "Single-page web interface built with Angular",
        "Iterative delivery guided by Agile methodology",
        "Source code version control with Git",
      ],
    },
    tags: ["CodeIgniter 4", "Angular", "Git", "Agile"],
    github: "",
    demo: "",
  },
  {
    id: "hcp-enet",
    category: "data",
    categoryLabel: { fr: "Data & BI", en: "Data & BI" },
    accent: "var(--accent-2)",
    badgeClass: "tag-emerald",
    date: { fr: "avr. 2024 – mai 2024", en: "Apr 2024 – May 2024" },
    title: {
      fr: "Analyse de l’Enquête Nationale sur l’Emploi du Temps (ENET - 2012)",
      en: "Analysis of the National Time Use Survey (ENET - 2012)",
    },
    org: {
      fr: "Stage — Haut-Commissariat au Plan, Guelmim",
      en: "Internship — High Commission for Planning, Guelmim",
    },
    description: {
      fr: "Projet de stage portant sur l’exploration, le traitement statistique et la visualisation des données issues de l’Enquête Nationale sur l’Emploi du Temps (ENET - 2012).",
      en: "Internship project focused on exploratory analysis, statistical processing, and visual reporting of the National Time Use Survey (ENET - 2012).",
    },
    highlights: {
      fr: [
        "Préparation et analyse des jeux de données avec Python et Pandas",
        "Visualisations statistiques réalisées avec Matplotlib et Seaborn",
        "Restitution décisionnelle et tableaux de bord sous Power BI",
      ],
      en: [
        "Data preparation and analysis using Python and Pandas",
        "Statistical charts created with Matplotlib and Seaborn",
        "Interactive reporting dashboards built with Power BI",
      ],
    },
    tags: ["Python", "Pandas", "Matplotlib/Seaborn", "Power BI"],
    github: "",
    demo: "",
  },
  {
    id: "library-management",
    category: "web",
    categoryLabel: { fr: "Web", en: "Web" },
    accent: "var(--accent-warm)",
    badgeClass: "tag-amber",
    date: { fr: "avr. 2023 – mai 2023", en: "Apr 2023 – May 2023" },
    title: {
      fr: "Application web de gestion des bibliothèques",
      en: "Library Management Web Application",
    },
    org: {
      fr: "Stage — Graphie Service SARL",
      en: "Internship — Graphie Service SARL",
    },
    description: {
      fr: "Développement d’une application web de gestion des bibliothèques permettant le suivi des ouvrages et opérations courantes, avec interface responsive Bootstrap et base MySQL.",
      en: "Development of a web application for library management featuring a responsive Bootstrap interface, PHP backend, and MySQL database.",
    },
    highlights: {
      fr: [
        "Interfaces web responsives en HTML, CSS et Bootstrap",
        "Logique serveur développée en PHP",
        "Conception et gestion de base de données MySQL",
      ],
      en: [
        "Responsive web interface built with HTML, CSS, and Bootstrap",
        "Server-side logic implemented in PHP",
        "MySQL database design and management",
      ],
    },
    tags: ["HTML", "CSS", "Bootstrap", "PHP", "MySQL"],
    github: "",
    demo: "",
  },
  {
    id: "house-rental-mobile",
    category: "mobile",
    categoryLabel: { fr: "Mobile", en: "Mobile" },
    accent: "var(--accent)",
    badgeClass: "tag-accent",
    date: { fr: "janv. 2022 – mars 2023", en: "Jan 2022 – Mar 2023" },
    title: {
      fr: "Application mobile de location de maisons",
      en: "House Rental Mobile Application",
    },
    org: {
      fr: "Projet de Fin d’Études (DUT)",
      en: "Final Year Project (DUT)",
    },
    description: {
      fr: "Développement d’une application mobile cross-platform dédiée à la location de maisons, construite avec Flutter, Dart et les services cloud Firebase.",
      en: "Cross-platform mobile application dedicated to house rentals, built with Flutter, Dart, and Firebase cloud services.",
    },
    highlights: {
      fr: [
        "Interface mobile fluide multi-plateforme avec Flutter et Dart",
        "Services backend et synchronisation temps réel via Firebase",
      ],
      en: [
        "Cross-platform mobile UI built with Flutter and Dart",
        "Cloud backend services and data sync powered by Firebase",
      ],
    },
    tags: ["Flutter", "Dart", "Firebase"],
    github: "",
    demo: "",
  },
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    date: { fr: "févr. 2026 – août 2026", en: "Feb 2026 – Aug 2026" },
    title: {
      fr: "Projet de Fin d’Études — GHILA",
      en: "Final Year Project — GHILA",
    },
    org: {
      fr: "Application mobile de gestion des commandes et de livraison",
      en: "Order & delivery management mobile app",
    },
    tags: [
      "Java",
      "Spring Boot",
      "React Native",
      "MySQL",
      "Docker",
      "Git",
      "Maven",
    ],
  },
  {
    date: { fr: "févr. 2026 – août 2026", en: "Feb 2026 – Aug 2026" },
    title: {
      fr: "Stage de Fin d’Études (PFE)",
      en: "Final Year Internship (PFE)",
    },
    org: { fr: "Advanced Agency", en: "Advanced Agency" },
    tags: [],
  },
  {
    date: { fr: "oct. 2025 – nov. 2025", en: "Oct 2025 – Nov 2025" },
    title: {
      fr: "Système de réservation en architecture microservices",
      en: "Microservices reservation system",
    },
    org: { fr: "Projet technique", en: "Technical project" },
    tags: ["PostgreSQL", "React.js", "Docker"],
  },
  {
    date: { fr: "avr. 2024 – mai 2024", en: "Apr 2024 – May 2024" },
    title: {
      fr: "Application web de gestion des examens",
      en: "Exam management web app",
    },
    org: { fr: "Développement Full Stack", en: "Full Stack development" },
    tags: ["CodeIgniter 4", "Angular", "Git", "Agile"],
  },
  {
    date: { fr: "avr. 2024 – mai 2024", en: "Apr 2024 – May 2024" },
    title: {
      fr: "Stage — Analyse ENET (2012)",
      en: "Internship — ENET (2012) Analysis",
    },
    org: {
      fr: "Haut-Commissariat au Plan, Guelmim",
      en: "High Commission for Planning, Guelmim",
    },
    tags: ["Python", "Pandas", "Matplotlib/Seaborn", "Power BI"],
  },
  {
    date: { fr: "avr. 2023 – mai 2023", en: "Apr 2023 – May 2023" },
    title: {
      fr: "Stage (2 mois) — Gestion des bibliothèques",
      en: "Internship (2 months) — Library management",
    },
    org: { fr: "Graphie Service SARL", en: "Graphie Service SARL" },
    tags: ["HTML", "CSS", "Bootstrap", "PHP", "MySQL"],
  },
  {
    date: { fr: "janv. 2022 – mars 2023", en: "Jan 2022 – Mar 2023" },
    title: {
      fr: "Projet de Fin d’Études — Location de maisons",
      en: "Final Year Project — House rental mobile app",
    },
    org: { fr: "Application mobile", en: "Mobile application" },
    tags: ["Flutter", "Dart", "Firebase"],
  },
  {
    date: { fr: "juill. 2022 – août 2022", en: "Jul 2022 – Aug 2022" },
    title: {
      fr: "Stage d’initiation (1 mois)",
      en: "Introductory Internship (1 month)",
    },
    org: { fr: "Agagold", en: "Agagold" },
    tags: [],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    date: "2024 – 2026",
    title: {
      fr: "Master d’Excellence — Ingénierie Logicielle",
      en: "Master of Excellence — Software Engineering",
    },
    org: {
      fr: "Faculté des Sciences, Agadir",
      en: "Faculty of Sciences, Agadir",
    },
  },
  {
    date: "2023 – 2024",
    title: {
      fr: "Licence professionnelle — Informatique Décisionnelle et Statistiques",
      en: "Professional Bachelor — Business Intelligence & Statistics",
    },
    org: {
      fr: "École Supérieure de Technologie, Guelmim",
      en: "Higher School of Technology, Guelmim",
    },
  },
  {
    date: "2021 – 2023",
    title: {
      fr: "Diplôme Universitaire de Technologie (DUT) — Informatique",
      en: "University Diploma of Technology (DUT) — Computer Science",
    },
    org: {
      fr: "École Supérieure de Technologie, Guelmim",
      en: "Higher School of Technology, Guelmim",
    },
  },
  {
    date: "2020 – 2021",
    title: {
      fr: "Baccalauréat — Sciences Physiques",
      en: "Baccalaureate — Physical Sciences",
    },
    org: {
      fr: "Lycée Ali Ibn Abi Talib, Tarfaya",
      en: "Ali Ibn Abi Talib High School, Tarfaya",
    },
  },
];

export const PROJECT_CATEGORIES: ProjectCategoryOption[] = [
  { id: "all", label: { fr: "Tout", en: "All" } },
  {
    id: "fullstack",
    label: {
      fr: "Full Stack / Microservices",
      en: "Full Stack / Microservices",
    },
  },
  { id: "mobile", label: { fr: "Mobile", en: "Mobile" } },
  { id: "web", label: { fr: "Web", en: "Web" } },
  { id: "data", label: { fr: "Data & BI", en: "Data & BI" } },
];

export const I18N = {
  fr: {
    pageTitle: "Oussama Ahorig — Ingénieur Logiciel | Full Stack Java",
    nav: {
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      experience: "Parcours",
      contact: "Contact",
      homeAria: "Oussama Ahorig — Accueil",
      mainAria: "Navigation principale",
      langAria: "Changer de langue",
      themeAria: "Changer le thème",
      menuAria: "Ouvrir le menu",
    },
    hero: {
      ctaProjects: "Voir les projets",
      ctaContact: "Me contacter",
      ctaCv: "Télécharger CV",
      codeAria: "Aperçu du profil développeur en Java",
      codeComment: "// Profil orienté conception & architecture",
      codeDegree: "Master Ingénierie Logicielle",
      codeReturn: "Développeur Java / Full Stack Junior",
    },
    stats: {
      projects: "Projets réalisés",
      internships: "Stages professionnels",
      degree: "Ingénierie Logicielle",
      tech: "Compétences techniques",
    },
    about: {
      eyebrow: "// Profil",
      title: "À propos",
      bioHeading: "Ingénierie logicielle & conception Full Stack",
      softHeading: "Qualités & Langues",
      langLabel: "Langues",
    },
    skills: {
      eyebrow: "// Stack technique",
      title: "Compétences techniques",
      desc: "Technologies, frameworks, bases de données et outils DevOps mobilisés sur mes projets académiques et stages.",
      all: "Tout",
      filterAria: "Filtrer les compétences",
    },
    projects: {
      eyebrow: "// Réalisations",
      title: "Projets sélectionnés",
      desc: "Applications web, mobiles, architecture microservices et analyse de données issues de mon parcours.",
      all: "Tout",
      filterAria: "Filtrer les projets",
      detailsBtn: "Voir les détails",
      codeBtn: "Code",
      demoBtn: "Démo",
    },
    exp: {
      eyebrow: "// Parcours",
      title: "Expériences & Formation",
      workHeading: "Expériences professionnelles & PFE",
      eduHeading: "Formation académique",
    },
    contact: {
      eyebrow: "// Contact",
      title: "Échangeons ensemble",
      desc: "Disponible pour échanger autour d’opportunités de Développeur Java / Full Stack Junior ou de collaborations techniques.",
      emailLabel: "Email",
      phoneLabel: "Téléphone",
      locLabel: "Localisation",
      copyBtn: "Copier",
      callBtn: "Appeler",
      formName: "Nom",
      formEmail: "Email",
      formSubject: "Objet",
      formMessage: "Message",
      phName: "Votre nom",
      phEmail: "nom@entreprise.com",
      phSubject: "Opportunité Développeur Full Stack Java",
      phMessage: "Parlez-moi du poste ou du projet...",
      submitBtn: "Envoyer le message",
      formNote:
        "Le formulaire ouvre votre client email avec le message pré-rempli vers ahorigue@gmail.com.",
    },
    modal: {
      highlightsLabel: "Points clés",
      stackLabel: "Technologies utilisées",
      close: "Fermer",
    },
    footer: {
      top: "Haut de page",
      role: "Ingénieur Logiciel Full Stack Java.",
    },
    toast: {
      copied: "Email copié : ",
      copyFail: "Impossible de copier automatiquement.",
      formError:
        "Veuillez renseigner tous les champs avec une adresse email valide.",
      mailReady: "Ouverture de votre messagerie avec le message prêt.",
    },
  },
  en: {
    pageTitle: "Oussama Ahorig — Software Engineer | Full Stack Java",
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      homeAria: "Oussama Ahorig — Home",
      mainAria: "Main navigation",
      langAria: "Switch language",
      themeAria: "Toggle theme",
      menuAria: "Open menu",
    },
    hero: {
      ctaProjects: "View Projects",
      ctaContact: "Contact Me",
      ctaCv: "Download CV",
      codeAria: "Developer profile preview in Java",
      codeComment: "// Focused on clean design & architecture",
      codeDegree: "Master in Software Engineering",
      codeReturn: "Junior Java / Full Stack Developer",
    },
    stats: {
      projects: "Featured projects",
      internships: "Internships",
      degree: "Software Engineering",
      tech: "Technical skills",
    },
    about: {
      eyebrow: "// Profile",
      title: "About",
      bioHeading: "Software engineering & Full Stack delivery",
      softHeading: "Soft Skills & Languages",
      langLabel: "Languages",
    },
    skills: {
      eyebrow: "// Tech Stack",
      title: "Technical Skills",
      desc: "Languages, frameworks, databases, and DevOps tools applied across academic projects and internships.",
      all: "All",
      filterAria: "Filter skills",
    },
    projects: {
      eyebrow: "// Selected Work",
      title: "Projects",
      desc: "Web applications, mobile apps, microservices architecture, and data analysis projects from my background.",
      all: "All",
      filterAria: "Filter projects",
      detailsBtn: "View Details",
      codeBtn: "Code",
      demoBtn: "Live Demo",
    },
    exp: {
      eyebrow: "// Background",
      title: "Experience & Education",
      workHeading: "Professional Experience & PFE",
      eduHeading: "Education",
    },
    contact: {
      eyebrow: "// Contact",
      title: "Get in Touch",
      desc: "Available to discuss Junior Java / Full Stack Developer roles or technical collaborations.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locLabel: "Location",
      copyBtn: "Copy",
      callBtn: "Call",
      formName: "Name",
      formEmail: "Email",
      formSubject: "Subject",
      formMessage: "Message",
      phName: "Your name",
      phEmail: "name@company.com",
      phSubject: "Junior Full Stack Java Developer role",
      phMessage: "Tell me about the role or project...",
      submitBtn: "Send Message",
      formNote:
        "Submitting opens your email client pre-addressed to ahorigue@gmail.com.",
    },
    modal: {
      highlightsLabel: "Key Highlights",
      stackLabel: "Tech Stack",
      close: "Close",
    },
    footer: {
      top: "Back to top",
      role: "Full Stack Java Software Engineer.",
    },
    toast: {
      copied: "Email copied: ",
      copyFail: "Could not copy automatically.",
      formError: "Please complete all fields with a valid email address.",
      mailReady: "Opening your email client with the draft ready.",
    },
  },
} as const;
