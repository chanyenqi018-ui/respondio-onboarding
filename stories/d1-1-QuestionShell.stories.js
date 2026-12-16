import { box } from './demo.js';
const { QuestionShell, TextField } = window.RIO;

export default {
  tags: ['!dev'],
  title: 'Immersive design/QuestionShell',
  parameters: { docs: { description: { component: 'The centred frame for one question: eyebrow, title, a one-line "why we ask", then the answer. Use it on every Immersive design question screen.' } } },
};

export const Default = {
  render: () => box('dark', QuestionShell({
    eyebrow: 'Question 1 of 9', title: "What's your organization name?",
    helper: 'We use it to name your workspace. You can change it later.',
    children: TextField({ id: 'd1-qs-org', label: 'Organization name', placeholder: 'e.g. Acme Support' }),
    note: 'Your answers are safe. We use them to improve your experience. Read the Privacy Policy and Terms of Service.',
  })),
  parameters: { docs: { source: { code: [
'<section class="rio-question-shell">',
'  <div class="rio-question-shell__eyebrow">Question 1 of 9</div>',
'  <h1 class="rio-question-shell__title">What\'s your organization name?</h1>',
'  <p class="rio-question-shell__helper">We use it to name your workspace. You can change it later.</p>',
'  <div class="rio-question-shell__body">…answer…</div>',
'  <p class="rio-question-shell__note">Your answers are safe. We use them to improve your experience. Read the Privacy Policy and Terms of Service.</p>',
'</section>'].join('\n') } } },
};

export const OptionalBadge = {
  name: 'Optional badge',
  render: () => box('dark', QuestionShell({
    eyebrow: 'Question 2 of 9', title: "What's your company website?", optional: true,
    helper: 'Optional. Helps us tailor your workspace.',
    children: TextField({ id: 'd1-qs-web', label: 'Company website', placeholder: 'https://example.com' }),
  })),
  parameters: { docs: { source: { code: [
'<h1 class="rio-question-shell__title">',
'  What\'s your company website?',
'  <span class="rio-question-shell__badge">Optional</span>',
'</h1>'].join('\n') } } },
};

export const LongTitle = {
  name: 'Long title',
  render: () => box('dark', QuestionShell({
    eyebrow: 'Question 6 of 9', title: 'Why do you chat with customers, and which of these matter most right now?',
    helper: 'Long titles wrap onto a second line.',
    children: TextField({ id: 'd1-qs-long', placeholder: 'Type here' }),
  })),
  parameters: { docs: { source: { code: '<h1 class="rio-question-shell__title">Why do you chat with customers, and which of these matter most right now?</h1>' } } },
};
