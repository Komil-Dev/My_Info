
(() => {
  "use strict";

  const DATA = window.KOMILDEV_DATA || {};
  const profile = DATA.profile || {};
  const main = document.querySelector("#main-content");
  const headerRoot = document.querySelector("#site-header");
  const footerRoot = document.querySelector("#site-footer");

  if (!main) {
    console.error("KomilDev: #main-content element not found.");
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const page = main.dataset.page || "home";
  const projects = Array.isArray(DATA.projects) ? DATA.projects : [];
  const books = Array.isArray(DATA.books) ? DATA.books : [];
  const skills = Array.isArray(DATA.skills) ? DATA.skills : [];
  const experience = Array.isArray(DATA.experience) ? DATA.experience : [];
  const education = Array.isArray(DATA.education) ? DATA.education : [];
  const articles = Array.isArray(DATA.articles) ? DATA.articles : [];
  const research = DATA.research || {};

  const NAV = [
    ["Home", "home", "index.html"],
    ["About", "about", "about.html"],
    ["Skills", "skills", "skills.html"],
    ["Projects", "projects", "projects.html"],
    ["Research", "research", "research.html"],
    ["Articles", "articles", "articles.html"],
    ["Books", "books", "books.html"],
    ["CV", "cv", "cv.html"],
    ["Contact", "contact", "contact.html"]
  ];

  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  const text = (value, fallback = "") =>
    value === undefined || value === null || value === "" ? fallback : String(value);

  const safeURL = value => {
    if (!value) return "";
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol)
        ? url.href
        : "";
    } catch {
      return "";
    }
  };

  const items = value => {
    if (Array.isArray(value)) return value;
    if (typeof value === "string" && value.trim()) {
      return value.split(",").map(item => item.trim()).filter(Boolean);
    }
    return [];
  };

  const tags = values => {
    const valuesList = items(values);
    if (!valuesList.length) return "";
    return `<div class="tag-list">${valuesList.map(item =>
      `<span class="tag">${esc(item)}</span>`
    ).join("")}</div>`;
  };

  const link = (url, label, className = "text-link") => {
    const safe = safeURL(url);
    if (!safe) return "";
    return `<a class="${className}" href="${esc(safe)}"
      target="_blank" rel="noopener noreferrer">
      ${esc(label)} <span aria-hidden="true">↗</span>
    </a>`;
  };

  function pageHeading(eyebrow, title, description = "") {
    return `
      <div class="page-heading reveal">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <h1>${title}</h1>
        ${description ? `<p>${esc(description)}</p>` : ""}
      </div>`;
  }

  function sectionHeading(title, description = "") {
    return `
      <div class="section-heading">
        <h2>${esc(title)}</h2>
        ${description ? `<p>${esc(description)}</p>` : ""}
      </div>`;
  }

  /* ---------------- MODAL ---------------- */

  function ensureModal() {
    if ($("#site-modal")) return;

    document.body.insertAdjacentHTML("beforeend", `
      <dialog class="site-modal" id="site-modal" aria-label="Details">
        <div class="modal-shell">
          <div class="modal-header">
            <span class="modal-eyebrow" id="modal-eyebrow">DETAILS</span>
            <button class="modal-close icon-button" type="button"
              aria-label="Close modal">×</button>
          </div>
          <div class="modal-content" id="modal-content"></div>
        </div>
      </dialog>
    `);

    const modal = $("#site-modal");

    $(".modal-close", modal).addEventListener("click", () => modal.close());

    modal.addEventListener("click", event => {
      if (event.target === modal || event.target.closest("[data-modal-close]")) {
        modal.close();
      }
    });
  }

  function openModal(label, content) {
    ensureModal();
    $("#modal-eyebrow").textContent = label;
    $("#modal-content").innerHTML = content;

    const modal = $("#site-modal");
    if (!modal.open) modal.showModal();
  }

  /* ---------------- THEME ---------------- */

  function renderThemeButton() {
    return `<button class="theme-toggle icon-button" type="button"
      aria-label="Toggle color theme" title="Toggle theme">◐</button>`;
  }

  function initTheme() {
    let theme = localStorage.getItem("komildev-theme");

    if (!theme) {
      theme = window.matchMedia?.("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    const button = $(".theme-toggle");
    if (!button) return;

    const update = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      button.textContent = dark ? "☀" : "◐";
      button.setAttribute("aria-label", dark ? "Use light theme" : "Use dark theme");
    };

    update();

    button.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      localStorage.setItem("komildev-theme", next);
      update();
    });
  }

  /* ---------------- HEADER ---------------- */

  function renderHeader() {
    if (!headerRoot) return;

    const nav = NAV.map(([label, key, href]) => `
      <a class="nav-link ${page === key ? "active" : ""}"
        href="${href}" ${page === key ? 'aria-current="page"' : ""}>
        ${label}
      </a>`).join("");

    headerRoot.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="index.html" aria-label="KomilDev home">
            <span class="brand-mark">K</span>
            <span class="brand-name">KomilDev<span class="brand-dot">.</span></span>
          </a>

          <nav class="desktop-nav" aria-label="Main navigation">${nav}</nav>

          <div class="header-actions">
            ${renderThemeButton()}
            <button class="menu-toggle icon-button" type="button"
              aria-label="Open menu" aria-expanded="false">
              <span class="menu-lines"><span></span><span></span></span>
            </button>
          </div>
        </div>

        <nav class="mobile-nav" aria-label="Mobile navigation" hidden>${nav}</nav>
      </header>`;
  }

  function initMobileNav() {
    const toggle = $(".menu-toggle");
    const nav = $(".mobile-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.hidden = isOpen;
      document.body.classList.toggle("menu-open", !isOpen);
    });

    $$("a", nav).forEach(anchor => {
      anchor.addEventListener("click", () => {
        nav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
      });
    });
  }

  /* ---------------- FOOTER ---------------- */

  function renderFooter() {
    if (!footerRoot) return;

    const socialLinks = [
      ["GitHub", profile.github],
      ["LinkedIn", profile.linkedin],
      ["Telegram", profile.telegram],
      ["X", profile.x]
    ].filter(([, url]) => safeURL(url));

    footerRoot.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <div>
            <a class="footer-brand" href="index.html">KomilDev.</a>
            <p>Software · Engineering · Research</p>
          </div>
          <div class="footer-socials">
            ${socialLinks.map(([name, url]) => link(url, name, "footer-social")).join("")}
          </div>
          <p class="footer-copy">© ${new Date().getFullYear()} KomilDev. All rights reserved.</p>
        </div>
      </footer>`;
  }

  /* ---------------- HOME ---------------- */

  function projectCard(project, index) {
    const name = text(project.name || project.title, "Untitled project");
    const tech = items(project.technologies || project.tech || project.stack);
    const category = text(project.category || project.type, "Development");
    const search = [name, category, project.description, ...tech].join(" ").toLowerCase();

    return `
      <article class="project-card reveal" data-search="${esc(search)}">
        <div class="project-card-top">
          <span class="project-number">${esc(text(project.number, String(index + 1).padStart(2, "0")))}</span>
          <span class="project-category">${esc(category)}</span>
        </div>
        <div class="project-card-content">
          <h3>${esc(name)}</h3>
          <p>${esc(text(project.description, "Project description coming soon."))}</p>
          ${tags(tech.slice(0, 4))}
        </div>
        <div class="project-card-footer">
          <button class="text-action" type="button" data-project-details="${index}">
            More info ↗
          </button>
          ${safeURL(project.link || project.url || project.website)
            ? link(project.link || project.url || project.website, "View website", "text-action")
            : `<span class="project-unavailable">No live website</span>`}
        </div>
      </article>`;
  }

  function projectDetails(index) {
    const project = projects[index];
    if (!project) return;

    const features = items(project.features || project.highlights);
    const tech = items(project.technologies || project.tech || project.stack);
    const url = safeURL(project.link || project.url || project.website);

    openModal("PROJECT DETAILS", `
      <span class="modal-category">${esc(text(project.category, "Development"))}</span>
      <h2>${esc(text(project.name || project.title))}</h2>
      <p class="modal-description">${esc(text(project.description))}</p>

      ${project.role ? `<div class="modal-section"><h3>My role</h3><p>${esc(project.role)}</p></div>` : ""}
      ${project.status ? `<div class="modal-section"><h3>Status</h3><p>${esc(project.status)}</p></div>` : ""}

      ${features.length ? `
        <div class="modal-section">
          <h3>Key features</h3>
          <ul class="feature-list">${features.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>` : ""}

      ${tech.length ? `<div class="modal-section"><h3>Technologies</h3>${tags(tech)}</div>` : ""}

      <div class="modal-actions">
        ${url ? link(url, "Visit website", "button-primary") : ""}
        <button class="button-secondary" type="button" data-modal-close>Close</button>
      </div>
    `);
  }

  function renderHome() {
    const featured = projects.slice(0, 3);

    return `
      <section class="home-hero">
        <div class="hero-content reveal">
          <span class="eyebrow">HELLO, I'M</span>
          <h1>${esc(text(profile.name, "Komil Khayrulloev"))}<span class="heading-period">.</span></h1>
          <p class="hero-role">${esc(text(profile.role))}</p>
          <p class="hero-description">${esc(text(DATA.intro, "Software development, engineering and research."))}</p>
          <div class="hero-actions">
            <a class="button-primary" href="projects.html">Explore projects ↗</a>
            <a class="button-secondary" href="contact.html">Get in touch</a>
          </div>
          <p class="hero-location">${esc(text(profile.location))}</p>
        </div>
        <div class="hero-side reveal">
          <span class="hero-side-label">CURRENT FOCUS</span>
          <div class="hero-focus-item"><span>01</span> Software Engineering</div>
          <div class="hero-focus-item"><span>02</span> Electrical Engineering</div>
          <div class="hero-focus-item"><span>03</span> AI & Virtual Power Plants</div>
        </div>
      </section>

      <section class="page-section">
        ${sectionHeading("Selected projects", "A selection of development work and experiments.")}
        <div class="projects-grid">
          ${featured.map(projectCard).join("")}
        </div>
        <div class="section-more"><a class="text-link" href="projects.html">View all projects ↗</a></div>
      </section>

      <section class="page-section home-research">
        ${sectionHeading("Research & engineering", "Exploring the intersection of AI and energy systems.")}
        <div class="research-preview">
          <span class="eyebrow">ONGOING RESEARCH</span>
          <h2>${esc(text(research.title, "AI-Based Virtual Power Plant"))}</h2>
          <p>${esc(text(research.description))}</p>
          <a class="text-link" href="research.html">Explore research ↗</a>
        </div>
      </section>`;
  }

  /* ---------------- ABOUT ---------------- */

  function timeline(itemsList, type) {
    if (!itemsList.length) return `<p class="muted">Information will be added soon.</p>`;

    return `<div class="timeline">
      ${itemsList.map(item => `
        <article class="timeline-item">
          <span class="timeline-dot"></span>
          <div class="timeline-meta">${esc(text(item.period || item.degree || item.position))}</div>
          <h3>${esc(text(item.position || item.degree || item.institution))}</h3>
          <p class="timeline-company">${esc(text(item.company || item.institution || ""))}</p>
          <p>${esc(text(item.description))}</p>
        </article>`).join("")}
    </div>`;
  }

  function renderAbout() {
    const about = DATA.about || {};

    return `
      <section class="page-section">
        ${pageHeading("ABOUT ME", "A little about me<span class='heading-period'>.</span>", "My background, interests and professional journey.")}
        <div class="about-layout">
          <div class="about-main">
            <h2>Software meets engineering.</h2>
            <p>${esc(text(about.description))}</p>
            <p>${esc(text(about.additional))}</p>
          </div>
          <aside class="about-aside">
            <span class="eyebrow">LOCATION</span>
            <h3>${esc(text(profile.location))}</h3>
            <span class="eyebrow">AVAILABILITY</span>
            <p>${esc(text(profile.availability, "Available for opportunities"))}</p>
          </aside>
        </div>

        <div class="page-section">
          ${sectionHeading("Areas of interest")}
          ${tags(about.interests || [])}
        </div>

        <div class="two-column-section">
          <div>${sectionHeading("Experience")}${timeline(experience, "experience")}</div>
          <div>${sectionHeading("Education")}${timeline(education, "education")}</div>
        </div>
      </section>`;
  }

  /* ---------------- SKILLS ---------------- */

  function renderSkills() {
    const languageList = items(DATA.languages).length
      ? DATA.languages
      : [];

    return `
      <section class="page-section">
        ${pageHeading("CAPABILITIES", "Skills<span class='heading-period'>.</span>", "Technologies, tools and knowledge areas I work with.")}
        <div class="skills-grid">
          ${skills.map(group => `
            <article class="skill-card reveal">
              <span class="eyebrow">SKILL SET</span>
              <h2>${esc(group.category || group.name || "Skills")}</h2>
              ${tags(group.items || group.skills || [])}
            </article>`).join("")}
        </div>

        <div class="page-section">
          ${sectionHeading("Languages")}
          <div class="language-grid">
            ${languageList.map(language => `
              <div class="language-card">
                <strong>${esc(language.name)}</strong>
                <span>${esc(language.level)}</span>
              </div>`).join("")}
          </div>
        </div>
      </section>`;
  }

  /* ---------------- PROJECTS ---------------- */

  function renderProjects() {
    const categories = [...new Set(projects.map(p => text(p.category || p.type, "Development")))];

    return `
      <section class="page-section">
        ${pageHeading("SELECTED WORK", "Projects<span class='heading-period'>.</span>", "Websites, software products and development experiments.")}
        <div class="project-toolbar">
          <label class="project-search">
            <span>⌕</span>
            <input id="project-search" type="search" placeholder="Search projects and technologies..." aria-label="Search projects">
          </label>
          <div class="project-filters">
            <button class="filter-button active" type="button" data-filter="all">All</button>
            ${categories.map(category => `<button class="filter-button" type="button" data-filter="${esc(category)}">${esc(category)}</button>`).join("")}
          </div>
        </div>
        <div class="projects-grid" id="projects-grid">
          ${projects.map(projectCard).join("")}
        </div>
        <p class="filter-empty" id="filter-empty" hidden>No projects match your search.</p>
      </section>`;
  }

  function initProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;

    let activeFilter = "all";
    const search = $("#project-search");
    const buttons = $$(".filter-button");
    const empty = $("#filter-empty");

    const apply = () => {
      const query = (search?.value || "").toLowerCase().trim();
      let visibleCount = 0;

      $$(".project-card", grid).forEach((card, index) => {
        const project = projects[index];
        const category = text(project?.category || project?.type, "Development");
        const content = [
          project?.name,
          project?.title,
          project?.description,
          category,
          ...items(project?.technologies || project?.tech || project?.stack)
        ].join(" ").toLowerCase();

        const visible =
          (activeFilter === "all" || category === activeFilter) &&
          (!query || content.includes(query));

        card.hidden = !visible;
        if (visible) visibleCount++;
      });

      if (empty) empty.hidden = visibleCount > 0;
    };

    search?.addEventListener("input", apply);

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        buttons.forEach(item => item.classList.toggle("active", item === button));
        apply();
      });
    });

    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-project-details]");
      if (button) projectDetails(Number(button.dataset.projectDetails));
    });

    document.addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && search) {
        event.preventDefault();
        search.focus();
      }
    });

    apply();
  }

  /* ---------------- BOOKS ---------------- */

  function getBookStatus(status) {
    return ({
      planned: "Planned",
      "in-progress": "In progress",
      completed: "Completed"
    })[status] || "Planned";
  }

  function getBookProgress(book) {
    const progress = Number(book.progress);
    return Number.isFinite(progress) ? Math.max(0, Math.min(100, progress)) : 0;
  }

  function bookCard(book, index) {
    const progress = getBookProgress(book);
    const status = ["planned", "in-progress", "completed"].includes(book.status)
      ? book.status
      : "planned";

    const cover = safeURL(book.cover);

    return `
      <article class="book-card reveal"
        data-book-index="${index}"
        data-status="${status}"
        data-search="${esc([book.title, book.author, book.category, book.description].join(" ").toLowerCase())}">

        <button class="book-cover-button" type="button"
          data-book-details="${index}"
          aria-label="More information about ${esc(book.title)}">
          <div class="book-cover">
            ${cover
              ? `<img src="${esc(cover)}" alt="${esc(book.title)} cover" loading="lazy">`
              : `<div class="book-cover-placeholder">
                  <span class="book-placeholder-label">READING LIST</span>
                  <strong>${esc(book.title)}</strong>
                  <small>${esc(text(book.author))}</small>
                </div>`}
            <span class="book-cover-overlay">More info ↗</span>
          </div>
        </button>

        <div class="book-info">
          <div class="book-status-row">
            <span class="book-status status-${status}">
              <span class="status-indicator"></span>${getBookStatus(status)}
            </span>
            <strong class="book-progress-number">${progress}%</strong>
          </div>
          <h2>${esc(book.title)}</h2>
          <p class="book-author">${esc(text(book.author, "Author unknown"))}</p>
          <div class="progress-track" role="progressbar"
            aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"
            aria-label="${esc(book.title)} reading progress">
            <span style="width:${progress}%"></span>
          </div>
          <button class="book-more-button" type="button" data-book-details="${index}">
            More info <span>↗</span>
          </button>
        </div>
      </article>`;
  }

  function bookDetails(index) {
    const book = books[index];
    if (!book) return;

    const progress = getBookProgress(book);
    const status = ["planned", "in-progress", "completed"].includes(book.status)
      ? book.status
      : "planned";
    const cover = safeURL(book.cover);
    const bookURL = safeURL(book.link);

    openModal("BOOK DETAILS", `
      <div class="book-modal-layout">
        <div class="book-modal-cover">
          ${cover
            ? `<img src="${esc(cover)}" alt="${esc(book.title)} cover">`
            : `<div class="book-cover-placeholder">
                <span class="book-placeholder-label">READING LIST</span>
                <strong>${esc(book.title)}</strong>
                <small>${esc(text(book.author))}</small>
              </div>`}
        </div>

        <div class="book-modal-info">
          <span class="modal-category">${esc(text(book.category, "BOOK"))}</span>
          <h2>${esc(book.title)}</h2>
          <p class="book-modal-author">${esc(text(book.author, "Author unknown"))}</p>
          <span class="book-status status-${status}">
            <span class="status-indicator"></span>${getBookStatus(status)}
          </span>
          <div class="book-modal-progress">
            <div class="progress-label">
              <span>Reading progress</span>
              <strong>${progress}%</strong>
            </div>
            <div class="progress-track"><span style="width:${progress}%"></span></div>
          </div>
        </div>
      </div>

      ${book.description ? `
        <div class="modal-section">
          <h3>About this book</h3>
          <p>${esc(book.description)}</p>
        </div>` : ""}

      <div class="book-facts">
        ${book.startedAt ? `<div><span>Started</span><strong>${esc(book.startedAt)}</strong></div>` : ""}
        ${book.completedAt ? `<div><span>Completed</span><strong>${esc(book.completedAt)}</strong></div>` : ""}
        ${book.totalPages ? `<div><span>Total pages</span><strong>${esc(book.totalPages)}</strong></div>` : ""}
        ${book.currentPage ? `<div><span>Current page</span><strong>${esc(book.currentPage)}</strong></div>` : ""}
      </div>

      ${book.notes ? `
        <div class="modal-section">
          <h3>My notes</h3>
          <p>${esc(book.notes)}</p>
        </div>` : ""}

      <div class="modal-actions">
        ${bookURL ? link(bookURL, "Book resource", "button-primary") : ""}
        <button class="button-secondary" type="button" data-modal-close>Close</button>
      </div>
    `);
  }

  function renderBooks() {
    const completed = books.filter(book => book.status === "completed").length;
    const reading = books.filter(book => book.status === "in-progress").length;
    const planned = books.filter(book => book.status === "planned").length;

    return `
      <section class="page-section">
        ${pageHeading("PERSONAL LIBRARY", "Books<span class='heading-period'>.</span>", "A record of what I read, what I am reading and what I plan to read.")}

        <div class="book-stats">
          <div class="book-stat"><span>Total books</span><strong>${books.length}</strong></div>
          <div class="book-stat"><span>Completed</span><strong>${completed}</strong></div>
          <div class="book-stat"><span>In progress</span><strong>${reading}</strong></div>
          <div class="book-stat"><span>Planned</span><strong>${planned}</strong></div>
        </div>

        <div class="book-toolbar">
          <label class="project-search">
            <span>⌕</span>
            <input id="book-search" type="search" placeholder="Search books..." aria-label="Search books">
          </label>
          <div class="book-filters">
            <button class="filter-button active" type="button" data-book-filter="all">All</button>
            <button class="filter-button" type="button" data-book-filter="in-progress">In progress</button>
            <button class="filter-button" type="button" data-book-filter="completed">Completed</button>
            <button class="filter-button" type="button" data-book-filter="planned">Planned</button>
          </div>
        </div>

        <div class="books-grid" id="books-grid">
          ${books.length
            ? books.map(bookCard).join("")
            : `<div class="empty-state"><h3>No books added yet</h3><p>Add your books in data.js.</p></div>`}
        </div>
        <p class="filter-empty" id="books-empty" hidden>No books match your search.</p>
      </section>`;
  }

  function initBooks() {
    const grid = $("#books-grid");
    if (!grid) return;

    let activeFilter = "all";
    const search = $("#book-search");
    const buttons = $$(".book-filters .filter-button");
    const empty = $("#books-empty");

    const apply = () => {
      const query = (search?.value || "").toLowerCase().trim();
      let count = 0;

      $$(".book-card", grid).forEach(card => {
        const matchesStatus = activeFilter === "all" || card.dataset.status === activeFilter;
        const matchesSearch = !query || card.dataset.search.includes(query);
        const visible = matchesStatus && matchesSearch;

        card.hidden = !visible;
        if (visible) count++;
      });

      if (empty) empty.hidden = count > 0;
    };

    search?.addEventListener("input", apply);

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.bookFilter;
        buttons.forEach(item => item.classList.toggle("active", item === button));
        apply();
      });
    });

    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-book-details]");
      if (button) bookDetails(Number(button.dataset.bookDetails));
    });

    apply();
  }

  /* ---------------- RESEARCH ---------------- */

  function renderResearch() {
    return `
      <section class="page-section">
        ${pageHeading("ENGINEERING & RESEARCH", "Research<span class='heading-period'>.</span>", "Exploring AI-based energy management and intelligent power systems.")}

        <article class="research-main-card">
          <span class="eyebrow">${esc(text(research.stage, "ONGOING RESEARCH"))}</span>
          <h2>${esc(text(research.title, "AI-Based Virtual Power Plant"))}</h2>
          <p>${esc(text(research.description))}</p>
        </article>

        <div class="page-section">
          ${sectionHeading("Research focus")}
          ${tags(research.focus || [])}
        </div>

        <div class="page-section">
          ${sectionHeading("VPP architecture", "Main components in the conceptual system architecture.")}
          <div class="architecture-list">
            ${(research.architecture || []).map((item, index) => `
              <div class="architecture-item">
                <span>${String(index + 1).padStart(2, "0")}</span>
                <strong>${esc(item)}</strong>
              </div>`).join("")}
          </div>
        </div>
      </section>`;
  }

  /* ---------------- ARTICLES ---------------- */

  function renderArticles() {
    return `
      <section class="page-section">
        ${pageHeading("WRITING & IDEAS", "Articles<span class='heading-period'>.</span>", "Technical notes, learning reflections and ideas.")}
        ${articles.length ? `
          <div class="article-grid">
            ${articles.map(article => `
              <article class="article-card">
                <span class="eyebrow">${esc(text(article.category, "ARTICLE"))}</span>
                <h2>${esc(article.title)}</h2>
                <p>${esc(text(article.description))}</p>
                ${article.link ? link(article.link, "Read article") : ""}
              </article>`).join("")}
          </div>` : `
          <div class="empty-state">
            <h3>Articles coming soon</h3>
            <p>New writing and technical notes will appear here.</p>
          </div>`}
      </section>`;
  }

  /* ---------------- CV ---------------- */

  function renderCV() {
    const cv = DATA.cv || {};
    const file = safeURL(cv.file || cv.url || "assets/files/cv.pdf");

    return `
      <section class="page-section">
        ${pageHeading("BACKGROUND", "Curriculum Vitae<span class='heading-period'>.</span>", text(cv.description, "Education, experience and technical background."))}
        <div class="cv-card">
          <span class="eyebrow">CURRICULUM VITAE</span>
          <h2>${esc(text(profile.name, "Komil Khayrulloev"))}</h2>
          <p>${esc(text(profile.role))}</p>
          ${file
            ? `<a class="button-primary" href="${esc(file)}" target="_blank" rel="noopener">View CV ↗</a>
               <a class="button-secondary" href="${esc(file)}" download>Download CV ↓</a>`
            : `<p class="muted">CV file has not been added yet.</p>`}
        </div>
      </section>`;
  }

  /* ---------------- CONTACT ---------------- */

  function contactCard(icon, label, value, href, hint = "") {
    if (!value || !href) return "";

    return `
      <a class="contact-method-card reveal" href="${esc(href)}"
        ${href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <span class="contact-method-icon">${icon}</span>
        <span class="contact-method-content">
          <span class="contact-method-label">${esc(label)}</span>
          <strong>${esc(value)}</strong>
          ${hint ? `<small>${esc(hint)}</small>` : ""}
        </span>
        <span class="contact-method-arrow">↗</span>
      </a>`;
  }

  function renderContact() {
    const email = text(profile.email).trim();
    const phone = text(profile.phone).trim();
    const whatsapp = text(profile.whatsapp).replace(/\D/g, "");
    const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "";
    const whatsappHref = whatsapp ? `https://wa.me/${whatsapp}` : "";

    const cards = [
      contactCard("✉", "Email", email, email ? `mailto:${email}` : "", "Send me an email"),
      contactCard("☎", "Phone", phone, phoneHref, "Call me directly"),
      contactCard("◉", "WhatsApp", profile.whatsapp, whatsappHref, "Message me on WhatsApp"),
      contactCard("➤", "Telegram", "@" + text(profile.telegram).split("/").filter(Boolean).pop(), safeURL(profile.telegram), "Connect on Telegram"),
      contactCard("in", "LinkedIn", "Professional profile", safeURL(profile.linkedin), "Connect professionally"),
      contactCard("⌘", "GitHub", "View my repositories", safeURL(profile.github), "Explore my code")
    ].filter(Boolean);

    return `
      <section class="page-section contact-page">
        ${pageHeading("GET IN TOUCH", "Let's talk<span class='heading-period'>.</span>", "Have a project, an idea or an opportunity? Feel free to contact me.")}

        <div class="contact-intro">
          <div>
            <span class="eyebrow">OPEN TO CONNECTIONS</span>
            <h2>Let's build something meaningful.</h2>
            <p>I'm interested in software development, engineering, research and collaboration opportunities.</p>
          </div>
          <div class="availability-card">
            <span class="availability-dot"></span>
            <span>${esc(text(profile.availability, "Open to opportunities"))}</span>
          </div>
        </div>

        <div class="contact-layout">
          <div class="contact-methods">
            ${sectionHeading("Contact information", "Choose your preferred way to reach me.")}
            ${cards.length
              ? `<div class="contact-method-grid">${cards.join("")}</div>`
              : `<p class="muted">Contact links will be displayed here after adding them to data.js.</p>`}
            <div class="contact-location">
              <span class="eyebrow">BASED IN</span>
              <strong>${esc(text(profile.location, "South Korea"))}</strong>
            </div>
          </div>

          <div class="contact-form-panel">
            <span class="eyebrow">SEND A MESSAGE</span>
            <h2>Contact form<span class="heading-period">.</span></h2>
            <p>Fill in the form. Your email application will open with your message prepared.</p>

            <form id="contact-form" class="contact-form">
              <div class="form-row">
                <label for="contact-name">Your name</label>
                <input id="contact-name" name="name" type="text"
                  placeholder="John Doe" required maxlength="100">
              </div>

              <div class="form-row">
                <label for="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email"
                  placeholder="john@example.com" required maxlength="150">
              </div>

              <div class="form-row">
                <label for="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text"
                  placeholder="Project inquiry" required maxlength="150">
              </div>

              <div class="form-row">
                <label for="contact-message">Message</label>
                <textarea id="contact-message" name="message"
                  placeholder="Write your message here..." rows="5"
                  required maxlength="5000"></textarea>
              </div>

              <button class="button-primary form-submit" type="submit">
                Prepare email <span>↗</span>
              </button>
              <p class="form-notice" id="form-notice" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </section>`;
  }

  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      const notice = $("#form-notice");
      const recipient = text(profile.email).trim();

      if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
        notice.textContent = "Please add a valid email address in data.js first.";
        notice.classList.add("error");
        return;
      }

      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const sender = String(formData.get("email") || "").trim();
      const subject = String(formData.get("subject") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!form.reportValidity()) return;

      const body = [
        `Name: ${name}`,
        `Email: ${sender}`,
        "",
        message
      ].join("\n");

      const mailto = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      notice.textContent = "Opening your email application...";
      notice.classList.remove("error");

      window.location.href = mailto;
    });
  }

  /* ---------------- REVEAL / SCROLL ---------------- */

  function initReveal() {
    const elements = $$(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    elements.forEach(element => observer.observe(element));
  }

  function initScrollTop() {
    if ($("#scroll-top")) return;

    document.body.insertAdjacentHTML("beforeend", `
      <button class="scroll-top" id="scroll-top" type="button"
        aria-label="Scroll to top">↑</button>
    `);

    const button = $("#scroll-top");

    window.addEventListener("scroll", () => {
      button.classList.toggle("visible", window.scrollY > 450);
    }, { passive: true });

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- PAGE ROUTER ---------------- */

  const renderers = {
    home: renderHome,
    about: renderAbout,
    skills: renderSkills,
    projects: renderProjects,
    research: renderResearch,
    articles: renderArticles,
    books: renderBooks,
    cv: renderCV,
    contact: renderContact
  };

  function initGlobalProjectDetails() {
    main.addEventListener("click", event => {
      const button = event.target.closest("[data-project-details]");
      if (!button) return;
      projectDetails(Number(button.dataset.projectDetails));
    });
  }

  function init() {
    renderHeader();
    renderFooter();

    const renderer = renderers[page] || renderHome;
    main.innerHTML = renderer();

    ensureModal();
    initTheme();
    initMobileNav();
    initProjects();
    initBooks();
    initContactForm();
    initGlobalProjectDetails();
    initReveal();
    initScrollTop();
  }

  init();
})();
