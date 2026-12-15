# Components · how to build a screen with them

Read this before you build any onboarding screen. It is written for designers, engineers and AI coding tools.

**Files**
- `tokens/tokens.css`: all colour, type, spacing, radius and motion values.
- `components/rio-components.css` and `components/rio-components.js`: the 5 components.
- `components/layout.css`: the page frame (backdrop glow, top bar, stage, toast). It is not a component. Every screen uses it as is.
- Live states for each component: Storybook (`stories/`, built into `storybook/`).

**Load order on every screen**

```html
<link rel="stylesheet" href="../../tokens/tokens.css">
<link rel="stylesheet" href="../../components/layout.css">
<link rel="stylesheet" href="../../components/rio-components.css">
<script src="../../components/rio-components.js"></script>   <!-- exposes window.RIO -->
```

Then: `const {QuestionShell, StepProgress, OptionTile, OptionGroup, TextField, ActionBar} = window.RIO;`

Every component is a function that takes one options object and returns a DOM node.

---

## General rules (apply to every new screen)

1. **Use only these components and tokens.** Do not add a `<style>` block or a new CSS class to a screen. If you need something they can't do, ask for a change (see README, Task 3).
2. **Never hard-code a value.** Colour: `--rio-*` colour tokens. Spacing: `--rio-space-1` to `--rio-space-8` (4px steps). Type: `--rio-type-*`. Radius: `--rio-radius` (8px) or `--rio-radius-lg` (12px).
3. **One question per screen, centred** (QuestionShell). Exception: a summary or settings screen.
4. **Say why you ask**, in one line, in the helper text.
5. **Anything optional can be skipped.** Never block the user on optional data. Show the "Optional" badge.
6. **Bottom bar is always ActionBar:** Back on the left (hidden on step 1), StepProgress in the middle, the main action on the right.
7. **Honest copy.** No invented numbers, times or promises.
8. **Keyboard and screen reader:** use OptionGroup around tiles (arrow keys work), keep labels on every field.

---

## 1. QuestionShell

**What it is for:** the centred frame for one question: eyebrow, title, helper ("why we ask"), then the answer area.
**When not to use it:** screens with several questions at once (use a plain layout with the same tokens), dashboards, or tables.

| Prop | Type | Notes |
|---|---|---|
| `eyebrow` | string | e.g. "Question 3 of 9" |
| `title` | string | The question. One sentence. |
| `helper` | string | One line: why we ask. |
| `optional` | boolean | Shows the "Optional" badge on the title. |
| `children` | node | The answer area (TextField, OptionGroup...). |

**States:** default · with optional badge · long title (wraps on phones).

```js
main.append(QuestionShell({
  eyebrow: 'Question 1 of 9',
  title: "What's your organization name?",
  helper: 'We use it to name your workspace. You can change it later.',
  children: TextField({ id: 'org', label: 'Organization name', placeholder: 'e.g. Acme Support', required: true })
}));
```

## 2. StepProgress

**What it is for:** shows where the user is in a flow: dots plus "Step X of N".
**When not to use it:** single screens with no flow (leave `progress` out of ActionBar), or flows longer than about 10 steps (group steps instead).

| Prop | Type | Notes |
|---|---|---|
| `current` | number | 1-based. |
| `total` | number | Number of steps. |
| `label` | string, optional | Replaces "Step X of N". |

**States:** first step · middle step (done dots are light blue) · last step · single step with custom label.

```js
StepProgress({ current: 4, total: 9 });
```

## 3. OptionTile (and OptionGroup)

**What it is for:** one choice in a list. Single choice (radio) or multiple (checkbox).
**When not to use it:** more than about 12 options (add a search TextField above, like the industry step), or yes/no toggles in settings.

| Prop | Type | Notes |
|---|---|---|
| `label` | string | Required. Also used as the value. |
| `meta` | string | Second line, e.g. setup time. |
| `kind` | `'single'` or `'multi'` | Radio or checkbox look and role. |
| `selected` | boolean | |
| `disabled` | boolean | Greyed out, not clickable. |
| `wide` | boolean | For tiles with a long meta line. |
| `compact` | boolean | Smaller tile, for screens with several questions. |
| `onSelect(label)` | function | Called on click, Space or Enter. |

**OptionGroup** wraps tiles: `{ kind, cols: 1|2|3, scroll, compact, ariaLabel, children }`. It adds arrow-key navigation and the right ARIA role.

**States:** default · hover · focus · selected (single and multi) · disabled · wide with meta · compact.

```js
OptionGroup({ kind: 'single', cols: 2, ariaLabel: 'Team size', children:
  ['1–10', '11–50', '51–250'].map(o => OptionTile({ label: o, selected: answer === o, onSelect: v => { answer = v; render(); } }))
});
```

## 4. TextField

**What it is for:** short text input: name, website, phone number, search.
**When not to use it:** long text (needs a textarea variant: request it), or picking from a fixed list (use OptionTile).

| Prop | Type | Notes |
|---|---|---|
| `id` | string | Required. Links label and message. |
| `label` | string | Leave out only if QuestionShell's title already labels it, then set `aria-label`. |
| `placeholder`, `value` | string | |
| `required` | boolean | Shows `error` on blur when empty. |
| `error` | string | Error text. You can also call `node.setError('text')`. |
| `help` | string | Grey line under the field. |
| `search` | boolean | Adds the search icon. |
| `disabled` | boolean | |
| `onInput(value)`, `onEnter(value)` | function | |

**Phone variant:** wrap a `select.rio-select` (country code) and a TextField in `.rio-phone-row`; add `.rio-privacy` for the privacy line. See step 8 in `screens/improved-step/`.

**States:** default · hover · focus · filled · error · disabled · search.

```js
const site = TextField({ id: 'website', label: 'Company website', placeholder: 'https://example.com', onInput: v => answers.website = v });
```

## 5. ActionBar (with Button)

**What it is for:** the bottom bar of every flow screen. Back · progress · main action.
**When not to use it:** inside dialogs or cards. Don't put more than 2 actions on the right.

| Prop | Type | Notes |
|---|---|---|
| `back` | `{label, onClick}` or null | null on step 1. |
| `progress` | StepProgress props or null | |
| `right` | array of `{label, variant: 'primary'|'secondary'|'ghost', disabled, loading, onClick}` | Main action last. |

**Rules:** the right button reads **Next →** when there is an answer, **Skip** when the question is optional and empty, **Get started →** on the last step. Required and empty = **Next →** disabled.
**States:** step 1 with Next disabled · Next · Skip · Get started · loading · two actions.

```js
bar.replaceChildren(ActionBar({
  back: { label: '← Back', onClick: goBack },
  progress: { current: 2, total: 9 },
  right: [{ label: 'Skip', variant: 'secondary', onClick: goNext }]
}));
```

---

## Checklist before you ship a screen
- [ ] Only these 5 components, plus `layout.css`.
- [ ] No `<style>` block, no new class, no raw hex or px values.
- [ ] Every optional question can be skipped.
- [ ] Keyboard works (Tab, arrows, Space/Enter).
- [ ] Works at 390px wide and at 1440px.
- [ ] If you changed a component: its story in `stories/` is updated.


---

## Brand system pages · one per design (updated 14 Dec 2026)

Each design has its own brand system page. The two pages do not mix content.

**1. Design 1 · dark onboarding:** `brand-system/index.html`

- Colour tokens, typography, radii, spacing and shadows for the dark onboarding.
- The 5 components (QuestionShell, StepProgress, OptionTile, TextField, ActionBar) with their states shown side by side, plus a short Do / Don't where useful.
- Imagery used by Design 1: the logo on the dark glow backdrop.
- Code snippets with a grey copy icon, and a CSS export (`tokens.css`).
- Links to the Design 1 screen (`screens/improved-step/`) and to the Design 2 brand system.

**2. Design 2 · white, 3 steps:** `brand-system/design2/index.html`

- Light surface tokens and the brand blues Design 2 uses, plus the dark right-panel backdrop.
- Its type scale (title 22px, description 13.5px, labels 12.5px).
- Pill chip (28px, 12.5px text): default, hover, focus, selected, disabled, error.
- Text inputs (8px radius): default, focus, valid, error, disabled.
- The 3-dot StepProgress and the right-panel dots.
- ActionBar with Skip, Next disabled / enabled, and a live demo.
- Feature card and photo scene, with one-line motion notes.
- Imagery: the 3 person photos in `brand-system/design2/assets/`, with 3 short rules.
- Code snippets with a grey copy icon, and a CSS export of only the Design 2 tokens (`design2-tokens.css`).
- Links to the Design 2 screen (`screens/design2-alternative/`) and back to the Design 1 brand system.
