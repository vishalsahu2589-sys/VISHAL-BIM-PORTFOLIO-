import {
  MATERIAL_SYSTEMS,
  filterMaterialsByFamily,
  getMaterialFamilies,
} from '../lib/portfolio-logic';
import { renderSiteChrome, wireImageFallbacks } from '../lib/site-ui';

renderSiteChrome({ activePage: 'materials' });

const filterBar = document.getElementById('materials-filter-bar');
const grid = document.getElementById('materials-grid');
const countLabel = document.getElementById('materials-count');

const families = getMaterialFamilies(MATERIAL_SYSTEMS);
let activeFamily = 'All';

function renderMaterials() {
  if (!grid || !countLabel) return;
  const filtered = filterMaterialsByFamily(MATERIAL_SYSTEMS, activeFamily);
  countLabel.textContent =
    filtered.length === 1
      ? 'Showing 1 capability'
      : `Showing ${filtered.length} capabilities`;

  grid.innerHTML = filtered
    .map(
      (m) => `
        <article class="work-card">
          <div class="work-card-media">
            <img src="${m.image}" alt="${m.alt}" loading="lazy" referrerpolicy="no-referrer" />
          </div>
          <p class="work-card-meta">${m.family} · ${m.software}</p>
          <h2 class="work-card-title">${m.name}</h2>
          <p class="work-card-desc">${m.summary}</p>
          <div class="work-card-specs">
            <span>${m.focus}</span>
            <span aria-hidden="true">/</span>
            <span>${m.standard}</span>
          </div>
        </article>
      `
    )
    .join('');

  wireImageFallbacks();
}

if (filterBar) {
  filterBar.innerHTML = families
    .map(
      (fam) => `
        <button
          type="button"
          class="filter-btn"
          data-family="${fam}"
          aria-pressed="${fam === activeFamily ? 'true' : 'false'}"
        >
          ${fam}
        </button>
      `
    )
    .join('');

  const buttons = Array.from(filterBar.querySelectorAll<HTMLButtonElement>('.filter-btn'));
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFamily = btn.dataset.family ?? 'All';
      buttons.forEach((b) =>
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
      );
      renderMaterials();
    });
  });
}

renderMaterials();
