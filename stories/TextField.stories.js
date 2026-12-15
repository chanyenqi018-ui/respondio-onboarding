const { TextField } = window.RIO;
const frame = (node) => { const f = document.createElement('div'); f.className = 'sb-frame'; f.style.width = 'min(480px,92vw)'; f.append(node); return f; };
export default {
  title: 'Components/TextField',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Text input. States: default, hover, focus, filled, error, disabled. Search mode adds an icon. Required fields show the error on blur.' } } },
  argTypes: { label: { control: 'text' }, placeholder: { control: 'text' }, value: { control: 'text' }, help: { control: 'text' }, search: { control: 'boolean' }, required: { control: 'boolean' }, disabled: { control: 'boolean' } },
  render: (args) => frame(TextField({ id: 'sb-field', ...args })),
};
export const Default = { args: { label: 'Organization name', placeholder: 'e.g. Acme Support' } };
export const Focus = { args: { label: 'Organization name', placeholder: 'e.g. Acme Support' }, play: async ({ canvasElement }) => canvasElement.querySelector('input').focus() };
export const Filled = { args: { label: 'Organization name', value: 'Kopi Kita Cafe' } };
export const WithHelp = { args: { label: 'Company website', placeholder: 'https://example.com', help: 'Optional. Helps us tailor your workspace.' } };
export const Error = { args: { label: 'Organization name', required: true, error: 'Enter your organization name to continue.' }, play: async ({ canvasElement }) => { canvasElement.querySelector('.rio-text-field').setError('Enter your organization name to continue.'); } };
export const Search = { args: { placeholder: 'Search industries', search: true } };
export const Disabled = { args: { label: 'Organization name', value: 'Kopi Kita Cafe', disabled: true } };
