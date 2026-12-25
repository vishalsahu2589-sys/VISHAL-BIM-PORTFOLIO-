import {
  PROJECTS,
  findProjectBySlug,
  getNextProject,
} from '../lib/portfolio-logic';
import { renderSiteChrome, wireImageFallbacks } from '../lib/site-ui';

renderSiteChrome({ activePage: 'work' });

const params = new URLSearchParams(window.location.search);
const project = findProjectBySlug(PROJECTS, params.get('project'));
const nextProject = getNextProject(PROJECTS, project.slug);

document.title = `${project.name} — Vishal Sahu | BIM & Steel Detailing`;

const setText = (id: string, text: string) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
};

setText('cs-kicker', `${project.typology} · ${project.location} · ${project.year}`);
setText('cs-title', project.name);
setText('cs-lead', project.summary);
setText('cs-client', project.client);
setText('cs-role', project.role);
setText('cs-area', project.standard);
setText('cs-software', project.software.join(' · '));
setText('cs-challenge', project.challenge);
setText('cs-solution', project.solution);
setText('cs-outcome', project.bimOutcome);

const heroImg = document.getElementById('cs-hero-img') as HTMLImageElement | null;
if (heroImg) {
  heroImg.src = project.image;
  heroImg.alt = `${project.name} — ${project.tag}`;
}

const metricsEl = document.getElementById('cs-metrics');
if (metricsEl) {
  metricsEl.innerHTML = project.metrics
    .map(
      (m) => `
        <div style="border-top:1px solid var(--hair-dark-strong); padding-top:16px;">
          <p class="mono" style="margin:0; font-size:clamp(26px, 2.8vw, 36px); font-weight:500; color:var(--accent-dark); line-height:1;">
            ${m.value} <span style="font-size:13px; color:var(--ink-light-muted);">${m.unit}</span>
          </p>
          <p style="margin:8px 0 0; font-size:13.5px; color:var(--ink-light-muted);">${m.label}</p>
        </div>
      `
    )
    .join('');
}

const specsBody = document.getElementById('cs-specs-body');
if (specsBody) {
  specsBody.innerHTML = project.specs
    .map(
      (s) => `
        <tr>
          <th scope="row" style="width:36%; color:var(--ink-dark); border-bottom-color:var(--hair-light);">${s.label}</th>
          <td class="mono" style="color:var(--ink-dark-muted);">${s.value}</td>
        </tr>
      `
    )
    .join('');
}

const phasesEl = document.getElementById('cs-phases');
if (phasesEl) {
  phasesEl.innerHTML = project.phases
    .map(
      (ph) => `
        <article style="display:grid; grid-template-columns:140px minmax(0,1fr) minmax(0,0.8fr); gap:14px 28px; padding:22px 0; border-top:1px solid var(--hair-light); align-items:start;">
          <p class="mono" style="margin:0; font-size:12.5px; color:var(--accent-light); font-weight:600;">${ph.code} · ${ph.stage}</p>
          <div>
            <h3 style="margin:0; font-family:var(--font-display); font-size:20px; font-weight:500;">${ph.title}</h3>
            <p style="margin:8px 0 0; font-size:15px; line-height:1.55; color:var(--ink-dark-muted);">${ph.summary}</p>
          </div>
          <p class="mono" style="margin:0; font-size:12.5px; color:var(--ink-dark-muted);">${ph.deliverable}</p>
        </article>
      `
    )
    .join('');
}

const galleryEl = document.getElementById('cs-gallery');
if (galleryEl) {
  galleryEl.innerHTML = project.gallery
    .map(
      (g) => `
        <figure style="margin:0;">
          <div style="aspect-ratio:16/10; overflow:hidden; border:1px solid var(--hair-dark); background:var(--bg-dark-elevated);">
            <img src="${g.src}" alt="${g.alt}" loading="lazy" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:cover;" />
          </div>
          <figcaption class="mono" style="margin-top:10px; font-size:12px; color:var(--ink-light-muted); line-height:1.5;">${g.caption}</figcaption>
        </figure>
      `
    )
    .join('');
}

const nextLink = document.getElementById('cs-next-link') as HTMLAnchorElement | null;
if (nextLink) {
  nextLink.href = `./case-study.html?project=${encodeURIComponent(nextProject.slug)}`;
  setText('cs-next-name', nextProject.name);
  setText('cs-next-meta', `${nextProject.typology} · ${nextProject.location} · ${nextProject.year}`);
}

wireImageFallbacks();
