import { box, state } from './demo.js';
const { OptionTile, OptionGroup, TextField } = window.RIO;

export default {
  tags: ['!dev'],
  title: 'Immersive design/OptionTile',
  parameters: { docs: { description: { component: 'One choice in a list, single (radio) or multiple (checkbox). Use it when the user picks from a fixed set of answers. Click a tile to select it.' } } },
};

const tileCode = (label, kind, checked, extra = '') => [
  '<button type="button" class="rio-option-tile' + extra + '" role="' + (kind === 'multi' ? 'checkbox' : 'radio') + '" aria-checked="' + checked + '">',
  '  <span class="rio-option-tile__mark"></span>',
  '  <span class="rio-option-tile__label">' + label + '</span>',
  '</button>'].join('\n');

const refocus = (wrap, v) => { const t = [...wrap.querySelectorAll('.rio-option-tile')].find((x) => x.dataset.label === v); if (t) { t.tabIndex = 0; t.focus({ preventScroll: true }); } };

/* Interactive single choice */
const singleGroup = (opts, initial) => {
  let sel = initial;
  const wrap = document.createElement('div');
  const draw = () => {
    wrap.replaceChildren(OptionGroup({ kind: 'single', ariaLabel: 'Options', children: opts.map((o) =>
      OptionTile({ label: o, kind: 'single', selected: sel === o, onSelect: (v) => { sel = v; draw(); refocus(wrap, v); } })) }));
  };
  draw();
  return wrap;
};
/* Interactive multiple choice */
const multiGroup = (opts, initial) => {
  let sel = [...initial];
  const wrap = document.createElement('div');
  const draw = () => {
    wrap.replaceChildren(OptionGroup({ kind: 'multi', cols: 2, ariaLabel: 'Goals', children: opts.map((o) =>
      OptionTile({ label: o, kind: 'multi', selected: sel.includes(o), onSelect: (v) => { sel = sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v]; draw(); refocus(wrap, v); } })) }));
  };
  draw();
  return wrap;
};

const OPTS = ['Customer support', 'Booking appointments', 'Sending quotations'];

export const Default = {
  render: () => box('dark', singleGroup(OPTS, ''), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Customer support', 'single', false) } } },
};
export const Selected = {
  render: () => box('dark', singleGroup(OPTS, 'Customer support'), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Customer support', 'single', true) } } },
};
export const MultiSelect = {
  name: 'Multi-select',
  render: () => box('dark', multiGroup(['Assist with online checkout', 'Booking appointments', 'Customer support', 'Receive payment'], ['Booking appointments']), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Booking appointments', 'multi', true) } } },
};
export const Hover = {
  render: () => state(box('dark', singleGroup(OPTS, ''), { width: 'md' }), '.rio-option-tile:nth-child(2)', 'is-hover'),
  parameters: { docs: { source: { code: ['.rio-option-tile:hover {', '  background: var(--rio-surface-hover);', '  border-color: var(--rio-border-hover);', '}'].join('\n') } } },
};
export const Focus = {
  render: () => state(box('dark', OptionTile({ label: 'Customer support', kind: 'single' }), { width: 'md' }), '.rio-option-tile', 'is-focus'),
  parameters: { docs: { source: { code: '/* Keyboard focus shows the focus ring. Arrow keys move between tiles inside an OptionGroup. */' } } },
};
export const Disabled = {
  render: () => box('dark', OptionTile({ label: 'Not available yet', kind: 'single', disabled: true }), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Not available yet', 'single', false).replace('role=', 'aria-disabled="true" role=') } } },
};
export const WideWithMeta = {
  name: 'Wide, with a second line',
  render: () => {
    let sel = 'Telegram';
    const wrap = document.createElement('div');
    const opts = [{ label: 'Website Live Chat', meta: '~2 min · Paste 1 script' }, { label: 'Telegram', meta: '~5 min · Needs BotFather token' }];
    const draw = () => { wrap.replaceChildren(OptionGroup({ kind: 'single', ariaLabel: 'Channel', children: opts.map((o) =>
      OptionTile({ label: o.label, meta: o.meta, kind: 'single', wide: true, selected: sel === o.label, onSelect: (v) => { sel = v; draw(); refocus(wrap, v); } })) })); };
    draw();
    return box('dark', wrap, { width: 'md' });
  },
  parameters: { docs: { source: { code: [
    '<button type="button" class="rio-option-tile is-wide" role="radio" aria-checked="false">',
    '  <span class="rio-option-tile__mark"></span>',
    '  <span class="rio-option-tile__text">',
    '    <span class="rio-option-tile__label">Website Live Chat</span>',
    '    <span class="rio-option-tile__meta">~2 min · Paste 1 script</span>',
    '  </span>',
    '</button>'].join('\n') } } },
};

export const NoAnswer = {
  name: 'Error: Next with no answer',
  render: () => { const w = singleGroup(OPTS, ''); const t = document.createElement('div'); t.setAttribute('role', 'status'); t.style.cssText = 'display:inline-block;margin-top:16px;padding:10px 16px;border-radius:8px;background:#1C1D21;color:#fff;font-size:13px;font-weight:500'; t.textContent = 'Choose an answer to continue.'; const b = document.createElement('div'); b.style.textAlign = 'center'; b.append(w, t); return box('dark', b, { width: 'md' }); },
  parameters: { docs: { source: { code: '<div class="toast show" role="status">Choose an answer to continue.</div>' } } },
};
export const Other = {
  name: 'Other, with "Please specify"',
  render: () => { const w = document.createElement('div'); const tf = TextField({ id: 'd1-other', label: null, placeholder: 'Please specify' }); tf.classList.add('other-wrap'); tf.input.setAttribute('aria-label', 'Please specify');
    w.append(OptionGroup({ kind: 'single', cols: 2, ariaLabel: 'Industry', children: ['Healthcare', 'Education', 'Real Estate', 'Other'].map((o) => OptionTile({ label: o, kind: 'single', selected: o === 'Other' })) }), tf); return box('dark', w, { width: 'md' }); },
  parameters: { docs: { source: { code: tileCode('Other', 'single', true) + '\n<div class="rio-text-field other-wrap">\n  <input class="rio-text-field__input" placeholder="Please specify" aria-label="Please specify">\n</div>' } } },
};
