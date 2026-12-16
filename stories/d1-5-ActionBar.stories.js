import { box } from './demo.js';
const { ActionBar } = window.RIO;

export default {
  title: 'Design 1 · Dark/ActionBar',
  parameters: { docs: { description: { component: 'The bottom bar of every flow screen: Back on the left, StepProgress in the middle, the main action on the right. Use it as the footer of each step.' } } },
};
const noop = () => {};
const bar = (args) => box('dark', ActionBar(args), { bar: true });
const code = (left, right) => ['<footer class="rio-action-bar">', '  <div class="rio-action-bar__left">' + left + '</div>', '  <div class="rio-step-progress">…</div>', '  <div class="rio-action-bar__right">' + right + '</div>', '</footer>'].join('\n');
const back = '<button class="rio-btn rio-btn--ghost">← Back</button>';

export const FirstStep = {
  name: 'First step (Next disabled)',
  render: () => bar({ back: null, progress: { current: 1, total: 9 }, right: [{ label: 'Next →', variant: 'primary', disabled: true, onClick: noop }] }),
  parameters: { docs: { source: { code: code('', '<button class="rio-btn rio-btn--primary" aria-disabled="true">Next →</button>') } } },
};
export const Next = {
  render: () => bar({ back: { label: '← Back', onClick: noop }, progress: { current: 4, total: 9 }, right: [{ label: 'Next →', variant: 'primary', onClick: noop }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--primary">Next →</button>') } } },
};
export const Skip = {
  name: 'Skip (optional and empty)',
  render: () => bar({ back: { label: '← Back', onClick: noop }, progress: { current: 2, total: 9 }, right: [{ label: 'Skip', variant: 'secondary', onClick: noop }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--secondary">Skip</button>') } } },
};
export const GetStarted = {
  name: 'Get started (last step)',
  render: () => bar({ back: { label: '← Back', onClick: noop }, progress: { current: 9, total: 9 }, right: [{ label: 'Get started →', variant: 'primary', onClick: noop }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--primary">Get started →</button>') } } },
};
export const Loading = {
  render: () => bar({ back: { label: '← Back', onClick: noop }, progress: { current: 9, total: 9 }, right: [{ label: 'Get started →', variant: 'primary', loading: true, onClick: noop }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--primary" aria-busy="true">Get started →</button>') } } },
};
export const TwoActions = {
  name: 'Two actions',
  render: () => bar({ back: { label: '← Back', onClick: noop }, progress: { current: 1, total: 1, label: 'Step 1 of 1 · First channel' }, right: [{ label: 'Skip for now', variant: 'secondary', onClick: noop }, { label: 'Connect →', variant: 'primary', disabled: true, onClick: noop }] }),
  parameters: { docs: { source: { code: code(back, '<button class="rio-btn rio-btn--secondary">Skip for now</button>\n    <button class="rio-btn rio-btn--primary" aria-disabled="true">Connect →</button>') } } },
};
