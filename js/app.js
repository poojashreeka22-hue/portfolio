/**
 * ===================================================================
 *  MAIN PORTFOLIO APPLICATION LOGIC - POOJASHREE K A
 * ===================================================================
 *  - Dark / Light Mode Toggle with Persistence
 *  - Dynamic Rendering of Skills & Interactive Projects
 *  - Web3Forms / Formspree Contact Form Integration
 *  - Active Section Spy & Mobile Menu Navigation
 *  - Toast System & Clipboard Helpers
 * ===================================================================
 */

// --- 1. Global Toast System ---
window.showToast = function(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const typeClass = type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : 'toast-info';
  const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-triangle' : 'info';

  toast.className = `toast ${typeClass}`;
  toast.innerHTML = `
    <i data-lucide="${icon}" class="w-4 h-4 shrink-0"></i>
    <span class="flex-1">${message}</span>
    <button class="text-slate-400 hover:text-white p-0.5" onclick="this.parentElement.remove()">
      <i data-lucide="x" class="w-3.5 h-3.5"></i>
    </button>
  `;

  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    if (toast.parentElement) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px) scale(0.95)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }
  }, 3500);
};

// --- 2. Main App Controller ---
class PortfolioApp {
  constructor() {
    this.config = window.PORTFOLIO_CONFIG || {};
    this.currentTheme = localStorage.getItem('theme') || 'dark';
    this.activeProjectCategory = 'All';
    this.init();
  }

  init() {
    this.initTheme();
    this.populateHero();
    this.renderSkills();
    this.renderProjects();
    this.populateContactLinks();
    this.bindEvents();
    this.initScrollSpy();
    this.initLucide();
  }

  // --- Theme Management ---
  initTheme() {
    const html = document.documentElement;
    if (this.currentTheme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    this.updateThemeToggleIcons();
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', this.currentTheme);
    this.initTheme();
    window.showToast(`Switched to ${this.currentTheme} mode`, 'info');
  }

  updateThemeToggleIcons() {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach(btn => {
      if (this.currentTheme === 'dark') {
        btn.innerHTML = `<i data-lucide="sun" class="w-4 h-4 text-amber-400"></i>`;
        btn.setAttribute('title', 'Switch to Light Mode');
      } else {
        btn.innerHTML = `<i data-lucide="moon" class="w-4 h-4 text-slate-700"></i>`;
        btn.setAttribute('title', 'Switch to Dark Mode');
      }
    });
    this.initLucide();
  }

  // --- Populate Personal Details in Hero & About ---
  populateHero() {
    const p = this.config.personal || {};
    const s = this.config.socials || {};

    const nameEls = document.querySelectorAll('.bind-name');
    nameEls.forEach(el => el.textContent = p.name || 'Poojashree K A');

    const headlineEls = document.querySelectorAll('.bind-headline');
    headlineEls.forEach(el => el.textContent = p.headline || '');

    const bioEls = document.querySelectorAll('.bind-bio');
    bioEls.forEach(el => el.textContent = p.bio || '');

    const statusBadge = document.getElementById('heroStatusBadge');
    if (statusBadge && p.statusBadge) {
      statusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> ${p.statusBadge}`;
    }

    // Hero Stats Counter
    const statsContainer = document.getElementById('heroStatsGrid');
    if (statsContainer && p.stats) {
      statsContainer.innerHTML = p.stats.map(st => `
        <div class="tech-card rounded-xl p-4 text-center">
          <div class="font-mono font-bold text-xl sm:text-2xl text-cyan-400">${st.value}</div>
          <div class="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">${st.label}</div>
        </div>
      `).join('');
    }

    // Direct resume download links
    const resumeBtns = document.querySelectorAll('.bind-resume-btn');
    resumeBtns.forEach(btn => {
      btn.href = p.resumeUrl || 'documents/Resume_Poojashree_KA.pdf';
    });
  }

  // --- Render Skills Section ---
  renderSkills() {
    const container = document.getElementById('skillsGrid');
    if (!container) return;

    const skillsData = this.config.skills || [];

    container.innerHTML = skillsData.map(group => {
      const itemsHtml = group.items.map(skill => `
        <div class="flex items-center justify-between p-2.5 rounded-lg bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/40 hover:border-cyan-500/30 transition-colors">
          <div class="flex items-center gap-2">
            <div class="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
            <span class="font-medium text-xs sm:text-sm text-slate-900 dark:text-slate-200">${skill.name}</span>
          </div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20 font-semibold">
            ${skill.badge || skill.level}
          </span>
        </div>
      `).join('');

      return `
        <div class="tech-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between border">
          <div>
            <div class="flex items-center gap-3.5 mb-4">
              <div class="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
                <i data-lucide="${group.icon || 'code'}" class="w-5 h-5"></i>
              </div>
              <div>
                <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white">${group.category}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">${group.description}</p>
              </div>
            </div>

            <div class="grid grid-cols-1 gap-2 mt-5">
              ${itemsHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- Render Projects Section ---
  renderProjects() {
    const container = document.getElementById('projectsGrid');
    if (!container) return;

    const projectsData = this.config.projects || [];
    const filtered = projectsData.filter(proj => {
      return this.activeProjectCategory === 'All' || proj.category.toLowerCase() === this.activeProjectCategory.toLowerCase();
    });

    container.innerHTML = filtered.map(proj => {
      const tagsHtml = proj.tags.map(t => 
        `<span class="badge-pill bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 text-[11px]">${t}</span>`
      ).join('');

      const highlightsHtml = (proj.highlights || []).map(h => `
        <li class="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span class="text-cyan-400 shrink-0 mt-0.5">▹</span>
          <span>${h}</span>
        </li>
      `).join('');

      return `
        <div class="tech-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group transition-all">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
              <span class="badge-pill bg-cyan-950/40 text-cyan-400 border border-cyan-800/40 text-xs">
                ${proj.badge || proj.category}
              </span>
              <div class="flex items-center gap-2">
                <a 
                  href="${proj.githubUrl}" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
                  title="View GitHub Repository">
                  <i data-lucide="github" class="w-4 h-4"></i>
                </a>
                <a 
                  href="${proj.demoUrl}" 
                  ${proj.demoUrl.startsWith('http') || proj.demoUrl.endsWith('.pdf') ? 'target="_blank" rel="noopener noreferrer"' : ''}
                  class="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-500 dark:text-cyan-400 transition-colors"
                  title="${proj.demoLabel || 'View Live Project'}">
                  <i data-lucide="external-link" class="w-4 h-4"></i>
                </a>
              </div>
            </div>

            <div>
              <h3 class="font-bold text-lg sm:text-xl text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                ${proj.title}
              </h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                ${proj.description}
              </p>
            </div>

            ${highlightsHtml ? `
              <ul class="space-y-1.5 py-1">
                ${highlightsHtml}
              </ul>
            ` : ''}

            <div class="flex flex-wrap gap-1.5 pt-2">
              ${tagsHtml}
            </div>
          </div>

          <div class="pt-5 mt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <a 
              href="${proj.githubUrl}" 
              target="_blank" 
              rel="noopener noreferrer"
              class="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 inline-flex items-center gap-1.5 transition-colors">
              <i data-lucide="git-branch" class="w-3.5 h-3.5"></i>
              <span>Source Code</span>
            </a>

            <a 
              href="${proj.demoUrl}" 
              ${proj.demoUrl.startsWith('http') || proj.demoUrl.endsWith('.pdf') ? 'target="_blank" rel="noopener noreferrer"' : ''}
              class="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs inline-flex items-center gap-1.5 transition-colors shadow-sm">
              <span>${proj.demoLabel || 'Live Demo'}</span>
              <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>
      `;
    }).join('');

    this.initLucide();
  }

  // --- Populate Social & Contact Links ---
  populateContactLinks() {
    const s = this.config.socials || {};

    const githubLinks = document.querySelectorAll('.bind-github-url');
    githubLinks.forEach(el => el.href = s.github || '#');

    const linkedinLinks = document.querySelectorAll('.bind-linkedin-url');
    linkedinLinks.forEach(el => el.href = s.linkedin || '#');

    const emailLinks = document.querySelectorAll('.bind-email-url');
    emailLinks.forEach(el => el.href = `mailto:${s.email || 'poojashree.ka@example.com'}`);

    const emailText = document.querySelectorAll('.bind-email-text');
    emailText.forEach(el => el.textContent = s.email || 'poojashree.ka@example.com');

    const locationText = document.querySelectorAll('.bind-location-text');
    locationText.forEach(el => el.textContent = s.location || 'Bangalore, India');
  }

  // --- Event Bindings ---
  bindEvents() {
    // Theme toggle buttons
    const themeBtns = document.querySelectorAll('.theme-toggle-btn');
    themeBtns.forEach(btn => btn.addEventListener('click', () => this.toggleTheme()));

    // Mobile nav toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
    if (mobileMenuBtn && mobileMenuDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenuDrawer.classList.toggle('hidden');
      });

      // Close mobile menu on link click
      const mobileNavLinks = mobileMenuDrawer.querySelectorAll('a');
      mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
          mobileMenuDrawer.classList.add('hidden');
        });
      });
    }

    // Project category filter buttons
    const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
    projectFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        projectFilterBtns.forEach(b => {
          b.classList.remove('bg-cyan-500', 'text-slate-950');
          b.classList.add('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        });
        btn.classList.add('bg-cyan-500', 'text-slate-950');
        btn.classList.remove('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');

        this.activeProjectCategory = btn.getAttribute('data-category') || 'All';
        this.renderProjects();
      });
    });

    // Copy Email Button
    const copyEmailBtns = document.querySelectorAll('.copy-email-btn');
    copyEmailBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const email = (this.config.socials && this.config.socials.email) || 'poojashree.ka@example.com';
        navigator.clipboard.writeText(email).then(() => {
          window.showToast('Email copied to clipboard!', 'success');
        }).catch(() => {
          window.showToast(`Email: ${email}`, 'info');
        });
      });
    });

    // Contact Form Submission Handler
    const contactForm = document.getElementById('portfolioContactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
    }

    // Back to top button
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
          backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
          backToTopBtn.classList.add('opacity-100');
        } else {
          backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
          backToTopBtn.classList.remove('opacity-100');
        }
      });

      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // --- Contact Form Handler (Web3Forms / Formspree) ---
  async handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject ? form.subject.value.trim() : 'Portfolio Inquiry';
    const message = form.message.value.trim();

    const contactConfig = this.config.contact || {};
    const provider = contactConfig.provider || 'web3forms';
    const web3Key = contactConfig.web3formsAccessKey || '';

    // Check if key is still default placeholder
    const isUnsetKey = !web3Key || web3Key === 'YOUR_FREE_WEB3FORMS_ACCESS_KEY_HERE';

    if (provider === 'web3forms' && isUnsetKey) {
      // Graceful fallback for demonstration and direct emailing
      const myEmail = (this.config.socials && this.config.socials.email) || 'poojashree.ka@example.com';
      window.showToast('Please add your free Web3Forms key in config.js! Opening default mail client...', 'info');
      
      const mailtoUrl = `mailto:${myEmail}?subject=${encodeURIComponent(subject + ' - from ' + name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}`;
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 800);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending Message...</span>`;

    try {
      let response;
      if (provider === 'web3forms') {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: web3Key,
            name: name,
            email: email,
            subject: subject,
            message: message,
            from_name: 'Poojashree Portfolio Visitor'
          })
        });
      } else {
        const endpoint = contactConfig.formspreeEndpoint || 'https://formspree.io/f/placeholder';
        response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({ name, email, subject, message })
        });
      }

      const result = await response.json();

      if (response.status === 200 || result.success) {
        window.showToast('Message sent successfully! Thank you for reaching out.', 'success');
        form.reset();
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      window.showToast('Could not send via API. Opening your mail client as fallback...', 'error');
      const myEmail = (this.config.socials && this.config.socials.email) || 'poojashree.ka@example.com';
      window.location.href = `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      this.initLucide();
    }
  }

  // --- Scroll Spy for Navbar Links ---
  initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let current = '';
      const scrollPosition = window.scrollY + 120;

      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('text-cyan-400', 'font-semibold');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('text-cyan-400', 'font-semibold');
        }
      });
    });
  }

  initLucide() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }
}

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new PortfolioApp();
});
