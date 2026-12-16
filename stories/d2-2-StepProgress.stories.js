import { light, progress, html } from './d2-helpers.js';

export default {
  title: 'Design 2 · Light/StepProgress',
  parameters: { docs: { description: { component: 'Three dots plus "Step X of 3", in the middle of the bottom bar. The current step is a wider blue pill; finished steps are light blue.' } } },
};
const src = (label) => ['<div class="progress">', '  <span class="dots"><i class="dot done"></i><i class="dot active"></i><i class="dot"></i></span>', '  <span>' + label + '</span>', '</div>'].join('\n');
const show = (step, done = false) => light(html(progress(step, done)), { width: 'md' });

export const Step1 = { name: 'Step 1 of 3', render: () => show(1), parameters: { docs: { source: { code: src('Step 1 of 3') } } } };
export const Step2 = { name: 'Step 2 of 3', render: () => show(2), parameters: { docs: { source: { code: src('Step 2 of 3') } } } };
export const Step3 = { name: 'Step 3 of 3', render: () => show(3), parameters: { docs: { source: { code: src('Step 3 of 3') } } } };
export const Done = { name: 'Done', render: () => show(3, true), parameters: { docs: { source: { code: src('Done') } } } };
