/* Foundations pages: tokens from tokens/tokens.css (Immersive design) and brand-system/design2 (Storytelling design). */
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

function copyBtn(value) {
  const b = el('button', 'fnd-copy', 'Copy');
  b.type = 'button';
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(value); } catch (e) { const t = document.createElement('textarea'); t.value = value; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
    b.textContent = 'Copied';
    setTimeout(() => { b.textContent = 'Copy'; }, 1500);
  };
  return b;
}

export function colourTable(groups) {
  const root = el('div', 'fnd');
  for (const [title, rows] of groups) {
    root.append(el('h3', 'fnd-h', title));
    const grid = el('div', 'fnd-grid');
    for (const [name, token, value] of rows) {
      const card = el('div', 'fnd-swatch');
      const chip = el('div', 'fnd-chip'); chip.style.background = value;
      const info = el('div', 'fnd-info');
      info.append(el('div', 'fnd-name', name), el('code', 'fnd-token', token), el('code', 'fnd-value', value));
      card.append(chip, info, copyBtn(value));
      grid.append(card);
    }
    root.append(grid);
  }
  return root;
}

export function tokenTable(rows, { preview } = {}) {
  const root = el('div', 'fnd');
  const table = el('table', 'fnd-table');
  const thead = el('thead'); const hr = el('tr');
  for (const h of preview ? ['Name', 'Token', 'Value', 'Preview', ''] : ['Name', 'Token', 'Value', '']) hr.append(el('th', null, h));
  thead.append(hr); table.append(thead);
  const tb = el('tbody');
  for (const row of rows) {
    const tr = el('tr');
    tr.append(el('td', null, row.name), Object.assign(el('td'), { innerHTML: '' }));
    tr.children[1].append(el('code', null, row.token));
    const v = el('td'); v.append(el('code', null, row.value)); tr.append(v);
    if (preview) { const p = el('td'); p.append(preview(row)); tr.append(p); }
    const c = el('td'); c.append(copyBtn(row.value)); tr.append(c);
    tb.append(tr);
  }
  table.append(tb); root.append(table);
  return root;
}
