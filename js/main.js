
(() => {
  "use strict";

  const DATA = window.KOMILDEV_DATA || {};
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  const main = $("#main-content");
  const header = $("#site-header");
  const footer = $("#site-footer");

  if (!main) {
    console.error("KomilDev: main-content element is missing.");
    return;
  }

  const page = main.dataset.page || "home";
  const profile = DATA.profile || {};
  const projects = DATA.projects || [];
  const books = DATA.books || [];
  const skills = DATA.skills || [];
  const contacts = DATA.contacts || [];
  const research = DATA.research || {};
  const cv = DATA.cv || {};

  const NAV = DATA.navigation || [
    { label: "Home", file: "index.html", key: "home" },
    { label: "About", file: "about.html", key: "about" },
    { label: "Skills", file: "skills.html", key: "skills" },
    { label: "Projects", file: "projects.html", key: "projects" },
    { label: "Research", file: "research.html", key: "research" },
    { label: "Books", file: "books.html", key: "books" },
    { label: "Articles", file: "articles.html", key: "articles" },
    { label: "CV", file: "cv.html", key: "cv" },
    { label: "Contact", file: "contact.html", key: "contact" }
  ];

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);

  const safeURL = value => {
    if (!value) return "";
    try {
      const u = new URL(value, location.href);
      return ["https:", "http:", "mailto:", "tel:"].includes(u.protocol) ? u.href : "";
    } catch {
      return "";
    }
  };

  const list = value => Array.isArray(value)
    ? value
    : typeof value === "string" && value.trim()
      ? value.split(",").map(x => x.trim()).filter(Boolean)
      : [];

  const tags = values => {
    const arr = list(values);
    return arr.length
      ? `<div class="tag-list">${arr.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div>`
      : "";
  };

  const externalLink = (url, label, cls = "text-link") => {
    const href = safeURL(url);
    return href
      ? `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
      : "";
  };

  function heading(eyebrow, title, description = "") {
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

  /* =========================
     MODAL
  ========================= */

  function ensureModal() {
    if ($("#site-modal")) return;

    document.body.insertAdjacentHTML("beforeend", `
      <dialog class="site-modal" id="site-modal">
        <div class="modal-shell">
          <div class="modal-header">
            <span id="modal-eyebrow" class="modal-eyebrow">DETAILS</span>
            <button class="modal-close icon-button" type="button" aria-label="Close">×</button>
          </div>
          <div id="modal-content" class="modal-content"></div>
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

  /* =========================
     THEME
  ========================= */

  function themeButton() {
    return `<button class="theme-toggle icon-button" type="button" aria-label="Toggle theme">◐</button>`;
  }

  function initTheme() {
    const saved = localStorage.getItem("komildev-theme");
    const theme = saved || (
      window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    );

    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    const button = $(".theme-toggle");
    if (!button) return;

    const update = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      button.textContent = dark ? "☀" : "◐";
      button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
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

  /* =========================
     HEADER / FOOTER
  ========================= */

  function renderHeader() {
    if (!header) return;

    const links = NAV.map(item => `
      <a class="nav-link ${item.key === page ? "active" : ""}"
         href="${esc(item.file)}"
         ${item.key === page ? 'aria-current="page"' : ""}>
        ${esc(item.label)}
      </a>
    `).join("");

    header.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="index.html">
            <span class="brand-mark">K</span>
            <span class="brand-name">KomilDev<span class="brand-dot">.</span></span>
          </a>
          <nav class="desktop-nav">${links}</nav>
          <div class="header-actions">
            ${themeButton()}
            <button class="menu-toggle icon-button" type="button" aria-label="Toggle navigation" aria-expanded="false">
              <span class="menu-lines"><span></span><span></span></span>
            </button>
          </div>
        </div>
        <nav class="mobile-nav" hidden>${links}</nav>
      </header>`;

    const toggle = $(".menu-toggle");
    const mobile = $(".mobile-nav");

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobile.hidden = open;
    });

    $$(".mobile-nav a").forEach(a => a.addEventListener("click", () => {
      mobile.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  function renderFooter() {
    if (!footer) return;

    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <div>
            <a class="footer-brand" href="index.html">KomilDev.</a>
            <p>Software · Engineering · Research</p>
          </div>
          <div class="footer-socials">
            ${contacts.map(c => externalLink(c.url, c.name, "footer-social")).join("")}
          </div>
          <p class="footer-copy">© ${new Date().getFullYear()} KomilDev.</p>
        </div>
      </footer>`;
  }

  /* =========================
     PROJECTS
  ========================= */

  function projectCard(project, index) {
    const tech = list(project.technologies);
    const category = project.category || "Development";
    const search = [
      project.name,
      project.description,
      category,
      ...tech,
      ...list(project.features)
    ].join(" ").toLowerCase();

    return `
      <article class="project-card reveal"
        data-category="${esc(category)}"
        data-search="${esc(search)}">
        <div class="project-card-top">
          <span class="project-number">${esc(project.number || String(index + 1).padStart(2, "0"))}</span>
          <span class="project-category">${esc(category)}</span>
        </div>
        <div class="project-card-content">
          <h3>${esc(project.name)}</h3>
          <p>${esc(project.description)}</p>
          ${tags(tech.slice(0, 4))}
        </div>
        <div class="project-card-footer">
          <button class="text-action" type="button" data-project-details="${index}">More info ↗</button>
          ${safeURL(project.link)
            ? externalLink(project.link, "View website", "text-action")
            : `<span class="project-unavailable">No live website</span>`}
        </div>
      </article>`;
  }

  function projectDetails(index) {
    const p = projects[index];
    if (!p) return;

    openModal("PROJECT DETAILS", `
      <span class="modal-category">${esc(p.category)}</span>
      <h2>${esc(p.name)}</h2>
      <p class="modal-description">${esc(p.description)}</p>

      <div class="modal-facts">
        <div><span>Role</span><strong>${esc(p.role || "Developer")}</strong></div>
        <div><span>Status</span><strong>${esc(p.status || "Development")}</strong></div>
      </div>

      <div class="modal-section">
        <h3>Key features</h3>
        <ul class="feature-list">${list(p.features).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>

      ${p.technologies?.length ? `<div class="modal-section"><h3>Technologies</h3>${tags(p.technologies)}</div>` : ""}

      <div class="modal-actions">
        ${externalLink(p.link, "Visit website", "button-primary")}
        <button class="button-secondary" type="button" data-modal-close>Close</button>
      </div>
    `);
  }

  function renderProjects() {
    const categories = [...new Set(projects.map(p => p.category).filter(Boolean))];

    return `
      <section class="page-section">
        ${heading("SELECTED WORK", "Projects<span class='heading-period'>.</span>", "Websites, software products and development experiments.")}
        <div class="project-toolbar">
          <label class="project-search">
            <span>⌕</span>
            <input id="project-search" type="search" placeholder="Search projects and technologies...">
          </label>
          <div class="project-filters">
            <button class="filter-button active" data-filter="all" type="button">All</button>
            ${categories.map(c => `<button class="filter-button" data-filter="${esc(c)}" type="button">${esc(c)}</button>`).join("")}
          </div>
        </div>
        <div class="projects-grid" id="projects-grid">
          ${projects.map(projectCard).join("")}
        </div>
        <p id="filter-empty" class="filter-empty" hidden>No projects found.</p>
      </section>`;
  }

  function initProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;

    const search = $("#project-search");
    const filters = $$(".filter-button");
    let active = "all";

    function apply() {
      const query = (search?.value || "").toLowerCase().trim();
      let count = 0;

      $$(".project-card", grid).forEach(card => {
        const visible =
          (active === "all" || card.dataset.category === active) &&
          (!query || card.dataset.search.includes(query));

        card.hidden = !visible;
        if (visible) count++;
      });

      $("#filter-empty").hidden = count > 0;
    }

    search.addEventListener("input", apply);

    filters.forEach(button => button.addEventListener("click", () => {
      active = button.dataset.filter;
      filters.forEach(b => b.classList.toggle("active", b === button));
      apply();
    }));

    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-project-details]");
      if (button) projectDetails(Number(button.dataset.projectDetails));
    });

    apply();
  }

  /* =========================
     BOOKS
  ========================= */

  function getBookStatus(book) {
    const status = String(book.status || "planned").toLowerCase();

    if (status === "completed") return "completed";
    if (status === "in-progress" || status === "in progress") return "in-progress";
    return "planned";
  }

  function getProgress(book) {
    const value = Number(book.progress ?? 0);
    return Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
  }

  function bookCard(book, index) {
    const status = getBookStatus(book);
    const progress = getProgress(book);
    const cover = safeURL(book.cover);

    const labels = {
      completed: "Completed",
      "in-progress": "In progress",
      planned: "Planned"
    };

    return `
      <article class="book-card reveal"
        data-status="${status}"
        data-search="${esc([book.title, book.author, book.category].join(" ").toLowerCase())}">
        <button class="book-cover-button" type="button" data-book-details="${index}">
          <div class="book-cover">
            ${cover
              ? `<img src="${esc(cover)}" alt="${esc(book.title)} cover" loading="lazy">`
              : `<div class="book-cover-placeholder"><span>READING LIST</span><strong>${esc(book.title)}</strong><small>${esc(book.author)}</small></div>`}
            <span class="book-cover-overlay">More info ↗</span>
          </div>
        </button>

        <div class="book-info">
          <div class="book-status-row">
            <span class="book-status status-${status}">
              <span class="status-indicator"></span>${labels[status]}
            </span>
            <strong class="book-progress-number">${progress}%</strong>
          </div>
          <h2>${esc(book.title)}</h2>
          <p class="book-author">${esc(book.author)}</p>
          <div class="progress-track" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">
            <span style="width:${progress}%"></span>
          </div>
          <button class="book-more-button" type="button" data-book-details="${index}">More info ↗</button>
        </div>
      </article>`;
  }

  function bookDetails(index) {
    const book = books[index];
    if (!book) return;

    const status = getBookStatus(book);
    const progress = getProgress(book);
    const labels = {
      completed: "Completed",
      "in-progress": "In progress",
      planned: "Planned"
    };

    openModal("BOOK DETAILS", `
      <div class="book-modal-layout">
        <div class="book-modal-cover">
          ${safeURL(book.cover)
            ? `<img src="${esc(book.cover)}" alt="${esc(book.title)} cover">`
            : `<div class="book-cover-placeholder"><strong>${esc(book.title)}</strong></div>`}
        </div>
        <div class="book-modal-info">
          <span class="modal-category">${esc(book.category || "Book")}</span>
          <h2>${esc(book.title)}</h2>
          <p class="book-modal-author">${esc(book.author)}</p>
          <span class="book-status status-${status}">
            <span class="status-indicator"></span>${labels[status]}
          </span>
          <div class="book-modal-progress">
            <div class="progress-label"><span>Reading progress</span><strong>${progress}%</strong></div>
            <div class="progress-track"><span style="width:${progress}%"></span></div>
          </div>
        </div>
      </div>

      <div class="modal-section">
        <h3>About this book</h3>
        <p>${esc(book.description || "No description available.")}</p>
      </div>

      <div class="book-facts">
        ${book.startedAt ? `<div><span>Started</span><strong>${esc(book.startedAt)}</strong></div>` : ""}
        ${book.completedAt ? `<div><span>Completed</span><strong>${esc(book.completedAt)}</strong></div>` : ""}
        ${book.currentPage ? `<div><span>Current page</span><strong>${esc(book.currentPage)}</strong></div>` : ""}
        ${book.totalPages ? `<div><span>Total pages</span><strong>${esc(book.totalPages)}</strong></div>` : ""}
      </div>

      ${book.notes ? `<div class="modal-section"><h3>My notes</h3><p>${esc(book.notes)}</p></div>` : ""}

      <div class="modal-actions">
        ${externalLink(book.link, "Book resource", "button-primary")}
        <button class="button-secondary" type="button" data-modal-close>Close</button>
      </div>
    `);
  }

  function renderBooks() {
    const completed = books.filter(b => getBookStatus(b) === "completed").length;
    const reading = books.filter(b => getBookStatus(b) === "in-progress").length;
    const planned = books.filter(b => getBookStatus(b) === "planned").length;

    return `
      <section class="page-section">
        ${heading("PERSONAL LIBRARY", "Books<span class='heading-period'>.</span>", "A collection of books I have read, am reading and plan to read.")}

        <div class="book-stats">
          <div class="book-stat"><span>Total books</span><strong>${books.length}</strong></div>
          <div class="book-stat"><span>Completed</span><strong>${completed}</strong></div>
          <div class="book-stat"><span>In progress</span><strong>${reading}</strong></div>
          <div class="book-stat"><span>Planned</span><strong>${planned}</strong></div>
        </div>

        <div class="book-toolbar">
          <label class="project-search">
            <span>⌕</span>
            <input id="book-search" type="search" placeholder="Search books...">
          </label>
          <div class="book-filters">
            <button class="filter-button active" data-book-filter="all" type="button">All</button>
            <button class="filter-button" data-book-filter="in-progress" type="button">In progress</button>
            <button class="filter-button" data-book-filter="completed" type="button">Completed</button>
            <button class="filter-button" data-book-filter="planned" type="button">Planned</button>
          </div>
        </div>

        <div class="books-grid" id="books-grid">
          ${books.map(bookCard).join("")}
        </div>
        <p class="filter-empty" id="books-empty" hidden>No books found.</p>
      </section>`;
  }

  function initBooks() {
    const grid = $("#books-grid");
    if (!grid) return;

    const search = $("#book-search");
    const filters = $$(".book-filters .filter-button");
    let active = "all";

    function apply() {
      const query = (search?.value || "").toLowerCase().trim();
      let count = 0;

      $$(".book-card", grid).forEach(card => {
        const visible =
          (active === "all" || card.dataset.status === active) &&
          (!query || card.dataset.search.includes(query));

        card.hidden = !visible;
        if (visible) count++;
      });

      $("#books-empty").hidden = count > 0;
    }

    search.addEventListener("input", apply);

    filters.forEach(button => button.addEventListener("click", () => {
      active = button.dataset.bookFilter;
      filters.forEach(b => b.classList.toggle("active", b === button));
      apply();
    }));

    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-book-details]");
      if (button) bookDetails(Number(button.dataset.bookDetails));
    });

    apply();
  }

  /* =========================
     ABOUT
  ========================= */

  function renderAbout() {
    const education = cv.education || {};
    const experience = cv.experience || [];

    return `
      <section class="page-section">
        ${heading("ABOUT ME", "A little about me<span class='heading-period'>.</span>", "My background, education and professional journey.")}
        <div class="about-layout">
          <div class="about-main">
            <h2>Software meets engineering.</h2>
            <p>I am an Electrical and Electronic Engineering student at Youngsan University in South Korea, with a strong interest in software development, artificial intelligence and energy systems.</p>
            <p>I combine my engineering education with practical development experience to explore useful digital solutions.</p>
          </div>
          <aside class="about-aside">
            <span class="eyebrow">LOCATION</span>
            <h3>${esc(profile.location || education.place || "South Korea")}</h3>
            <span class="eyebrow">CURRENT ROLE</span>
            <p>${esc(profile.role || "Software Developer")}</p>
          </aside>
        </div>

        <div class="two-column-section">
          <div>
            ${sectionHeading("Education")}
            <article class="timeline-item">
              <span class="timeline-meta">${esc(education.period || "")}</span>
              <h3>${esc(education.organization || "Youngsan University")}</h3>
              <p>${esc(education.role || "")}</p>
              <p>${esc(education.place || "")}</p>
            </article>
          </div>
          <div>
            ${sectionHeading("Experience")}
            <div class="timeline">
              ${experience.map(item => `
                <article class="timeline-item">
                  <h3>${esc(item.organization)}</h3>
                  <p>${esc(item.role)}</p>
                </article>`).join("")}
            </div>
          </div>
        </div>
      </section>`;
  }

  /* =========================
     SKILLS
  ========================= */

  function renderSkills() {
    return `
      <section class="page-section">
        ${heading("CAPABILITIES", "Skills<span class='heading-period'>.</span>", "Technologies, tools and knowledge areas.")}
        <div class="skills-grid">
          ${skills.map(group => `
            <article class="skill-card reveal">
              <span class="eyebrow">SKILL SET</span>
              <h2>${esc(group.category)}</h2>
              ${tags(group.items)}
            </article>`).join("")}
        </div>
        <div class="page-section">
          ${sectionHeading("Languages")}
          <div class="language-grid">
            ${(cv.languages || []).map(([name, level]) => `
              <div class="language-card"><strong>${esc(name)}</strong><span>${esc(level)}</span></div>
            `).join("")}
          </div>
        </div>
      </section>`;
  }

  /* =========================
     RESEARCH
  ========================= */

  function renderResearch() {
    const focus = list(research.areas);

    return `
      <section class="page-section">
        ${heading("ENGINEERING & RESEARCH", "Research<span class='heading-period'>.</span>", "AI-based energy management and intelligent power systems.")}
        <article class="research-main-card">
          <span class="eyebrow">${esc(research.stage || "ONGOING RESEARCH")}</span>
          <h2>${esc(research.title)}</h2>
          <p>${esc(research.focus || "")}</p>
        </article>
        <div class="page-section">
          ${sectionHeading("Research areas")}
          ${tags(focus)}
        </div>
        <div class="page-section">
          ${sectionHeading("VPP architecture")}
          <div class="architecture-list">
            ${(research.architecture || []).map((item, index) => `
              <div class="architecture-item"><span>${String(index + 1).padStart(2, "0")}</span><strong>${esc(item)}</strong></div>
            `).join("")}
          </div>
        </div>
      </section>`;
  }

  /* =========================
     ARTICLES
  ========================= */

  function renderArticles() {
    const articles = DATA.articles || [];

    return `
      <section class="page-section">
        ${heading("WRITING & IDEAS", "Articles<span class='heading-period'>.</span>", "Technical notes, ideas and learning reflections.")}
        ${articles.length
          ? `<div class="article-grid">${articles.map(article => `
              <article class="article-card">
                <span class="eyebrow">${esc(article.category || "ARTICLE")}</span>
                <h2>${esc(article.title)}</h2>
                <p>${esc(article.description || "")}</p>
                ${externalLink(article.link, "Read article")}
              </article>`).join("")}</div>`
          : `<div class="empty-state"><h3>Articles coming soon</h3><p>New articles will be published here.</p></div>`}
      </section>`;
  }

  /* =========================
     CV
  ========================= */

  function renderCV() {
    return `
      <section class="page-section">
        ${heading("BACKGROUND", "Curriculum Vitae<span class='heading-period'>.</span>", "Education, experience and professional background.")}
        <div class="cv-card">
          <span class="eyebrow">CURRICULUM VITAE</span>
          <h2>${esc(profile.name || "Komil Khayrulloev")}</h2>
          <p>${esc(profile.role || "Frontend Engineer")}</p>
          <p>${esc(cv.education?.organization || "")}</p>
          <a class="button-primary" href="assets/files/cv.pdf" target="_blank" rel="noopener">View CV ↗</a>
          <a class="button-secondary" href="assets/files/cv.pdf" download>Download CV ↓</a>
        </div>
      </section>`;
  }

  /* =========================
     CONTACT
  ========================= */

  function renderContact() {
    const contactCards = [
      {
        name: "Email",
        icon: "✉",
        detail: profile.email || "Add email in data.js",
        url: profile.email ? `mailto:${profile.email}` : ""
      },
      {
        name: "Phone",
        icon: "☎",
        detail: profile.phone || "Add phone number in data.js",
        url: profile.phone ? `tel:${profile.phone.replace(/[^\d+]/g, "")}` : ""
      },
      {
        name: "WhatsApp",
        icon: "◉",
        detail: profile.whatsapp || "Add WhatsApp number in data.js",
        url: profile.whatsapp ? `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}` : ""
      },
      ...contacts.map(item => ({
        name: item.name,
        icon: item.icon === "github" ? "⌘" : item.icon === "linkedin" ? "in" : item.icon === "telegram" ? "➤" : "𝕏",
        detail: item.detail,
        url: item.url
      }))
    ];

    return `
      <section class="page-section contact-page">
        ${heading("GET IN TOUCH", "Let's talk<span class='heading-period'>.</span>", "Have a project, an idea or an opportunity? Feel free to contact me.")}

        <div class="contact-intro">
          <div>
            <span class="eyebrow">OPEN TO CONNECTIONS</span>
            <h2>Let's build something meaningful.</h2>
            <p>I'm interested in software development, engineering, research and collaboration opportunities.</p>
          </div>
          <div class="availability-card">
            <span class="availability-dot"></span>
            <span>${esc(profile.availability || "Open to opportunities")}</span>
          </div>
        </div>

        <div class="contact-layout">
          <div class="contact-methods">
            ${sectionHeading("Contact information", "Choose your preferred way to reach me.")}
            <div class="contact-method-grid">
              ${contactCards.map(item => `
                <a class="contact-method-card reveal ${item.url ? "" : "contact-method-disabled"}"
                   ${item.url ? `href="${esc(safeURL(item.url))}"` : ""}
                   ${item.url?.startsWith("https:") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
                  <span class="contact-method-icon">${item.icon}</span>
                  <span class="contact-method-content">
                    <span class="contact-method-label">${esc(item.name)}</span>
                    <strong>${esc(item.detail)}</strong>
                  </span>
                  <span class="contact-method-arrow">↗</span>
                </a>`).join("")}
            </div>
            <div class="contact-location">
              <span class="eyebrow">BASED IN</span>
              <strong>${esc(profile.location || "South Korea")}</strong>
            </div>
          </div>

          <div class="contact-form-panel">
            <span class="eyebrow">SEND A MESSAGE</span>
            <h2>Contact form<span class="heading-period">.</span></h2>
            <p>Fill in the form and your email application will prepare the message.</p>

            <form id="contact-form" class="contact-form">
              <div class="form-row">
                <label for="contact-name">Your name</label>
                <input id="contact-name" name="name" type="text" placeholder="John Doe" required maxlength="100">
              </div>
              <div class="form-row">
                <label for="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email" placeholder="john@example.com" required maxlength="150">
              </div>
              <div class="form-row">
                <label for="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" placeholder="Project inquiry" required maxlength="150">
              </div>
              <div class="form-row">
                <label for="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows="5" placeholder="Write your message..." required maxlength="5000"></textarea>
              </div>
              <button class="button-primary form-submit" type="submit">Prepare email ↗</button>
              <p class="form-notice" id="form-notice" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </section>`;
  }

  function initContact() {
    const form = $("#contact-form");
    if (!form) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      const recipient = String(profile.email || "").trim();
      const notice = $("#form-notice");

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
        notice.textContent = "Please add your real email address in data.js first.";
        notice.classList.add("error");
        return;
      }

      if (!form.reportValidity()) return;

      const formData = new FormData(form);
      const body = [
        `Name: ${formData.get("name")}`,
        `Email: ${formData.get("email")}`,
        "",
        formData.get("message")
      ].join("\n");

      const subject = encodeURIComponent(formData.get("subject"));
      const mailBody = encodeURIComponent(body);

      notice.textContent = "Opening your email application...";

      window.location.href =
        `mailto:${encodeURIComponent(recipient)}?subject=${subject}&body=${mailBody}`;
    });
  }

  /* =========================
     GLOBAL
  ========================= */

  function initReveal() {
    const elements = $$(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach(el => el.classList.add("is-visible"));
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

    elements.forEach(el => observer.observe(el));
  }

  function initScrollTop() {
    document.body.insertAdjacentHTML("beforeend", `
      <button id="scroll-top" class="scroll-top" type="button" aria-label="Scroll to top">↑</button>
    `);

    const button = $("#scroll-top");

    window.addEventListener("scroll", () => {
      button.classList.toggle("visible", window.scrollY > 400);
    }, { passive: true });

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const renderers = {
    home: () => `
      <section class="home-hero">
        <div class="hero-content reveal">
          <span class="eyebrow">HELLO, I'M</span>
          <h1>${esc(profile.name || "Komil Khayrulloev")}<span class="heading-period">.</span></h1>
          <p class="hero-role">${esc(profile.role || "Frontend Engineer")}</p>
          <p class="hero-description">I build digital experiences and explore intelligent energy systems through software and engineering.</p>
          <div class="hero-actions">
            <a href="projects.html" class="button-primary">Explore projects ↗</a>
            <a href="contact.html" class="button-secondary">Get in touch</a>
          </div>
          <p class="hero-location">${esc(profile.location || "")}</p>
        </div>
        <div class="hero-side reveal">
          <span class="eyebrow">CURRENT FOCUS</span>
          <div class="hero-focus-item"><span>01</span> Software Engineering</div>
          <div class="hero-focus-item"><span>02</span> Electrical Engineering</div>
          <div class="hero-focus-item"><span>03</span> AI & Virtual Power Plants</div>
        </div>
      </section>
      <section class="page-section">
        ${sectionHeading("Selected projects", "A selection of my development work.")}
        <div class="projects-grid">${projects.slice(0, 3).map(projectCard).join("")}</div>
        <div class="section-more"><a class="text-link" href="projects.html">View all projects ↗</a></div>
      </section>
      <section class="page-section">
        ${sectionHeading("Research & engineering")}
        <div class="research-main-card">
          <span class="eyebrow">${esc(research.stage || "ONGOING RESEARCH")}</span>
          <h2>${esc(research.title || "")}</h2>
          <p>${esc(research.focus || "")}</p>
          <a class="text-link" href="research.html">Explore research ↗</a>
        </div>
      </section>
    `,
    about: renderAbout,
    skills: renderSkills,
    projects: renderProjects,
    research: renderResearch,
    books: renderBooks,
    articles: renderArticles,
    cv: renderCV,
    contact: renderContact
  };

  function init() {
    renderHeader();
    renderFooter();

    const renderer = renderers[page] || renderers.home;
    main.innerHTML = renderer();

    ensureModal();
    initTheme();
    initProjects();
    initBooks();
    initContact();
    initReveal();
    initScrollTop();

    main.addEventListener("click", event => {
      const button = event.target.closest("[data-project-details]");
      if (button) projectDetails(Number(button.dataset.projectDetails));
    });
  }

  init();
})();
