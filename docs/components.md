# Components · usage notes

5 reusable components build every onboarding screen: **QuestionShell, StepProgress, OptionTile, TextField, ActionBar**.
See every state in [Storybook](https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/).

## Files

- `tokens/tokens.css`: colour, type, spacing, radius and motion.
- `components/rio-components.css` and `components/rio-components.js`: the 5 components. The JS exposes `window.RIO`.
- `components/layout.css`: the page frame. It is not a component.

```html
<link rel="stylesheet" href="../../tokens/tokens.css">
<link rel="stylesheet" href="../../components/layout.css">
<link rel="stylesheet" href="../../components/rio-components.css">
<script src="../../components/rio-components.js"></script>
```

```js
const {QuestionShell, StepProgress, OptionTile, OptionGroup, TextField, ActionBar} = window.RIO;
```

Each component is a function. It takes one options object and returns a DOM node.

## Page frame

Copy [screens/second-screen/index.html](../screens/second-screen/index.html): a top bar with the logo, `<main class="stage-main" id="main">` for QuestionShell, and `<div id="bar">` for ActionBar. Copy the second screen, not the first flow, which has extra page styles of its own.

For the theme and language controls, add `data-design="1"` to `<body>`, link `components/prefs.css`, and load `components/prefs.js` at the end of the page. They are page controls, not components.

## Rules for a new screen

1. Use only these components and tokens. No `<style>` block, no new CSS class.
2. Never hard-code a value. Use the `--rio-*` tokens.
3. One question per screen, centred in QuestionShell.
4. Say why you ask, in one line of helper text.
5. Optional questions never block Next. Show the "Optional" badge.
6. The bottom bar is always ActionBar: Back on the left, StepProgress in the middle, the main action on the right. On a single screen with no flow, leave StepProgress out.
7. Keep copy honest. No invented numbers or promises.
8. Keyboard works: wrap tiles in OptionGroup, and keep a label on every field.
9. Tokens: space with `--rio-space-1` to `--rio-space-8`. Text is `--rio-text`, helper text `--rio-text-2`, the main action and selected state `--rio-primary`, success `--rio-success` (finished states only), errors `--rio-danger`. Corners are `--rio-radius`.
10. New screens use these components only. If none fits, request a change instead of styling a one-off.

## 1. QuestionShell

The centred frame for one question: eyebrow, title, helper, the answer area, then an optional note.

- Props: `eyebrow`, `title`, `helper`, `optional` (shows the badge), `children`, `note` (small line under the answer; on the first screen only, the safety line with the Privacy Policy and Terms links).
- Don't use it for dashboards, tables, or screens with several questions.
- States: default, or with the "Optional" badge. It has no interactive states.

```js
main.append(QuestionShell({
  eyebrow: 'Question 1 of 9',
  title: "What's your organization name?",
  helper: 'We use it to name your workspace. You can change it later.',
  children: TextField({ id: 'org', label: 'Organization name', required: true }),
  note: 'Your answers are safe. We use them to improve your experience. Read the Privacy Policy and Terms of Service.'
}));
```

## 2. StepProgress

Shows where the user is: dots plus "Step X of N".

- Props: `current` (1-based), `total`, optional `label`.
- Leave `progress` out of ActionBar on a single screen with no flow.
- States: each dot is done, current or upcoming.
- Don't use it for loading or upload progress, percentages, or a single screen.

```js
StepProgress({ current: 4, total: 9 });
```

## 3. OptionTile (and OptionGroup)

One choice in a list. Single choice (radio) or multiple (checkbox).

- Props: `label`, `meta`, `kind` (`'single'` or `'multi'`), `selected`, `disabled`, `wide`, `compact`, `onSelect(label)`.
- OptionGroup wraps tiles: `{ kind, cols: 1|2|3, scroll, compact, ariaLabel, children }`. It adds arrow keys.
- For more than about 12 options, put a search TextField above, like the industry step.
- States: default, hover, focus, selected, disabled.
- Don't use it for actions or navigation (use ActionBar buttons) or for free text.
- Consent tick: use one `multi`, `wide` tile (last screen of the Immersive design). Keep Next disabled until it is ticked; a click anyway says "Tick the box to continue."
- No answer: on a required question, a click on Next says "Choose an answer to continue." and stays put.
- Other: picking Other opens a TextField (class `other-wrap`, placeholder "Please specify") under the options.

```js
OptionGroup({ kind: 'single', cols: 2, ariaLabel: 'Team size', children:
  ['1–10', '11–50', '51–250'].map(o => OptionTile({ label: o, selected: answer === o, onSelect: v => { answer = v; render(); } }))
});
```

## 4. TextField

Short text input: name, website, phone number, search.

- Props: `id` (required), `label`, `placeholder`, `value`, `required`, `error`, `help`, `search`, `disabled`, `onInput(value)`, `onEnter(value)`.
- Phone: wrap a `select.rio-select` and a TextField in `.rio-phone-row`. See step 8 in `screens/improved-step/`.
- States: default, hover, focus, filled, error (`field.setError(message)`), disabled.
- Errors: a required field may not be empty. An optional one may be empty, but not wrong: a phone number needs 7 to 15 digits and no letters, a website needs a domain. Say what to do, for example "Use numbers only, or leave it empty."
- Don't use it for long multi-line text, or for picking from a short fixed list (use OptionTile).

```js
TextField({ id: 'website', label: 'Company website', placeholder: 'https://example.com', onInput: v => answers.website = v });
```

## 5. ActionBar

The bottom bar of every flow screen: Back, progress, main action.

- Props: `back` (`{label, onClick}` or null on step 1), `progress` (StepProgress props or null), `right` (up to 2 buttons: `{label, variant, disabled, loading, onClick}`).
- The right button reads **Next →**, and **Get started →** on the last step. It stays disabled until a required question has an answer and, on the last step, until the consent tick.
- Survey questions have no Skip. An optional question just shows **Next →**.
- For an optional action (for example connecting a channel on the second screen), show **Skip for now**, and add the action button once a choice is made.
- On the first screen, put "Have an account? Sign in" under the progress (`p.signin` inside the bar), as respond.io has it today.
- For a result or confirmation state, reuse QuestionShell with a title and helper.
- States of its buttons: default, hover, focus, disabled, loading.
- Don't use it inside a card or as navigation between product areas. It holds at most 2 buttons on the right.

```js
bar.replaceChildren(ActionBar({
  back: { label: '← Back', onClick: goBack },
  progress: { current: 2, total: 9 },
  right: [{ label: 'Next →', variant: 'primary', onClick: goNext }]
}));
```

## Checklist before you ship

- [ ] Only these 5 components, plus `layout.css`.
- [ ] No `<style>` block, no new class, no raw colour or px values.
- [ ] Every optional question lets you continue with no answer.
- [ ] Keyboard works (Tab, arrows, Space/Enter).
- [ ] Works at 390px and 1440px wide.
