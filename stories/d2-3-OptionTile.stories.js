import { light, chipGroup, bindChips, chip } from './d2-helpers.js';
import { state } from './demo.js';

export default {
  tags: ['!dev'],
  title: 'Storytelling design/OptionTile',
  parameters: { docs: { description: { component: 'Storytelling design does not use tiles. It uses small pill chips (28px tall, fully rounded) for every choice, single or multiple. Click a chip to select it.' } } },
};
const SIZES = ['1–10', '11–50', '51–250', '251–1,000'];

export const Default = {
  render: () => light(bindChips(chipGroup(SIZES)), { width: 'md' }),
  parameters: { docs: { source: { code: chip('1–10') } } },
};
export const Hover = {
  render: () => state(light(bindChips(chipGroup(SIZES)), { width: 'md' }), '.chip:nth-child(2)', 'is-hover'),
  parameters: { docs: { source: { code: '.chip:hover {\n  border-color: #9FABB9;\n  background: #F1F4F8;\n}' } } },
};
export const Focus = {
  render: () => state(light(bindChips(chipGroup(SIZES)), { width: 'md' }), '.chip:nth-child(2)', 'is-focus'),
  parameters: { docs: { source: { code: '.d2 :focus-visible {\n  outline: 2px solid var(--blue);\n  outline-offset: 2px;\n}' } } },
};
export const Selected = {
  render: () => light(bindChips(chipGroup(SIZES, { selected: ['11–50'] })), { width: 'md' }),
  parameters: { docs: { source: { code: chip('11–50', { checked: true }) } } },
};
export const MultiSelect = {
  name: 'Multi-select',
  render: () => light(bindChips(chipGroup(['Assist with online checkout', 'Booking appointments', 'Customer support', 'Receive payment'], { kind: 'multi', selected: ['Booking appointments'] })), { width: 'md' }),
  parameters: { docs: { source: { code: chip('Booking appointments', { kind: 'multi', checked: true }) } } },
};
