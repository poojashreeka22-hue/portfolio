/**
 * Poojashree K A - Quantum Academic Documentation & Research Vault
 * Professional Client-side Storage Engine (IndexedDB), Multi-view Vault, & KaTeX integration
 */

class QuantumVaultDB {
  constructor() {
    this.dbName = 'QuantumVault_Poojashree_V2';
    this.version = 1;
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('documents')) {
          const store = db.createObjectStore('documents', { keyPath: 'id' });
          store.createIndex('category', 'category', { unique: false });
          store.createIndex('date', 'date', { unique: false });
          store.createIndex('semester', 'semester', { unique: false });
        }
      };

      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        console.error('IndexedDB error:', event.target.error);
        reject(event.target.error);
      };
    });
  }

  async addDocument(doc) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('documents', 'readwrite');
      const store = tx.objectStore('documents');
      const request = store.add(doc);
      request.onsuccess = () => resolve(doc);
      request.onerror = (e) => reject(e.target.error);
    });
  }

  async getAllDocuments() {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('documents', 'readonly');
      const store = tx.objectStore('documents');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = (e) => reject(e.target.error);
    });
  }

  async deleteDocument(id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('documents', 'readwrite');
      const store = tx.objectStore('documents');
      const request = store.delete(id);
      request.onsuccess = () => resolve(true);
      request.onerror = (e) => reject(e.target.error);
    });
  }
}

// Professional Academic Starter Documentation for Poojashree K A
const ACADEMIC_STARTER_DOCS = [
  {
    id: 'QC-DOC-2026-01',
    title: 'Lab Report: Bell State Generation & Quantum Entanglement Tomography',
    category: 'Lab Practicals',
    subjectCode: 'PHY-QC-401',
    semester: 'Semester 4',
    evaluator: 'Department Faculty Evaluator',
    status: 'Verified (Grade A+)',
    tags: ['qiskit', 'entanglement', 'bell-states', 'density-matrix'],
    description: 'Experimental preparation and verification of the 4 maximally entangled EPR Bell states (|Φ+⟩, |Φ-⟩, |Ψ+⟩, |Ψ-⟩) using Hadamard and CNOT quantum logic gates simulated on IBM Qiskit AerSimulator.',
    author: 'Poojashree K A',
    fileName: 'Lab_01_Bell_State_Tomography_Poojashree.pdf',
    fileType: 'application/pdf',
    fileSize: 428000,
    fileData: null,
    contentPreview: `# Academic Experiment Record 01\nCourse: PHY-QC-401 (Quantum Information Lab)\nStudent Investigator: Poojashree K A\nDate: 2026-11-15\nStatus: Verified Lab Record (Grade: A+)\n\n## 1. Experimental Aim\nTo construct and verify maximally entangled Bell States (|Φ+⟩ = (|00⟩ + |11⟩)/√2) and compute the corresponding state fidelity and density matrix under simulated noise.\n\n## 2. Quantum Circuit Architecture\n- Initial Register State: |00⟩\n- Gate Sequence: H(q0) -> CX(q0, q1)\n- Correlation Output: P(00) = 0.501, P(11) = 0.499, P(01) = 0.000, P(10) = 0.000\n\n## 3. Conclusion & Faculty Remarks\nQuantum correlation validated with Bell inequality violation (CHSH S = 2.828 ± 0.015 > 2.0).`,
    date: '2026-11-15T10:30:00Z'
  },
  {
    id: 'QC-DOC-2026-02',
    title: 'Seminar Paper: Quantum Key Distribution (BB84) & Information-Theoretic Security',
    category: 'Seminar Reports',
    subjectCode: 'PHY-QC-405',
    semester: 'Semester 4',
    evaluator: 'Seminar Review Board',
    status: 'Presented & Published',
    tags: ['cryptography', 'bb84', 'no-cloning', 'qber'],
    description: 'Formal academic seminar documentation analyzing unconditional security in quantum communication, photon polarization bases (Rectilinear & Diagonal), and Eve intrusion detection via the Quantum No-Cloning Theorem.',
    author: 'Poojashree K A',
    fileName: 'BB84_Protocol_Security_Analysis_Poojashree.pdf',
    fileType: 'application/pdf',
    fileSize: 852000,
    fileData: null,
    contentPreview: `# College Seminar Documentation: BB84 Protocol\nAuthor: Poojashree K A\nDepartment: Physics & Quantum Computing\n\n## Abstract\nThis paper examines the BB84 protocol proposed by Bennett and Brassard. We model the quantum channel under intercept-resend eavesdropping attacks and derive the threshold Quantum Bit Error Rate (QBER <= 11%) required for privacy amplification.`,
    date: '2026-11-10T14:15:00Z'
  },
  {
    id: 'QC-DOC-2026-03',
    title: 'Algorithm Analysis: 3-Qubit Grover Search with Custom Inversion Oracle',
    category: 'Quantum Algorithms',
    subjectCode: 'PHY-QC-402',
    semester: 'Semester 4',
    evaluator: 'Algorithms Committee',
    status: 'Verified Project',
    tags: ['grover', 'algorithms', 'amplitude-amplification', 'oracle'],
    description: 'Complete theoretical and algorithmic documentation of Grover\'s unstructured database search. Demonstrates phase inversion, diffusion about the mean, and quadratic speedup O(√N) over classical O(N).',
    author: 'Poojashree K A',
    fileName: 'Grovers_Search_Algorithm_Analysis.py',
    fileType: 'text/x-python',
    fileSize: 18400,
    fileData: null,
    contentPreview: `"""\nDepartment of Quantum Computing\nProject: Grover's Search Algorithm Simulation\nLead Author: Poojashree K A\nCourse Code: PHY-QC-402\n"""\nfrom qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister\n\ndef construct_grover_oracle(target_state='101'):\n    # Constructs phase inversion oracle for |101>\n    q = QuantumRegister(3, 'q')\n    qc = QuantumCircuit(q, name='Oracle_Poojashree')\n    qc.cz(q[0], q[2])\n    return qc\n\nprint("Algorithm verified successfully for academic documentation.")`,
    date: '2026-11-05T09:00:00Z'
  },
  {
    id: 'QC-DOC-2026-04',
    title: 'Mini Project Documentation: Quantum Teleportation Protocol & State Fidelity',
    category: 'Mini Projects',
    subjectCode: 'PHY-PRJ-490',
    semester: 'Semester 4',
    evaluator: 'Project Review Panel',
    status: 'Final Submission',
    tags: ['teleportation', 'bell-measurement', 'fidelity', 'project'],
    description: 'Comprehensive college project dossier covering teleportation of arbitrary quantum states |ψ⟩ = α|0⟩ + β|1⟩ over shared EPR entangled channels with classical correction gates.',
    author: 'Poojashree K A',
    fileName: 'Quantum_Teleportation_Project_Dossier.docx',
    fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: 620000,
    fileData: null,
    contentPreview: `# College Project Dossier: Quantum Teleportation\nCandidate: Poojashree K A\n\n1. Project Overview\nTransfers quantum information using classical feed-forward communication and pre-shared entanglement.\n\n2. Metric Verification\n- Ideal Simulator Fidelity: 100.0%\n- Noisy Channel Simulator Fidelity: 99.82%\n- Evaluator Verification: Completed`,
    date: '2026-10-28T16:45:00Z'
  }
];

class ProfessionalQuantumApp {
  constructor() {
    this.db = new QuantumVaultDB();
    this.documents = [];
    this.activeCategory = 'All';
    this.searchQuery = '';
    this.sortBy = 'newest';
    this.viewMode = 'grid'; // 'grid' or 'table'
    this.selectedFile = null;
  }

  async init() {
    await this.db.init();
    await this.loadDocuments();
    this.setupEventListeners();
    this.initCanvas();
    this.updateStats();
    this.renderDocuments();
  }

  async loadDocuments() {
    let docs = await this.db.getAllDocuments();
    if (docs.length === 0) {
      for (const sample of ACADEMIC_STARTER_DOCS) {
        await this.db.addDocument(sample);
      }
      docs = await this.db.getAllDocuments();
    }
    this.documents = docs;
  }

  setupEventListeners() {
    // Search
    const searchInput = document.getElementById('searchDocsInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderDocuments();
      });
    }

    // Sort
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.sortBy = e.target.value;
        this.renderDocuments();
      });
    }

    // View Mode Toggle (Grid vs Table)
    const gridViewBtn = document.getElementById('viewModeGridBtn');
    const tableViewBtn = document.getElementById('viewModeTableBtn');

    if (gridViewBtn && tableViewBtn) {
      gridViewBtn.addEventListener('click', () => {
        this.viewMode = 'grid';
        gridViewBtn.classList.add('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40');
        gridViewBtn.classList.remove('text-slate-400');
        tableViewBtn.classList.remove('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40');
        tableViewBtn.classList.add('text-slate-400');
        this.renderDocuments();
      });

      tableViewBtn.addEventListener('click', () => {
        this.viewMode = 'table';
        tableViewBtn.classList.add('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40');
        tableViewBtn.classList.remove('text-slate-400');
        gridViewBtn.classList.remove('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40');
        gridViewBtn.classList.add('text-slate-400');
        this.renderDocuments();
      });
    }

    // Category Tabs
    const catButtons = document.querySelectorAll('.cat-filter-btn');
    catButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        catButtons.forEach(b => {
          b.classList.remove('bg-cyan-500/15', 'text-cyan-300', 'border-cyan-500/40');
          b.classList.add('text-slate-400', 'border-transparent');
        });
        btn.classList.add('bg-cyan-500/15', 'text-cyan-300', 'border-cyan-500/40');
        btn.classList.remove('text-slate-400', 'border-transparent');
        this.activeCategory = btn.dataset.category;
        this.renderDocuments();
      });
    });

    // File Dropzone & Input
    const dropzone = document.getElementById('uploadDropzone');
    const fileInput = document.getElementById('docFileInput');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('border-cyan-400', 'bg-cyan-950/20');
      });

      ['dragleave', 'dragend'].forEach(type => {
        dropzone.addEventListener(type, () => {
          dropzone.classList.remove('border-cyan-400', 'bg-cyan-950/20');
        });
      });

      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('border-cyan-400', 'bg-cyan-950/20');
        if (e.dataTransfer.files.length > 0) {
          this.handleFileSelected(e.dataTransfer.files[0]);
        }
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
          this.handleFileSelected(e.target.files[0]);
        }
      });
    }

    // Upload Form
    const uploadForm = document.getElementById('uploadDocForm');
    if (uploadForm) {
      uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleFormSubmit();
      });
    }

    // Quick Note Form
    const noteForm = document.getElementById('quickNoteForm');
    if (noteForm) {
      noteForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleQuickNoteSubmit();
      });
    }

    // Math Buttons
    const mathButtons = document.querySelectorAll('.math-btn');
    const noteTextarea = document.getElementById('quickNoteContent');
    mathButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const symbol = btn.dataset.symbol;
        if (noteTextarea) {
          const start = noteTextarea.selectionStart;
          const end = noteTextarea.selectionEnd;
          const text = noteTextarea.value;
          noteTextarea.value = text.substring(0, start) + symbol + text.substring(end);
          noteTextarea.focus();
          noteTextarea.selectionStart = noteTextarea.selectionEnd = start + symbol.length;
        }
      });
    });

    // Print Button
    const printBtn = document.getElementById('printIndexBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    // Export Backup
    const backupBtn = document.getElementById('backupDataBtn');
    if (backupBtn) {
      backupBtn.addEventListener('click', () => this.exportBackup());
    }
  }

  handleFileSelected(file) {
    this.selectedFile = file;
    const previewContainer = document.getElementById('selectedFileInfo');
    const fileNameSpan = document.getElementById('selectedFileName');
    const fileSizeSpan = document.getElementById('selectedFileSize');
    const titleInput = document.getElementById('docTitle');

    if (previewContainer && fileNameSpan && fileSizeSpan) {
      fileNameSpan.textContent = file.name;
      fileSizeSpan.textContent = this.formatFileSize(file.size);
      previewContainer.classList.remove('hidden');
    }

    if (titleInput && !titleInput.value) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      titleInput.value = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
    }
  }

  async handleFormSubmit() {
    const titleInput = document.getElementById('docTitle');
    const categorySelect = document.getElementById('docCategory');
    const subjectInput = document.getElementById('docSubject');
    const semesterSelect = document.getElementById('docSemester');
    const tagsInput = document.getElementById('docTags');
    const descInput = document.getElementById('docDescription');
    const submitBtn = document.getElementById('submitUploadBtn');

    if (!titleInput.value.trim()) {
      alert('Please enter a document title.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `Uploading & Archiving...`;

    try {
      let fileData = null;
      let fileName = 'Academic_Record.pdf';
      let fileType = 'application/pdf';
      let fileSize = descInput.value.length;

      if (this.selectedFile) {
        fileName = this.selectedFile.name;
        fileType = this.selectedFile.type || 'application/octet-stream';
        fileSize = this.selectedFile.size;
        fileData = await this.readFileAsDataURL(this.selectedFile);
      }

      const tags = tagsInput.value
        ? tagsInput.value.split(',').map(t => t.trim().toLowerCase()).filter(Boolean)
        : ['quantum', 'coursework'];

      const newDoc = {
        id: `QC-DOC-${Date.now().toString().slice(-6)}`,
        title: titleInput.value.trim(),
        category: categorySelect.value,
        subjectCode: subjectInput.value.trim() || 'PHY-QC-GEN',
        semester: semesterSelect.value,
        evaluator: 'Academic Committee',
        status: 'Uploaded (Pending Review)',
        tags: tags,
        description: descInput.value.trim() || 'Academic documentation submitted by Poojashree K A.',
        author: 'Poojashree K A',
        fileName: fileName,
        fileType: fileType,
        fileSize: fileSize,
        fileData: fileData,
        contentPreview: descInput.value.trim(),
        date: new Date().toISOString()
      };

      await this.db.addDocument(newDoc);
      this.documents.unshift(newDoc);

      const form = document.getElementById('uploadDocForm');
      if (form) form.reset();
      this.selectedFile = null;
      const previewContainer = document.getElementById('selectedFileInfo');
      if (previewContainer) previewContainer.classList.add('hidden');

      this.updateStats();
      this.renderDocuments();

      const vaultSection = document.getElementById('vaultSection');
      if (vaultSection) vaultSection.scrollIntoView({ behavior: 'smooth' });

    } catch (err) {
      alert('Error saving document: ' + err.message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `Deposit in Academic Vault`;
    }
  }

  async handleQuickNoteSubmit() {
    const titleInput = document.getElementById('quickNoteTitle');
    const categorySelect = document.getElementById('quickNoteCategory');
    const contentTextarea = document.getElementById('quickNoteContent');

    const title = titleInput.value.trim();
    const content = contentTextarea.value.trim();

    if (!title || !content) return;

    const newDoc = {
      id: `QC-NOTE-${Date.now().toString().slice(-4)}`,
      title: title,
      category: categorySelect.value,
      subjectCode: 'PHY-QC-NOTE',
      semester: 'Current',
      evaluator: 'Self / Researcher',
      status: 'Research Draft',
      tags: ['notes', 'quantum-derivations'],
      description: content.substring(0, 160) + (content.length > 160 ? '...' : ''),
      author: 'Poojashree K A',
      fileName: `${title.replace(/\s+/g, '_')}_Derivations.md`,
      fileType: 'text/markdown',
      fileSize: new Blob([content]).size,
      fileData: 'data:text/markdown;charset=utf-8,' + encodeURIComponent(content),
      contentPreview: content,
      date: new Date().toISOString()
    };

    await this.db.addDocument(newDoc);
    this.documents.unshift(newDoc);

    titleInput.value = '';
    contentTextarea.value = '';

    this.updateStats();
    this.renderDocuments();
  }

  readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = (e) => reject(e);
      reader.readAsDataURL(file);
    });
  }

  renderDocuments() {
    const gridContainer = document.getElementById('documentCardsGrid');
    const tableContainer = document.getElementById('documentTableContainer');
    const tableBody = document.getElementById('documentTableBody');
    const emptyState = document.getElementById('emptyStateMessage');
    const countBadge = document.getElementById('docResultsCount');

    let filtered = this.documents.filter(doc => {
      if (this.activeCategory !== 'All' && doc.category !== this.activeCategory) return false;
      if (this.searchQuery) {
        const q = this.searchQuery;
        const matchesTitle = doc.title.toLowerCase().includes(q);
        const matchesDesc = (doc.description || '').toLowerCase().includes(q);
        const matchesSubject = (doc.subjectCode || '').toLowerCase().includes(q);
        const matchesTags = (doc.tags || []).some(t => t.toLowerCase().includes(q));
        return matchesTitle || matchesDesc || matchesSubject || matchesTags;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (this.sortBy === 'newest') return new Date(b.date) - new Date(a.date);
      if (this.sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
      if (this.sortBy === 'name') return a.title.localeCompare(b.title);
      if (this.sortBy === 'size') return (b.fileSize || 0) - (a.fileSize || 0);
      return 0;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} Archived Record${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      if (gridContainer) gridContainer.classList.add('hidden');
      if (tableContainer) tableContainer.classList.add('hidden');
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    if (this.viewMode === 'grid') {
      if (gridContainer) {
        gridContainer.classList.remove('hidden');
        gridContainer.innerHTML = filtered.map(doc => this.createCardHTML(doc)).join('');
      }
      if (tableContainer) tableContainer.classList.add('hidden');
    } else {
      if (gridContainer) gridContainer.classList.add('hidden');
      if (tableContainer && tableBody) {
        tableContainer.classList.remove('hidden');
        tableBody.innerHTML = filtered.map(doc => this.createTableRowHTML(doc)).join('');
      }
    }

    // Attach click listeners for View / Download / Delete
    filtered.forEach(doc => {
      const viewButtons = document.querySelectorAll(`.view-action-${doc.id}`);
      const downloadButtons = document.querySelectorAll(`.download-action-${doc.id}`);
      const deleteButtons = document.querySelectorAll(`.delete-action-${doc.id}`);

      viewButtons.forEach(btn => btn.onclick = () => this.openPreviewModal(doc));
      downloadButtons.forEach(btn => btn.onclick = () => this.downloadDocument(doc));
      deleteButtons.forEach(btn => btn.onclick = () => this.confirmDelete(doc));
    });
  }

  createCardHTML(doc) {
    const badgeClass = this.getBadgeClass(doc.category);
    const dateFormatted = new Date(doc.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    const tagsHTML = (doc.tags || []).slice(0, 3).map(tag =>
      `<span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700/60">#${tag}</span>`
    ).join(' ');

    return `
      <div class="academic-card rounded-xl p-5 flex flex-col justify-between border border-slate-800 hover:border-cyan-500/30">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs px-2.5 py-0.5 rounded-full font-medium ${badgeClass}">
              ${doc.category}
            </span>
            <span class="text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
              ${doc.subjectCode || 'PHY-QC'}
            </span>
          </div>

          <h3 class="text-base font-semibold text-slate-100 hover:text-cyan-300 transition-colors line-clamp-2 mb-2">
            ${this.escapeHTML(doc.title)}
          </h3>

          <p class="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
            ${this.escapeHTML(doc.description || 'Academic college documentation.')}
          </p>

          <div class="flex flex-wrap gap-1.5 mb-4">
            ${tagsHTML}
          </div>
        </div>

        <div class="pt-3 border-t border-slate-800 flex items-center justify-between mt-auto">
          <div class="text-[11px] font-mono text-slate-400">
            ${dateFormatted} • ${this.formatFileSize(doc.fileSize)}
          </div>
          <div class="flex items-center gap-2">
            <button class="view-action-${doc.id} text-xs px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all">
              Preview
            </button>
            <button class="download-action-${doc.id} text-xs px-2.5 py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition-all">
              Download
            </button>
            <button class="delete-action-${doc.id} text-xs p-1 rounded hover:bg-red-500/20 text-red-400 transition-all">
              ✕
            </button>
          </div>
        </div>
      </div>
    `;
  }

  createTableRowHTML(doc) {
    const badgeClass = this.getBadgeClass(doc.category);
    const dateFormatted = new Date(doc.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    return `
      <tr class="hover:bg-slate-800/40 transition-colors">
        <td class="font-mono text-xs text-cyan-400 whitespace-nowrap">${doc.id}</td>
        <td>
          <div class="font-medium text-slate-100">${this.escapeHTML(doc.title)}</div>
          <div class="text-[11px] text-slate-400 font-mono">${doc.fileName || 'document.pdf'} • ${this.formatFileSize(doc.fileSize)}</div>
        </td>
        <td><span class="text-xs px-2.5 py-0.5 rounded-full font-medium ${badgeClass}">${doc.category}</span></td>
        <td class="font-mono text-xs text-slate-300">${doc.subjectCode || 'QC-401'}</td>
        <td class="text-xs text-slate-400 font-mono whitespace-nowrap">${dateFormatted}</td>
        <td class="text-right whitespace-nowrap">
          <button class="view-action-${doc.id} text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 mr-1.5">
            View
          </button>
          <button class="download-action-${doc.id} text-xs px-2 py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 mr-1.5">
            Download
          </button>
          <button class="delete-action-${doc.id} text-xs p-1 rounded hover:bg-red-500/20 text-red-400">
            ✕
          </button>
        </td>
      </tr>
    `;
  }

  getBadgeClass(category) {
    switch (category) {
      case 'Lab Practicals': return 'badge-lab';
      case 'Quantum Algorithms': return 'badge-algo';
      case 'Seminar Reports': return 'badge-seminar';
      case 'Mini Projects': return 'badge-project';
      default: return 'badge-assignment';
    }
  }

  openPreviewModal(doc) {
    const modal = document.getElementById('previewModal');
    const titleElem = document.getElementById('previewModalTitle');
    const metaElem = document.getElementById('previewModalMeta');
    const bodyElem = document.getElementById('previewModalBody');
    const downloadBtn = document.getElementById('modalDownloadBtn');

    if (!modal) return;

    titleElem.textContent = doc.title;
    metaElem.textContent = `${doc.category} | ${doc.subjectCode} | Document ID: ${doc.id} | Author: Poojashree K A`;

    downloadBtn.onclick = () => this.downloadDocument(doc);

    if (doc.fileData && doc.fileType?.includes('pdf')) {
      bodyElem.innerHTML = `
        <div class="h-[620px] w-full rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
          <iframe src="${doc.fileData}" class="w-full h-full border-none"></iframe>
        </div>
      `;
    } else if (doc.contentPreview) {
      bodyElem.innerHTML = `
        <div class="p-6 bg-slate-950 rounded-xl border border-slate-800 text-slate-200 font-mono text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto max-h-[500px]">
${this.escapeHTML(doc.contentPreview)}
        </div>
      `;
    } else {
      bodyElem.innerHTML = `
        <div class="p-10 text-center bg-slate-900/60 rounded-xl border border-slate-800">
          <h4 class="text-base font-semibold text-slate-200 mb-2">${this.escapeHTML(doc.fileName)}</h4>
          <p class="text-xs text-slate-400 mb-4">${this.escapeHTML(doc.description)}</p>
          <button onclick="window.quantumApp.downloadDocument(window.quantumApp.documents.find(d => d.id === '${doc.id}'))" class="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all">
            Download File (${this.formatFileSize(doc.fileSize)})
          </button>
        </div>
      `;
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  closePreviewModal() {
    const modal = document.getElementById('previewModal');
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  downloadDocument(doc) {
    if (!doc) return;
    if (doc.fileData) {
      const a = document.createElement('a');
      a.href = doc.fileData;
      a.download = doc.fileName || `${doc.title}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else if (doc.contentPreview) {
      const blob = new Blob([doc.contentPreview], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = doc.fileName || `${doc.title}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }

  async confirmDelete(doc) {
    if (confirm(`Remove record "${doc.title}" from Academic Vault?`)) {
      await this.db.deleteDocument(doc.id);
      this.documents = this.documents.filter(d => d.id !== doc.id);
      this.updateStats();
      this.renderDocuments();
    }
  }

  updateStats() {
    const totalDocs = this.documents.length;
    const totalLabs = this.documents.filter(d => d.category === 'Lab Practicals').length;
    const totalAlgos = this.documents.filter(d => d.category === 'Quantum Algorithms').length;
    const totalBytes = this.documents.reduce((acc, d) => acc + (d.fileSize || 0), 0);

    const docElem = document.getElementById('statTotalDocs');
    const labElem = document.getElementById('statTotalLabs');
    const algoElem = document.getElementById('statTotalAlgorithms');
    const storageElem = document.getElementById('statTotalStorage');

    if (docElem) docElem.textContent = totalDocs;
    if (labElem) labElem.textContent = totalLabs;
    if (algoElem) algoElem.textContent = totalAlgos;
    if (storageElem) storageElem.textContent = this.formatFileSize(totalBytes);
  }

  exportBackup() {
    const data = {
      scholar: 'Poojashree K A',
      domain: 'Quantum Computing & Theoretical Physics',
      exportedAt: new Date().toISOString(),
      documents: this.documents
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Poojashree_Quantum_Academic_Dossier_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  formatFileSize(bytes) {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  initCanvas() {
    const canvas = document.getElementById('quantum-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const count = Math.min(Math.floor((width * height) / 28000), 40);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 1
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 110) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }
    animate();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.quantumApp = new ProfessionalQuantumApp();
  window.quantumApp.init();
});
