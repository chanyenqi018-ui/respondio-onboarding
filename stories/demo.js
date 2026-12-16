/* Shared helpers for the docs pages. */
export const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else e.setAttribute(k, v);
  }
  kids.flat().forEach((c) => { if (c == null) return; e.append(c.nodeType ? c : document.createTextNode(c)); });
  return e;
};

/* A demo box. theme: 'dark' (Immersive design) or 'light' (Storytelling design). */
export const box = (theme, node, { width = 'lg', bar = false } = {}) => {
  const b = el('div', { class: 'sb-demo sb-demo--' + theme + (bar ? ' sb-demo--bar' : '') });
  if (theme === 'light') node = el('div', { class: 'd2 sb-w-' + width }, node);
  else if (!bar) node = el('div', { class: 'sb-w-' + width }, node);
  b.append(node);
  return b;
};

export const html = (markup) => { const d = el('div'); d.innerHTML = markup.trim(); return d.firstElementChild; };

/* Short props table (markdown), added under the component description. */
const TICK = String.fromCharCode(96);
export const propsTable = (rows) => ['', '| Prop | What it does |', '|---|---|', ...rows.map(([p, d]) => '| ' + TICK + p + TICK + ' | ' + d + ' |')].join('\n');

/* Shows hover or focus without a mouse: copies the real :hover / :focus CSS rules into .is-hover / .is-focus. */
function copyStateRules() {
  if (document.getElementById('sb-states')) return;
  const out = [];
  [...document.styleSheets].forEach((sheet) => {
    let rules = [];
    try { rules = [...sheet.cssRules]; } catch (e) { return; /* cross-origin font sheet */ }
    rules.forEach((r) => {
      const sel = r.selectorText || '';
      if (/rio-|\.d2/.test(sel) && /:(hover|focus)/.test(sel)) out.push(sel.replace(/:(hover|focus)(-visible)?(?![-\w])/g, '.is-$1') + '{' + r.style.cssText + '}');
    });
  });
  const style = el('style', { id: 'sb-states' });
  style.textContent = out.join('\n');
  document.head.append(style);
}
export const state = (node, selector, cls) => {
  copyStateRules();
  [node, ...node.querySelectorAll('*')].filter((n) => n.matches(selector)).forEach((n) => n.classList.add(cls));
  return node;
};
