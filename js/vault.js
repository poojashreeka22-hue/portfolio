/**
 * ===================================================================
 *  DOCUMENT VAULT & CLIENT-SIDE INDEXEDDB ENGINE — ket.lab
 * ===================================================================
 */

class DocumentVault {
  constructor() {
    this.dbName = 'PoojashreeVaultDB';
    this.dbVersion = 1;
    this.db = null;
    this.activeCategory = 'All';
    this.searchQuery = '';
    this.currentPreviewDoc = null;
    this.init();
  }

  async init() {
    await this.initIndexedDB();
    this.bindEvents();
    this.checkAdminSession();
    this.renderDocuments();
  }

  initIndexedDB() {
    return new Promise((resolve) => {
      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('documents')) {
          const store = db.createObjectStore('documents', { keyPath: 'id' });
          store.createIndex('category', 'category', { unique: false });
          store.createIndex('uploadedAt', 'uploadedAt', { unique: false });
        }
      };

      request.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };

      request.onerror = (e) => {
        console.warn('IndexedDB unavailable, using static fallback:', e.target.error);
        resolve(null);
      };
    });
  }

  isAdmin() {
    const key = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.admin.sessionStorageKey) || 'poojashree_admin_authenticated';
    return sessionStorage.getItem(key) === 'true';
  }

  setAdmin(status) {
    const key = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.admin.sessionStorageKey) || 'poojashree_admin_authenticated';
    if (status) {
      sessionStorage.setItem(key, 'true');
    } else {
      sessionStorage.removeItem(key);
    }
    this.updateAdminUI();
  }

  checkAdminSession() {
    this.updateAdminUI();
  }

  updateAdminUI() {
    const adminActive = this.isAdmin();
    const adminBadges = document.querySelectorAll('.admin-status-badge');
    const adminButtons = document.querySelectorAll('.admin-toggle-btn');
    const uploadContainers = document.querySelectorAll('.admin-upload-zone');
    const visitorNotices = document.querySelectorAll('.visitor-admin-prompt');

    adminBadges.forEach(el => {
      if (adminActive) {
        el.classList.remove('hidden');
        el.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Admin Active`;
      } else {
        el.classList.add('hidden');
      }
    });

    adminButtons.forEach(btn => {
      if (adminActive) {
        btn.innerHTML = `<i data-lucide="lock" class="w-3.5 h-3.5"></i><span>Lock Admin</span>`;
        btn.classList.add('border-emerald-500/50', 'text-emerald-600', 'dark:text-emerald-400');
      } else {
        btn.innerHTML = `<i data-lucide="key" class="w-3.5 h-3.5"></i><span>Admin Mode</span>`;
        btn.classList.remove('border-emerald-500/50', 'text-emerald-600', 'dark:text-emerald-400');
      }
    });

    uploadContainers.forEach(el => el.classList.toggle('hidden', !adminActive));
    visitorNotices.forEach(el => el.classList.toggle('hidden', adminActive));

    if (window.lucide) window.lucide.createIcons();
    this.renderDocuments();
  }

  async getAllDocuments() {
    const staticDocs = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.defaultDocuments) || [];
    let customDocs = [];

    if (this.db) {
      try {
        customDocs = await new Promise((resolve) => {
          const transaction = this.db.transaction(['documents'], 'readonly');
          const store = transaction.objectStore('documents');
          const request = store.getAll();
          request.onsuccess = () => resolve(request.result || []);
          request.onerror = () => resolve([]);
        });
      } catch (err) {
        console.warn('Error fetching IndexedDB docs:', err);
      }
    }

    return [...customDocs.reverse(), ...staticDocs];
  }

  async renderDocuments() {
    const container = document.getElementById('vaultDocumentsGrid');
    const emptyState = document.getElementById('vaultEmptyState');
    const countDisplay = document.getElementById('vaultCountBadge');
    if (!container) return;

    const allDocs = await this.getAllDocuments();
    const query = this.searchQuery.toLowerCase().trim();

    const filtered = allDocs.filter(doc => {
      const matchesCategory = this.activeCategory === 'All' || doc.category.toLowerCase() === this.activeCategory.toLowerCase();
      const matchesSearch = !query ||
        (doc.title && doc.title.toLowerCase().includes(query)) ||
        (doc.description && doc.description.toLowerCase().includes(query)) ||
        (doc.tags && doc.tags.some(t => t.toLowerCase().includes(query))) ||
        (doc.fileName && doc.fileName.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });

    if (countDisplay) {
      countDisplay.textContent = `${filtered.length} ${filtered.length === 1 ? 'file' : 'files'}`;
    }

    if (filtered.length === 0) {
      container.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    const admin = this.isAdmin();

    container.innerHTML = filtered.map(doc => {
      const isPdf = (doc.fileType && doc.fileType.includes('pdf')) || (doc.fileName && doc.fileName.endsWith('.pdf'));
      const isImg = (doc.fileType && doc.fileType.includes('image')) || (doc.fileName && /\.(jpg|jpeg|png|webp|svg)$/i.test(doc.fileName));
      const iconName = isPdf ? 'file-text' : isImg ? 'image' : 'file';
      const isCustom = !doc.isStatic;

      const tagsHtml = (doc.tags || []).map(t =>
        `<span class="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60">${t}</span>`
      ).join('');

      return `
        <div class="lab-card rounded-xl p-5 flex flex-col justify-between group" data-id="${doc.id}">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-3">
              <div class="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                <i data-lucide="${iconName}" class="w-4 h-4"></i>
              </div>
              <div class="flex items-center gap-1.5 flex-wrap justify-end">
                <span class="ket-pill bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                  ${doc.category}
                </span>
                ${isCustom ? `
                  <span class="ket-pill bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                    IndexedDB
                  </span>
                ` : `
                  <span class="ket-pill bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    Static
                  </span>
                `}
              </div>
            </div>

            <div>
              <h3 class="font-semibold text-zinc-900 dark:text-zinc-50 text-sm sm:text-base group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors line-clamp-2">
                ${doc.title}
              </h3>
              <p class="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                ${doc.description || 'No description provided.'}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 pt-1">
              ${tagsHtml}
            </div>
          </div>

          <div class="pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <div class="font-mono text-[11px]">
              <span>${doc.fileSize || 'PDF'}</span>
              ${doc.date ? ` · <span>${doc.date}</span>` : ''}
            </div>

            <div class="flex items-center gap-1.5">
              <button
                onclick="window.vault.previewDocument('${doc.id}')"
                class="px-2.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-medium transition-colors inline-flex items-center gap-1">
                <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                <span>Preview</span>
              </button>

              <button
                onclick="window.vault.downloadDocument('${doc.id}')"
                class="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 font-medium transition-colors inline-flex items-center gap-1">
                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                <span>Download</span>
              </button>

              ${admin && isCustom ? `
                <button
                  onclick="window.vault.deleteDocument('${doc.id}')"
                  title="Delete Document (Admin)"
                  class="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  async previewDocument(docId) {
    const allDocs = await this.getAllDocuments();
    const doc = allDocs.find(d => d.id === docId);
    if (!doc) return;

    this.currentPreviewDoc = doc;
    const modal = document.getElementById('docPreviewModal');
    const modalTitle = document.getElementById('previewModalTitle');
    const modalMeta = document.getElementById('previewModalMeta');
    const frameContainer = document.getElementById('previewFrameContainer');
    const dlBtn = document.getElementById('downloadFromModalBtn');

    if (!modal || !frameContainer) return;
    if (dlBtn) dlBtn.classList.remove('hidden');

    modalTitle.textContent = doc.title;
    modalMeta.textContent = `${doc.category} · ${doc.fileName} · ${doc.fileSize || 'Standard'}`;

    const fileUrl = doc.dataUrl || doc.filePath;
    const isPdf = (doc.fileType && doc.fileType.includes('pdf')) || (doc.fileName && doc.fileName.endsWith('.pdf'));
    const isImg = (doc.fileType && doc.fileType.includes('image')) || (doc.fileName && /\.(jpg|jpeg|png|webp|svg)$/i.test(doc.fileName));

    if (isPdf) {
      frameContainer.innerHTML = `
        <iframe
          src="${fileUrl}#toolbar=1&view=FitH"
          class="w-full h-full rounded-b-xl border-0 bg-zinc-900"
          title="${doc.title}">
        </iframe>
      `;
    } else if (isImg) {
      frameContainer.innerHTML = `
        <div class="w-full h-full flex items-center justify-center p-6 bg-zinc-950 overflow-auto">
          <img src="${fileUrl}" alt="${doc.title}" class="max-w-full max-h-full object-contain rounded-lg shadow-lg">
        </div>
      `;
    } else {
      frameContainer.innerHTML = `
        <div class="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-zinc-900 text-zinc-300">
          <i data-lucide="file-text" class="w-14 h-14 text-sky-400 mb-4"></i>
          <h4 class="text-lg font-semibold mb-2">${doc.fileName}</h4>
          <p class="text-sm text-zinc-400 max-w-md mb-6">${doc.description || 'Document ready for download.'}</p>
          <button
            onclick="window.vault.downloadDocument('${doc.id}')"
            class="px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold flex items-center gap-2">
            <i data-lucide="download" class="w-4 h-4"></i>
            Download File
          </button>
        </div>
      `;
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.lucide) window.lucide.createIcons();
  }

  closePreviewModal() {
    const modal = document.getElementById('docPreviewModal');
    const frameContainer = document.getElementById('previewFrameContainer');
    if (modal) modal.classList.remove('open');
    if (frameContainer) frameContainer.innerHTML = '';
    document.body.style.overflow = '';
    this.currentPreviewDoc = null;
  }

  async downloadDocument(docId) {
    const allDocs = await this.getAllDocuments();
    const doc = allDocs.find(d => d.id === docId);
    if (!doc) return;

    const fileUrl = doc.dataUrl || doc.filePath;
    const a = document.createElement('a');
    a.href = fileUrl;
    a.download = doc.fileName || `${doc.title}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    if (window.showToast) {
      window.showToast(`Downloading: ${doc.fileName || doc.title}`, 'success');
    }
  }

  async saveUploadedDocument(fileData) {
    if (!this.db) {
      await this.initIndexedDB();
    }

    return new Promise((resolve, reject) => {
      try {
        const transaction = this.db.transaction(['documents'], 'readwrite');
        const store = transaction.objectStore('documents');
        const req = store.add(fileData);
        req.onsuccess = () => {
          this.renderDocuments();
          resolve(true);
        };
        req.onerror = (e) => reject(e.target.error);
      } catch (err) {
        reject(err);
      }
    });
  }

  async deleteDocument(docId) {
    if (!this.isAdmin()) {
      if (window.showToast) window.showToast('Admin PIN required to delete.', 'error');
      return;
    }
    if (!confirm('Delete this uploaded document from local IndexedDB?')) return;
    if (!this.db) return;

    try {
      const transaction = this.db.transaction(['documents'], 'readwrite');
      transaction.objectStore('documents').delete(docId);
      transaction.oncomplete = () => {
        if (window.showToast) window.showToast('Document removed from vault.', 'info');
        this.renderDocuments();
      };
    } catch (err) {
      console.error('Delete error:', err);
    }
  }

  bindEvents() {
    const searchInput = document.getElementById('vaultSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.renderDocuments();
      });
    }

    const filterButtons = document.querySelectorAll('.vault-filter-btn');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
          b.classList.remove('bg-zinc-900', 'text-white', 'dark:bg-zinc-100', 'dark:text-zinc-950');
          b.classList.add('bg-zinc-100', 'dark:bg-zinc-900', 'text-zinc-600', 'dark:text-zinc-400', 'border', 'border-zinc-200', 'dark:border-zinc-800');
        });
        btn.classList.add('bg-zinc-900', 'text-white', 'dark:bg-zinc-100', 'dark:text-zinc-950');
        btn.classList.remove('bg-zinc-100', 'dark:bg-zinc-900', 'text-zinc-600', 'dark:text-zinc-400', 'border', 'border-zinc-200', 'dark:border-zinc-800');

        this.activeCategory = btn.getAttribute('data-category') || 'All';
        this.renderDocuments();
      });
    });

    document.querySelectorAll('.admin-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.isAdmin()) {
          this.setAdmin(false);
          if (window.showToast) window.showToast('Admin Mode locked. Visitor View active.', 'info');
        } else {
          this.openAdminPinModal();
        }
      });
    });

    const closePreviewBtn = document.getElementById('closePreviewModalBtn');
    const previewModalBackdrop = document.getElementById('docPreviewModal');
    if (closePreviewBtn) closePreviewBtn.addEventListener('click', () => this.closePreviewModal());
    if (previewModalBackdrop) {
      previewModalBackdrop.addEventListener('click', (e) => {
        if (e.target === previewModalBackdrop) this.closePreviewModal();
      });
    }

    const closePinBtn = document.getElementById('closePinModalBtn');
    const pinModal = document.getElementById('adminPinModal');
    if (closePinBtn) closePinBtn.addEventListener('click', () => this.closeAdminPinModal());
    if (pinModal) {
      pinModal.addEventListener('click', (e) => {
        if (e.target === pinModal) this.closeAdminPinModal();
      });
    }

    const pinForm = document.getElementById('adminPinForm');
    if (pinForm) {
      pinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pinInput = document.getElementById('adminPinInput');
        const expectedPin = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.admin.pin) || '1234';

        if (pinInput && pinInput.value.trim() === expectedPin.trim()) {
          this.setAdmin(true);
          this.closeAdminPinModal();
          pinInput.value = '';
          if (window.showToast) window.showToast('Admin Mode Unlocked!', 'success');
        } else {
          if (window.showToast) window.showToast('Invalid Admin PIN.', 'error');
          if (pinInput) {
            pinInput.value = '';
            pinInput.focus();
          }
        }
      });
    }

    const uploadForm = document.getElementById('vaultUploadForm');
    const fileInput = document.getElementById('vaultFileInput');
    const dropzone = document.getElementById('vaultDropzone');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());

      ['dragenter', 'dragover'].forEach(ev => {
        dropzone.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropzone.classList.add('dropzone-active');
        }, false);
      });

      ['dragleave', 'drop'].forEach(ev => {
        dropzone.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropzone.classList.remove('dropzone-active');
        }, false);
      });

      dropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer.files.length > 0) {
          fileInput.files = e.dataTransfer.files;
          this.updateSelectedFileUI(e.dataTransfer.files[0]);
        }
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
          this.updateSelectedFileUI(e.target.files[0]);
        }
      });
    }

    if (uploadForm) {
      uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!this.isAdmin()) {
          this.openAdminPinModal();
          return;
        }

        const file = fileInput.files[0];
        if (!file) {
          if (window.showToast) window.showToast('Select a file first.', 'error');
          return;
        }

        const title = document.getElementById('vaultUploadTitle').value.trim() || file.name;
        const category = document.getElementById('vaultUploadCategory').value || 'Academic Reports';
        const description = document.getElementById('vaultUploadDesc').value.trim();
        const tagsInput = document.getElementById('vaultUploadTags').value.trim();
        const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(Boolean) : [category];

        const submitBtn = uploadForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span>Saving...</span>`;
        }

        try {
          const reader = new FileReader();
          reader.onload = async (readEvent) => {
            const fileSizeStr = (file.size / 1024) > 1024
              ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
              : `${(file.size / 1024).toFixed(1)} KB`;

            await this.saveUploadedDocument({
              id: 'doc_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
              title,
              category,
              description,
              tags,
              fileName: file.name,
              fileType: file.type || 'application/pdf',
              fileSize: fileSizeStr,
              date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
              uploadedAt: Date.now(),
              dataUrl: readEvent.target.result,
              isStatic: false
            });

            if (window.showToast) window.showToast(`"${title}" saved to IndexedDB vault!`, 'success');
            uploadForm.reset();
            const fileInfoLabel = document.getElementById('dropzoneFileInfo');
            if (fileInfoLabel) fileInfoLabel.innerHTML = '';

            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = `<i data-lucide="upload-cloud" class="w-4 h-4"></i> Upload to Vault`;
              if (window.lucide) window.lucide.createIcons();
            }
          };
          reader.readAsDataURL(file);
        } catch (err) {
          if (window.showToast) window.showToast('Failed to save: ' + err.message, 'error');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i data-lucide="upload-cloud" class="w-4 h-4"></i> Upload to Vault`;
          }
        }
      });
    }
  }

  updateSelectedFileUI(file) {
    const fileInfoLabel = document.getElementById('dropzoneFileInfo');
    if (!fileInfoLabel) return;
    const sizeStr = (file.size / 1024) > 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${(file.size / 1024).toFixed(1)} KB`;

    fileInfoLabel.innerHTML = `
      <div class="mt-2 text-xs font-mono text-sky-500 bg-sky-500/10 border border-sky-500/20 px-3 py-1.5 rounded inline-flex items-center gap-2">
        <span>${file.name}</span>
        <span class="text-zinc-400">(${sizeStr})</span>
      </div>
    `;
    const titleInput = document.getElementById('vaultUploadTitle');
    if (titleInput && !titleInput.value) {
      titleInput.value = file.name.replace(/\.[^/.]+$/, "");
    }
  }

  openAdminPinModal() {
    const modal = document.getElementById('adminPinModal');
    const input = document.getElementById('adminPinInput');
    if (modal) {
      modal.classList.add('open');
      if (input) {
        input.value = '';
        setTimeout(() => input.focus(), 150);
      }
    }
  }

  closeAdminPinModal() {
    const modal = document.getElementById('adminPinModal');
    if (modal) modal.classList.remove('open');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.vault = new DocumentVault();
});
