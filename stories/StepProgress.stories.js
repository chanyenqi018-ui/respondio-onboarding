const { StepProgress } = window.RIO;
export default {
  title: 'Components/StepProgress',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Dots plus a "Step X of N" label. The active step is a wider blue pill; finished steps are light blue.' } } },
  argTypes: { current: { control: { type: 'number', min: 1 } }, total: { control: { type: 'number', min: 1 } }, label: { control: 'text' } },
  render: (args) => StepProgress(args),
};
export const FirstStep = { args: { current: 1, total: 9 } };
export const MiddleStep = { args: { current: 5, total: 9 } };
export const LastStep = { args: { current: 9, total: 9 } };
export const ThreeSteps = { args: { current: 2, total: 3 } };
export const SingleStepWithLabel = { args: { current: 1, total: 1, label: 'Step 1 of 1 · First channel' } };
