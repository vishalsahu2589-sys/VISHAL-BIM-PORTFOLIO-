import {
  WORKFLOW_MATRIX,
  SOFTWARE_STACK,
  TIMELINE_PHASES,
} from '../lib/portfolio-logic';
import { renderSiteChrome } from '../lib/site-ui';

renderSiteChrome({ activePage: 'practice' });

const lodBody = document.getElementById('lod-table-body');
if (lodBody) {
  lodBody.innerHTML = WORKFLOW_MATRIX.map(
    (row) => `
      <tr>
        <td class="mono" style="font-weight:600; white-space:nowrap;">${row.workflow}</td>
        <td>${row.input}</td>
        <td class="mono">${row.tools}</td>
        <td>${row.output}</td>
      </tr>
    `
  ).join('');
}

const softwareGrid = document.getElementById('software-grid');
if (softwareGrid) {
  softwareGrid.innerHTML = SOFTWARE_STACK.map(
    (item, idx) => `
      <div style="border-top:1px solid var(--hair-dark-strong); padding:20px 0;">
        <p class="mono" style="margin:0 0 8px; font-size:12px; color:var(--accent-dark);">0${idx + 1}</p>
        <h3 style="margin:0; font-family:var(--font-display); font-size:22px; font-weight:500;">${item.name}</h3>
        <p style="margin:8px 0 0; font-size:14.5px; line-height:1.55; color:var(--ink-light-muted);">${item.scope}</p>
      </div>
    `
  ).join('');
}

const phasesList = document.getElementById('practice-phases-list');
if (phasesList) {
  phasesList.innerHTML = TIMELINE_PHASES.map(
    (p) => `
      <article style="display:grid; grid-template-columns:140px minmax(0,1fr) minmax(0,0.85fr); gap:16px 32px; padding:24px 0; border-top:1px solid var(--hair-light); align-items:start;">
        <div>
          <p class="mono" style="margin:0; font-size:13px; font-weight:600; color:var(--ink-dark);">${p.label}</p>
          <p class="mono" style="margin:4px 0 0; font-size:12px; color:var(--accent-light);">${p.tag}</p>
        </div>
        <div>
          <h3 style="margin:0; font-family:var(--font-display); font-size:22px; font-weight:500;">${p.heading}</h3>
          <p style="margin:8px 0 0; font-size:15px; line-height:1.55; color:var(--ink-dark-muted);">${p.body}</p>
        </div>
        <div>
          <p style="margin:0 0 6px; font-size:12px; font-weight:600; color:var(--ink-dark);">Primary Outputs</p>
          <p class="mono" style="margin:0; font-size:12.5px; line-height:1.6; color:var(--ink-dark-muted);">${p.deliverables}</p>
        </div>
      </article>
    `
  ).join('');
}
