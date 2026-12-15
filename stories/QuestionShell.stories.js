const { QuestionShell, TextField } = window.RIO;
export default {
  title: 'Components/QuestionShell',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'One question per screen, centred, max 560px. Eyebrow, title, one-line "why we ask" helper, then the body.' } } },
  argTypes: { eyebrow: { control: 'text' }, title: { control: 'text' }, helper: { control: 'text' }, optional: { control: 'boolean' } },
  render: (args) => { const f = document.createElement('div'); f.className = 'sb-frame';
    f.append(QuestionShell({ ...args, children: TextField({ id: 'sb-org', label: 'Organization name', placeholder: 'e.g. Acme Support' }) })); return f; },
};
export const Default = { args: { eyebrow: 'Question 1 of 9', title: "What's your organization name?", helper: 'We use it to name your workspace. You can change it later.', optional: false } };
export const WithOptionalBadge = { args: { eyebrow: 'Question 2 of 9', title: "What's your company website?", helper: 'Optional. Helps us tailor your workspace.', optional: true } };
export const LongTitle = { args: { eyebrow: 'Question 6 of 9', title: 'Why do you chat with customers, and which of these matter most right now?', helper: 'Titles wrap on small screens.', optional: false } };
