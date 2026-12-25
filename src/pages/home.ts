import {
  ASSETS,
  HIGHLIGHTS_STRIP,
  PROJECTS,
  TIMELINE_PHASES,
  VALUES,
} from '../lib/portfolio-logic';
import { renderSiteChrome, wireImageFallbacks } from '../lib/site-ui';

renderSiteChrome({ activePage: 'home' });

// 1. Values Grid
const valuesGrid = document.getElementById('values-grid');
if (valuesGrid) {
  valuesGrid.innerHTML = VALUES.map(
    (v) => `
      <p class="value-item">
        <strong>${v.lead}</strong>
        ${v.body}
      </p>
    `
  ).join('');
}

// 2. Scattered Floating Gallery (6 generated structural assets framed around statement)
const galleryItems = document.getElementById('gallery-items');
if (galleryItems) {
  const layout = [
    { src: ASSETS.diagridAtrium, left: 6, top: 64, w: 22, ratio: '16/9', alt: 'Long-span exposed structural steel diagrid atrium roof' },
    { src: ASSETS.digitalTwin, left: 38, top: 44, w: 21, ratio: '16/9', alt: 'Isometric 3D BIM structural wireframe model with MEP ductwork' },
    { src: ASSETS.massTimber, left: 71, top: 76, w: 23, ratio: '16/9', alt: 'Hybrid mass timber glulam interior with steel knife-plates' },
    { src: ASSETS.concreteCore, left: 5, top: 376, w: 15.5, ratio: '3/4', alt: 'Vertical reinforced concrete shear core and diagonal steel mega-bracing' },
    { src: ASSETS.trussBridge, left: 66, top: 536, w: 26, ratio: '16/9', alt: 'Cantilevered weathering-steel pedestrian truss bridge at dusk' },
    { src: ASSETS.steelNode, left: 24, top: 562, w: 18, ratio: '4/3', alt: 'Macro view of CNC cast-steel structural node connection' },
  ];

  galleryItems.innerHTML = layout
    .map(
      (item) => `
        <div class="float-photo" style="--x:${item.left}%; --y:${item.top}px; --w:${item.w}%; aspect-ratio:${item.ratio};">
          <img src="${item.src}" alt="${item.alt}" loading="lazy" referrerpolicy="no-referrer" />
        </div>
      `
    )
    .join('');
}

// 3. Discipline Highlights Strip
const stripGrid = document.getElementById('strip-grid');
if (stripGrid) {
  stripGrid.innerHTML = HIGHLIGHTS_STRIP.map(
    (item) => `
      <a href="./practice.html" class="strip-item">
        <div class="strip-thumb">
          <img src="${item.src}" width="112" height="76" alt="${item.alt}" loading="lazy" referrerpolicy="no-referrer" />
        </div>
        <h3 class="strip-title">${item.title}</h3>
      </a>
    `
  ).join('');
}

// 4. Interactive 6-Step BIM Workflow Timeline
const timelineRow = document.getElementById('timeline-row');
const detailLod = document.getElementById('timeline-detail-lod');
const detailHeading = document.getElementById('timeline-detail-heading');
const detailBody = document.getElementById('timeline-detail-body');
const detailDeliv = document.getElementById('timeline-detail-deliv');

if (timelineRow && detailLod && detailHeading && detailBody && detailDeliv) {
  let activeIdx = 0;

  timelineRow.innerHTML = TIMELINE_PHASES.map(
    (phase, i) => `
      <div class="timeline-col ${i === 0 ? 'is-active' : ''}" data-step="${i}">
        <button
          type="button"
          class="timeline-btn"
          role="tab"
          aria-selected="${i === 0 ? 'true' : 'false'}"
          aria-label="${phase.label}: ${phase.heading}"
          id="phase-tab-${i}"
        >
          <div class="timeline-media">
            <img src="${phase.src}" alt="${phase.alt}" loading="lazy" referrerpolicy="no-referrer" />
          </div>
          <span class="timeline-rule" aria-hidden="true"></span>
          <span class="timeline-step-row">
            <span class="timeline-step-label">${phase.label}</span>
            <span class="timeline-step-label">${phase.tag}</span>
          </span>
        </button>
      </div>
    `
  ).join('');

  const cols = Array.from(timelineRow.querySelectorAll<HTMLElement>('.timeline-col'));
  const tabs = Array.from(timelineRow.querySelectorAll<HTMLButtonElement>('.timeline-btn'));

  const showPhase = (idx: number, focusTab = false) => {
    activeIdx = idx;
    const phase = TIMELINE_PHASES[idx];
    cols.forEach((c, i) => {
      c.classList.toggle('is-active', i === idx);
      tabs[i].setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    detailLod.textContent = `${phase.label} · ${phase.tag}`;
    detailHeading.textContent = phase.heading;
    detailBody.textContent = phase.body;
    detailDeliv.textContent = phase.deliverables;
    if (focusTab) tabs[idx].focus();
  };

  showPhase(0);

  tabs.forEach((btn, i) => {
    btn.addEventListener('click', () => showPhase(i));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showPhase((activeIdx + 1) % tabs.length, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPhase((activeIdx - 1 + tabs.length) % tabs.length, true);
      }
    });
  });
}

// 5. Featured Case Studies Bento Grid (top 5 workflows)
const bentoGrid = document.getElementById('bento-grid');
if (bentoGrid) {
  const featured = PROJECTS.slice(0, 5);
  bentoGrid.innerHTML = featured
    .map(
      (p, idx) => `
        <a href="./case-study.html?project=${encodeURIComponent(p.slug)}" class="bento-card ${idx === 0 ? 'bento-card-lead' : 'bento-card-sub'}">
          <div class="bento-img-wrap ${idx === 0 ? 'ratio-16x9' : 'ratio-4x3'}">
            <img src="${p.image}" alt="${p.name} — ${p.tag}" loading="lazy" referrerpolicy="no-referrer" />
          </div>
          <p class="bento-meta">${p.typology} · ${p.location} · ${p.year}</p>
          <h3 class="bento-title">${p.name}</h3>
          <p class="bento-dek">${p.summary}</p>
        </a>
      `
    )
    .join('');
}

// 6. Seamless Structural Archive Marquee
const marqueeTrack = document.getElementById('culture-marquee-track');
if (marqueeTrack) {
  const items = [
    { src: ASSETS.diagridAtrium, w: 320, h: 196, alt: 'Structural steel framing workflow' },
    { src: ASSETS.concreteCore, w: 210, h: 280, alt: 'Concrete core and steel bracing' },
    { src: ASSETS.steelNode, w: 260, h: 195, alt: 'Bolted steel connection detailing' },
    { src: ASSETS.massTimber, w: 300, h: 196, alt: 'Architectural BIM interior layout' },
    { src: ASSETS.digitalTwin, w: 280, h: 196, alt: '3D BIM coordination wireframe model' },
    { src: ASSETS.trussBridge, w: 310, h: 196, alt: 'Steel truss detailing reference' },
  ];
  const groupHtml = `
    <div class="culture-marquee-group">
      ${items
        .map(
          (item) => `
            <div class="culture-item" style="width:${item.w}px; height:${item.h}px;">
              <img src="${item.src}" alt="${item.alt}" loading="lazy" referrerpolicy="no-referrer" />
            </div>
          `
        )
        .join('')}
    </div>
  `;
  marqueeTrack.innerHTML = groupHtml + groupHtml.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
}

// 7. Hover-Preview Work Index (all 7 workflows)
const folioList = document.getElementById('folio-list');
const dirWrap = document.getElementById('folio-directory-wrap');
const previewCard = document.getElementById('preview-card');
const previewBg = document.getElementById('preview-card-bg') as HTMLImageElement | null;
const previewTitle = document.getElementById('preview-title');
const previewSub = document.getElementById('preview-sub');
const previewMetaLeft = document.getElementById('preview-meta-left');
const previewMetaMid = document.getElementById('preview-meta-mid');
const previewMetaRight = document.getElementById('preview-meta-right');

if (folioList && dirWrap && previewCard && previewBg && previewTitle && previewSub) {
  folioList.innerHTML = PROJECTS.map(
    (p, idx) => `
      <li>
        <a
          href="./case-study.html?project=${encodeURIComponent(p.slug)}"
          class="folio-row-link ${idx === 0 ? 'is-active' : ''}"
          data-index="${idx}"
        >
          <span class="folio-name">${p.name}</span>
          <span class="folio-meta-stack">
            <span class="folio-tag">${p.tag}</span>
            <span class="folio-mid-note">${p.standard} · ${p.year}</span>
          </span>
        </a>
      </li>
    `
  ).join('');

  const rowLinks = Array.from(folioList.querySelectorAll<HTMLAnchorElement>('.folio-row-link'));

  const updatePreview = (idx: number) => {
    const p = PROJECTS[idx];
    if (!p) return;
    rowLinks.forEach((link, i) => link.classList.toggle('is-active', i === idx));
    previewBg.src = p.image;
    previewBg.alt = p.name;
    previewTitle.textContent = p.name.toUpperCase();
    previewSub.textContent = p.summary;
    if (previewMetaLeft) previewMetaLeft.textContent = p.typology;
    if (previewMetaMid) previewMetaMid.textContent = p.location;
    if (previewMetaRight) previewMetaRight.textContent = p.year;

    if (window.innerWidth > 1100) {
      const targetRow = rowLinks[idx];
      const offsetY = Math.max(
        0,
        Math.min(
          dirWrap.offsetHeight - previewCard.offsetHeight,
          targetRow.offsetTop + targetRow.offsetHeight / 2 - previewCard.offsetHeight / 2
        )
      );
      previewCard.style.transform = `translate3d(0, ${Math.round(offsetY)}px, 0)`;
    }
  };

  updatePreview(0);

  rowLinks.forEach((link, idx) => {
    link.addEventListener('mouseenter', () => updatePreview(idx));
    link.addEventListener('focus', () => updatePreview(idx));
  });

  window.addEventListener('resize', () => {
    const activeIdx = rowLinks.findIndex((l) => l.classList.contains('is-active'));
    if (activeIdx >= 0) updatePreview(activeIdx);
  });
}

wireImageFallbacks();
