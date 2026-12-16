# TASK1-REPORT · every Task 1 sentence, and how we solved it

Brief: respond.io Product Designer Assessment, Task 1.
Updated Wed 16 Dec 2026, MYT, after checking every issue against Chris's 8 real screenshots (trial of 11 Dec 2026).
Our answers live in `README.md` → "Task 1 · Find the problem".

## A. The Task 1 section, sentence by sentence

| # | Brief says | What it means | Our answer (where) | Evidence file(s) | Status |
|---|---|---|---|---|---|
| 1 | "Look for places where a new user could get confused, get stuck or give up." | Find real friction | 3 issues, all taken from the screenshots | evidence/01–08 | Done |
| 2 | "Write this in a 'Task 1' section of your README." | Answers in README | README → "## 🔍 Task 1 · Find the problem" | — | Done |
| 3 | "2–3 usability issues." | Two or three | Exactly 3 issues | — | Done |
| 4 | "Where it happens (the step or screen)" | Name the screen | "Where it happens" row on each issue | 01–03; 04; 05–08 | Done |
| 5 | "What the user sees, and what goes wrong" | Describe, then the failure | "What the user sees" + "What goes wrong" rows | same | Done |
| 6 | "Who is affected and why it matters, for the user and for respond.io" | Both sides | "Who is affected", "Why it matters: for the user", "Why it matters: for respond.io" | — | Done |
| 7 | "Evidence: a screenshot or a short screen recording, saved in the repo or linked" | Proof | Real screenshots saved in `evidence/` and embedded in the README, each with a caption. No placeholders left. | evidence/01-create-organization-step1of3.jpg, 02-about-your-organization-step2of3.jpg, 03-profile-step3of3.jpg, 04-welcome-modal-trial-banner.jpg, 05-onboarding-checklist-0of4.jpg, 06-channel-catalog-opens-in-new-tab.jpg, 07-inbox-empty-with-modal.jpg, 08-inbox-empty-state.jpg | Done |
| 8 | "A ranking of the issues from most to least important, with one line explaining each position." | Order + reason | README → "Ranking": 1 = Issue 1, 2 = Issue 3, 3 = Issue 2, one line each, by reach and severity | — | Done |
| 9 | "The issue you chose to fix in Task 2, and why you chose it over the others." | Pick one, compare | README → "The issue I chose…": Issue 1, compared with Issue 2 and Issue 3, and matched to what Task 2 built (9 questions, one per screen, why-we-ask line, Skip, optional attribution, "Connect your first channel →") | — | Done |
| 10 | "How you would measure it in a product analytics tool such as PostHog or Pendo" | A plan someone can set up | README → "How I would measure it" | — | Done |
| 11 | "The funnel steps or events you would track" | List events | Events table: 9 events with when each fires and its properties (added `welcome_modal_closed` and `entry_point` for Issues 2 and 3) | — | Done |
| 12 | "The number you expect to change…" | Name metric and direction | Primary: share reaching `onboarding_completed` in session 1 (up). Secondary: `channel_connected` in session 1 (up). No baseline invented; baseline source written as an assumption. | — | Done |
| 13 | "What result would tell you the fix worked" | Pass/fail rule | Success rule with 3 conditions + guardrails. Tolerance written as an assumption. | — | Done |

## B. "Expected outcome" lines

| # | Brief says | Our answer | Status |
|---|---|---|---|
| 14 | "A reviewer can understand each issue without opening respond.io." | Plain tables quoting the real on-screen text, plus the screenshots with captions | Done |
| 15 | "Each issue is backed by evidence, not opinion." | Every claim checked against the screenshots; unsupported claims removed (see C) | Done |
| 16 | "The ranking is reasoned, not random." | Reach and severity stated | Done |
| 17 | "The measurement plan is specific enough that someone could set it up." | Event names, properties, PostHog steps, Pendo note | Done |

## C. What changed after checking the screenshots

| Old issue (from memory) | What the screenshots show | Change |
|---|---|---|
| Issue 1: step 2 has industry, team size, main customers, why you chat, role; no Skip | Step 2 has only 2 questions: main customers and why you chat. Industry and team size are on step 1; role is on step 3. No Skip is visible on all 3 steps. | Rewritten as Issue 1 across the whole survey, listing the required questions per step as shown. Old Issue 2 (required "How did you hear about us?") is merged into it, because it is the same problem. |
| Issue 2: required "How did you hear", "long optional phone section", blocks Get started | "How did you hear about us?" is marked required (\*). The phone field is one short field with a note, not "long". "Get started" is greyed out, and Role is also required. | Kept the required-attribution point inside Issue 1. Dropped "long phone section". |
| Issue 3: dense form, dropdown covers radio buttons, "Sign in" way out, empty space | No screenshot shows an open dropdown, so the overlap is not visible. Step 1 does show lots of empty space. | Dropped the dropdown-overlap claim. Empty space kept as an observation answered by Design 2, not a counted issue. |
| Supporting: dashboard "You have no channels connected" | Not shown as text. Instead: welcome modal + trial banner (04), checklist 0 of 4 (05), Channel Catalog in settings (06), empty Inbox with modal (07, 08). | Replaced by new Issue 2 (welcome video + trial warning) and new Issue 3 (path to connecting a channel + repeated Inbox pop-up). |

Not used: the 5 "Screenshot 2026-12-11 at …png" files. They show Your Light, the respond.io set-password page (password visible, so it must not be published), Mobbin sign-up, a WhatsApp chat, and Wati onboarding. None is useful evidence, and one contains a password.

## D. General rules

| # | Brief says | What we did | Status |
|---|---|---|---|
| 18 | "Your README is the main document…" | Links at top; Task 1 in README | Done |
| 19 | "If something is unclear, make an assumption and write it down." | README → Assumptions: greyed button = disabled (not click-tested), screenshot 06 "new tab" file name not relied on, baseline source, 1-day window, 5-point tolerance. No "[ASK CHRIS]" or "proposed, Chris to confirm" left in Task 1 or Assumptions. | Done |
| 20 | "explain your decisions" | Ranking and choice give reasons | Done |

## E. Still not ticked (Task 1)
- Nothing in Task 1 itself.
- Outside Task 1, still open in the repo: `docs/prompt.md` (exact AI prompt), and the "proposed" markers in Task 3 and "How I used AI tools". EMAIL-DRAFT.md and REVIEW.md are internal and still public (not touched, as instructed).
