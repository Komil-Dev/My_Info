
/* =========================================================
   KOMILDEV PORTFOLIO — MAIN.JS
   Static HTML + Vanilla JavaScript
   ========================================================= */

(() => {
  "use strict";

  const DATA = window.KOMILDEV_DATA || window.portfolioData || {};

  const PAGE_FILES = {
    home: "index.html",
    about: "about.html",
    skills: "skills.html",
    projects: "projects.html",
    research: "research.html",
    articles: "articles.html",
    books: "books.html",
    cv: "cv.html",
    contact: "contact.html",
  };

  const NAV_ITEMS = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Research", "research"],
    ["Articles", "articles"],
    ["Books", "books"],
    ["CV", "cv"],
    ["Contact", "contact"],
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const main = $("#main-content");
  const headerRoot = $("#site-header");
  const footerRoot = $("#site-footer");

  if (!main) {
    console.error("KomilDev: #main-content element was not found.");
    return;
  }

  const currentPage =
    main.dataset.page ||
    location.pathname.split("/").pop().replace(".html", "") ||
    "home";

  const page = currentPage === "index" ? "home" : currentPage;

  const profile = DATA.profile || DATA.personal || {};
  const projects = Array.isArray(DATA.projects) ? DATA.projects : [];
  const skills = DATA.skills || [];
  const research = DATA.research || {};
  const articles = Array.isArray(DATA.articles) ? DATA.articles : [];
  const books = Array.isArray(DATA.books) ? DATA.books : [];
  const experience = DATA.experience || DATA.workExperience || [];
  const education = DATA.education || [];
  const contact = DATA.contact || {};

  const text = (value, fallback = "") =>
    value === undefined || value === null || value === ""
      ? fallback
      : String(value);

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);

  const safeURL = (value) => {
    if (!value) return "";
    try {
      const url = new URL(value, location.href);
      return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol)
        ? url.href
        : "";
    } catch {
      return "";
    }
  };

  const externalLink = (url, label = "Open link", className = "") => {
    const safe = safeURL(url);
    if (!safe) return "";
    return `
      <a class="${className}" href="${escapeHTML(safe)}"
         target="_blank" rel="noopener noreferrer">
        ${escapeHTML(label)} <span aria-hidden="true">↗</span>
      </a>`;
  };

  const getArray = (value) => {
    if (Array.isArray(value)) return value;
    if (typeof value === "string" && value.trim()) {
      return value.split(",").map((item) => item.trim()).filter(Boolean);
    }
    return [];
  };

  const getProjectName = (project) =>
    text(project.name || project.title, "Untitled project");

  const getProjectTech = (project) =>
    getArray(project.technologies || project.tech || project.stack);

  const getProjectFeatures = (project) =>
    getArray(project.features || project.highlights);

  const getProjectURL = (project) =>
    safeURL(project.link || project.url || project.website || "");

  const getProjectCategory = (project) =>
    text(project.category || project.type, "Development");

  const getProjectDescription = (project) =>
    text(project.description, "Project details will be updated soon.");

  const formatList = (items) =>
    getArray(items).map((item) => escapeHTML(item)).join("");

  const tagList = (items, className = "tag-list") => {
    const list = getArray(items);
    if (!list.length) return "";
    return `
      <div class="${className}">
        ${list.map((item) => `<span class="tag">${escapeHTML(item)}</span>`).join("")}
      </div>`;
  };

  /* ---------------------------------------------------------
     THEME
  --------------------------------------------------------- */

  const themeButton = () => `
    <button class="theme-toggle icon-button" type="button"
      aria-label="Switch color theme" title="Switch theme">
      <span class="theme-icon" aria-hidden="true">◐</span>
    </button>`;

  function initTheme() {
    const savedTheme = localStorage.getItem("komildev-theme");
    const preferredDark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    const theme = savedTheme || (preferredDark ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    const button = $(".theme-toggle");
    if (!button) return;

    const icon = $(".theme-icon", button);

    const updateButton = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      if (icon) icon.textContent = dark ? "☀" : "◐";
      button.setAttribute(
        "aria-label",
        dark ? "Switch to light theme" : "Switch to dark theme"
      );
    };

    updateButton();

    button.addEventListener("click", () => {
      const next =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";

      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      localStorage.setItem("komildev-theme", next);
      updateButton();
    });
  }

  /* ---------------------------------------------------------
     HEADER & FOOTER
  --------------------------------------------------------- */

  function renderHeader() {
    if (!headerRoot) return;

    const nav = NAV_ITEMS.map(([label, key]) => `
      <a class="nav-link ${page === key ? "active" : ""}"
         href="${PAGE_FILES[key]}"
         ${page === key ? 'aria-current="page"' : ""}>
        ${label}
      </a>
    `).join("");

    headerRoot.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="index.html" aria-label="KomilDev home">
            <span class="brand-mark">K</span>
            <span class="brand-name">KomilDev<span class="brand-dot">.</span></span>
          </a>

          <nav class="desktop-nav" aria-label="Main navigation">
            ${nav}
          </nav>

          <div class="header-actions">
            ${themeButton()}
            <button class="menu-toggle icon-button" type="button"
              aria-label="Open navigation menu" aria-expanded="false"
              aria-controls="mobile-navigation">
              <span class="menu-lines" aria-hidden="true">
                <span></span><span></span>
              </span>
            </button>
          </div>
        </div>

        <nav class="mobile-nav" id="mobile-navigation"
          aria-label="Mobile navigation" hidden>
          ${nav}
        </nav>
      </header>`;
  }

  function renderFooter() {
    if (!footerRoot) return;

    const socials = [
      ["GitHub", profile.github || DATA.github],
      ["LinkedIn", profile.linkedin || DATA.linkedin],
      ["Telegram", profile.telegram || DATA.telegram],
      ["X", profile.x || DATA.x || profile.twitter],
    ].filter(([, url]) => safeURL(url));

    footerRoot.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <div class="footer-left">
            <a class="footer-brand" href="index.html">KomilDev.</a>
            <span>Building digital experiences & engineering solutions.</span>
          </div>

          <div class="footer-socials">
            ${socials.map(([name, url]) =>
              externalLink(url, name, "footer-social")
            ).join("")}
          </div>

          <p class="footer-copy">
            © ${new Date().getFullYear()} KomilDev. All rights reserved.
          </p>
        </div>
      </footer>`;
  }

  /* ---------------------------------------------------------
     PAGE COMPONENTS
  --------------------------------------------------------- */

  function pageHeading(eyebrow, title, description = "") {
    return `
      <div class="page-heading reveal">
        <span class="eyebrow">${escapeHTML(eyebrow)}</span>
        <h1>${title}</h1>
        ${description ? `<p>${escapeHTML(description)}</p>` : ""}
      </div>`;
  }

  function sectionHeading(title, description = "") {
    return `
      <div class="section-heading">
        <h2>${escapeHTML(title)}</h2>
        ${description ? `<p>${escapeHTML(description)}</p>` : ""}
      </div>`;
  }

  function emptyState(title, description) {
    return `
      <div class="empty-state">
        <span class="empty-state-icon" aria-hidden="true">↗</span>
        <h3>${escapeHTML(title)}</h3>
        <p>${escapeHTML(description)}</p>
      </div>`;
  }

  /* ---------------------------------------------------------
     PROJECTS
  --------------------------------------------------------- */

  function projectCard(project, index) {
    const name = getProjectName(project);
    const category = getProjectCategory(project);
    const description = getProjectDescription(project);
    const tech = getProjectTech(project);
    const url = getProjectURL(project);
    const number = text(project.number, String(index + 1).padStart(2, "0"));

    return `
      <article class="project-card reveal"
        data-project-index="${index}"
        data-search="${escapeHTML([
          name, category, description, ...tech,
          ...getProjectFeatures(project)
        ].join(" ").toLowerCase())}"
        data-category="${escapeHTML(category)}">

        <div class="project-card-top">
          <span class="project-number">${escapeHTML(number)}</span>
          <span class="project-category">${escapeHTML(category)}</span>
        </div>

        <div class="project-card-content">
          <h3>${escapeHTML(name)}</h3>
          <p class="project-description">${escapeHTML(description)}</p>
          ${tagList(tech.slice(0, 4), "project-tags")}
        </div>

        <div class="project-card-footer">
          <button class="text-action project-details-button"
            type="button" data-project-details="${index}">
            View details <span aria-hidden="true">↗</span>
          </button>

          ${url
            ? `<a class="text-action project-live-link"
                 href="${escapeHTML(url)}" target="_blank"
                 rel="noopener noreferrer">
                 View website <span aria-hidden="true">↗</span>
               </a>`
            : `<span class="project-unavailable">Website unavailable</span>`
          }
        </div>
      </article>`;
  }

  function renderProjectsPage() {
    const categories = [...new Set(projects.map(getProjectCategory))];

    return `
      <section class="page-section projects-page">
        ${pageHeading(
          "SELECTED WORK",
          "Projects<span class='heading-period'>.</span>",
          "A collection of websites, software products and development experiments."
        )}

        <div class="project-toolbar reveal">
          <label class="project-search">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input id="project-search" type="search"
              placeholder="Search projects, technologies..."
              autocomplete="off" aria-label="Search projects">
            <kbd>⌘ K</kbd>
          </label>

          <div class="project-filters" role="group"
            aria-label="Filter projects by category">
            <button class="filter-button active" type="button"
              data-filter="all">All <span>${projects.length}</span></button>
            ${categories.map((category) => `
              <button class="filter-button" type="button"
                data-filter="${escapeHTML(category)}">
                ${escapeHTML(category)}
              </button>
            `).join("")}
          </div>
        </div>

        <div class="projects-grid" id="projects-grid">
          ${projects.length
            ? projects.map(projectCard).join("")
            : emptyState("No projects yet", "Projects will appear here soon.")
          }
        </div>

        <p class="filter-empty" id="filter-empty" hidden>
          No projects match your search.
        </p>
      </section>

      <dialog class="project-modal" id="project-modal"
        aria-labelledby="modal-project-title">
        <div class="modal-shell">
          <div class="modal-header">
            <span class="modal-eyebrow">PROJECT DETAILS</span>
            <button class="modal-close icon-button" type="button"
              aria-label="Close project details" autofocus>×</button>
          </div>
          <div class="modal-content" id="modal-project-content"></div>
        </div>
      </dialog>`;
  }

  function openProjectModal(index) {
    const project = projects[index];
    const modal = $("#project-modal");
    const content = $("#modal-project-content");

    if (!project || !modal || !content) return;

    const name = getProjectName(project);
    const category = getProjectCategory(project);
    const description = getProjectDescription(project);
    const tech = getProjectTech(project);
    const features = getProjectFeatures(project);
    const url = getProjectURL(project);

    content.innerHTML = `
      <span class="modal-category">${escapeHTML(category)}</span>
      <h2 id="modal-project-title">${escapeHTML(name)}</h2>
      <p class="modal-description">${escapeHTML(description)}</p>

      ${project.role ? `
        <div class="modal-section">
          <h3>My role</h3>
          <p>${escapeHTML(project.role)}</p>
        </div>` : ""}

      ${project.status ? `
        <div class="modal-section">
          <h3>Project status</h3>
          <p>${escapeHTML(project.status)}</p>
        </div>` : ""}

      ${features.length ? `
        <div class="modal-section">
          <h3>Key features</h3>
          <ul class="feature-list">
            ${features.map((feature) =>
              `<li>${escapeHTML(feature)}</li>`
            ).join("")}
          </ul>
        </div>` : ""}

      ${tech.length ? `
        <div class="modal-section">
          <h3>Technologies</h3>
          ${tagList(tech, "modal-tags")}
        </div>` : ""}

      <div class="modal-actions">
        ${url
          ? `<a class="button-primary" href="${escapeHTML(url)}"
               target="_blank" rel="noopener noreferrer">
               Visit live website <span aria-hidden="true">↗</span>
             </a>`
          : `<span class="button-disabled">No live website available</span>`
        }
        <button class="button-secondary modal-dismiss" type="button">
          Close
        </button>
      </div>`;

    if (!modal.open) modal.showModal();
  }

  function initProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;

    let activeFilter = "all";
    const searchInput = $("#project-search");
    const filterButtons = $$(".filter-button");
    const emptyMessage = $("#filter-empty");

    const applyFilters = () => {
      const query = (searchInput?.value || "").trim().toLowerCase();
      let visible = 0;

      $$(".project-card", grid).forEach((card) => {
        const category = card.dataset.category;
        const searchText = card.dataset.search || "";

        const matchesCategory =
          activeFilter === "all" || category === activeFilter;
        const matchesSearch = !query || searchText.includes(query);
        const show = matchesCategory && matchesSearch;

        card.hidden = !show;
        if (show) visible++;
      });

      if (emptyMessage) emptyMessage.hidden = visible > 0;
    };

    searchInput?.addEventListener("input", applyFilters);

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter || "all";

        filterButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        applyFilters();
      });
    });

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-project-details]");
      if (!button) return;
      openProjectModal(Number(button.dataset.projectDetails));
    });

    const modal = $("#project-modal");
    modal?.addEventListener("click", (event) => {
      if (event.target === modal) modal.close();
    });

    $(".modal-close", modal || document)?.addEventListener("click", () => {
      modal?.close();
    });

    modal?.addEventListener("click", (event) => {
      if (event.target.closest(".modal-dismiss")) modal.close();
    });

    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        if (!searchInput) return;
        event.preventDefault();
        searchInput.focus();
      }
    });

    applyFilters();
  }

  /* ---------------------------------------------------------
     HOME
  --------------------------------------------------------- */

  function renderHome() {
    const name = text(profile.name || profile.fullName, "Komil Khayrulloev");
    const role = text(
      profile.role,
      "Frontend Engineer · Electrical & Electronic Engineering Student · VPP Researcher"
    );

    const intro = text(
      DATA.intro || profile.bio,
      "I build digital products and explore intelligent energy systems."
    );

    const featured = projects.slice(0, 3);

    return `
      <section class="home-page">
        <div class="hero-section">
          <div class="hero-copy reveal">
            <span class="eyebrow"><span class="status-dot"></span> AVAILABLE FOR SELECTED PROJECTS</span>
            <h1>Hi, I'm ${escapeHTML(name.split(" ")[0])}.<br>
              I build <span class="hero-highlight">digital things</span>
              and explore what's next<span class="heading-period">.</span>
            </h1>
            <p class="hero-role">${escapeHTML(role)}</p>
            <p class="hero-description">${escapeHTML(intro)}</p>

            <div class="hero-actions">
              <a class="button-primary" href="projects.html">
                Explore projects <span aria-hidden="true">↗</span>
              </a>
              <a class="button-secondary" href="contact.html">Get in touch</a>
            </div>
          </div>

          <div class="hero-aside reveal">
            <div class="hero-index">01 / 03</div>
            <div class="hero-aside-line"></div>
            <p>Engineering<br>meets creativity.</p>
          </div>
        </div>

        <div class="home-divider"></div>

        <section class="home-section reveal">
          ${sectionHeading("What I do", "A combination of software development and electrical engineering.")}
          <div class="discipline-grid">
            <a href="skills.html" class="discipline-item">
              <span class="discipline-number">01</span>
              <h3>Software Engineering</h3>
              <p>Frontend development, web applications and digital products.</p>
              <span class="discipline-arrow">↗</span>
            </a>
            <a href="research.html" class="discipline-item">
              <span class="discipline-number">02</span>
              <h3>Smart Power & VPP</h3>
              <p>AI-based energy management, renewable resources and power systems.</p>
              <span class="discipline-arrow">↗</span>
            </a>
          </div>
        </section>

        <section class="home-section reveal">
          <div class="section-heading-row">
            ${sectionHeading("Selected projects", "A few things I've worked on.")}
            <a class="text-action" href="projects.html">All projects ↗</a>
          </div>
          <div class="projects-grid featured-grid">
            ${featured.length
              ? featured.map(projectCard).join("")
              : emptyState("Projects coming soon", "Work will be displayed here.")
            }
          </div>
        </section>

        <section class="home-cta reveal">
          <span class="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let's build something<br>meaningful<span class="heading-period">.</span></h2>
          <a class="text-action" href="contact.html">Start a conversation ↗</a>
        </section>
      </section>`;
  }

  /* ---------------------------------------------------------
     ABOUT
  --------------------------------------------------------- */

  function renderAbout() {
    const about = DATA.about || {};
    const bio = text(
      about.description || about.bio || profile.bio || DATA.intro,
      "I am a student and developer interested in software engineering, electrical systems and intelligent energy technologies."
    );

    const interests = getArray(
      about.interests || profile.interests || [
        "Software Engineering",
        "Smart Grid",
        "Artificial Intelligence",
        "Renewable Energy",
      ]
    );

    return `
      <section class="page-section">
        ${pageHeading("A LITTLE ABOUT ME", "About<span class='heading-period'>.</span>", "The person behind the projects.")}

        <div class="about-layout">
          <div class="about-main reveal">
            <span class="eyebrow">INTRODUCTION</span>
            <h2>Curiosity drives<br>my work.</h2>
            <p class="about-description">${escapeHTML(bio)}</p>
            ${about.additional
              ? `<p>${escapeHTML(about.additional)}</p>`
              : ""}
          </div>

          <aside class="about-sidebar reveal">
            <div class="info-block">
              <span class="info-label">EDUCATION</span>
              <strong>Youngsan University</strong>
              <p>Electrical & Electronic Engineering</p>
              <p>Busan, South Korea</p>
            </div>
            <div class="info-block">
              <span class="info-label">FOCUS</span>
              ${tagList(interests, "interest-tags")}
            </div>
            <div class="info-block">
              <span class="info-label">CURRENTLY</span>
              <p>Developing software products and researching AI-based Virtual Power Plants.</p>
            </div>
          </aside>
        </div>

        ${experience.length ? `
          <section class="content-section reveal">
            ${sectionHeading("Experience")}
            <div class="timeline">
              ${experience.map((item) => `
                <article class="timeline-item">
                  <div class="timeline-date">${escapeHTML(text(item.period || item.date))}</div>
                  <div>
                    <h3>${escapeHTML(text(item.position || item.role || item.title))}</h3>
                    <p class="timeline-company">${escapeHTML(text(item.company || item.organization))}</p>
                    ${item.description ? `<p>${escapeHTML(item.description)}</p>` : ""}
                  </div>
                </article>
              `).join("")}
            </div>
          </section>` : ""}

        ${education.length ? `
          <section class="content-section reveal">
            ${sectionHeading("Education")}
            <div class="timeline">
              ${education.map((item) => `
                <article class="timeline-item">
                  <div class="timeline-date">${escapeHTML(text(item.period || item.year))}</div>
                  <div>
                    <h3>${escapeHTML(text(item.institution || item.school || item.name))}</h3>
                    <p>${escapeHTML(text(item.degree || item.field || item.description))}</p>
                  </div>
                </article>
              `).join("")}
            </div>
          </section>` : ""}
      </section>`;
  }

  /* ---------------------------------------------------------
     SKILLS
  --------------------------------------------------------- */

  function renderSkills() {
    let groups = [];

    if (Array.isArray(skills)) {
      groups = skills.map((group) => {
        if (typeof group === "string") {
          return { title: "Skills", items: [group] };
        }
        return {
          title: group.category || group.title || group.name || "Skills",
          items: getArray(group.items || group.skills || group.technologies),
        };
      });
    } else if (skills && typeof skills === "object") {
      groups = Object.entries(skills).map(([title, items]) => ({
        title,
        items: getArray(items),
      }));
    }

    const languages = getArray(DATA.languages || profile.languages);

    return `
      <section class="page-section">
        ${pageHeading("TOOLS & EXPERTISE", "Skills<span class='heading-period'>.</span>", "Technologies and areas I work with.")}

        <div class="skills-grid">
          ${groups.map((group, index) => `
            <article class="skill-group reveal">
              <div class="skill-group-header">
                <span class="skill-index">${String(index + 1).padStart(2, "0")}</span>
                <h2>${escapeHTML(group.title)}</h2>
              </div>
              ${tagList(group.items, "skill-tags")}
            </article>
          `).join("")}
        </div>

        ${languages.length ? `
          <section class="content-section reveal">
            ${sectionHeading("Languages")}
            <div class="language-list">
              ${languages.map((language) => {
                const name = typeof language === "string"
                  ? language
                  : text(language.name || language.language);
                const level = typeof language === "string"
                  ? ""
                  : text(language.level || language.proficiency);
                return `
                  <div class="language-item">
                    <strong>${escapeHTML(name)}</strong>
                    <span>${escapeHTML(level)}</span>
                  </div>`;
              }).join("")}
            </div>
          </section>` : ""}
      </section>`;
  }

  /* ---------------------------------------------------------
     RESEARCH
  --------------------------------------------------------- */

  function renderResearch() {
    const title = text(
      research.title,
      "Development of an AI-Based Virtual Power Plant for Optimal Integration and Management of Renewable Energy Resources in Uzbekistan"
    );

    const focus = getArray(research.focus || research.areas);
    const architecture = getArray(research.architecture);

    return `
      <section class="page-section">
        ${pageHeading("ENGINEERING & RESEARCH", "Research<span class='heading-period'>.</span>", "Exploring intelligent energy systems and the future of power grids.")}

        <article class="research-feature reveal">
          <div class="research-feature-top">
            <span class="eyebrow">CURRENT RESEARCH</span>
            <span class="research-status">${escapeHTML(text(research.stage || research.status, "Ongoing research"))}</span>
          </div>
          <h2>${escapeHTML(title)}</h2>
          <p>${escapeHTML(text(
            research.description,
            "The research explores AI-based forecasting and optimization for integrating distributed energy resources into a coordinated Virtual Power Plant."
          ))}</p>
          <div class="research-meta">
            <div><span>REGION</span><strong>Navoi, Uzbekistan</strong></div>
            <div><span>RESEARCH AREA</span><strong>Virtual Power Plant · AI · Smart Grid</strong></div>
          </div>
        </article>

        ${focus.length ? `
          <section class="content-section reveal">
            ${sectionHeading("Research focus")}
            ${tagList(focus, "research-tags")}
          </section>` : ""}

        <section class="content-section reveal">
          ${sectionHeading("System architecture", "A conceptual structure for coordinating distributed energy resources.")}
          <div class="architecture-flow">
            ${(
              architecture.length
                ? architecture
                : ["Solar PV", "Wind", "BESS", "EV", "Smart Loads", "Communication Layer", "VPP Controller", "Forecasting & Optimization", "Grid / Market"]
            ).map((item, index) => `
              <div class="architecture-node">
                <span>${String(index + 1).padStart(2, "0")}</span>
                <strong>${escapeHTML(item)}</strong>
              </div>
              ${index < (architecture.length || 9) - 1
                ? `<span class="architecture-arrow" aria-hidden="true">↓</span>`
                : ""}
            `).join("")}
          </div>
        </section>

        <section class="content-section reveal">
          ${sectionHeading("Research direction")}
          <div class="discipline-grid">
            <div class="discipline-item">
              <span class="discipline-number">01</span>
              <h3>Forecasting</h3>
              <p>Investigating machine learning methods to predict renewable generation and energy demand.</p>
            </div>
            <div class="discipline-item">
              <span class="discipline-number">02</span>
              <h3>Optimization & Control</h3>
              <p>Exploring optimization and reinforcement learning for coordinated resource management.</p>
            </div>
          </div>
        </section>
      </section>`;
  }

  /* ---------------------------------------------------------
     ARTICLES
  --------------------------------------------------------- */

  function renderArticles() {
    return `
      <section class="page-section">
        ${pageHeading("WRITING & KNOWLEDGE", "Articles<span class='heading-period'>.</span>", "Notes, ideas and technical knowledge.")}

        <div class="collection-list">
          ${articles.length ? articles.map((article, index) => {
            const title = text(article.title || article.name, "Untitled article");
            const url = safeURL(article.link || article.url);
            return `
              <article class="collection-item reveal">
                <span class="collection-number">${String(index + 1).padStart(2, "0")}</span>
                <div class="collection-content">
                  <span class="collection-meta">${escapeHTML(text(article.date || article.category || article.readTime))}</span>
                  <h2>${escapeHTML(title)}</h2>
                  <p>${escapeHTML(text(article.description || article.excerpt))}</p>
                </div>
                ${url
                  ? externalLink(url, "Read article", "text-action")
                  : `<span class="project-unavailable">Coming soon</span>`
                }
              </article>`;
          }).join("") : emptyState("No articles yet", "New articles will appear here.")}
        </div>
      </section>`;
  }

  /* ---------------------------------------------------------
     BOOKS
  --------------------------------------------------------- */

  function renderBooks() {
    return `
      <section class="page-section">
        ${pageHeading("READING LIST", "Books<span class='heading-period'>.</span>", "Books and resources that contribute to my learning.")}

        <div class="books-grid">
          ${books.length ? books.map((book, index) => {
            const title = text(book.title || book.name, "Untitled book");
            const author = text(book.author, "Author not specified");
            const url = safeURL(book.link || book.url);
            const cover = safeURL(book.image || book.cover);

            return `
              <article class="book-card reveal">
                <div class="book-cover">
                  ${cover
                    ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(title)} book cover" loading="lazy">`
                    : `<span class="book-cover-placeholder">BOOK<br>${String(index + 1).padStart(2, "0")}</span>`
                  }
                </div>
                <div class="book-info">
                  <h2>${escapeHTML(title)}</h2>
                  <p>${escapeHTML(author)}</p>
                  ${book.status ? `<span class="book-status">${escapeHTML(book.status)}</span>` : ""}
                  ${url ? externalLink(url, "Explore book", "text-action") : ""}
                </div>
              </article>`;
          }).join("") : emptyState("Reading list is empty", "Books will be added here soon.")}
        </div>
      </section>`;
  }

  /* ---------------------------------------------------------
     CV
  --------------------------------------------------------- */

  function renderCV() {
    const cv = DATA.cv || {};
    const file = safeURL(cv.file || cv.url || DATA.cvFile || "assets/files/cv.pdf");

    return `
      <section class="page-section">
        ${pageHeading("CURRICULUM VITAE", "CV<span class='heading-period'>.</span>", "Education, experience and technical background.")}

        <div class="cv-panel reveal">
          <div class="cv-panel-content">
            <span class="eyebrow">KOMIL KHAIRULLOEV</span>
            <h2>Electrical & Electronic Engineering<br>Software Development</h2>
            <p>${escapeHTML(text(
              cv.description,
              "A concise overview of my education, technical skills, projects and experience."
            ))}</p>
            <div class="cv-actions">
              ${file
                ? `<a class="button-primary" href="${escapeHTML(file)}"
                     target="_blank" rel="noopener noreferrer">
                     View CV <span aria-hidden="true">↗</span>
                   </a>
                   <a class="button-secondary" href="${escapeHTML(file)}" download>
                     Download PDF ↓
                   </a>`
                : `<span class="project-unavailable">CV file not available</span>`
              }
            </div>
          </div>
          <div class="cv-mark" aria-hidden="true">CV<span>.</span></div>
        </div>
      </section>`;
  }

  /* ---------------------------------------------------------
     CONTACT
  --------------------------------------------------------- */

  function renderContact() {
    const email = text(contact.email || profile.email || DATA.email);
    const telegram = safeURL(contact.telegram || profile.telegram || DATA.telegram);
    const linkedin = safeURL(contact.linkedin || profile.linkedin || DATA.linkedin);
    const github = safeURL(contact.github || profile.github || DATA.github);

    return `
      <section class="page-section contact-page">
        ${pageHeading("GET IN TOUCH", "Contact<span class='heading-period'>.</span>", "Have an idea, opportunity or question? Let's connect.")}

        <div class="contact-layout">
          <div class="contact-main reveal">
            <span class="eyebrow">LET'S TALK</span>
            <h2>Have something<br>in mind<span class="heading-period">?</span></h2>
            <p>I'm open to discussing software development, engineering research and meaningful collaborations.</p>
            ${email
              ? `<a class="contact-email" href="mailto:${escapeHTML(email)}">${escapeHTML(email)} <span>↗</span></a>`
              : ""}
          </div>

          <div class="contact-links reveal">
            ${[
              ["GitHub", github],
              ["LinkedIn", linkedin],
              ["Telegram", telegram],
            ].filter(([, url]) => url).map(([name, url]) => `
              <a class="contact-link" href="${escapeHTML(url)}"
                target="_blank" rel="noopener noreferrer">
                <span>${escapeHTML(name)}</span>
                <span aria-hidden="true">↗</span>
              </a>
            `).join("")}
          </div>
        </div>

        ${email ? `
          <button class="copy-email-button" type="button"
            data-copy-email="${escapeHTML(email)}">
            <span class="copy-icon" aria-hidden="true">▢</span>
            Copy email address
          </button>` : ""}
        <p class="copy-feedback" id="copy-feedback" aria-live="polite"></p>
      </section>`;
  }

  /* ---------------------------------------------------------
     PAGE ROUTER
  --------------------------------------------------------- */

  const pageRenderers = {
    home: renderHome,
    about: renderAbout,
    skills: renderSkills,
    projects: renderProjectsPage,
    research: renderResearch,
    articles: renderArticles,
    books: renderBooks,
    cv: renderCV,
    contact: renderContact,
  };

  function renderPage() {
    const renderer = pageRenderers[page] || renderHome;
    main.innerHTML = renderer();
    document.body.dataset.page = page;
    document.title = `${page === "home" ? "KomilDev" : `${page[0].toUpperCase()}${page.slice(1)} — KomilDev`}`;
    initProjects();
    initReveal();
  }

  /* ---------------------------------------------------------
     MOBILE NAVIGATION
  --------------------------------------------------------- */

  function initNavigation() {
    const toggle = $(".menu-toggle");
    const mobileNav = $("#mobile-navigation");

    if (!toggle || !mobileNav) return;

    const closeMenu = () => {
      mobileNav.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      document.body.classList.remove("menu-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        mobileNav.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close navigation menu");
        document.body.classList.add("menu-open");
      }
    });

    $$(".nav-link", mobileNav).forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* ---------------------------------------------------------
     REVEAL ANIMATIONS
  --------------------------------------------------------- */

  function initReveal() {
    const elements = $$(".reveal:not(.is-visible)");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    elements.forEach((element) => observer.observe(element));
  }

  /* ---------------------------------------------------------
     CONTACT ACTIONS
  --------------------------------------------------------- */

  function initCopyEmail() {
    const button = $("[data-copy-email]");
    const feedback = $("#copy-feedback");
    if (!button) return;

    button.addEventListener("click", async () => {
      const email = button.dataset.copyEmail;
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        if (feedback) feedback.textContent = "Email address copied.";
      } catch {
        if (feedback) {
          feedback.textContent = `Email: ${email}`;
        }
      }
    });
  }

  /* ---------------------------------------------------------
     SCROLL TO TOP
  --------------------------------------------------------- */

  function initScrollTop() {
    const button = document.createElement("button");
    button.className = "scroll-top";
    button.type = "button";
    button.setAttribute("aria-label", "Scroll to top");
    button.innerHTML = "↑";
    document.body.appendChild(button);

    const update = () => {
      button.classList.toggle("visible", window.scrollY > 500);
    };

    window.addEventListener("scroll", update, { passive: true });
    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    update();
  }

  /* ---------------------------------------------------------
     INITIALIZE
  --------------------------------------------------------- */

  renderHeader();
  renderFooter();
  renderPage();
  initTheme();
  initNavigation();
  initCopyEmail();
  initScrollTop();

  console.info("KomilDev portfolio initialized:", page);
})();
