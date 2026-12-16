import { box, state } from './demo.js';
const { ActionBar } = window.RIO;

export default {
  tags: ['!dev'],
  title: 'Immersive design/ActionBar',
  parameters: { docs: { description: { component: 'The bottom bar of every flow screen: Back on the left, StepProgress in the middle, the main action on the right. Use it as the footer of each step.' } } },
};
const flash = (e) => { const b = e.currentTarget; if (b.getAttribute('aria-disabled') === 'true') return; b.animate([{ transform: 'scale(.96)' }, { transform: 'none' }], { duration: 180 }); };
const bar = (args) => {
  const live = { ...args, right: args.right.map((r) => ({ ...r, onClick: flash })) };
  if (args.back) live.back = { ...args.back, onClick: flash };
  return box('dark', ActionBar(live), { bar: true });
};
const code = (left, right) => ['<footer class="rio-action-bar">', '  <div class="rio-action-bar__left">' + left + '</div>', '  <div class="rio-step-progress">…</div>', '  <div class="rio-action-bar__right">' + right + '</div>', '</footer>'].join('\n');
const back = '<button class="rio-btn rio-btn--ghost">← Back</button>';

export const FirstStep = {
  name: 'First step (Next disabled, Sign in)',
  render: () => { const b = bar({ back: null, progress: { current: 1, total: 9 }, right: [{ label: 'Next →', variant: 'primary', disabled: true, onClick: flash }] }); b.querySelector('.rio-action-bar').insertAdjacentHTML('beforeend', '<p class="signin">Have an account? <a href="https://app.respond.io/user/login" target="_blank" rel="noopener">Sign in</a></p>'); return b; },
  parameters: { docs: { source: { code: code('', '<button class="rio-btn rio-btn--primary" aria-disabled="true">Next →</button>').replace('</footer>', '  <p class="signin">Have an account? <a href="https://app.respond.io/user/login">Sign in</a></p>\n</footer>') } } },
};
export const Next = {
  render: () => bar({ back: { label: '← Back', onClick: flash }, progress: { current: 4, total: 9 }, right: [{ label: 'Next →', variant: 'primary', onClick: flash }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--primary">Next →</button>') } } },
};
export const Hover = {
  render: () => state(bar({ back: { label: '← Back', onClick: flash }, progress: { current: 4, total: 9 }, right: [{ label: 'Next →', variant: 'primary', onClick: flash }] }), '.rio-btn', 'is-hover'),
  parameters: { docs: { source: { code: '.rio-btn--primary:hover {\n  background: var(--rio-primary-hover);\n}\n.rio-btn--ghost:hover {\n  background: var(--rio-fill-08);\n}' } } },
};
export const GetStarted = {
  name: 'Get started (last step)',
  render: () => bar({ back: { label: '← Back', onClick: flash }, progress: { current: 9, total: 9 }, right: [{ label: 'Get started →', variant: 'primary', onClick: flash }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--primary">Get started →</button>') } } },
};
export const Loading = {
  render: () => bar({ back: { label: '← Back', onClick: flash }, progress: { current: 9, total: 9 }, right: [{ label: 'Get started →', variant: 'primary', loading: true, onClick: flash }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--primary" aria-busy="true">Get started →</button>') } } },
};
export const TwoActions = {
  name: 'Two actions',
  render: () => bar({ back: { label: '← Back', onClick: flash }, progress: { current: 1, total: 1, label: 'Step 1 of 1 · First channel' }, right: [{ label: 'Skip for now', variant: 'secondary', onClick: flash }, { label: 'Connect →', variant: 'primary', disabled: true, onClick: flash }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--secondary">Skip for now</button>\n    <button class="rio-btn rio-btn--primary" aria-disabled="true">Connect →</button>') } } },
};
