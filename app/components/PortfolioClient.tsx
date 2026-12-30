"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  EDUCATION_DATA,
  EXPERIENCES_DATA,
  I18N,
  PROFILE_DATA,
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  SKILLS_DATA,
} from "@/app/data/portfolio";
import type {
  Lang,
  ProjectCategoryId,
  ProjectItem,
  SkillCategoryId,
  Theme,
} from "@/app/data/portfolio";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckIcon,
  ChevronUpIcon,
  CloseIcon,
  CodeIcon,
  DownloadIcon,
  GitHubIcon,
  GraduationCapIcon,
  LayersIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  MoonIcon,
  PhoneIcon,
  SendIcon,
  SkillIcon,
  SunIcon,
  UserIcon,
} from "@/app/components/Icons";

const NAV_IDS = ["about", "skills", "projects", "experience", "contact"] as const;
type NavId = (typeof NAV_IDS)[number];

const EXCLUDED_TECH = new Set([
  "Agile / Scrum",
  "Bonnes pratiques logicielles",
  "Conception & modélisation",
]);

export default function PortfolioClient() {
  const [lang, setLang] = useState<Lang>("fr");
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeSkillFilter, setActiveSkillFilter] = useState<
    "all" | SkillCategoryId
  >("all");
  const [activeProjectFilter, setActiveProjectFilter] =
    useState<ProjectCategoryId>("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [activeNav, setActiveNav] = useState<NavId | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [currentYear, setCurrentYear] = useState(2026);

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const t = I18N[lang];

  const uniqueTechCount = useMemo(() => {
    const items = SKILLS_DATA.flatMap((g) => g.items).filter(
      (i) => !EXCLUDED_TECH.has(i)
    );
    return new Set(items).size;
  }, []);

  const visibleSkills = useMemo(
    () =>
      activeSkillFilter === "all"
        ? SKILLS_DATA
        : SKILLS_DATA.filter((g) => g.id === activeSkillFilter),
    [activeSkillFilter]
  );

  const visibleProjects = useMemo(
    () =>
      activeProjectFilter === "all"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === activeProjectFilter),
    [activeProjectFilter]
  );

  const selectedProject: ProjectItem | null = useMemo(
    () =>
      selectedProjectId
        ? PROJECTS_DATA.find((p) => p.id === selectedProjectId) ?? null
        : null,
    [selectedProjectId]
  );

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    const storedLang = window.localStorage.getItem("oa_lang");
    if (storedLang === "fr" || storedLang === "en") {
      setLang(storedLang);
    }
    const storedTheme = window.localStorage.getItem("oa_theme");
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    }
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("oa_theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        theme === "dark" ? "#0b0f14" : "#f6f8fb"
      );
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = I18N[lang].pageTitle;
    window.localStorage.setItem("oa_lang", lang);
  }, [lang]);

  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id as NavId);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
    return () => navObserver.disconnect();
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProjectId(null);
    if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, []);

  const openProjectModal = useCallback((projectId: string) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedProjectId(projectId);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.classList.add("modal-open");
      modalCloseBtnRef.current?.focus();
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedProjectId) closeProjectModal();
        setDrawerOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedProjectId, closeProjectModal]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      showToast(t.toast.copied + PROFILE_DATA.email);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = PROFILE_DATA.email;
      document.body.appendChild(tmp);
      tmp.select();
      try {
        document.execCommand("copy");
        showToast(t.toast.copied + PROFILE_DATA.email);
      } catch {
        showToast(t.toast.copyFail);
      }
      tmp.remove();
    }
  }, [showToast, t.toast.copied, t.toast.copyFail]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = formValues.name.trim();
    const email = formValues.email.trim();
    const subject = formValues.subject.trim();
    const message = formValues.message.trim();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk || !subject || !message) {
      showToast(t.toast.formError);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/myejvydv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          subject,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      showToast(
        lang === "fr"
          ? "Message envoyé avec succès !"
          : "Message sent successfully!"
      );

      setFormValues({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch {
      showToast(
        lang === "fr"
          ? "Échec de l'envoi. Veuillez réessayer."
          : "Failed to send. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const navItems: { id: NavId; label: string }[] = [
    { id: "about", label: t.nav.about },
    { id: "skills", label: t.nav.skills },
    { id: "projects", label: t.nav.projects },
    { id: "experience", label: t.nav.experience },
    { id: "contact", label: t.nav.contact },
  ];

  const stats = [
    { value: String(PROJECTS_DATA.length), label: t.stats.projects },
    { value: "4", label: t.stats.internships },
    { value: "Bac+5", label: t.stats.degree },
    { value: `${uniqueTechCount}+`, label: t.stats.tech },
  ];

  return (
    <>
      {/* =================================================================
          NAVIGATION
          ================================================================= */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label={t.nav.homeAria}>
            <span className="brand-mark">OA</span>
            <span>{PROFILE_DATA.name}</span>
          </a>

          <nav aria-label={t.nav.mainAria}>
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeNav === item.id ? "active" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-controls">
            <button
              className="ctrl-btn"
              type="button"
              aria-label={t.nav.langAria}
              onClick={() => setLang((prev) => (prev === "fr" ? "en" : "fr"))}
            >
              {lang === "fr" ? "EN" : "FR"}
            </button>
            <button
              className="ctrl-btn icon-only"
              type="button"
              aria-label={t.nav.themeAria}
              onClick={() =>
                setTheme((prev) => (prev === "dark" ? "light" : "dark"))
              }
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              className="ctrl-btn icon-only menu-btn"
              type="button"
              aria-label={t.nav.menuAria}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer${drawerOpen ? " open" : ""}`}
        aria-hidden={!drawerOpen}
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setDrawerOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>

      <main id="top">
        {/* ===============================================================
            HERO
            =============================================================== */}
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div className="reveal in">
                <div className="availability">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span>{PROFILE_DATA.availability[lang]}</span>
                </div>
                <h1 className="hero-title">
                  <span>{PROFILE_DATA.greeting[lang]}</span>
                  <br />
                  <span className="gradient-text">{PROFILE_DATA.name}</span>
                </h1>
                <p className="hero-role">{PROFILE_DATA.role[lang]}</p>
                <p className="hero-summary">{PROFILE_DATA.summary[lang]}</p>

                <div className="hero-actions">
                  <a href="#projects" className="btn btn-primary">
                    <CodeIcon />
                    <span>{t.hero.ctaProjects}</span>
                  </a>
                  <a href="#contact" className="btn btn-secondary">
                    <MailIcon />
                    <span>{t.hero.ctaContact}</span>
                  </a>
                  {PROFILE_DATA.cvUrl ? (
                    <a
                      className="btn btn-secondary"
                      href={PROFILE_DATA.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <DownloadIcon />
                      <span>{t.hero.ctaCv}</span>
                    </a>
                  ) : null}
                </div>

                <div className="hero-meta">
                  <button
                    type="button"
                    className="meta-pill"
                    onClick={copyEmail}
                  >
                    <MailIcon size={15} />
                    <span>{PROFILE_DATA.email}</span>
                  </button>
                  <a
                    className="meta-pill"
                    href={`tel:${PROFILE_DATA.phoneHref}`}
                  >
                    <PhoneIcon size={15} />
                    <span>{PROFILE_DATA.phone}</span>
                  </a>
                  <span className="meta-pill">
                    <MapPinIcon size={15} />
                    <span>{PROFILE_DATA.location[lang]}</span>
                  </span>
                </div>
              </div>

              <div className="code-card reveal in" aria-label={t.hero.codeAria}>
                <div className="code-header">
                  <div className="window-dots" aria-hidden="true">
                    <span className="dot-r" />
                    <span className="dot-y" />
                    <span className="dot-g" />
                  </div>
                  <span className="code-filename">OussamaAhorig.java</span>
                  <span style={{ width: 36 }} />
                </div>
                <pre className="code-body">
                  <span className="cm">{t.hero.codeComment}</span>
                  {"\n"}
                  <span className="an">@RestController</span>
                  {"\n"}
                  <span className="kw">public class</span>{" "}
                  <span className="ty">OussamaAhorig</span>
                  {" {\n\n  "}
                  <span className="kw">private final</span>{" "}
                  <span className="ty">String</span>{" "}
                  <span className="pr">degree</span> ={" "}
                  <span className="st">&quot;{t.hero.codeDegree}&quot;</span>;
                  {"\n\n  "}
                  <span className="kw">private final</span>{" "}
                  <span className="ty">String</span>[]
                  {" "}
                  <span className="pr">backend</span> = {"{ "}
                  <span className="st">&quot;Java&quot;</span>,{" "}
                  <span className="st">&quot;Spring Boot&quot;</span>,{" "}
                  <span className="st">&quot;REST API&quot;</span>
                  {" };\n\n  "}
                  <span className="kw">private final</span>{" "}
                  <span className="ty">String</span>[]
                  {" "}
                  <span className="pr">frontend</span> = {"{\n    "}
                  <span className="st">&quot;Angular&quot;</span>,{" "}
                  <span className="st">&quot;React.js&quot;</span>,{" "}
                  <span className="st">&quot;React Native&quot;</span>,{" "}
                  <span className="st">&quot;Flutter&quot;</span>
                  {"\n  };\n\n  "}
                  <span className="kw">private final</span>{" "}
                  <span className="ty">String</span>[]
                  {" "}
                  <span className="pr">dataAndOps</span> = {"{\n    "}
                  <span className="st">&quot;MySQL&quot;</span>,{" "}
                  <span className="st">&quot;PostgreSQL&quot;</span>,{" "}
                  <span className="st">&quot;Oracle&quot;</span>,{" "}
                  <span className="st">&quot;Docker&quot;</span>,{" "}
                  <span className="st">&quot;Kubernetes&quot;</span>
                  {"\n  };\n\n  "}
                  <span className="an">@GetMapping</span>(
                  <span className="st">&quot;/status&quot;</span>)
                  {"\n  "}
                  <span className="kw">public</span>{" "}
                  <span className="ty">String</span> status() {"{\n    "}
                  <span className="kw">return</span>{" "}
                  <span className="st">&quot;{t.hero.codeReturn}&quot;</span>;
                  {"\n  }\n}"}
                </pre>
              </div>
            </div>

            <div className="stats-grid reveal">
              {stats.map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===============================================================
            ABOUT
            =============================================================== */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="section-eyebrow">{t.about.eyebrow}</div>
                <h2 className="section-title">{t.about.title}</h2>
              </div>
            </div>

            <div className="about-grid">
              <div className="panel reveal">
                <h3>
                  <UserIcon />
                  <span>{t.about.bioHeading}</span>
                </h3>
                <p>{PROFILE_DATA.aboutP1[lang]}</p>
                <p>{PROFILE_DATA.aboutP2[lang]}</p>
              </div>

              <div className="panel reveal">
                <h3>
                  <LayersIcon />
                  <span>{t.about.softHeading}</span>
                </h3>
                <ul className="soft-list">
                  {PROFILE_DATA.softSkills.map((s) => (
                    <li className="soft-item" key={s.en}>
                      <CheckIcon />
                      <span>{s[lang]}</span>
                    </li>
                  ))}
                </ul>
                <div className="lang-label">{t.about.langLabel}</div>
                <div className="lang-row">
                  {PROFILE_DATA.languages.map((l) => (
                    <span className="tag tag-accent" key={l.en}>
                      {l[lang]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===============================================================
            SKILLS
            =============================================================== */}
        <section className="section" id="skills">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="section-eyebrow">{t.skills.eyebrow}</div>
                <h2 className="section-title">{t.skills.title}</h2>
                <p className="section-desc">{t.skills.desc}</p>
              </div>
            </div>

            <div
              className="filter-bar reveal"
              role="tablist"
              aria-label={t.skills.filterAria}
            >
              <button
                type="button"
                className={`filter-pill${
                  activeSkillFilter === "all" ? " active" : ""
                }`}
                role="tab"
                aria-selected={activeSkillFilter === "all"}
                onClick={() => setActiveSkillFilter("all")}
              >
                {t.skills.all}
              </button>
              {SKILLS_DATA.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`filter-pill${
                    activeSkillFilter === g.id ? " active" : ""
                  }`}
                  role="tab"
                  aria-selected={activeSkillFilter === g.id}
                  onClick={() => setActiveSkillFilter(g.id)}
                >
                  {g.label[lang]}
                </button>
              ))}
            </div>

            <div className="skills-grid reveal">
              {visibleSkills.map((g) => (
                <article className="skill-card" key={g.id}>
                  <div className="skill-card-head">
                    <div className="skill-icon">
                      <SkillIcon id={g.id} />
                    </div>
                    <h3>{g.label[lang]}</h3>
                  </div>
                  <div className="chip-wrap">
                    {g.items.map((item) => (
                      <span className="skill-chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===============================================================
            PROJECTS
            =============================================================== */}
        <section className="section" id="projects">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="section-eyebrow">{t.projects.eyebrow}</div>
                <h2 className="section-title">{t.projects.title}</h2>
                <p className="section-desc">{t.projects.desc}</p>
              </div>
            </div>

            <div
              className="filter-bar reveal"
              role="tablist"
              aria-label={t.projects.filterAria}
            >
              {PROJECT_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`filter-pill${
                    activeProjectFilter === c.id ? " active" : ""
                  }`}
                  role="tab"
                  aria-selected={activeProjectFilter === c.id}
                  onClick={() => setActiveProjectFilter(c.id)}
                >
                  {c.label[lang]}
                </button>
              ))}
            </div>

            <div className="projects-grid reveal">
              {visibleProjects.map((p) => (
                <article
                  className="project-card"
                  key={p.id}
                  style={
                    { "--card-accent": p.accent } as React.CSSProperties
                  }
                >
                  <div className="project-top">
                    <span className={`tag ${p.badgeClass}`}>
                      {p.categoryLabel[lang]}
                    </span>
                    <span className="project-date">{p.date[lang]}</span>
                  </div>
                  <h3 className="project-title">{p.title[lang]}</h3>
                  <p className="project-org">{p.org[lang]}</p>
                  <p className="project-desc">{p.description[lang]}</p>
                  <div className="project-tags">
                    {p.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-footer">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => openProjectModal(p.id)}
                    >
                      <span>{t.projects.detailsBtn}</span>
                      <ArrowRightIcon />
                    </button>
                    <div style={{ display: "flex", gap: "0.45rem" }}>
                      {p.github ? (
                        <a
                          className="btn btn-secondary btn-sm"
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t.projects.codeBtn}
                        </a>
                      ) : null}
                      {p.demo ? (
                        <a
                          className="btn btn-primary btn-sm"
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t.projects.demoBtn}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===============================================================
            EXPERIENCE & EDUCATION
            =============================================================== */}
        <section className="section" id="experience">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="section-eyebrow">{t.exp.eyebrow}</div>
                <h2 className="section-title">{t.exp.title}</h2>
              </div>
            </div>

            <div className="timeline-layout">
              <div className="reveal">
                <h3 className="timeline-col-title">
                  <BriefcaseIcon />
                  <span>{t.exp.workHeading}</span>
                </h3>
                <div className="timeline">
                  {EXPERIENCES_DATA.map((e) => (
                    <article
                      className="tl-item"
                      key={`${e.date.en}-${e.title.en}`}
                    >
                      <div className="tl-date">{e.date[lang]}</div>
                      <h4 className="tl-title">{e.title[lang]}</h4>
                      <p className="tl-org">{e.org[lang]}</p>
                      {e.tags.length > 0 ? (
                        <div className="tl-tags">
                          {e.tags.map((tg) => (
                            <span className="tag" key={tg}>
                              {tg}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  ))}
                </div>
              </div>

              <div className="reveal">
                <h3 className="timeline-col-title">
                  <GraduationCapIcon />
                  <span>{t.exp.eduHeading}</span>
                </h3>
                <div className="timeline">
                  {EDUCATION_DATA.map((ed) => (
                    <article className="tl-item edu" key={ed.date}>
                      <div className="tl-date">{ed.date}</div>
                      <h4 className="tl-title">{ed.title[lang]}</h4>
                      <p className="tl-org">{ed.org[lang]}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===============================================================
            CONTACT
            =============================================================== */}
        <section className="section" id="contact">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="section-eyebrow">{t.contact.eyebrow}</div>
                <h2 className="section-title">{t.contact.title}</h2>
                <p className="section-desc">{t.contact.desc}</p>
              </div>
            </div>

            <div className="contact-grid">
              <div className="contact-cards reveal">
                <div className="contact-item">
                  <div className="contact-left">
                    <div className="contact-icon">
                      <MailIcon size={19} />
                    </div>
                    <div>
                      <div className="contact-label">
                        {t.contact.emailLabel}
                      </div>
                      <div className="contact-value">{PROFILE_DATA.email}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={copyEmail}
                  >
                    {t.contact.copyBtn}
                  </button>
                </div>

                <div className="contact-item">
                  <div className="contact-left">
                    <div className="contact-icon">
                      <PhoneIcon size={19} />
                    </div>
                    <div>
                      <div className="contact-label">
                        {t.contact.phoneLabel}
                      </div>
                      <div className="contact-value">{PROFILE_DATA.phone}</div>
                    </div>
                  </div>
                  <a
                    className="btn btn-secondary btn-sm"
                    href={`tel:${PROFILE_DATA.phoneHref}`}
                  >
                    {t.contact.callBtn}
                  </a>
                </div>

                <div className="contact-item">
                  <div className="contact-left">
                    <div className="contact-icon">
                      <MapPinIcon size={19} />
                    </div>
                    <div>
                      <div className="contact-label">{t.contact.locLabel}</div>
                      <div className="contact-value">
                        {PROFILE_DATA.location[lang]}
                      </div>
                    </div>
                  </div>
                </div>

                {PROFILE_DATA.github || PROFILE_DATA.linkedin ? (
                  <div className="social-row">
                    {PROFILE_DATA.github ? (
                      <a
                        className="btn btn-secondary btn-sm"
                        href={PROFILE_DATA.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                    {PROFILE_DATA.linkedin ? (
                      <a
                        className="btn btn-secondary btn-sm"
                        href={PROFILE_DATA.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <LinkedInIcon />
                        <span>LinkedIn</span>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <div className="panel reveal">
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="fName">{t.contact.formName}</label>
                      <input
                        id="fName"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={t.contact.phName}
                        value={formValues.name}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="fEmail">{t.contact.formEmail}</label>
                      <input
                        id="fEmail"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder={t.contact.phEmail}
                        value={formValues.email}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="field full">
                      <label htmlFor="fSubject">{t.contact.formSubject}</label>
                      <input
                        id="fSubject"
                        name="subject"
                        type="text"
                        required
                        placeholder={t.contact.phSubject}
                        value={formValues.subject}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            subject: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="field full">
                      <label htmlFor="fMessage">{t.contact.formMessage}</label>
                      <textarea
                        id="fMessage"
                        name="message"
                        required
                        placeholder={t.contact.phMessage}
                        value={formValues.message}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: "1.1rem",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.75rem",
                      alignItems: "center",
                    }}
                  >
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isSubmitting}
                    >
                      <SendIcon />
                      <span>
                        {isSubmitting
                          ? lang === "fr"
                            ? "Envoi..."
                            : "Sending..."
                          : t.contact.submitBtn}
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          PROJECT DETAIL MODAL
          ================================================================= */}
      <div
        className={`modal-backdrop${selectedProject ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        aria-hidden={!selectedProject}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeProjectModal();
        }}
      >
        {selectedProject ? (
          <div className="modal" role="document">
            <button
              ref={modalCloseBtnRef}
              className="modal-close"
              type="button"
              aria-label={t.modal.close}
              onClick={closeProjectModal}
            >
              <CloseIcon />
            </button>
            <div className="modal-meta">
              <span className={`tag ${selectedProject.badgeClass}`}>
                {selectedProject.categoryLabel[lang]}
              </span>
              <span className="project-date">{selectedProject.date[lang]}</span>
            </div>
            <h3 className="modal-title" id="modalTitle">
              {selectedProject.title[lang]}
            </h3>
            <p className="modal-org">{selectedProject.org[lang]}</p>
            <p className="modal-desc">{selectedProject.description[lang]}</p>
            <div className="modal-subhead">{t.modal.highlightsLabel}</div>
            <ul className="modal-list">
              {selectedProject.highlights[lang].map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="modal-subhead">{t.modal.stackLabel}</div>
            <div className="chip-wrap">
              {selectedProject.tags.map((tg) => (
                <span className="skill-chip" key={tg}>
                  {tg}
                </span>
              ))}
            </div>
            <div className="modal-actions">
              {selectedProject.github ? (
                <a
                  className="btn btn-secondary btn-sm"
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.projects.codeBtn}
                </a>
              ) : null}
              {selectedProject.demo ? (
                <a
                  className="btn btn-primary btn-sm"
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.projects.demoBtn}
                </a>
              ) : null}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={closeProjectModal}
              >
                {t.modal.close}
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* =================================================================
          TOAST
          ================================================================= */}
      <div
        className={`toast${toastMsg ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg ?? ""}
      </div>

      <footer>
        <div className="container footer-inner">
          <span>
            © {currentYear} {PROFILE_DATA.name} — {t.footer.role}
          </span>
          <a href="#top" className="back-top">
            <span>{t.footer.top}</span>
            <ChevronUpIcon />
          </a>
        </div>
      </footer>
    </>
  );
}
