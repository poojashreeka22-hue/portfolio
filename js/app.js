/**
 * ===================================================================
 *  MAKERS LAB DOCUMENTATION & SKILLS CONTROLLER — POOJASHREE K A
 *  Zero dependencies · IndexedDB persistence + static /documents PDFs
 * ===================================================================
 */

(function () {
  const THEME_KEY = "pka-portfolio-theme";
  const DB_NAME = "PoojashreeMakersLabDB";
  const DB_VERSION = 1;
  const STORE_NAME = "assignments";

  let db = null;
  let memoryFallbackDocs = [];
  let activeCategory = "All";
  let searchQuery = "";
  let instructorView = false;
  let currentViewerDoc = null;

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
    el._timer = setTimeout(() => el.classList.remove("show"), 2800);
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

  // --- IndexedDB Setup ---
  function openDatabase() {
    return new Promise((resolve) => {
      if (!("indexedDB" in window)) {
        resolve(null);
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const database = e.target.result;
        if (!database.objectStoreNames.contains(STORE_NAME)) {
          const store = database.createObjectStore(STORE_NAME, { keyPath: "id" });
          store.createIndex("uploadedAt", "uploadedAt", { unique: false });
        }
      };
      req.onsuccess = (e) => {
        db = e.target.result;
        resolve(db);
      };
      req.onerror = () => resolve(null);
    });
  }

  async function fetchUploadedDocs() {
    if (!db) await openDatabase();
    if (!db) return [...memoryFallbackDocs];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction([STORE_NAME], "readonly");
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve((req.result || []).sort((a, b) => (b.uploadedAt || 0) - (a.uploadedAt || 0)));
        req.onerror = () => resolve([...memoryFallbackDocs]);
      } catch (e) {
        resolve([...memoryFallbackDocs]);
      }
    });
  }

  async function saveDocToStore(docRecord) {
    if (!db) await openDatabase();
    if (!db) {
      memoryFallbackDocs.unshift(docRecord);
      return true;
    }
    return new Promise((resolve, reject) => {
      try {
        const tx = db.transaction([STORE_NAME], "readwrite");
        tx.objectStore(STORE_NAME).add(docRecord);
        tx.oncomplete = () => resolve(true);
        tx.onerror = (e) => reject(e.target.error);
      } catch (err) {
        reject(err);
      }
    });
  }

  async function removeDocFromStore(docId) {
    memoryFallbackDocs = memoryFallbackDocs.filter((d) => d.id !== docId);
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction([STORE_NAME], "readwrite");
        tx.objectStore(STORE_NAME).delete(docId);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (e) {
        resolve();
      }
    });
  }

  // --- Helpers for File Types ---
  function isPdfFile(doc) {
    return (doc.fileType && doc.fileType.includes("pdf")) || /\.pdf$/i.test(doc.fileName || "");
  }

  function isImageFile(doc) {
    return (doc.fileType && doc.fileType.includes("image")) || /\.(png|jpe?g|webp|gif|svg)$/i.test(doc.fileName || "");
  }

  function isTextFile(doc) {
    return (
      (doc.fileType && doc.fileType.startsWith("text/")) ||
      /\.(txt|md|py|ino|c|cpp|h|js|json|csv)$/i.test(doc.fileName || "")
    );
  }

  function decodeDataUrlText(dataUrl) {
    try {
      const base64 = dataUrl.split(",")[1];
      if (!base64) return "";
      const bin = atob(base64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder("utf-8").decode(bytes);
    } catch (e) {
      return "Unable to decode text preview. Please download the file to view.";
    }
  }

  // --- Render Documentation Grid ---
  async function getAllDocs() {
    const cfg = window.PROFILE_CONFIG || {};
    const staticDocs = Array.isArray(cfg.staticDocuments) ? cfg.staticDocuments : [];
    const uploaded = await fetchUploadedDocs();
    return [...uploaded, ...staticDocs];
  }

  async function renderDocs() {
    const grid = document.getElementById("docsGrid");
    const empty = document.getElementById("docsEmptyState");
    const countEl = document.getElementById("docsCountLabel");
    if (!grid) return;

    const allDocs = await getAllDocs();
    const q = searchQuery.trim().toLowerCase();

    const filtered = allDocs.filter((doc) => {
      const matchCat = activeCategory === "All" || (doc.category || "").toLowerCase() === activeCategory.toLowerCase();
      const matchQuery =
        !q ||
        (doc.title || "").toLowerCase().includes(q) ||
        (doc.labNumber || "").toLowerCase().includes(q) ||
        (doc.notes || "").toLowerCase().includes(q) ||
        (doc.fileName || "").toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (countEl) {
      countEl.textContent = filtered.length + (filtered.length === 1 ? " document" : " documents");
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.classList.remove("hidden");
      return;
    }

    if (empty) empty.classList.add("hidden");

    grid.innerHTML = filtered
      .map((doc) => {
        const isStatic = !!doc.isStatic;
        const canDelete = !isStatic && !instructorView;
        return `
        <article class="card doc-card">
          <div>
            <div class="doc-card-top">
              <div class="doc-badges">
                ${doc.labNumber ? `<span class="badge badge-accent">${escapeHtml(doc.labNumber)}</span>` : ""}
                <span class="badge">${escapeHtml(doc.category || "Lab Report")}</span>
              </div>
              <span class="badge ${isStatic ? "badge-success" : ""}">
                ${isStatic ? "Hosted" : "Uploaded"}
              </span>
            </div>

            <h3 class="doc-title">${escapeHtml(doc.title)}</h3>
            <p class="doc-notes">${escapeHtml(doc.notes || "Makers Lab assignment documentation.")}</p>
            <div class="doc-meta">
              ${escapeHtml(doc.fileName || "document.pdf")} · ${escapeHtml(doc.fileSize || "PDF")} · ${escapeHtml(doc.date || "")}
            </div>
          </div>

          <div class="doc-actions">
            <div class="doc-btn-group">
              <button type="button" class="btn-primary btn-sm" data-view-id="${escapeHtml(doc.id)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <span>View Documentation</span>
              </button>

              <button type="button" class="btn-secondary btn-sm" data-download-id="${escapeHtml(doc.id)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                <span>Download</span>
              </button>
            </div>

            ${
              canDelete
                ? `<button type="button" class="btn-delete" data-delete-id="${escapeHtml(doc.id)}" title="Remove uploaded document">Delete</button>`
                : ""
            }
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-view-id]").forEach((btn) => {
      btn.addEventListener("click", () => openDocViewer(btn.getAttribute("data-view-id")));
    });
    grid.querySelectorAll("[data-download-id]").forEach((btn) => {
      btn.addEventListener("click", () => downloadDoc(btn.getAttribute("data-download-id")));
    });
    grid.querySelectorAll("[data-delete-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-delete-id");
        if (!confirm("Remove this uploaded assignment from browser storage?")) return;
        await removeDocFromStore(id);
        showToast("Assignment removed");
        renderDocs();
      });
    });
  }

  // --- Viewer Modal ---
  async function openDocViewer(docId) {
    const docs = await getAllDocs();
    const doc = docs.find((d) => d.id === docId);
    if (!doc) return;

    currentViewerDoc = doc;
    const modal = document.getElementById("docViewerModal");
    const body = document.getElementById("viewerBody");
    const titleEl = document.getElementById("viewerTitle");
    const metaEl = document.getElementById("viewerMeta");
    const openTabBtn = document.getElementById("viewerOpenTabBtn");

    if (!modal || !body) return;

    titleEl.textContent = doc.title;
    metaEl.textContent = `${doc.labNumber ? doc.labNumber + " · " : ""}${doc.category} · ${doc.fileName} (${doc.fileSize || ""})`;

    const url = doc.dataUrl || doc.filePath;
    if (openTabBtn) {
      openTabBtn.href = url;
    }

    if (isPdfFile(doc)) {
      body.innerHTML = `<iframe class="viewer-iframe" src="${url}#toolbar=1&view=FitH" title="${escapeHtml(doc.title)}"></iframe>`;
    } else if (isImageFile(doc)) {
      body.innerHTML = `<img class="viewer-image" src="${url}" alt="${escapeHtml(doc.title)}" />`;
    } else if (isTextFile(doc) && doc.dataUrl) {
      const text = decodeDataUrlText(doc.dataUrl);
      body.innerHTML = `<pre class="viewer-code">${escapeHtml(text)}</pre>`;
    } else {
      body.innerHTML = `
        <div style="padding:32px;text-align:center;max-width:420px">
          <p style="font-weight:600;margin-bottom:8px">${escapeHtml(doc.fileName)}</p>
          <p style="font-size:0.875rem;color:var(--text-secondary);margin-bottom:18px">
            In-browser preview is available for PDFs, images, and text/code files. Download this file to open it locally.
          </p>
          <button type="button" class="btn-primary btn-sm" onclick="document.getElementById('viewerDownloadBtn').click()">Download File</button>
        </div>`;
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeDocViewer() {
    const modal = document.getElementById("docViewerModal");
    const body = document.getElementById("viewerBody");
    if (modal) modal.classList.remove("open");
    if (body) body.innerHTML = "";
    document.body.style.overflow = "";
    currentViewerDoc = null;
  }

  async function downloadDoc(docId) {
    const docs = await getAllDocs();
    const doc = docs.find((d) => d.id === docId);
    if (!doc) return;
    const url = doc.dataUrl || doc.filePath;
    const a = document.createElement("a");
    a.href = url;
    a.download = doc.fileName || doc.title || "assignment";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast("Downloading " + (doc.fileName || doc.title));
  }

  // --- Render Skills Section ---
  function renderSkills() {
    const cfg = window.PROFILE_CONFIG || {};
    const skillsGrid = document.getElementById("skillsGrid");
    const milestonesBox = document.getElementById("milestonesBox");

    if (skillsGrid && Array.isArray(cfg.skills)) {
      skillsGrid.innerHTML = cfg.skills
        .map(
          (group) => `
          <article class="card skill-card">
            <p class="skill-eyebrow">${escapeHtml(group.code)}</p>
            <h3 class="skill-title">${escapeHtml(group.category)}</h3>
            <div class="tags-wrap">
              ${(group.items || []).map((item) => `<span class="mono-tag">${escapeHtml(item)}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    if (milestonesBox && Array.isArray(cfg.milestones)) {
      milestonesBox.innerHTML = cfg.milestones
        .map(
          (m) => `
          <div class="milestone-item">
            <span class="milestone-arrow">→</span>
            <span>${m}</span>
          </div>`
        )
        .join("");
    }
  }

  // --- Hydrate Profile Links ---
  function bindProfileLinks() {
    const cfg = window.PROFILE_CONFIG || {};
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
  }

  // --- Upload Form & Dropzone ---
  function initUploader() {
    const panel = document.getElementById("uploadPanel");
    const toggleUploadBtn = document.getElementById("toggleUploadBtn");
    const heroUploadBtn = document.getElementById("heroUploadBtn");
    const instructorBtn = document.getElementById("instructorModeBtn");
    const dropzone = document.getElementById("uploadDropzone");
    const fileInput = document.getElementById("uploadFileInput");
    const chipContainer = document.getElementById("selectedFileInfo");
    const form = document.getElementById("uploadDocForm");

    function openUploadPanel() {
      if (instructorView) {
        instructorView = false;
        updateInstructorUI();
      }
      if (panel) panel.classList.remove("hidden");
    }

    if (toggleUploadBtn && panel) {
      toggleUploadBtn.addEventListener("click", () => {
        if (panel.classList.contains("hidden")) {
          openUploadPanel();
        } else {
          panel.classList.add("hidden");
        }
      });
    }

    if (heroUploadBtn) {
      heroUploadBtn.addEventListener("click", () => {
        openUploadPanel();
      });
    }

    function updateInstructorUI() {
      if (!instructorBtn) return;
      if (instructorView) {
        instructorBtn.textContent = "Exit Instructor View";
        instructorBtn.classList.add("active");
        if (panel) panel.classList.add("hidden");
        if (toggleUploadBtn) toggleUploadBtn.classList.add("hidden");
      } else {
        instructorBtn.textContent = "Instructor View";
        instructorBtn.classList.remove("active");
        if (toggleUploadBtn) toggleUploadBtn.classList.remove("hidden");
      }
      renderDocs();
    }

    if (instructorBtn) {
      instructorBtn.addEventListener("click", () => {
        instructorView = !instructorView;
        updateInstructorUI();
        showToast(instructorView ? "Instructor presentation view active" : "Edit & upload controls restored");
      });
    }

    function showSelectedFile(file) {
      if (!chipContainer) return;
      const sizeStr =
        file.size > 1024 * 1024
          ? (file.size / (1024 * 1024)).toFixed(1) + " MB"
          : Math.max(1, Math.round(file.size / 1024)) + " KB";
      chipContainer.innerHTML = `<span class="selected-file-chip">${escapeHtml(file.name)} (${sizeStr})</span>`;
      const titleInput = document.getElementById("uploadTitle");
      if (titleInput && !titleInput.value.trim()) {
        titleInput.value = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");
      }
    }

    if (dropzone && fileInput) {
      dropzone.addEventListener("click", () => fileInput.click());
      ["dragenter", "dragover"].forEach((ev) => {
        dropzone.addEventListener(ev, (e) => {
          e.preventDefault();
          dropzone.classList.add("drag-over");
        });
      });
      ["dragleave", "drop"].forEach((ev) => {
        dropzone.addEventListener(ev, (e) => {
          e.preventDefault();
          dropzone.classList.remove("drag-over");
        });
      });
      dropzone.addEventListener("drop", (e) => {
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          fileInput.files = e.dataTransfer.files;
          showSelectedFile(e.dataTransfer.files[0]);
        }
      });
      fileInput.addEventListener("change", () => {
        if (fileInput.files && fileInput.files.length > 0) {
          showSelectedFile(fileInput.files[0]);
        }
      });
    }

    if (form && fileInput) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
          showToast("Please select a PDF, image, or lab file first.");
          return;
        }

        const title = document.getElementById("uploadTitle").value.trim() || file.name;
        const labNumber = document.getElementById("uploadLabNo").value.trim() || "Makers Lab";
        const category = document.getElementById("uploadCategory").value || "Lab Reports";
        const notes = document.getElementById("uploadNotes").value.trim();

        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        const reader = new FileReader();
        reader.onload = async (ev) => {
          const sizeStr =
            file.size > 1024 * 1024
              ? (file.size / (1024 * 1024)).toFixed(1) + " MB"
              : Math.max(1, Math.round(file.size / 1024)) + " KB";

          try {
            await saveDocToStore({
              id: "lab_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
              title,
              labNumber,
              category,
              notes,
              fileName: file.name,
              fileType: file.type || "",
              fileSize: sizeStr,
              date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
              uploadedAt: Date.now(),
              dataUrl: ev.target.result,
              isStatic: false
            });
            showToast('Saved "' + title + '" to Makers Lab Documentation');
            form.reset();
            if (chipContainer) chipContainer.innerHTML = "";
            if (panel) panel.classList.add("hidden");
            renderDocs();
          } catch (err) {
            showToast("Could not save file: " + (err && err.message ? err.message : "storage error"));
          } finally {
            if (submitBtn) submitBtn.disabled = false;
          }
        };
        reader.readAsDataURL(file);
      });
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

  document.addEventListener("DOMContentLoaded", async () => {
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

    const searchInput = document.getElementById("docsSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderDocs();
      });
    }

    document.querySelectorAll(".filter-pill[data-category]").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill[data-category]").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeCategory = pill.getAttribute("data-category") || "All";
        renderDocs();
      });
    });

    const viewerClose = document.getElementById("viewerCloseBtn");
    const viewerDownload = document.getElementById("viewerDownloadBtn");
    const viewerModal = document.getElementById("docViewerModal");
    if (viewerClose) viewerClose.addEventListener("click", closeDocViewer);
    if (viewerDownload) {
      viewerDownload.addEventListener("click", () => {
        if (currentViewerDoc) downloadDoc(currentViewerDoc.id);
      });
    }
    if (viewerModal) {
      viewerModal.addEventListener("click", (e) => {
        if (e.target === viewerModal) closeDocViewer();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && viewerModal.classList.contains("open")) closeDocViewer();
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

    await openDatabase();
    bindProfileLinks();
    renderSkills();
    initUploader();
    initScrollSpy();
    renderDocs();
  });
})();
