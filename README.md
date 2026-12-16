# respond.io onboarding · Product Designer assessment

**Chris Chan Yen Qi** · I fixed the one problem that stops new users before they see the product.

I made two designs: **[▶ Storytelling design](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/design2-alternative/)** · **[▶ Immersive design](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/improved-step/)** · [Storybook](https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/)

**Today's onboarding:** respond.io's current onboarding is a plain, tidy B2B SaaS setup form: clear and safe, but with little personality or guidance.

| Design | Pro | Con |
|---|---|---|
| Today's respond.io | Straightforward, quick onboarding | A plain, tidy B2B SaaS setup form: clear and safe, but with little personality or guidance |
| Storytelling design | Shows what respond.io can do while you answer; only 3 short steps | More on screen at once, so it's heavier to build and maintain |
| Immersive design | One calm question at a time, with nothing to distract you | More screens (9 steps), so it can feel longer |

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

- All 9 real questions stay: 3 grouped steps in Storytelling, one per screen in Immersive.
- Each question says in one line why we ask it.
- Org name is the only required question; everything after it can be skipped.
- respond.io's brand stays. This is a refreshed onboarding layer, not a new design system.
- "Other + free text" on industry, chat goals, role and "How did you hear about us?" is my addition. It is not in respond.io's current survey.
- Both designs have a light/dark theme toggle and a language picker with flags, placed like respond.io's own survey. Only English is live; the other languages say "not available" instead of showing unchecked translations.

## Why I designed it this way
- **Keep the questions, remove the pressure.** respond.io still needs the 9 answers, so I kept them all. Only the org name is required, and each question says why we ask.
- **Two designs, two bets.** Storytelling bets that showing the product while you answer keeps people going. Immersive bets that one calm question at a time feels lighter.
- **Group by topic.** Storytelling puts the 9 questions into 3 steps: your organization, your customers, then you.
- **Reuse, don't replace.** It keeps respond.io's brand and tokens, so it can ship without a new design system.

[Try the Storytelling design →](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/design2-alternative/) · [Try the Immersive design →](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/improved-step/)

## How we'd know it worked

- **Primary:** share of new users who finish onboarding in their first session. Expected: up.
- **Secondary:** share of new users who connect a channel in their first session. Expected: up.
- **Guardrail:** survey answer quality must not collapse. No baseline is given, because I have no respond.io analytics.

## Reusable components (Task 3)

5 components build every screen: QuestionShell, StepProgress, OptionTile, TextField, ActionBar. See them in [Storybook](https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/), read the [usage notes](docs/components.md), and see the [second screen](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/second-screen/) built from them.

## How I used AI tools

I used AI coding tools to build the prototype, the components and Storybook from my briefs. I checked every screen on desktop and phone, and fixed what was wrong. The prompt for the second screen is in [docs/prompt.md](docs/prompt.md).
