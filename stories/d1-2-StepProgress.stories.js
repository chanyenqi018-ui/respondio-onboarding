import { box } from './demo.js';
const { StepProgress } = window.RIO;

export default {
  tags: ['!dev'],
  title: 'Immersive design/StepProgress',
  parameters: { docs: { description: { component: 'Dots plus "Step X of N", shown in the bottom bar. Use it on any screen that is part of a flow.' } } },
};
/* Click a dot to move to that step, so the demo is live. */
const liveProgress = ({ current, total, label }) => {
  let cur = current;
  const wrap = document.createElement('div');
  const draw = () => {
    const p = StepProgress({ current: cur, total, label: label && cur === current ? label : undefined });
    [...p.querySelectorAll('.rio-step-progress__dot')].forEach((d, i) => { d.style.cursor = 'pointer'; d.title = 'Go to step ' + (i + 1); d.onclick = () => { cur = i + 1; draw(); }; });
    wrap.replaceChildren(p);
  };
  draw();
  return wrap;
};
const src = (cur, total, label) => ['<div class="rio-step-progress">', '  <div class="rio-step-progress__dots">…</div>', '  <span class="rio-step-progress__label">' + (label || ('Step ' + cur + ' of ' + total)) + '</span>', '</div>'].join('\n');

export const FirstStep = { name: 'First step', render: () => box('dark', liveProgress({ current: 1, total: 9 }), { width: 'md' }), parameters: { docs: { source: { code: src(1, 9) } } } };
export const MiddleStep = { name: 'Middle step', render: () => box('dark', liveProgress({ current: 5, total: 9 }), { width: 'md' }), parameters: { docs: { source: { code: src(5, 9) } } } };
export const LastStep = { name: 'Last step', render: () => box('dark', liveProgress({ current: 9, total: 9 }), { width: 'md' }), parameters: { docs: { source: { code: src(9, 9) } } } };
export const CustomLabel = { name: 'Custom label', render: () => box('dark', liveProgress({ current: 1, total: 1, label: 'Step 1 of 1 · First channel' }), { width: 'md' }), parameters: { docs: { source: { code: src(1, 1, 'Step 1 of 1 · First channel') } } } };
