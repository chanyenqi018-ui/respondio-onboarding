import { light, actionbar } from './d2-helpers.js';
import { state } from './demo.js';
const live = (node) => { node.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { if (!b.disabled) b.animate([{ transform: 'scale(.96)' }, { transform: 'none' }], { duration: 180 }); })); return node; };

export default {
  tags: ['!dev'],
  title: 'Storytelling design/ActionBar',
  parameters: { docs: { description: { component: 'The bottom bar of Storytelling design: Back on the left, the 3-dot progress in the middle, and the main action on the right. Back is hidden on step 1.' } } },
};
const code = (left, mid, right) => ['<footer class="actionbar">', '  <div class="ab-left">' + left + '</div>', '  ' + mid, '  <div class="ab-right">' + right + '</div>', '</footer>'].join('\n');
const back = '<button type="button" class="btn btn-ghost">← Back</button>';

export const Step1Empty = {
  name: 'Step 1 (Next disabled, Sign in)',
  render: () => light(live(actionbar({ step: 1, nextDisabled: true })), { bar: true }),
  parameters: { docs: { source: { code: code('<button type="button" class="btn btn-ghost hidden">← Back</button>', '<div class="progress">…Step 1 of 3…</div>', '<button type="button" class="btn btn-primary" disabled>Next →</button>').replace('</footer>', '<p class="signin">Have an account? <a href="https://app.respond.io/user/login">Sign in</a></p>\n</footer>') } } },
};
export const Step2 = {
  name: 'Step 2 (Back + Next)',
  render: () => light(live(actionbar({ step: 2 })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Step 2 of 3…</div>', '<button type="button" class="btn btn-primary">Next →</button>') } } },
};
export const Hover = {
  render: () => state(light(live(actionbar({ step: 2 })), { bar: true }), '.btn', 'is-hover'),
  parameters: { docs: { source: { code: '.btn-primary:hover {\n  background: var(--blue-hover);\n}\n.btn-ghost:hover {\n  background: #F4F6F9;\n}' } } },
};
export const Step3 = {
  name: 'Step 3 (Get started)',
  render: () => light(live(actionbar({ step: 3 })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Step 3 of 3…</div>', '<button type="button" class="btn btn-primary">Get started →</button>') } } },
};
export const Done = {
  name: 'Done',
  render: () => light(live(actionbar({ done: true })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Done…</div>', '') } } },
};
