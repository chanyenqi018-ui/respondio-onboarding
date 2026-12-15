# REVIEW · respond.io assessment, task by task

Checked on Mon 14 Dec 2026 (MYT). Due **Wed 16 Dec 2026**.
Source: the full Notion brief, read line by line (Intro, Setup, Task 1, Task 2, Task 3, How to submit).

**Status key:** ✅ done in this folder · 🟡 done, but needs a check or a small input from Chris · ⛔ OPEN (cannot be done from here)

---

## Quick verdict

- **Built and tested here:** Task 2 prototype, tokens, 5 components, Storybook (30 stories, built), Task 3 docs, second screen, alternative Design 2 with a live preview, and the README with all Task 1–3 answers.
- **Only Chris can do:** Task 1 evidence screenshots, the real AI prompt in `docs/prompt.md`, confirming the proposed answers, and sending the reply email.
- **Needs Gemini or Chris (repo owner):** push this folder to `github.com/chanyenqi018-ui/respondio-onboarding` and make GitHub Pages serve it. Right now the live links load, but they show Gemini's empty scaffold, not this work.

Testing: headless Chrome, desktop 1440×900 and phone 390×844, served over HTTP like GitHub Pages. **0 JS errors** on the prototype, the second screen, Design 2, the brand page and all 30 Storybook stories. Only noise: Storybook asks for `/favicon.ico` at the server root (harmless), and the root redirect can cancel its own favicon request.

---

## Setup (applies to all tasks)

| What they want | What we did | Status |
|---|---|---|
| "Create one GitHub repo for the whole test." | This folder is the repo, ready to push. Gemini's repo exists already: `github.com/chanyenqi018-ui/respondio-onboarding`. | 🟡 needs push |
| "Use any front-end setup you like: plain HTML and CSS, React, Vue..." | Plain HTML, CSS and JS. No build needed for the prototype. | ✅ |
| "Put the prototype and Storybook online with a free host such as GitHub Pages, Vercel or Netlify." | Built for GitHub Pages: `index.html` at root redirects to the prototype; Storybook is pre-built into `storybook/` so it serves at `/storybook/`. All paths are relative. | ⛔ OPEN until pushed |
| "Your README is the main document. Put your links at the top and your written answers in it." | `README.md`: links table at the very top, then Task 1, 2, 3 answers, assumptions. | ✅ |
| Suggested structure: `tokens/ components/ stories/ screens/improved-step/ screens/second-screen/ docs/components.md docs/prompt.md` | Followed exactly. Extras: `screens/design2-alternative/`, `brand-system/`, `evidence/`, `docs/screenshots/`. | ✅ |
| "No Figma files." | None. | ✅ |
| "You can use AI coding tools... You are responsible for the result." | README has a "How I used AI tools" section. | 🟡 proposed text added, Chris to confirm |
| "If something is unclear, make an assumption and write it down." | README → Assumptions. | ✅ |
| "You have 5 days." | Due Wed 16 Dec 2026. | — |

---

## Task 1 · Find the problem

Full sentence-by-sentence table with how each was solved: **[TASK1-REPORT.md](TASK1-REPORT.md)** (22 rows).

| What they want | What we did | Status |
|---|---|---|
| Write it in a "Task 1" section of the README | README → "Task 1 · Find the problem" (rewritten 14 Dec as one table per issue) | ✅ |
| 2–3 usability issues, each with where / what the user sees / what goes wrong / who and why (user and respond.io) | 3 issues, each a table with those rows. The dashboard (trial banner, no channels) is noted as supporting evidence, not a 4th issue. Chris's finding (too much empty white space, no product value shown) is merged into Issue 3, and Design 2's feature panel is named as its fix | ✅ |
| Evidence for each: screenshot or recording, in the repo or linked | Links and embeds wired; capture guide in evidence/README.md. **No real respond.io screenshot exists on my side; none was faked** | ⛔ **Chris must add 5 PNGs (+ dashboard)** |
| Ranking, one line each | 1, 2, 3 with one reason each | ✅ (🟡 Chris to re-check) |
| The issue chosen for Task 2, and why over the others | Issue 1, compared against Issue 2 and Issue 3 | ✅ |
| Measurement: funnel events | 8 events with properties | ✅ |
| Measurement: the number expected to change | Primary, secondary; no invented baseline | ✅ (baseline source proposed) |
| Measurement: what result means it worked | 3-part success rule + guardrails + PostHog steps + Pendo note | ✅ (tolerance and window proposed) |
| Expected: understandable without opening respond.io / backed by evidence / ranking reasoned / plan specific | Yes / needs screenshots / yes / yes | 🟡 evidence |

**Honest note:** the issue text follows Chris's description. I have not seen the screenshot files.

---

## Task 2 · Build the improvement

| What they want | What we did | Status |
|---|---|---|
| "Design and build a fix for the issue you chose in Task 1, as a working prototype." | `screens/improved-step/index.html`: all 9 questions, one per screen, Skip, "why we ask", optional attribution, tick, workspace | ✅ |
| "Build it from your own small set of reusable components" | Screens use only `window.RIO` components + tokens. Only screen-specific CSS is the completion tick. | ✅ |
| A clickable prototype of the improved step, at a live link | Clickable and tested. Live link: `https://chanyenqi018-ui.github.io/respondio-onboarding/` | ⛔ live after push |
| "...plus the screen before and after it if that helps" | After: tick → workspace → "Connect your first channel" (Task 3 screen) | ✅ |
| Design tokens: colour, type and spacing, in one place (e.g. `tokens/`) | `tokens/tokens.css`: colour, type scale, spacing scale (4px), radius, motion | ✅ |
| 3–5 reusable components used in the prototype | 5: QuestionShell, StepProgress, OptionTile (+OptionGroup), TextField, ActionBar | ✅ |
| "Components should use your tokens, not fixed values" | Component CSS now reads type, spacing, colours and radius from tokens. A few one-off rgba tints and icon sizes (e.g. 18px tick mark) are still literal | 🟡 mostly; see Issues |
| Storybook at a live link, one entry per component | `stories/` (5 files) built into `storybook/`; 30 stories, all render, 0 errors | ✅ built · ⛔ live after push |
| Show the main states of each (default, hover, disabled, loading, completed, error...) | QuestionShell 3 · StepProgress 5 · OptionTile 9 (default, hover, focus, selected, multi, disabled, wide, compact, group) · TextField 7 (default, focus, filled, help, error, search, disabled) · ActionBar 6 (disabled, next, skip, get started, loading, two actions) | ✅ |
| README "Task 2": Before and after, what changed and why | Before/after table | ✅ |
| README "Task 2": main design decisions and trade-offs | 7 decisions, each with its trade-off | ✅ |
| README "Task 2": what you'd do next with more time | 5 items, including testing Design 2 | ✅ |
| Expected: click through at the live link and see it solves the Task 1 issue | Yes, once live | ⛔ after push |
| Expected: every component in the prototype comes from the component set | Yes | ✅ |
| Expected: each component works on its own in Storybook, with states | Yes | ✅ |
| Expected: looks like a real product screen, works on desktop and mobile | Checked at 1440×900 and 390×844 (`docs/screenshots/d1-*`). Fixed a phone bug where the bottom bar's buttons overlapped. | ✅ |

**Earlier Design 2, replaced by v3 (kept in `screens/design2-live-preview-old/index.html`):**. The same 9 questions in 3 steps (Business: name, website, industry · Team: size, customers, role · Goals: goals, phone, attribution). The right side is a light respond.io-style workspace labelled **"Live preview · Your workspace, being set up as you answer"**. Each answer updates it with a fade and a blue flash: name → avatar initials, colour and workspace name; website → domain; industry → suggested channels; team size → seats and hint; customers → lifecycle stages; role → setup checklist; goals → starter workflows; phone → account contact. Attribution says "No change to workspace" (honest). The current step lights up the areas it changes and dims the rest; hovering or focusing a question narrows the highlight to its own area, with a tag such as "Suggested channels". On phones, the preview sits under the form with a Hide/Show toggle. Tested: 0 JS errors; the test checks the preview text really changes.


**Approved Design 2 (v3, 14 Dec):** `screens/design2-alternative/index.html`. White left side in the real 3-screen grouping with all 9 questions (1: organisation + website · 2: industry, team size, customers, goals, role, with Skip and a "why we ask" line · 3: phone + optional "How did you hear about us?"). Right side: marketing feature panel with 3D people and floating cards for the Omnichannel Inbox, team collaboration, and AI Agents and Workflows. Checked from the repo path: 3 photos load, 0 errors. Full breakdown: `TASK2-REPORT.md`.

---

## Task 3 · Make it reusable

| What they want | What we did | Status |
|---|---|---|
| Instructions so someone else can build a new screen without asking you (designer, engineer or AI tool) | `docs/components.md` | ✅ |
| Component instructions in `docs/components.md`; for each: what it is for, and when not to use it | "What it is for" + "When not to use it" for all 5 | ✅ |
| ...its options or props, and its states | Props table + States line for each | ✅ |
| ...a short example of how to use it | Code example for each | ✅ |
| General rules in the same file (tokens for spacing and colour; new screens use only existing components) | "General rules" (8) + a ship checklist | ✅ |
| A second onboarding screen in `screens/second-screen/`, built by an AI coding tool using only your components | "Which channel do you want to connect first?": 4 of the 5 components, **no `<style>` block** | ✅ (🟡 see prompt) |
| The exact prompt you gave the tool, in `docs/prompt.md`, plus what you corrected | File is ready with a draft prompt and empty "what I corrected" sections | ⛔ **[ASK CHRIS]** The exact prompt is not on record. Strongly recommended: run the prompt in Cursor or Claude Code now (about 15 min) and record the real result |
| README "Task 3": how another team would start using the components | "Start using them" (4 steps) | ✅ |
| ...get updates when a component changes | Versioned releases, PR updates story + docs, Watch → Releases | ✅ (🟡 Slack channel name) |
| ...ask for a change or a new component | Issue → reply target → PR or proposal → two-team rule | ✅ (🟡 reply target) |
| Expected: second screen uses only components and tokens, no new one-off styles | Checked: no `<style>`, no inline styles | ✅ |
| Expected: someone new could build a screen without asking you | Docs have props, states, examples and load order | ✅ |
| Expected: your notes show you checked the AI output and fixed what was wrong | Depends on Chris filling `docs/prompt.md` | ⛔ Chris |
| Expected: adoption plan is practical and simple | 3 short lists | ✅ |

---

## How to submit (exact brief wording)

> **How to submit**
> Reply to the email you received with:
> - Your GitHub repo link (public)
> - The live link to your prototype
> - The live link to your Storybook
>
> You can add a Figma or FigJam link for diagrams, but the work itself must be in the repo or files.

### Is a "one link" email OK?
**Honest answer: not on its own.** The brief asks for **three** links in the reply. A reviewer may check for exactly those three. If the email only has the GitHub link, it looks like the instructions were missed, even if the README has everything.

**Strongly recommended (safer):** the email lists all three, with the GitHub repo first as the main link. The README also has all three at the top. That meets the brief word for word and still gives Chris his "one place for everything" (the repo). The draft is in `EMAIL-DRAFT.md`.

---

## What only Chris can do (in order)
1. **Add the Task 1 screenshots** to `evidence/` with the file names in `evidence/README.md` (blur personal data).
2. **Make `docs/prompt.md` real:** run the prompt in an AI tool, then fill "what it got right / what I corrected".
3. **Confirm the proposed answers** marked "(proposed, Chris to confirm)": industry list, baseline source, conversion window, guardrail tolerance, ranking, AI tools line, Slack channel, reply time, channel setup times.
4. **Ask Gemini (or do it himself) to push this folder** and make Pages serve the repo root (see below).
5. **Open all 3 links in a private window** and click through once.
6. **Send the reply** to Aiman (draft in `EMAIL-DRAFT.md`).

## Issues found
- **Live links show the old scaffold.** `https://chanyenqi018-ui.github.io/respondio-onboarding/` and `/storybook/` both load (200) but show Gemini's empty React/Vite scaffold. The repo's `components/` and `evidence/` only hold `.gitkeep`. Nothing from this work is live yet.
- **Two setups clash.** Gemini's repo is React + Vite + TypeScript with a GitHub Actions workflow. This folder is plain HTML with a pre-built Storybook. Pick one. **Recommend:** replace the repo contents with this folder and set Pages to "Deploy from branch: main / root" (or change the workflow to upload the repo root). Porting to React would take time we don't have before Wednesday.
- **Second screen and the "AI tool" claim.** The current second screen was made by an AI agent from the components, but the exact prompt was not saved. Re-running it in Cursor or Claude Code fixes this honestly.
- **Tokens:** most component values now use tokens. A few literal tints (rgba overlays) and icon sizes remain. Fine for a test; mention it if asked.
- **Brand reference page** (`brand-system/`) keeps its own copy of the token values inside the page. It is a showcase, not used by screens.
- **Fixed during this pass:** phone layout bug where Back and "Skip for now" overlapped on the second screen; Design 2 preview columns broke on phones; the old Task 2/Task 3 single file is now split into separate screens with relative links; no file links to an old `/workspace/...` path.
- **Design 1's tick screen** auto-moves after about 1.8 s. That is on purpose (Pause is there).


---

## Update · Mon 14 Dec 2026, afternoon MYT
- Sentence-by-sentence reports: `TASK1-REPORT.md`, `TASK2-REPORT.md`, `TASK3-REPORT.md`.
- Task 1: Chris's empty-space finding merged into Issue 3 (not a 4th issue). Design 2 named as its fix, with a measurement idea (README → "6. Extra idea").
- Open [ASK CHRIS] items filled with proposed answers marked "(proposed, Chris to confirm)". Still open on purpose: evidence screenshots and `docs/prompt.md`.
- Email draft restyled for scanning: 🔗 Links → 🧭 Direction → ✅ What's inside → 🧪 What I'd test next → sign-off.
- README headings got a light emoji touch, same as the email.
- Design 2 v3 copied into `screens/design2-alternative/`; the old version moved to `screens/design2-live-preview-old/`.


---

## Update · Mon 14 Dec 2026, afternoon MYT
- Sentence-by-sentence reports: `TASK1-REPORT.md`, `TASK2-REPORT.md`, `TASK3-REPORT.md`.
- Task 1: Chris's empty-space finding merged into Issue 3 (not a 4th issue). Design 2 named as its fix, with a measurement idea (README → "6. Extra idea").
- Open [ASK CHRIS] items filled with proposed answers marked "(proposed, Chris to confirm)". Still open on purpose: evidence screenshots and `docs/prompt.md`.
- Email draft restyled for scanning: 🔗 Links → 🧭 Direction → ✅ What's inside → 🧪 What I'd test next → sign-off.
- README headings got a light emoji touch, same as the email.
- Design 2 v3 copied into `screens/design2-alternative/`; the old version moved to `screens/design2-live-preview-old/`.


---

## Update · Mon 14 Dec 2026, afternoon MYT
- Sentence-by-sentence reports: `TASK1-REPORT.md`, `TASK2-REPORT.md`, `TASK3-REPORT.md`.
- Task 1: Chris's empty-space finding merged into Issue 3 (not a 4th issue). Design 2 named as its fix, with a measurement idea (README → "6. Extra idea").
- Open [ASK CHRIS] items filled with proposed answers marked "(proposed, Chris to confirm)". Still open on purpose: evidence screenshots and `docs/prompt.md`.
- Email draft restyled for scanning: 🔗 Links → 🧭 Direction → ✅ What's inside → 🧪 What I'd test next → sign-off.
- README headings got a light emoji touch, same as the email.
- Design 2 v3 copied into `screens/design2-alternative/`; the old version moved to `screens/design2-live-preview-old/`.


---

## Update · Mon 14 Dec 2026, afternoon MYT
- Sentence-by-sentence reports: `TASK1-REPORT.md`, `TASK2-REPORT.md`, `TASK3-REPORT.md`.
- Task 1: Chris's empty-space finding merged into Issue 3 (not a 4th issue). Design 2 named as its fix, with a measurement idea (README → "6. Extra idea").
- Open [ASK CHRIS] items filled with proposed answers marked "(proposed, Chris to confirm)". Still open on purpose: evidence screenshots and `docs/prompt.md`.
- Email draft restyled for scanning: 🔗 Links → 🧭 Direction → ✅ What's inside → 🧪 What I'd test next → sign-off.
- README headings got a light emoji touch, same as the email.
- Design 2 v3 copied into `screens/design2-alternative/`; the old version moved to `screens/design2-live-preview-old/`.
