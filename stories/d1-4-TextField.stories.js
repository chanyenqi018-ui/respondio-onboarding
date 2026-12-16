import { box, state } from './demo.js';
const { TextField } = window.RIO;

export default {
  tags: ['!dev'],
  title: 'Immersive design/TextField',
  parameters: { docs: { description: { component: 'A short text input for a name, website, phone number or search. Use it when the user types an answer. You can type in every demo.' } } },
};
let n = 0;
const f = (props) => box('dark', TextField({ id: 'd1-tf-' + (++n), ...props }), { width: 'sm' });
const code = (attrs, label) => (label ? '<label class="rio-text-field__label">' + label + '</label>\n' : '') + '<input class="rio-text-field__input" type="text" ' + attrs + '>';

export const Default = { render: () => f({ label: 'Organization name', placeholder: 'e.g. Acme Support' }), parameters: { docs: { source: { code: code('placeholder="e.g. Acme Support"', 'Organization name') } } } };
export const Filled = { render: () => f({ label: 'Organization name', value: 'Kopi Kita Cafe' }), parameters: { docs: { source: { code: code('value="Kopi Kita Cafe"', 'Organization name') } } } };
export const Hover = { render: () => state(f({ label: 'Organization name', placeholder: 'e.g. Acme Support' }), '.rio-text-field__input', 'is-hover'), parameters: { docs: { source: { code: '.rio-text-field__input:hover {\n  border-color: var(--rio-border-hover);\n}' } } } };
export const Focus = { render: () => state(f({ label: 'Organization name', placeholder: 'e.g. Acme Support' }), '.rio-text-field__input', 'is-focus'), parameters: { docs: { source: { code: '.rio-text-field__input:focus {\n  border-color: var(--rio-focus);\n}' } } } };
export const WithHelp = { name: 'With help text', render: () => f({ label: 'Company website', placeholder: 'https://example.com', help: 'Optional. Helps us tailor your workspace.' }), parameters: { docs: { source: { code: code('placeholder="https://example.com"', 'Company website') + '\n<p class="rio-text-field__msg">Optional. Helps us tailor your workspace.</p>' } } } };
export const Error = {
  render: () => { const b = f({ label: 'Organization name', required: true }); b.querySelector('.rio-text-field').setError('Enter your organization name to continue.'); return b; },
  parameters: { docs: { source: { code: '<div class="rio-text-field is-error">\n  …\n  <p class="rio-text-field__msg">Enter your organization name to continue.</p>\n</div>' } } },
};
export const Search = { render: () => f({ placeholder: 'Search industries', search: true }), parameters: { docs: { source: { code: '<div class="rio-text-field rio-text-field--search">\n  <svg class="rio-text-field__icon">…</svg>\n  <input class="rio-text-field__input" placeholder="Search industries">\n</div>' } } } };
export const Disabled = { render: () => f({ label: 'Organization name', value: 'Kopi Kita Cafe', disabled: true }), parameters: { docs: { source: { code: code('value="Kopi Kita Cafe" disabled', 'Organization name') } } } };
