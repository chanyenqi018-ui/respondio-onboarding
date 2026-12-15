const { ActionBar } = window.RIO;
const frame = (node) => { const f = document.createElement('div'); f.style.width = 'min(900px,96vw)'; f.append(node); return f; };
export default {
  title: 'Components/ActionBar',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Bottom bar: Back on the left, StepProgress in the middle, the main action on the right (Next, Skip or Get started). Back is hidden on step 1.' } } },
  render: (args) => frame(ActionBar(args)),
};
const noop = () => {};
export const FirstStepNextDisabled = { args: { back: null, progress: { current: 1, total: 9 }, right: [{ label: 'Next →', variant: 'primary', disabled: true, onClick: noop }] } };
export const Next = { args: { back: { label: '← Back', onClick: noop }, progress: { current: 4, total: 9 }, right: [{ label: 'Next →', variant: 'primary', onClick: noop }] } };
export const Skip = { args: { back: { label: '← Back', onClick: noop }, progress: { current: 2, total: 9 }, right: [{ label: 'Skip', variant: 'secondary', onClick: noop }] } };
export const GetStarted = { args: { back: { label: '← Back', onClick: noop }, progress: { current: 9, total: 9 }, right: [{ label: 'Get started →', variant: 'primary', onClick: noop }] } };
export const Loading = { args: { back: { label: '← Back', onClick: noop }, progress: { current: 9, total: 9 }, right: [{ label: 'Get started →', variant: 'primary', loading: true, onClick: noop }] } };
export const TwoActions = { args: { back: { label: '← Back', onClick: noop }, progress: { current: 1, total: 1, label: 'Step 1 of 1 · First channel' }, right: [{ label: 'Skip for now', variant: 'secondary', onClick: noop }, { label: 'Connect →', variant: 'primary', onClick: noop }] } };
