import { validateInquiry } from '../lib/portfolio-logic';
import { renderSiteChrome } from '../lib/site-ui';

renderSiteChrome({ activePage: 'inquiries' });

const form = document.getElementById('inquiry-form') as HTMLFormElement | null;
const confirmBox = document.getElementById('inquiry-confirmation');
const confirmSummary = document.getElementById('inquiry-confirm-summary');
const resetBtn = document.getElementById('inquiry-reset-btn');

const errorFields = ['name', 'email', 'typology', 'lodTarget', 'brief'] as const;

function clearErrors() {
  errorFields.forEach((field) => {
    const errEl = document.getElementById(`err-${field}`);
    if (errEl) errEl.textContent = '';
    const input = document.getElementById(`field-${field}`);
    if (input) input.removeAttribute('aria-invalid');
  });
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const name = (document.getElementById('field-name') as HTMLInputElement).value;
  const email = (document.getElementById('field-email') as HTMLInputElement).value;
  const company = (document.getElementById('field-company') as HTMLInputElement).value;
  const typology = (document.getElementById('field-typology') as HTMLSelectElement).value;
  const lodTarget = (document.getElementById('field-lodTarget') as HTMLSelectElement).value;
  const timeline = (document.getElementById('field-timeline') as HTMLInputElement).value;
  const area = (document.getElementById('field-area') as HTMLInputElement).value;
  const brief = (document.getElementById('field-brief') as HTMLTextAreaElement).value;

  const result = validateInquiry({
    name,
    email,
    company,
    typology,
    lodTarget,
    timeline,
    area,
    brief,
  });

  if (!result.valid) {
    let firstInvalid: HTMLElement | null = null;
    Object.entries(result.errors).forEach(([key, msg]) => {
      const errEl = document.getElementById(`err-${key}`);
      if (errEl) errEl.textContent = msg;
      const input = document.getElementById(`field-${key}`);
      if (input) {
        input.setAttribute('aria-invalid', 'true');
        if (!firstInvalid) firstInvalid = input;
      }
    });
    (firstInvalid as HTMLElement | null)?.focus();
    return;
  }

  if (confirmBox && confirmSummary) {
    const refCode = `VS-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    confirmSummary.innerHTML = `
      <p class="mono" style="margin:0 0 12px; font-size:12.5px; color:var(--accent-light);">Reference ${refCode}</p>
      <h2 style="margin:0 0 12px; font-family:var(--font-display); font-size:28px; font-weight:500;">Message received</h2>
      <p style="margin:0 0 20px; color:var(--ink-dark-muted); max-width:58ch;">
        Thank you, ${name.trim()}. You can also reach Vishal Sahu directly at <strong>vishal.sahu0411@gmail.com</strong> or <strong>+91 8384060644</strong>.
      </p>
      <div style="border-top:1px solid var(--hair-light); padding-top:16px; display:grid; grid-template-columns:repeat(auto-fit, minmax(180px,1fr)); gap:16px; font-family:var(--font-mono); font-size:12.5px;">
        <div><strong>Email:</strong><br />${email.trim()}</div>
        <div><strong>Service:</strong><br />${typology}</div>
        <div><strong>Workflow:</strong><br />${lodTarget}</div>
        ${area.trim() ? `<div><strong>Project Scale:</strong><br />${area.trim()}</div>` : ''}
      </div>
    `;
    form.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
  }
});

resetBtn?.addEventListener('click', () => {
  form?.reset();
  clearErrors();
  if (form && confirmBox) {
    confirmBox.hidden = true;
    form.hidden = false;
    (document.getElementById('field-name') as HTMLElement | null)?.focus();
  }
});
