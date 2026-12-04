(function () {
  const data = window.KOMILDEV_DATA;
  const page = document.body.dataset.page;
  const nav = data.navigation;
  const link = (key, label, className) => {
    const item = nav.find((entry) => entry.key === key);
    return `<a class="${className || ""}" href="${item.file}">${label || item.label}</a>`;
  };

  const header = `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="index.html" aria-label="Komil Dev home"><span class="brand-mark" aria-hidden="true">K</span><span>Komil Dev</span></a>
        <div class="nav-wrap" id="site-navigation">
          <nav class="primary-nav" aria-label="Main navigation">${nav
            .map(
              (item) =>
                `<a class="nav-link" href="${item.file}"${page === item.key ? ' aria-current="page"' : ""}>${item.label}</a>`,
            )
            .join("")}</nav>
        </div>
        <button class="menu-button" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-navigation"><span class="menu-glyph" aria-hidden="true"><i></i><i></i><i></i></span></button>
      </div>
    </header>`;
  document.getElementById("site-header").innerHTML = header;

  const footer = `<footer class="site-footer"><div class="footer-inner"><span>©${new Date().getFullYear()} KomilDev</span><nav class="footer-links" aria-label="Footer navigation">${link("")} ${link("skills")} ${link("contact")}</nav><span>Busan, South Korea</span></div></footer>`;
  document.getElementById("site-footer").innerHTML = footer;

  const icons = {
    github:
      '<path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.14.69-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.7 2.63 1.2 3.27.92.1-.73.39-1.2.71-1.48-2.5-.29-5.12-1.25-5.12-5.57 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-2.99 0 0 .95-.3 3.09 1.16a10.75 10.75 0 0 1 5.62 0c2.14-1.45 3.08-1.16 3.08-1.16.61 1.55.23 2.7.11 2.99.72.79 1.16 1.8 1.16 3.03 0 4.34-2.62 5.28-5.13 5.56.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/>',
    telegram:
      '<path d="M21.7 3.3 18.4 20c-.25 1.17-.95 1.45-1.92.9l-5.3-3.9-2.56 2.46c-.28.28-.52.52-1.06.52l.38-5.4 9.82-8.88c.43-.38-.1-.6-.67-.22L4.94 13.16l-5.18-1.62c-1.13-.35-1.15-1.13.24-1.68L20.27 1.2c.95-.35 1.78.22 1.43 2.1Z"/>',
    linkedin:
      '<path d="M5.2 3.3a2.1 2.1 0 1 1-4.2 0 2.1 2.1 0 0 1 4.2 0ZM1.3 7.6h3.7v12H1.3zM7.3 7.6h3.5v1.6h.05a3.85 3.85 0 0 1 3.45-1.9c3.7 0 4.4 2.43 4.4 5.6v6.7H15v-5.94c0-1.42-.03-3.25-1.98-3.25-1.98 0-2.28 1.55-2.28 3.15v6.04H7.3z"/>',
    x: '<path d="M18.9 1.1h3.7l-8.1 9.3L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.1h7.6l5.2 6.9 6.1-6.9Z"/>',
  };
  const icon = (name) => `<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || ""}</svg>`;

  const projectRows = data.projects
    .map(
      (project) => `
    <div class="project-row">
      <span class="project-number">${project.number}</span>
      <div><h3 class="project-name">${project.name}</h3><p class="project-description">${project.description}</p><p class="project-meta">Category: ${project.category} · Technologies: ${project.technologies} · Website / GitHub: ${project.link}</p></div>
      <span class="status">${project.status}</span>
    </div>`,
    )
    .join("");
  const emptyState = (title, message, symbol) =>
    `<div class="empty-state"><span class="empty-mark" aria-hidden="true">${symbol}</span><div class="empty-copy"><h2>${title}</h2><p>${message}</p></div></div>`;
  const articleContent = data.articles.length
    ? `<div class="collection-list">${data.articles.map((article) => `<article class="collection-item"><p class="eyebrow">${article.category || "Article"}${article.date ? ` · ${article.date}` : ""}</p><h2>${article.url ? `<a href="${article.url}" target="_blank" rel="noopener noreferrer">${article.title}</a>` : article.title}</h2><p>${article.excerpt || ""}</p></article>`).join("")}</div>`
    : emptyState(
        "No articles published yet",
        "This space is ready for future writing about engineering, software, and what I’m learning along the way.",
        "—",
      );
  const bookContent = data.books.length
    ? `<div class="collection-list">${data.books.map((book) => `<article class="collection-item book-item">${book.cover ? `<img class="book-cover" src="${book.cover}" alt="Cover of ${book.title}" loading="lazy">` : ""}<div><p class="eyebrow">${book.category || "Book"} · ${book.status || "Reading status not set"}</p><h2>${book.title}</h2><p class="book-author">${book.author}</p><p>${book.description || ""}</p></div></article>`).join("")}</div>`
    : emptyState(
        "No books added yet",
        "The reading list is currently empty. No titles have been supplied for this collection.",
        "∅",
      );

  const views = {
    home: `
      <section class="home-hero">
        <div class="home-copy">
          <p class="profile-kicker"><span class="profile-dot" aria-hidden="true"></span> Electrical engineering · Frontend development</p>
          <h1>Hi, I’m <span>Komil Khayrulloev.</span></h1>
          <p>I’m an Electrical and Electronic Engineering student at Youngsan University in Busan, South Korea, and a software engineer at NURKOM.</p>
          <p>At IlmLa LC, I’m also a frontend development student and instructor. I’m interested in building useful software and understanding the energy systems around it.</p>
          <p>My current research explores an AI-based virtual power plant concept for renewable resources in South Korea, initially focused on Jeju, Busan. It’s ongoing research—not a deployed system.</p>
          <p>This site brings together my projects, skills, research, reading, and writing as they develop.</p>
          <nav class="social-links" aria-label="Social profiles">${data.contacts.map((contact) => `<a href="${contact.url}" target="_blank" rel="noopener noreferrer" aria-label="${contact.name}" title="${contact.name}">${icon(contact.icon)}<span>${contact.name}</span></a>`).join("")}</nav>
          <div class="hero-meta"><span>Youngsan University</span><span>Electrical &amp; Electronic Engineering · 2025–Present</span></div>
        </div>
      </section>
      `,
    about: `
      <div class="page-intro"><p class="eyebrow">01 / About</p><h1>A student of systems, a builder of interfaces.</h1><p class="lead">I’m Komil Dev, an Electrical and Electronic Engineering student at Youngsan University and a frontend developer exploring the space between energy and software.</p></div>
      <section class="content-section split-section reveal"><span class="section-label">Where I’m coming from</span><div class="body-copy"><p>My studies in electrical and electronic engineering give me a way to think about the physical systems around us. Frontend development gives me a way to make ideas legible and useful to people.</p><p>I’m especially interested in renewable-energy systems and the ways AI may help coordinate them. This portfolio is a careful record of projects, questions, and learning as that work develops—not a claim that the work is finished.</p></div></section>
      <section class="section split-section reveal"><span class="section-label">Current coordinates</span><div><div class="stateline"><strong>Youngsan University</strong><span>Electrical and Electronic Engineering</span></div><div class="stateline"><strong>Busan, South Korea</strong><span>Studying · 2025–Present</span></div><div class="stateline"><strong>Practice</strong><span>Frontend development · Renewable energy · AI</span></div></div></section>
      <section class="section split-section reveal"><span class="section-label">Growth</span><div class="section-copy"><p>I’m continuing to develop my frontend practice alongside my engineering studies, with particular attention to renewable-energy systems, AI, and the work needed to connect software to real-world systems.</p></div></section>
      <section class="section split-section reveal"><span class="section-label">How I like to work</span><div class="section-copy"><p>Stay curious. Make the complicated easier to understand. Be honest about what is known, what is still being tested, and what needs to happen next.</p>${link("projects", "Browse the current project list <span>↗</span>", "text-link")}</div></section>`,
    skills: `
      <div class="page-intro"><p class="eyebrow">02 / Skills</p><h1>Still learning. Building with care.</h1><p class="lead">A working picture of the areas I’m developing across software and electrical engineering.</p></div>
      ${data.skills.map((group) => `<section class="content-section split-section reveal"><span class="section-label">${group.category}</span><div class="tag-list">${group.items.map((skill) => `<span class="tag">${skill}</span>`).join("")}</div></section>`).join("")}
<section class="section split-section reveal">

  <span class="section-label">Languages</span>

  <div>

    <div class="stateline">

      <strong>Uzbek</strong>

      <span>Native</span>

    </div>

    <div class="stateline">

      <strong>English</strong>

      <span>Upper-Intermediate</span>

    </div>

    <div class="stateline">

      <strong>Korean</strong>

      <span>Middle</span>

    </div>

    <div class="stateline">

      <strong>Turkish</strong>

      <span>Beginner</span>

    </div>

  </div>

</section>
    projects: `
      <div class="page-intro"><p class="eyebrow">03 / Projects</p><h1>Work, with the context still to come.</h1><p class="lead">A record of named projects. Detailed descriptions and technology stacks have not yet been added, so nothing here is guessed.</p></div>
      <section class="content-section reveal"><div class="section-heading"><h2>Project index</h2><p data-filter-count>04 ENTRIES · DETAILS PENDING</p></div><label class="project-search-label" for="project-search">Find a project</label><input id="project-search" class="project-search" type="search" data-project-search placeholder="Search project names" autocomplete="off"><div class="project-list">${projectRows}</div><p class="filter-empty" data-filter-empty hidden>No projects match that search.</p><p class="body-copy" style="margin-top:25px">Project descriptions, roles, technologies, links, and completion states will be added when those details are available.</p></section>`,
    research: `
      <div class="page-intro"><p class="eyebrow">04 / Research</p><h1>Energy systems, coordinated intelligently.</h1><p class="lead">An ongoing research direction examining how renewable resources might be integrated and managed as a virtual power plant in Uzbekistan.</p></div>
      <section class="content-section reveal"><div class="feature-panel"><p class="eyebrow">Research direction</p><h2 class="research-title">${data.research.title}</h2><span class="research-status">${data.research.stage}</span><p class="body-copy">${data.research.focus}</p></div></section>
      <section class="section split-section reveal"><span class="section-label">Concept architecture</span><div><h2>From resources to coordination</h2><p class="body-copy">A conceptual system flow under development. This is a research outline, not a deployed platform or completed result.</p><div class="flow">${data.research.architecture.map((step, index) => `<div class="flow-step"><span>0${index + 1}</span>${step}</div>`).join("")}</div></div></section>
      <section class="section split-section reveal"><span class="section-label">Initial resource scope</span><div><p class="body-copy">The initial concept considers a coordinated mix of resources:</p><div class="tag-list"><span class="tag">Solar PV</span><span class="tag">Wind</span><span class="tag">BESS</span><span class="tag">EV</span><span class="tag">Smart loads</span><span class="tag">Navoi, Uzbekistan</span></div></div></section>
      <section class="section split-section reveal"><span class="section-label">Research areas</span><div class="tag-list">${data.research.areas.map((area) => `<span class="tag">${area}</span>`).join("")}</div></section>`,
    articles: `
      <div class="page-intro"><p class="eyebrow">05 / Articles</p><h1>Notes worth sharing, when they’re ready.</h1><p class="lead">Writing will appear here when there is something considered and useful to publish.</p></div>
      <section class="content-section reveal">${articleContent}</section>`,
    books: `
      <div class="page-intro"><p class="eyebrow">06 / Books</p><h1>A reading list, not a placeholder list.</h1><p class="lead">I’ll add books here when I can share a real reading record and the ideas that stayed with me.</p></div>
      <section class="content-section reveal">${bookContent}</section>`,
    cv: `
      <div class="page-intro"><p class="eyebrow">07 / CV</p><h1>Experience and education, clearly stated.</h1><p class="lead">A concise summary of verified education and experience. A downloadable CV file has not been provided.</p></div>
      <section class="content-section split-section reveal"><span class="section-label">Education</span><div><div class="stateline"><strong>${data.cv.education.organization}</strong><span>${data.cv.education.period}</span></div><div class="stateline"><strong>${data.cv.education.role}</strong><span>${data.cv.education.place}</span></div></div></section>
      <section class="section split-section reveal"><span class="section-label">Experience</span><div>${data.cv.experience.map((entry) => `<div class="stateline"><strong>${entry.organization}</strong><span>${entry.role}</span></div>`).join("")}</div></section>
      <section class="section split-section reveal"><span class="section-label">Technical skills</span><div class="tag-list">${data.skills
        .slice(0, 3)
        .flatMap((group) => group.items)
        .map((skill) => `<span class="tag">${skill}</span>`)
        .join("")}</div></section>
      <section class="section split-section reveal"><span class="section-label">Relevant projects</span><div>${data.projects.map((project) => `<div class="stateline"><strong>${project.name}</strong><span>${project.status}</span></div>`).join("")}</div></section>
      <section class="section split-section reveal"><span class="section-label">Languages</span><div>${data.cv.languages.map(([language, level]) => `<div class="stateline"><strong>${language}</strong><span>${level}</span></div>`).join("")}</div></section>
      <section class="section split-section reveal"><span class="section-label">CV document</span><div><p class="body-copy">A verified CV download is not available yet. No file has been attached or represented as downloadable.</p><div class="cv-placeholder"><span class="file-icon">PDF</span><div><strong>CV file not yet available</strong><span>Placeholder · no download</span></div></div></div></section>`,
    contact: `
      <div class="page-intro"><p class="eyebrow">08 / Contact</p><h1>Good conversations start with a clear hello.</h1><p class="lead">For a project, a question, or a thoughtful exchange about software and energy, reach me through one of these verified profiles.</p></div>
      <section class="content-section reveal"><div class="contact-panel">${data.contacts.map((contact) => `<a class="contact-link" href="${contact.url}" target="_blank" rel="noopener noreferrer"><span class="contact-main">${icon(contact.icon)}<span><strong>${contact.name}</strong><small>${contact.detail}</small></span></span><span class="arrow" aria-hidden="true">↗</span></a>`).join("")}</div></section>
      <section class="section split-section reveal"><span class="section-label">A note on contact</span><div class="body-copy"><p>These are the only contact destinations listed here. No email address or other profile link has been invented.</p></div></section>`,
  };

  document.getElementById("main-content").innerHTML = views[page] || views.home;
  const menu = document.querySelector(".menu-button");
  const navWrap = document.querySelector(".nav-wrap");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menu.classList.toggle("is-open", open);
    navWrap.classList.toggle("is-open", open);
  });
  document.querySelectorAll(".nav-link").forEach((item) =>
    item.addEventListener("click", () => {
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open navigation");
      menu.classList.remove("is-open");
      navWrap.classList.remove("is-open");
    }),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navWrap.classList.contains("is-open")) {
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open navigation");
      menu.classList.remove("is-open");
      navWrap.classList.remove("is-open");
      menu.focus();
    }
  });
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  const projectSearch = document.querySelector("[data-project-search]");
  if (projectSearch) {
    const rows = Array.from(document.querySelectorAll(".project-row"));
    const count = document.querySelector("[data-filter-count]");
    const noMatches = document.querySelector("[data-filter-empty]");
    projectSearch.addEventListener("input", () => {
      const query = projectSearch.value.trim().toLocaleLowerCase();
      let visible = 0;
      rows.forEach((row) => {
        const matches = row.querySelector(".project-name").textContent.toLocaleLowerCase().includes(query);
        row.hidden = !matches;
        if (matches) visible += 1;
      });
      count.textContent = `${String(visible).padStart(2, "0")} ${visible === 1 ? "PROJECT" : "PROJECTS"} · ${query ? "FILTERED" : "DETAILS PENDING"}`;
      noMatches.hidden = visible > 0;
    });
  }
})();

function renderBooks() {
  const container = document.getElementById("books-container");

  if (!container) return;

  const books = window.KOMILDEV_DATA.books || [];

  if (books.length === 0) {
    container.innerHTML = "<p>No books available yet.</p>";
    return;
  }

  container.innerHTML = books
    .map(
      (book) => `
    <article class="book-card">
      ${
        book.cover
          ? `<img src="${book.cover}" alt="${book.title}" loading="lazy">`
          : `<div class="book-placeholder">No Cover</div>`
      }

      <h3>${book.title}</h3>
      <p>${book.author || "Unknown author"}</p>
      <span>${book.category || "Uncategorized"}</span>
      <span>${book.status || "Not specified"}</span>
      <p>${book.description || ""}</p>
    </article>
  `,
    )
    .join("");
}
