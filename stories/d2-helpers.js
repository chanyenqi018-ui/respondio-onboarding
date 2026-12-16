import { box, html } from './demo.js';
export { html };

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Pill chip, same markup as screens/design2-alternative/index.html */
export const chip = (label, { kind = 'single', checked = false, hover = false } = {}) =>
  '<button type="button" class="chip' + (hover ? ' is-hover' : '') + '" role="' + (kind === 'multi' ? 'checkbox' : 'radio') + '" aria-checked="' + checked + '" data-kind="' + kind + '" data-val="' + esc(label) + '"><span class="mk-dot" aria-hidden="true"></span><span>' + esc(label) + '</span></button>';

export const chipGroup = (labels, { kind = 'single', selected = [], hover = '' } = {}) =>
  html('<div class="chips" role="' + (kind === 'multi' ? 'group' : 'radiogroup') + '">' + labels.map((l) => chip(l, { kind, checked: selected.includes(l), hover: hover === l })).join('') + '</div>');

/* Click a chip to select it (single) or toggle it (multi), like Storytelling design. */
export const bindChips = (root) => {
  root.querySelectorAll('.chip[data-kind]').forEach((c) => {
    c.addEventListener('click', () => {
      const kind = c.getAttribute('data-kind');
      const on = c.getAttribute('aria-checked') === 'true';
      if (kind === 'multi') { c.setAttribute('aria-checked', String(!on)); return; }
      c.parentNode.querySelectorAll('.chip').forEach((o) => o.setAttribute('aria-checked', 'false'));
      c.setAttribute('aria-checked', String(!on));
    });
  });
  return root;
};

export const field = ({ id, label, placeholder = '', value = '', error = '', optional = false }) =>
  '<div class="field' + (error ? ' is-error' : '') + '"><label for="' + id + '">' + label + (optional ? '<span class="opt-tag">Optional</span>' : '') + '</label>' +
  '<input id="' + id + '" type="text" placeholder="' + esc(placeholder) + '" value="' + esc(value) + '" autocomplete="off"><p class="err">' + error + '</p></div>';

export const search = (id) =>
  '<div class="search"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>' +
  '<input id="' + id + '" type="text" placeholder="Search industries" aria-label="Search industries" autocomplete="off"></div>';

export const progress = (step, done = false) => {
  let dots = '';
  for (let i = 1; i <= 3; i++) dots += '<i class="dot' + (done || i < step ? ' done' : i === step ? ' active' : '') + '"></i>';
  return '<div class="progress" role="group" aria-label="' + (done ? 'All 3 steps complete' : 'Step ' + step + ' of 3') + '"><span class="dots" aria-hidden="true">' + dots + '</span><span>' + (done ? 'Done' : 'Step ' + step + ' of 3') + '</span></div>';
};

export const actionbar = ({ step = 1, done = false, nextDisabled = false }) => {
  if (done) return html('<footer class="actionbar"><div class="ab-left"><button type="button" class="btn btn-ghost">← Back</button></div>' + progress(3, true) + '<div class="ab-right"></div></footer>');
  const right = step === 2
    ? '<button type="button" class="btn btn-primary">Next →</button>'
    : step === 3
    ? '<button type="button" class="btn btn-primary">Get started →</button>'
    : '<button type="button" class="btn btn-primary"' + (nextDisabled ? ' disabled' : '') + '>Next →</button>';
  return html('<footer class="actionbar"><div class="ab-left"><button type="button" class="btn btn-ghost' + (step === 1 ? ' hidden' : '') + '">← Back</button></div>' + progress(step) + '<div class="ab-right">' + right + '</div>' + (step === 1 ? '<p class="signin">Have an account? <a href="https://app.respond.io/user/login" target="_blank" rel="noopener">Sign in</a></p>' : '') + '</footer>');
};

export const light = (node, opts) => box('light', node, opts);
