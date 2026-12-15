# TASK2-REPORT · every Task 2 sentence, and how we solved it

Brief: https://app.notion.com/p/respond/Respond-io-Product-Designer-Assessment-41e051126c6a81b5a98effc4d27accac
Checked Mon 14 Dec 2026, MYT. Our answers live in `README.md` → "🛠️ Task 2".
**Status:** Done = finished in the repo. Proposed = a proposed answer, Chris to confirm. Needs Chris = only Chris can finish it.

## A. The Task 2 section, sentence by sentence

| # | Brief says | What they want | What we did | File / link | Status |
|---|---|---|---|---|---|
| 1 | "Design and build a fix for the issue you chose in Task 1, as a working prototype." | A working fix for Issue 1 (survey step: no Skip, no reason given) | Design 1: 9 questions, one per screen. Every optional question has Skip. Every question has a one-line "why we ask". Attribution is optional | `screens/improved-step/index.html` | Done |
| 2 | "Build it from your own small set of reusable components, the same way we build features from our design system." | The prototype is assembled from our own components | Every screen is built from QuestionShell, StepProgress, OptionTile/OptionGroup, TextField and ActionBar. No inline styles | `components/rio-components.js`, `components/rio-components.css` | Done |
| 3 | "A clickable prototype of the improved onboarding step, at a live link." | Clickable, hosted | Clickable: Next/Back, Skip, Enter key, tiles, search, phone country code, done screen. **The live URL does not show this work yet**: it shows the old empty scaffold until the repo is pushed | https://chanyenqi018-ui.github.io/respondio-onboarding/ | **Needs Chris** (push; Gemini owns the repo) |
| 4 | "It only needs to cover the step you fixed, plus the screen before and after it if that helps." | The fixed step, optionally its neighbours | All 9 questions, then the completion tick, the workspace, and the Task 3 "first channel" screen after it | `screens/improved-step/`, `screens/second-screen/` | Done |
| 5 | "Design tokens: your colour, type and spacing values, defined in one place (for example tokens/)." | One token file | Colour (dark #06010E, blue #1B70FF, status colours), type scale, 4px spacing scale, radius, motion | `tokens/tokens.css` | Done |
| 6 | "3–5 reusable components used in the prototype, for example a checklist item, progress indicator, setup card or empty state." | 3 to 5 components | 5: QuestionShell, StepProgress, OptionTile (with OptionGroup), TextField, ActionBar | `components/` | Done |
| 7 | "Components should use your tokens, not fixed values." | Tokens, not hard-coded values | Component CSS reads colour, type, spacing and radius from tokens. A few small details are still literal: the white tick mark (#fff), small gaps such as 2, 6 and 10px, and icon sizes such as 13, 16 and 18px | `components/rio-components.css` | Done (minor; optional to tidy) |
| 8 | "Storybook, at a live link, with one entry per component." | Storybook online, one entry each | 5 story files, built into `storybook/` (30 stories). **The live Storybook URL shows the old scaffold** until the repo is pushed | `stories/`, `storybook/` · https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/ | **Needs Chris** (push) |
| 9 | "Show the main states of each one, for example default, hover, disabled, loading, completed or error, where they apply." | Main states per component | QuestionShell 3 · StepProgress 5 · OptionTile 9 (default, hover, focus, selected, multi, disabled, wide, compact, group) · TextField 7 (default, focus, filled, help, error, search, disabled) · ActionBar 6 (disabled, next, skip, get started, loading, two actions) | `stories/*.stories.js` | Done |
| 10 | "A short \"Task 2\" section in your README:" | Written answers in README | README → "🛠️ Task 2 · Build the improvement" | `README.md` | Done |
| 11 | "Before and after: what changed and why" | Comparison | Before/after table: 8 rows (structure, why we ask, Skip, attribution, industry, progress, website/phone, end) | `README.md` | Done |
| 12 | "The main design decisions and trade-offs you made" | Decisions + costs | 7 decisions with trade-offs, plus "Our direction: a refreshed layer, not a new design system" | `README.md` | Done |
| 13 | "What you would do next with more time" | Next steps | 5 items: A/B test, test Design 2, pre-fill from email domain, ask attribution later, accessibility pass | `README.md` | Done |

## B. Expected outcome

| # | Brief says | What we did | Status |
|---|---|---|---|
| 14 | "A reviewer can click through the improved step at the live link and see that it solves the issue from Task 1." | Click-through works locally on desktop and phone. Live only after push | **Needs Chris** (push) |
| 15 | "Every component in the prototype comes from your component set." | Yes. Checked: no inline styles in the prototype | Done |
| 16 | "Each component works on its own in Storybook, with its states." | All 30 stories render, 0 errors | Done |
| 17 | "It looks and feels like a real product screen and works on desktop and mobile screen sizes." | Checked at 1440×900 and 390×844. Screenshots in `docs/screenshots/d1-*` | Done |

## C. Alternative: Design 2
- **What Chris approved (14 Dec):** white left side in the real 3-screen grouping with all 9 questions; right side is a marketing feature panel with 3D people and floating cards that show real respond.io features.
- **Steps:** 1 = organisation name + website · 2 = industry, team size, main customers, goals, role (Skip + "why we ask" line, column scrolls) · 3 = phone + "How did you hear about us?" (optional, never blocks Get started).
- **Where:** `screens/design2-alternative/index.html` (copied into the repo today; loads with 0 errors and all 3 photos). The earlier live-workspace version is kept in `screens/design2-live-preview-old/`.
- **PNGs:** `/workspace/respondio-preview/design2v3-step1.png`, `design2v3-step2.png` (top of the step), `design2v3-step3.png`, `design2v3-phone.png`.
- **Note:** Design 2 has its own styles. It is an alternative design, not a screen built from the component set.

## D. Gaps fixed today
1. README Task 2 now has the "Our direction" paragraph (a refreshed layer, not a new design system).
2. README "What I would do next" still described Design 2 as a live workspace preview. Updated to the approved feature panel.
3. The approved Design 2 v3 was not in the repo. Copied in, and the earlier version kept.

## E. Needs Chris (Task 2)
1. Push the folder to the public repo so both live links show this work (Gemini owns the repo). Then open both links in a private window.
2. Confirm Design 2 v3 is the version to show as the alternative.
3. Optional: tidy the few literal values left in the component CSS.
