/**
 * ===================================================================
 *  PORTFOLIO INTERACTIVITY CONTROLLER — POOJASHREE K A
 *  Pure Vanilla JS (zero framework dependencies, 100% offline/online safe)
 * ===================================================================
 */

(function () {
  const THEME_KEY = "pka-portfolio-theme";

  window.handleImgFallback = function (imgEl, label) {
    if (!imgEl || imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "true";
    const safe = String(label || "System Preview").replace(/[<>&"']/g, "");
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">' +
      '<rect width="800" height="450" fill="#111827"/>' +
      '<path d="M0 90H800M0 180H800M0 270H800M0 360H800M160 0V450M320 0V450M480 0V450M640 0V450" stroke="#1F2937" stroke-width="1"/>' +
      '<rect x="330" y="165" width="140" height="90" rx="10" stroke="#2563EB" stroke-width="2" fill="#0B0F19"/>' +
      '<circle cx="370" cy="210" r="14" stroke="#60A5FA" stroke-width="2"/>' +
      '<path d="M402 200H445M402 220H432" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round"/>' +
      '<text x="400" y="305" text-anchor="middle" fill="#9CA3AF" font-family="monospace" font-size="16">' +
      safe +
      "</text></svg>";
    imgEl.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toastAlert");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.classList.toggle("dark", theme === "dark");
    const sun = document.getElementById("themeIconSun");
    const moon = document.getElementById("themeIconMoon");
    if (sun && moon) {
      sun.style.display = theme === "dark" ? "block" : "none";
      moon.style.display = theme === "dark" ? "none" : "block";
    }
  }

  function renderTags(tags) {
    return (tags || []).map((t) => `<span class="mono-tag">${escapeHtml(t)}</span>`).join("");
  }

  function openProjectModal(project) {
    const overlay = document.getElementById("projectModal");
    if (!overlay || !project) return;

    document.getElementById("modalTitle").textContent = project.title || "";
    document.getElementById("modalMeta").textContent =
      project.metricBadge || project.date || "Project Details";
    document.getElementById("modalDesc").textContent = project.description || "";
    document.getElementById("modalTags").innerHTML = renderTags(project.tags);

    const img = document.getElementById("modalImage");
    img.dataset.fallbackApplied = "";
    img.src = project.image;
    img.alt = project.title || "Project preview";
    img.onerror = function () {
      window.handleImgFallback(this, project.title);
    };

    const actionLink = document.getElementById("modalDocLink");
    if (actionLink) {
      if (project.docUrl) {
        actionLink.href = project.docUrl;
        actionLink.style.display = "inline-flex";
      } else {
        actionLink.style.display = "none";
      }
    }

    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const overlay = document.getElementById("projectModal");
    if (!overlay) return;
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderAllSections() {
    const cfg = window.PROFILE_CONFIG || {};

    // Bind LinkedIn, GitHub, Email, Resume
    document.querySelectorAll("[data-bind-linkedin]").forEach((el) => {
      el.href = cfg.linkedinUrl || "https://www.linkedin.com";
    });
    document.querySelectorAll("[data-bind-github]").forEach((el) => {
      el.href = cfg.githubUrl || "https://github.com/poojashreeka22-hue";
    });
    document.querySelectorAll("[data-bind-email-link]").forEach((el) => {
      el.href = "mailto:" + (cfg.email || "poojashreeka22@gmail.com");
    });
    document.querySelectorAll("[data-bind-email-text]").forEach((el) => {
      el.textContent = cfg.email || "poojashreeka22@gmail.com";
    });
    document.querySelectorAll("[data-bind-resume]").forEach((el) => {
      if (cfg.resumeUrl) el.href = cfg.resumeUrl;
    });

    // Section 2: Hardware, Sensors & Microprojects
    const hwGrid = document.getElementById("hardwareProjectsGrid");
    if (hwGrid && Array.isArray(cfg.hardwareProjects)) {
      hwGrid.innerHTML = cfg.hardwareProjects
        .map(
          (item, idx) => `
          <article class="card bento-card animate-in" data-hw-index="${idx}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(item.title)}">
            <div>
              <div class="media-frame aspect-16-9">
                <img
                  src="${escapeHtml(item.image)}"
                  alt="${escapeHtml(item.title)}"
                  loading="lazy"
                  onerror="window.handleImgFallback(this, '${escapeHtml(item.title)}')"
                />
              </div>
              <div class="card-title-row">
                <h3 class="card-title">${escapeHtml(item.title)}</h3>
                ${item.date ? `<span class="card-date">${escapeHtml(item.date)}</span>` : ""}
              </div>
              <p class="card-desc">${escapeHtml(item.description)}</p>
            </div>
            <div class="tags-row">${renderTags(item.tags)}</div>
          </article>`
        )
        .join("");

      hwGrid.querySelectorAll("[data-hw-index]").forEach((card) => {
        const idx = Number(card.getAttribute("data-hw-index"));
        const handler = () => openProjectModal(cfg.hardwareProjects[idx]);
        card.addEventListener("click", handler);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handler();
          }
        });
      });
    }

    // Section 3: Backend & Software Projects
    const beList = document.getElementById("backendProjectsList");
    if (beList && Array.isArray(cfg.backendProjects)) {
      beList.innerHTML = cfg.backendProjects
        .map(
          (item, idx) => `
          <article class="card split-card animate-in" data-be-index="${idx}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(item.title)}">
            <div class="media-frame aspect-16-9">
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.title)}"
                loading="lazy"
                onerror="window.handleImgFallback(this, '${escapeHtml(item.title)}')"
              />
            </div>
            <div>
              <div class="split-meta-row">
                <span class="card-date">${escapeHtml(item.date || "Oct 2026")}</span>
                ${item.metricBadge ? `<span class="metric-badge">${escapeHtml(item.metricBadge)}</span>` : ""}
              </div>
              <h3 class="card-title">${escapeHtml(item.title)}</h3>
              <p class="card-desc">${escapeHtml(item.description)}</p>
              <div class="tags-row">${renderTags(item.tags)}</div>
            </div>
          </article>`
        )
        .join("");

      beList.querySelectorAll("[data-be-index]").forEach((card) => {
        const idx = Number(card.getAttribute("data-be-index"));
        const handler = () => openProjectModal(cfg.backendProjects[idx]);
        card.addEventListener("click", handler);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handler();
          }
        });
      });
    }

    // Section 4: Skills, Coursework & Milestones
    const skillsGrid = document.getElementById("skillsMilestonesGrid");
    if (skillsGrid && cfg.skillsSection) {
      const s = cfg.skillsSection;
      skillsGrid.innerHTML = `
        <article class="card pillar-card animate-in">
          <div class="media-frame aspect-16-6">
            <img src="${escapeHtml(s.techStack.image)}" alt="${escapeHtml(s.techStack.title)}" loading="lazy" onerror="window.handleImgFallback(this, '${escapeHtml(s.techStack.title)}')" />
          </div>
          <span class="pillar-eyebrow">01 · Tools</span>
          <h3 class="pillar-title">${escapeHtml(s.techStack.title)}</h3>
          <div class="pillar-tags">${renderTags(s.techStack.items)}</div>
        </article>

        <article class="card pillar-card animate-in">
          <div class="media-frame aspect-16-6">
            <img src="${escapeHtml(s.coursework.image)}" alt="${escapeHtml(s.coursework.title)}" loading="lazy" onerror="window.handleImgFallback(this, '${escapeHtml(s.coursework.title)}')" />
          </div>
          <span class="pillar-eyebrow">02 · Academics</span>
          <h3 class="pillar-title">${escapeHtml(s.coursework.title)}</h3>
          <div class="pillar-tags">${renderTags(s.coursework.items)}</div>
        </article>

        <article class="card pillar-card animate-in">
          <div class="media-frame aspect-16-6">
            <img src="${escapeHtml(s.milestones.image)}" alt="${escapeHtml(s.milestones.title)}" loading="lazy" onerror="window.handleImgFallback(this, '${escapeHtml(s.milestones.title)}')" />
          </div>
          <span class="pillar-eyebrow">03 · Milestones</span>
          <h3 class="pillar-title">${escapeHtml(s.milestones.title)}</h3>
          <ul class="milestones-list">
            ${(s.milestones.items || [])
              .map(
                (m) => `
                <li class="milestone-item">
                  <span class="milestone-arrow">→</span>
                  <span>${m}</span>
                </li>`
              )
              .join("")}
          </ul>
        </article>
      `;
    }
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const links = document.querySelectorAll(".desktop-nav .nav-link");
    if (!sections.length || !links.length) return;

    window.addEventListener("scroll", () => {
      const y = window.scrollY + 120;
      let activeId = "profile";
      sections.forEach((sec) => {
        if (y >= sec.offsetTop) activeId = sec.id;
      });
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    let theme = getSavedTheme();
    applyTheme(theme);

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        theme = theme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(THEME_KEY, theme);
        } catch (e) {}
        applyTheme(theme);
        showToast("Switched to " + theme + " mode");
      });
    }

    const mobileBtn = document.getElementById("mobileNavToggle");
    const mobileMenu = document.getElementById("mobileNavMenu");
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener("click", () => mobileMenu.classList.toggle("open"));
      mobileMenu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => mobileMenu.classList.remove("open"));
      });
    }

    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const email = (window.PROFILE_CONFIG && window.PROFILE_CONFIG.email) || "poojashreeka22@gmail.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(() => showToast("Copied " + email));
        } else {
          showToast(email);
        }
      });
    }

    const modalOverlay = document.getElementById("projectModal");
    const modalClose = document.getElementById("modalCloseBtn");
    if (modalClose) modalClose.addEventListener("click", closeProjectModal);
    if (modalOverlay) {
      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) closeProjectModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modalOverlay.classList.contains("open")) {
          closeProjectModal();
        }
      });
    }

    renderAllSections();
    initScrollSpy();
  });
})();
