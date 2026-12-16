import { light, field, search, html } from './d2-helpers.js';
import { state } from './demo.js';

export default {
  tags: ['!dev'],
  title: 'Storytelling design/TextField',
  parameters: { docs: { description: { component: 'A text input with an 8px radius and a label above it. Storytelling design uses it for the organization name, website, search and phone number. You can type in every demo.' } } },
};
const f = (o) => light(html(field(o)), { width: 'sm' });

export const Default = { render: () => f({ id: 'd2-tf-1', label: 'Organization name', placeholder: 'e.g. Acme Support' }), parameters: { docs: { source: { code: field({ id: 'org', label: 'Organization name', placeholder: 'e.g. Acme Support' }) } } } };
export const Filled = { render: () => f({ id: 'd2-tf-2', label: 'Organization name', value: 'Kopi Kita Cafe' }), parameters: { docs: { source: { code: field({ id: 'org', label: 'Organization name', value: 'Kopi Kita Cafe' }) } } } };
export const Hover = { render: () => state(f({ id: 'd2-tf-7', label: 'Organization name', placeholder: 'e.g. Acme Support' }), 'input', 'is-hover'), parameters: { docs: { source: { code: '.field input:hover {\n  border-color: #A9B5C3;\n}' } } } };
export const Focus = { render: () => state(f({ id: 'd2-tf-3', label: 'Organization name', placeholder: 'e.g. Acme Support' }), 'input', 'is-focus'), parameters: { docs: { source: { code: '.field input:focus {\n  border-color: var(--blue);\n  box-shadow: 0 0 0 3px rgba(26, 110, 255, .16);\n}' } } } };
export const Optional = { name: 'Optional', render: () => f({ id: 'd2-tf-4', label: 'Company website', placeholder: 'https://example.com', optional: true }), parameters: { docs: { source: { code: field({ id: 'website', label: 'Company website', placeholder: 'https://example.com', optional: true }) } } } };
export const Error = { name: 'Error: required field empty', render: () => f({ id: 'd2-tf-5', label: 'Organization name', placeholder: 'e.g. Acme Support', error: 'Enter your organization name to continue.' }), parameters: { docs: { source: { code: field({ id: 'org', label: 'Organization name', placeholder: 'e.g. Acme Support', error: 'Enter your organization name to continue.' }).replace('class="field"', 'class="field is-error"') } } } };
const phoneErr = '<div class="field is-error"><label>What is your phone number?<span class="opt-tag">Optional</span></label><div class="phone"><select aria-label="Country code"><option>🇲🇾 +60</option><option>🇸🇬 +65</option></select><input type="tel" aria-label="Phone number" value="3423" aria-invalid="true"></div><p class="err">Enter a valid phone number, or leave it empty.</p></div>';
export const WrongPhone = { name: 'Error: wrong phone number', render: () => light(html(phoneErr), { width: 'sm' }), parameters: { docs: { source: { code: phoneErr } } } };
const letterErr = phoneErr.replace('value="3423"', 'value="abc"').replace('Enter a valid phone number, or leave it empty.', 'Use numbers only, or leave it empty.');
export const PhoneLetters = { name: 'Error: letters in phone number', render: () => light(html(letterErr), { width: 'sm' }), parameters: { docs: { source: { code: letterErr } } } };
const webErr = { id: 'd2-tf-8', label: 'Company website', value: 'kopikita', optional: true, error: 'Enter a website like example.com, or leave it empty.' };
export const WrongWebsite = { name: 'Error: wrong website', render: () => f(webErr), parameters: { docs: { source: { code: field(webErr) } } } };
export const Search = { render: () => light(html(search('d2-tf-6')), { width: 'sm' }), parameters: { docs: { source: { code: search('indSearch') } } } };
export const Phone = {
  name: 'Phone with country code',
  render: () => light(html('<div class="field"><label>What is your phone number?<span class="opt-tag">Optional</span></label><div class="phone"><select aria-label="Country code"><option>🇲🇾 +60</option><option>🇸🇬 +65</option></select><input type="tel" aria-label="Phone number" placeholder="12 345 6789"></div>' +
    '<p class="privacy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>We won\'t share your phone number with anyone.</span></p></div>'), { width: 'sm' }),
  parameters: { docs: { source: { code: ['<div class="phone">', '  <select aria-label="Country code">…</select>', '  <input type="tel" aria-label="Phone number" placeholder="12 345 6789">', '</div>', '<p class="privacy">…We won\'t share your phone number with anyone.</p>'].join('\n') } } },
};
