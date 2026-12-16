import { colourTable, tokenTable } from './foundations.js';

export default {
  tags: ['!dev'],
  title: 'Foundations/Motion',
  parameters: { docs: { description: { component: 'Easing and durations.' } } },
};

export const EasingAndDuration = { name: 'Easing and duration', render: () => tokenTable([
  { name: 'Easing · both designs', token: '--rio-ease', value: 'cubic-bezier(.4,0,.2,1)' },
  { name: 'Easing · Storytelling', token: '--d2-ease', value: 'cubic-bezier(.4, 0, .2, 1)' },
  { name: 'Fast', token: '--rio-fast', value: '.15s' },
  { name: 'Medium', token: '--rio-medium', value: '.25s' },
]) };
