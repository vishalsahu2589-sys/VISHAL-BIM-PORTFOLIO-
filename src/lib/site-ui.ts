import { STUDIO, isValidEmail } from './portfolio-logic';

interface NavOptions {
  activePage: 'home' | 'work' | 'materials' | 'practice' | 'about' | 'drive' | 'inquiries';
}

export function renderSiteChrome({ activePage }: NavOptions): void {
  const headerMount = document.getElementById('site-header-mount');
  const footerMount = document.getElementById('site-footer-mount');

  if (headerMount) {
    headerMount.innerHTML = `
      <header class="site-header">
        <div class="site-header-inner">
          <a href="./index.html" class="site-brand">${STUDIO.name}</a>

          <nav class="site-nav-links" aria-label="Primary navigation">
            <a href="./work.html" class="site-nav-link" ${activePage === 'work' ? 'aria-current="page"' : ''}>Work</a>
            <a href="./materials.html" class="site-nav-link" ${activePage === 'materials' ? 'aria-current="page"' : ''}>Skills</a>
            <a href="./practice.html" class="site-nav-link" ${activePage === 'practice' ? 'aria-current="page"' : ''}>Workflow</a>
            <a href="./about.html" class="site-nav-link" ${activePage === 'about' ? 'aria-current="page"' : ''}>About</a>
            <a href="./drive.html" class="site-nav-link" ${activePage === 'drive' ? 'aria-current="page"' : ''}>Drive</a>
          </nav>

          <div class="site-nav-right">
            <a href="./inquiries.html" class="nav-cta-btn" ${activePage === 'inquiries' ? 'aria-current="page"' : ''}>Contact</a>
            <button
              type="button"
              class="nav-menu-btn"
              id="nav-menu-btn"
              aria-label="Open navigation menu"
              aria-expanded="false"
              aria-controls="nav-menu-dialog"
            >
              <span class="nav-menu-bars" aria-hidden="true">
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <div class="nav-dialog-backdrop" id="nav-dialog-backdrop" hidden>
        <div class="nav-dialog" id="nav-menu-dialog" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div class="nav-dialog-head">
            <p class="nav-dialog-title">${STUDIO.name}</p>
            <button type="button" class="nav-dialog-close" id="nav-dialog-close" aria-label="Close navigation menu">&#x2715;</button>
          </div>
          <nav aria-label="Mobile sections">
            <ul class="nav-dialog-list">
              <li><a href="./index.html" class="nav-dialog-link" ${activePage === 'home' ? 'aria-current="page"' : ''}><span class="nav-dialog-num">01</span><span class="nav-dialog-label">Home</span></a></li>
              <li><a href="./work.html" class="nav-dialog-link" ${activePage === 'work' ? 'aria-current="page"' : ''}><span class="nav-dialog-num">02</span><span class="nav-dialog-label">Work &amp; Projects</span></a></li>
              <li><a href="./materials.html" class="nav-dialog-link" ${activePage === 'materials' ? 'aria-current="page"' : ''}><span class="nav-dialog-num">03</span><span class="nav-dialog-label">Skills &amp; Tools</span></a></li>
              <li><a href="./practice.html" class="nav-dialog-link" ${activePage === 'practice' ? 'aria-current="page"' : ''}><span class="nav-dialog-num">04</span><span class="nav-dialog-label">BIM Workflow</span></a></li>
              <li><a href="./about.html" class="nav-dialog-link" ${activePage === 'about' ? 'aria-current="page"' : ''}><span class="nav-dialog-num">05</span><span class="nav-dialog-label">About &amp; Resume</span></a></li>
              <li><a href="./drive.html" class="nav-dialog-link" ${activePage === 'drive' ? 'aria-current="page"' : ''}><span class="nav-dialog-num">06</span><span class="nav-dialog-label">Google Drive Files</span></a></li>
            </ul>
          </nav>
          <a href="./inquiries.html" class="nav-dialog-cta">Contact Vishal</a>
        </div>
      </div>
    `;

    wireNavDialog();
  }

  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer" id="contact" aria-labelledby="footer-heading">
        <div class="footer-top-grid">
          <nav class="footer-nav-cols" aria-label="Footer directory">
            <div>
              <h2 class="footer-col-heading">Work</h2>
              <ul class="footer-col-list">
                <li><a href="./work.html" class="footer-col-link">All Projects</a></li>
                <li><a href="./case-study.html?project=warren-ranch-high-school" class="footer-col-link">Warren Ranch High School</a></li>
                <li><a href="./case-study.html?project=two-storey-residential-villa" class="footer-col-link">2-Storey Residential Villa</a></li>
                <li><a href="./case-study.html?project=industrial-steel-warehouse-canopies" class="footer-col-link">Industrial Warehouse</a></li>
              </ul>
            </div>
            <div>
              <h2 class="footer-col-heading">Profile</h2>
              <ul class="footer-col-list">
                <li><a href="./practice.html" class="footer-col-link">BIM Workflow</a></li>
                <li><a href="./materials.html" class="footer-col-link">Technical Skills</a></li>
                <li><a href="./about.html" class="footer-col-link">About &amp; Experience</a></li>
                <li><a href="./drive.html" class="footer-col-link">Google Drive Vault</a></li>
                <li><a href="${STUDIO.resumeUrl}" target="_blank" rel="noopener" class="footer-col-link">Download Resume (PDF)</a></li>
              </ul>
            </div>
            <div>
              <h2 class="footer-col-heading">Connect</h2>
              <ul class="footer-col-list">
                <li><a href="./inquiries.html" class="footer-col-link">Contact Form</a></li>
                <li><button type="button" class="footer-col-link" data-copy-email="${STUDIO.email}">Copy Email</button></li>
                <li><a href="${STUDIO.phoneHref}" class="footer-col-link">${STUDIO.phone}</a></li>
                <li><a href="#top" class="footer-col-link">Back to Top</a></li>
              </ul>
            </div>
          </nav>

          <div>
            <h2 id="footer-heading" class="footer-newsletter-heading">Quick Connect</h2>
            <p class="footer-newsletter-note">Share your email and I’ll send my latest resume PDF and BIM portfolio updates.</p>
            <form class="footer-form" id="footer-form" novalidate>
              <div class="footer-field-row">
                <label for="footer-email" class="sr-only">Your email address</label>
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  autocomplete="email"
                  class="footer-input"
                />
                <button type="submit" class="footer-submit" id="footer-submit">Send</button>
              </div>
              <p class="footer-status" id="footer-status" role="status" aria-live="polite"></p>
            </form>
          </div>
        </div>

        <div class="footer-meta-bar">
          <span>${STUDIO.principal} · ${STUDIO.city} (<span id="studio-clock">--:--</span> ${STUDIO.timezoneLabel})</span>
          <span>${STUDIO.email} · ${STUDIO.phone}</span>
          <span>&copy; 2026 ${STUDIO.name}</span>
        </div>

        <p class="footer-wordmark" aria-label="${STUDIO.name}">${STUDIO.shortMark}</p>
      </footer>
    `;

    wireFooter();
    startStudioClock();
  }

  wireImageFallbacks();
}

function wireNavDialog(): void {
  const btn = document.getElementById('nav-menu-btn');
  const backdrop = document.getElementById('nav-dialog-backdrop');
  const closeBtn = document.getElementById('nav-dialog-close');
  if (!btn || !backdrop) return;

  let timer: number | null = null;

  const open = () => {
    if (timer) window.clearTimeout(timer);
    backdrop.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Close navigation menu');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      closeBtn?.focus();
    });
  };

  const close = (restoreFocus = true) => {
    if (backdrop.hidden) return;
    backdrop.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
    timer = window.setTimeout(() => {
      backdrop.hidden = true;
      timer = null;
      if (restoreFocus) btn.focus();
    }, 180);
  };

  btn.addEventListener('click', () => {
    if (backdrop.hidden) open();
    else close(true);
  });

  closeBtn?.addEventListener('click', () => close(true));
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close(true);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.hidden) close(true);
  });
}

function wireFooter(): void {
  const form = document.getElementById('footer-form') as HTMLFormElement | null;
  const input = document.getElementById('footer-email') as HTMLInputElement | null;
  const status = document.getElementById('footer-status');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input || !status) return;
    const val = input.value.trim();
    if (!isValidEmail(val)) {
      status.textContent = 'Enter a valid email address.';
      input.focus();
      return;
    }
    status.textContent = `Thanks — noted ${val}. You can also email ${STUDIO.email} directly.`;
    form.reset();
  });

  document.querySelectorAll<HTMLElement>('[data-copy-email]').forEach((el) => {
    el.addEventListener('click', () => {
      const email = el.dataset.copyEmail ?? STUDIO.email;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      if (status) {
        status.textContent = `Copied ${email} to clipboard.`;
      }
    });
  });
}

function startStudioClock(): void {
  const clockEl = document.getElementById('studio-clock');
  if (!clockEl) return;

  const update = () => {
    try {
      const now = new Date();
      clockEl.textContent = new Intl.DateTimeFormat('en-IN', {
        timeZone: STUDIO.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(now);
    } catch {
      clockEl.textContent = '10:00';
    }
  };

  update();
  window.setInterval(update, 30000);
}

export function wireImageFallbacks(): void {
  document.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
    if (img.dataset.fallbackWired === '1') return;
    img.dataset.fallbackWired = '1';
    img.addEventListener('error', () => {
      const parent = img.parentElement;
      if (!parent || parent.querySelector('.img-fallback')) return;
      const box = document.createElement('div');
      box.className = 'img-fallback';
      box.setAttribute('role', 'img');
      box.setAttribute('aria-label', img.alt || 'BIM structural illustration');
      box.innerHTML = `
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M3 20L12 4l9 16H3z"></path>
          <path d="M7.5 12h9M12 4v16"></path>
        </svg>
        <span>${img.alt ? img.alt.slice(0, 48) : 'Structural Plate'}</span>
      `;
      img.style.display = 'none';
      parent.appendChild(box);
    });
  });
}
