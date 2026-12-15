# TASK1-REPORT · every Task 1 sentence, and how we solved it

Brief: https://app.notion.com/p/respond/Respond-io-Product-Designer-Assessment-41e051126c6a81b5a98effc4d27accac
Checked Mon 14 Dec 2026, MYT. Our answers live in `README.md` → "Task 1".
**Status:** Done = finished in the repo. Needs Chris = only Chris can finish it.

## A. The Task 1 section, sentence by sentence

| # | Brief says | What it means | Our answer (where) | How we solved it | Status |
|---|---|---|---|---|---|
| 1 | "Look for places where a new user could get confused, get stuck or give up." | Find real friction in onboarding | 3 issues, README → Task 1 | Walked the 3 onboarding screens as a new user, then the dashboard | Done (Chris to confirm vs. screenshots) |
| 2 | "Write this in a 'Task 1' section of your README." | Answers go in README.md, not a side file | README → "## Task 1 · Find the problem" | Wrote it in the README. This report is extra | Done |
| 3 | "2–3 usability issues." | Two or three, not more | Issues 1, 2, 3. The dashboard is marked "supporting evidence", not a 4th issue. Chris's empty-space finding is **merged into Issue 3** (layout problems), so the count stays at 3 | Kept to 3 | Done |
| 4 | "Where it happens (the step or screen)" | Name the exact screen | "Where it happens" row on each issue: step 2, step 3, step 1 | One table row per issue | Done |
| 5 | "What the user sees, and what goes wrong" | Describe the screen, then the failure | "What the user sees" + "What goes wrong" rows | Separate rows so a reviewer can scan | Done |
| 6 | "Who is affected and why it matters, for the user and for respond.io" | Both sides of the cost | Rows: "Who is affected", "Why it matters: for the user", "…for respond.io" | Split the "why" in two on purpose, so neither is skipped | Done |
| 7 | "Evidence: a screenshot or a short screen recording, saved in the repo or linked" | Proof, not opinion | Links under each issue to `evidence/*.png`. Embeds are ready, commented out | Wrote the file names and capture guide in `evidence/README.md`. **No real screenshot is on my side** | **Needs Chris** |
| 8 | "A ranking of the issues from most to least important, with one line explaining each position." | Order + one reason each | README → "Ranking": 1 = Issue 1, 2 = Issue 2, 3 = Issue 3, each with one line | Ranked by reach (how many users, how many points) then cost per user | Done (Chris to re-check) |
| 9 | "The issue you chose to fix in Task 2, and why you chose it over the others." | Pick one, compare with the others | README → "The issue I chose…": Issue 1, with reasons vs. Issue 2 and vs. Issue 3 | It is the widest and the root of the other two | Done |
| 10 | "How you would measure it in a product analytics tool such as PostHog or Pendo" | A plan someone can set up | README → "How I would measure it" (5 parts) | Events table, metric, success rule, guardrails, PostHog steps, Pendo note | Done |
| 11 | "The funnel steps or events you would track" | List the events | Events table: 8 events with properties | Ordered funnel from signup to first reply | Done |
| 12 | "The number you expect to change after your fix (for example, the share of new users who connect a channel in their first session)" | Name the metric and its direction | Primary: share reaching onboarding_completed in session 1, up. Secondary: channel_connected in session 1, up; time to complete, down | Used the brief's own example as the secondary | Done. Baseline = proposed |
| 13 | "What result would tell you the fix worked" | A pass/fail rule | "Success rule": primary higher, channel_connected not lower, no guardrail worse than tolerance | 3 conditions, all must hold. No made-up percentage | Done. Tolerance = proposed |

## B. "Expected outcome" lines

| # | Brief says | Our answer | Status |
|---|---|---|---|
| 14 | "A reviewer can understand each issue without opening respond.io." | Each issue is a plain-language table | Done. A screenshot makes it complete: **Needs Chris** |
| 15 | "Each issue is backed by evidence, not opinion." | Evidence slots wired in README | **Needs Chris** (screenshots) |
| 16 | "The ranking is reasoned, not random." | One reason per rank | Done |
| 17 | "The measurement plan is specific enough that someone could set it up." | Exact event names, properties, PostHog steps, Pendo note | Done |

## C. General rules that apply to Task 1

| # | Brief says | What we did | Status |
|---|---|---|---|
| 18 | "Your README is the main document. Put your links at the top and your written answers in it." | Links table is at the top; Task 1 is in the README | Done |
| 19 | "If something is unclear, make an assumption and write it down." | README → Assumptions (Task 1 lines added: no analytics, no baseline, screenshots pending) | Done |
| 20 | "We want to see how you think… explain your decisions." | Every ranking and choice has a reason | Done |
| 21 | "Create one GitHub repo for the whole test." / "No Figma files." | Folder is repo-ready, no Figma | Done. Push = Gemini or Chris |
| 22 | Theme: help users "reach their first useful result, such as connecting a channel and replying to a customer" | The metric chain ends at channel_connected and first_reply_sent. Dashboard banner used as supporting evidence | Done |

## D. What is weak, honestly
- **I have not seen the real screenshots.** The issue text follows Chris's description. If a screenshot shows something different, change the issue. Strongly recommended: look at each one against the table before sending.
- **The dashboard evidence is not on my side.** The "Growth Plan trial ends in 7 days" and "You have no channels connected" facts come from Chris's message, not from a file I could open.
- **No baseline numbers exist.** That is by design. Do not add any unless respond.io gives them.

## E. Evidence search (what I checked)
- Bot attachments folder from the request: does not exist on the box.
- The bot's saved assets (101 files): only job-form screenshots (Tally), our own prototype renders and Your Light art. **No respond.io product screenshot.**
- /workspace/uploads (resume, tracker, some PNGs), /workspace/respondio-preview, /workspace/respondio-brand, /workspace/career/respond-io: resumes, our prototypes, scraped brand pages. **No product screenshot.**
- Past chat: not readable from this session.
- Chris's Mac and iPhone: offline, so I could not look in his Photos or Downloads.
- **Images used as evidence: none.** I did not copy any file into `evidence/`, so no false proof is in the repo.

## F. What Chris must do (in order)
1. Take or re-save the 6 screenshots in `evidence/README.md` (5 for the issues, 1 dashboard). Exact names are in that file. About 10 minutes.
2. Open each next to its issue in the README and check the text matches the picture. Edit if not.
3. Remove the `<!--` `-->` around the 3 image lines in the README.
4. Re-check the ranking order. Answer: do you agree? (You must defend it.)
5. Confirm the proposed answers: baseline source, funnel conversion window, guardrail tolerance, ranking order.

## G. Added 14 Dec 2026: Chris's empty-space finding
- **Finding (Chris):** the existing onboarding has too much empty white space. It feels bare, and nothing explains the value of respond.io while the user fills in the forms.
- **What I did:** merged it into **Issue 3**, the layout issue (Step 1 dense form and overlapping dropdown), and widened Issue 3 to "layout problems". I did not add a 4th issue, because the brief allows 2–3. I did not replace Issue 3, because the dropdown overlap is a real bug worth keeping.
- **Where:** README → Issue 3, "Also found" row, ranking line 3, and "Where the empty-space finding is fixed".
- **Fix:** Design 2, with the right-hand feature panel (Omnichannel Inbox, team collaboration, AI Agents and Workflows). Design 1 fixes the dense form but does not add product value to the screen.
- **Measurement idea:** README → "6. Extra idea: measuring the empty-space finding (Design 2)". Compare old vs Design 1 vs Design 2 on completion and channel connected, plus an optional 1–5 clarity survey.
- **Evidence:** Needs Chris. A screenshot of a current onboarding screen showing the empty space, e.g. `evidence/empty-space.png`.

## H. Needs Chris (Task 1)
1. Evidence screenshots for Issues 1–3, saved in `evidence/` with the names in `evidence/README.md`.
2. A screenshot showing the empty white space (`evidence/empty-space.png`).
3. The dashboard screenshot shared earlier (`evidence/dashboard-no-channels.png`), used as supporting evidence.
4. Check each issue's text against its screenshot, and confirm the ranking order (proposed: keep it).
5. Confirm the proposed baseline source, conversion window and guardrail tolerance.
