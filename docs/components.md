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

## Rules for a new screen

1. Use only these components and tokens. No `<style>` block, no new CSS class.
2. Never hard-code a value. Use the `--rio-*` tokens.
3. One question per screen, centred in QuestionShell.
4. Say why you ask, in one line of helper text.
5. Anything optional can be skipped. Show the "Optional" badge.
6. The bottom bar is always ActionBar: Back on the left, StepProgress in the middle, the main action on the right.
7. Keep copy honest. No invented numbers or promises.
8. Keyboard works: wrap tiles in OptionGroup, and keep a label on every field.

## 1. QuestionShell

The centred frame for one question: eyebrow, title, helper, then the answer area.

- Props: `eyebrow`, `title`, `helper`, `optional` (shows the badge), `children`.
- Don't use it for dashboards, tables, or screens with several questions.

```js
main.append(QuestionShell({
  eyebrow: 'Question 1 of 9',
  title: "What's your organization name?",
  helper: 'We use it to name your workspace. You can change it later.',
  children: TextField({ id: 'org', label: 'Organization name', required: true })
}));
```

## 2. StepProgress

Shows where the user is: dots plus "Step X of N".

- Props: `current` (1-based), `total`, optional `label`.
- Leave `progress` out of ActionBar on a single screen with no flow.

```js
StepProgress({ current: 4, total: 9 });
```

## 3. OptionTile (and OptionGroup)

One choice in a list. Single choice (radio) or multiple (checkbox).

- Props: `label`, `meta`, `kind` (`'single'` or `'multi'`), `selected`, `disabled`, `wide`, `compact`, `onSelect(label)`.
- OptionGroup wraps tiles: `{ kind, cols: 1|2|3, scroll, compact, ariaLabel, children }`. It adds arrow keys.
- For more than about 12 options, put a search TextField above, like the industry step.

```js
OptionGroup({ kind: 'single', cols: 2, ariaLabel: 'Team size', children:
  ['1–10', '11–50', '51–250'].map(o => OptionTile({ label: o, selected: answer === o, onSelect: v => { answer = v; render(); } }))
});
```

## 4. TextField

Short text input: name, website, phone number, search.

- Props: `id` (required), `label`, `placeholder`, `value`, `required`, `error`, `help`, `search`, `disabled`, `onInput(value)`, `onEnter(value)`.
- Phone: wrap a `select.rio-select` and a TextField in `.rio-phone-row`. See step 8 in `screens/improved-step/`.

```js
TextField({ id: 'website', label: 'Company website', placeholder: 'https://example.com', onInput: v => answers.website = v });
```

## 5. ActionBar

The bottom bar of every flow screen: Back, progress, main action.

- Props: `back` (`{label, onClick}` or null on step 1), `progress` (StepProgress props or null), `right` (up to 2 buttons: `{label, variant, disabled, loading, onClick}`).
- The right button reads **Next →** with an answer, **Skip** when an optional question is empty, and **Get started →** on the last step.

```js
bar.replaceChildren(ActionBar({
  back: { label: '← Back', onClick: goBack },
  progress: { current: 2, total: 9 },
  right: [{ label: 'Skip', variant: 'secondary', onClick: goNext }]
}));
```

## Checklist before you ship

- [ ] Only these 5 components, plus `layout.css`.
- [ ] No `<style>` block, no new class, no raw colour or px values.
- [ ] Every optional question can be skipped.
- [ ] Keyboard works (Tab, arrows, Space/Enter).
- [ ] Works at 390px and 1440px wide.
