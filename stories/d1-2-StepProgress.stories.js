import { box } from './demo.js';
const { StepProgress } = window.RIO;

export default {
  title: 'Design 1 · Dark/StepProgress',
  parameters: { docs: { description: { component: 'Dots plus "Step X of N", shown in the bottom bar. Use it on any screen that is part of a flow.' } } },
};
const src = (cur, total, label) => ['<div class="rio-step-progress">', '  <div class="rio-step-progress__dots">…</div>', '  <span class="rio-step-progress__label">' + (label || ('Step ' + cur + ' of ' + total)) + '</span>', '</div>'].join('\n');

export const FirstStep = { name: 'First step', render: () => box('dark', StepProgress({ current: 1, total: 9 }), { width: 'md' }), parameters: { docs: { source: { code: src(1, 9) } } } };
export const MiddleStep = { name: 'Middle step', render: () => box('dark', StepProgress({ current: 5, total: 9 }), { width: 'md' }), parameters: { docs: { source: { code: src(5, 9) } } } };
export const LastStep = { name: 'Last step', render: () => box('dark', StepProgress({ current: 9, total: 9 }), { width: 'md' }), parameters: { docs: { source: { code: src(9, 9) } } } };
export const CustomLabel = { name: 'Custom label', render: () => box('dark', StepProgress({ current: 1, total: 1, label: 'Step 1 of 1 · First channel' }), { width: 'md' }), parameters: { docs: { source: { code: src(1, 1, 'Step 1 of 1 · First channel') } } } };
