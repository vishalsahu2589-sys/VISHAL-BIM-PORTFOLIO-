import {
  PROJECTS,
  filterProjectsByCategory,
  getProjectCategories,
} from '../lib/portfolio-logic';
import { renderSiteChrome, wireImageFallbacks } from '../lib/site-ui';

renderSiteChrome({ activePage: 'work' });

const filterBar = document.getElementById('work-filter-bar');
const grid = document.getElementById('work-grid');
const countLabel = document.getElementById('work-count');

const categories = getProjectCategories(PROJECTS);
let activeCategory = 'All';

function renderGrid() {
  if (!grid || !countLabel) return;
  const filtered = filterProjectsByCategory(PROJECTS, activeCategory);
  countLabel.textContent =
    filtered.length === 1
      ? 'Showing 1 project workflow'
      : `Showing ${filtered.length} project workflows`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="page-lead">No workflows found in this category.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
        <a href="./case-study.html?project=${encodeURIComponent(p.slug)}" class="work-card">
          <div class="work-card-media">
            <img src="${p.image}" alt="${p.name} — ${p.tag}" loading="lazy" referrerpolicy="no-referrer" />
          </div>
          <p class="work-card-meta">${p.typology} · ${p.location} · ${p.year}</p>
          <h2 class="work-card-title">${p.name}</h2>
          <p class="work-card-desc">${p.summary}</p>
          <div class="work-card-specs">
            <span>${p.role}</span>
            <span aria-hidden="true">/</span>
            <span>${p.standard}</span>
          </div>
        </a>
      `
    )
    .join('');

  wireImageFallbacks();
}

if (filterBar) {
  filterBar.innerHTML = categories
    .map(
      (cat) => `
        <button
          type="button"
          class="filter-btn"
          data-category="${cat}"
          aria-pressed="${cat === activeCategory ? 'true' : 'false'}"
        >
          ${cat}
        </button>
      `
    )
    .join('');

  const buttons = Array.from(filterBar.querySelectorAll<HTMLButtonElement>('.filter-btn'));
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category ?? 'All';
      buttons.forEach((b) =>
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
      );
      renderGrid();
    });
  });
}

renderGrid();
