import { colourTable, tokenTable } from './foundations.js';

export default {
  tags: ['!dev'],
  title: 'Foundations/Spacing & radius',
  parameters: { docs: { description: { component: 'Spacing steps and corner radii.' } } },
};

const bar = (r) => { const d = document.createElement('i'); d.style.cssText = 'display:block;height:12px;border-radius:3px;background:#1B70FF;width:' + r.value; return d; };
const box = (r) => { const d = document.createElement('i'); d.style.cssText = 'display:block;width:40px;height:28px;border:1.5px solid #1B70FF;background:#F0F5FF;border-radius:' + (r.value.endsWith('999px') ? '999px' : r.value); return d; };
export const Spacing = { render: () => tokenTable([4,8,12,16,24,32,48].map(n => ({ name: 'Space ' + n, token: '--rio-space-' + n, value: n + 'px' })), { preview: bar }) };
export const Radius = { render: () => tokenTable([
  { name: 'Small · Immersive', token: '--rio-radius-sm', value: '4px' },
  { name: 'Default · both designs', token: '--rio-radius', value: '8px' },
  { name: 'Card · Immersive', token: '--rio-radius-card', value: '12px' },
  { name: 'Pill · Immersive', token: '--rio-radius-pill', value: '128px' },
  { name: 'Default · Storytelling', token: '--d2-radius', value: '8px' },
  { name: 'Card · Storytelling', token: '--d2-radius-card', value: '14px' },
  { name: 'Photo · Storytelling', token: '--d2-radius-photo', value: '22px' },
  { name: 'Pill · Storytelling', token: '--d2-radius-pill', value: '999px' },
], { preview: box }) };
