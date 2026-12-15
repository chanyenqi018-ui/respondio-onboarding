const { OptionTile, OptionGroup } = window.RIO;
const frame = (node) => { const f = document.createElement('div'); f.className = 'sb-frame'; f.append(node); return f; };
export default {
  title: 'Components/OptionTile',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Single (radio) or multi (checkbox) choice tile. States: default, hover, focus, selected, disabled. Use inside OptionGroup for keyboard arrows.' } } },
  argTypes: { label: { control: 'text' }, meta: { control: 'text' }, kind: { control: 'inline-radio', options: ['single', 'multi'] }, selected: { control: 'boolean' }, disabled: { control: 'boolean' }, wide: { control: 'boolean' }, compact: { control: 'boolean' } },
  render: (args) => frame(OptionTile(args)),
};
export const Default = { args: { label: 'Customer support', kind: 'single', selected: false } };
export const Hover = { args: { label: 'Customer support', kind: 'single' }, parameters: { pseudo: { hover: true } }, play: async ({ canvasElement }) => { canvasElement.querySelector('.rio-option-tile').style.cssText = 'background:var(--rio-surface-hover);border-color:var(--rio-border-hover)'; } };
export const Focus = { args: { label: 'Customer support', kind: 'single' }, play: async ({ canvasElement }) => { const t = canvasElement.querySelector('.rio-option-tile'); t.tabIndex = 0; t.focus(); } };
export const Selected = { args: { label: 'Customer support', kind: 'single', selected: true } };
export const MultiSelected = { args: { label: 'Booking appointments', kind: 'multi', selected: true } };
export const Disabled = { args: { label: 'Not available yet', kind: 'single', disabled: true } };
export const WideWithMeta = { args: { label: 'Website Live Chat', meta: '~2 min · Paste 1 script', kind: 'single', wide: true } };
export const Compact = { args: { label: '11–50', kind: 'single', compact: true, selected: true } };
export const GroupTwoColumns = {
  render: () => { let sel = 'Owner'; const opts = ['Owner', 'Founder / Executive', 'Director / VP', 'Manager'];
    const draw = () => OptionGroup({ kind: 'single', cols: 2, ariaLabel: 'Role', children: opts.map((o) => OptionTile({ label: o, selected: sel === o, onSelect: (v) => { sel = v; wrap.replaceChildren(draw()); } })) });
    const wrap = frame(draw()); return wrap; },
};
