# respond.io onboarding · Product Designer assessment

**Chris Chan Yen Qi** · I fixed the one problem that stops new users before they see the product.

I made two designs: **[▶ Design 1](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/improved-step/)** · **[▶ Design 2](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/design2-alternative/)** · [Storybook](https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/)

## The problem (Task 1)

**The sign-up survey forces answers on all 3 steps. There is no Skip, and no reason is given.** New users are blocked before they see the product.

![Current survey, step 2 of 3: both questions are required, Next is greyed out, and there is no Skip](evidence/02-about-your-organization-step2of3.jpg)

*Step 2 of 3 today. Both questions are required (\*). Next is greyed out. There is no Skip.*

- **For users:** they must answer every required question, even "How did you hear about us?", before they get any value.
- **For respond.io:** users who leave here never connect a channel, and forced answers give weak data.

**Also noticed**
- Connecting a channel takes too many screens, and the Inbox pop-up's main button is "How?".
- A welcome video and a trial banner come before any setup.

## The fix (Task 2)

![Before: required, no Skip, no reason given. After: one question, why we ask, Skip](docs/screenshots/before-after.png)

- All 9 real questions stay, asked one per screen.
- Each question says in one line why we ask it.
- Org name is the only required question; everything after it can be skipped.
- "Skip to workspace" appears only from step 2, once the org name is entered.
- respond.io's dark brand stays. This is a refreshed onboarding layer, not a new design system.
- "Other + free text" on industry, chat goals, role and "How did you hear about us?" is my addition. It is not in respond.io's current survey.
- Both designs have a light/dark theme toggle and a language picker (English, Bahasa Melayu, 简体中文), like respond.io's own survey.

[Try Design 1 →](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/improved-step/) · [Try Design 2 →](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/design2-alternative/)

## How we'd know it worked

- **Primary:** share of new users who finish onboarding in their first session. Expected: up.
- **Secondary:** share of new users who connect a channel in their first session. Expected: up.
- **Guardrail:** survey answer quality must not collapse. No baseline is given, because I have no respond.io analytics.

## Reusable components (Task 3)

5 components build every screen: QuestionShell, StepProgress, OptionTile, TextField, ActionBar. See them in [Storybook](https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/), read the [usage notes](docs/components.md), and see the [second screen](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/second-screen/) built from them.

## How I used AI tools

I used AI coding tools to build the prototype, the components and Storybook from my briefs. I checked every screen on desktop and phone, and fixed what was wrong. The prompt for the second screen is in [docs/prompt.md](docs/prompt.md).
