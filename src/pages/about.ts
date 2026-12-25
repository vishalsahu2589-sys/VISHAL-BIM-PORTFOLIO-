import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../lib/portfolio-logic';
import { renderSiteChrome } from '../lib/site-ui';

renderSiteChrome({ activePage: 'about' });

const expMount = document.getElementById('experience-list');
if (expMount) {
  expMount.innerHTML = EXPERIENCE.map(
    (exp) => `
      <article style="padding:28px 0; border-top:1px solid var(--hair-light); display:grid; grid-template-columns:220px minmax(0,1fr); gap:16px 40px; align-items:start;">
        <div>
          <p class="mono" style="margin:0; font-size:12.5px; color:var(--accent-light); font-weight:600;">${exp.period}</p>
          <p style="margin:6px 0 0; font-size:14px; color:var(--ink-dark-muted);">${exp.location}</p>
        </div>
        <div>
          <h3 style="margin:0; font-family:var(--font-display); font-size:26px; font-weight:500;">${exp.role}</h3>
          <p style="margin:4px 0 14px; font-size:16px; font-weight:500; color:var(--ink-dark);">${exp.company}</p>
          <ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:8px; color:var(--ink-dark-muted); font-size:15px; line-height:1.55;">
            ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </div>
      </article>
    `
  ).join('');
}

const eduMount = document.getElementById('education-list');
if (eduMount) {
  eduMount.innerHTML = EDUCATION.map(
    (ed) => `
      <tr>
        <td class="mono" style="white-space:nowrap;">${ed.period}</td>
        <td style="font-weight:600;">${ed.degree}</td>
        <td>${ed.institution}</td>
      </tr>
    `
  ).join('');
}

const skillsMount = document.getElementById('skills-summary-grid');
if (skillsMount) {
  skillsMount.innerHTML = SKILL_GROUPS.map(
    (group) => `
      <div style="border-top:1px solid var(--hair-dark-strong); padding-top:20px;">
        <h3 style="margin:0 0 12px; font-size:14px; font-weight:600; color:var(--accent-dark);">${group.title}</h3>
        <p class="mono" style="margin:0; font-size:13px; line-height:1.85; color:var(--ink-light-muted);">
          ${group.items.join(' · ')}
        </p>
      </div>
    `
  ).join('');
}
